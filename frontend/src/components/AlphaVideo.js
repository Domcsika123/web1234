import { forwardRef, useEffect, useRef } from 'react';

/* A looping clip with a transparent background in every browser.

   Chrome, Edge, Opera and Firefox play the VP9 WebM with alpha directly.
   Safari (and every iOS browser, all WebKit) decodes VP9 but drops its alpha,
   so it gets a "packed" H.264 MP4 instead: the colour frame (premultiplied)
   on top, its alpha as greyscale below. A small WebGL shader puts the two
   halves back together on a <canvas>, and the source <video> stays out of
   sight. Without WebGL, WebKit falls back to the transparent poster.

   The ref points at the <video> in both cases, so callers play, pause and
   preload it like a normal video element. */
export const WEBKIT =
  typeof navigator !== 'undefined' && /AppleWebKit/.test(navigator.userAgent) && !/Chrome\/|Chromium\//.test(navigator.userAgent);

const hasWebGL = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl'));
  } catch {
    return false;
  }
};
const PACKED = WEBKIT && typeof document !== 'undefined' && hasWebGL();

const VERTEX = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2((p.x + 1.0) * 0.5, (1.0 - p.y) * 0.5); gl_Position = vec4(p, 0.0, 1.0); }`;
// top half: premultiplied colour, bottom half: alpha (a little threshold
// keeps compression noise in the empty area fully transparent)
const FRAGMENT = `precision mediump float; uniform sampler2D t; varying vec2 uv;
void main() {
  vec3 c = texture2D(t, vec2(uv.x, uv.y * 0.5)).rgb;
  float a = clamp((texture2D(t, vec2(uv.x, 0.5 + uv.y * 0.5)).r - 0.03) / 0.94, 0.0, 1.0);
  gl_FragColor = vec4(min(c, vec3(a)), a);
}`;

// Draws the packed video onto the canvas while it plays; returns a cleanup
const startPackedRenderer = (video, canvas) => {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return undefined;
  const shader = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.viewport(0, 0, canvas.width, canvas.height);

  let alive = true;
  let raf = 0;
  const draw = () => {
    if (!alive || video.readyState < 2) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    canvas.style.backgroundImage = 'none'; // the poster underneath is no longer needed
  };
  const tick = () => {
    if (!alive) return;
    draw();
    if (!video.paused) schedule();
  };
  const schedule = () => {
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(tick);
    else raf = requestAnimationFrame(tick);
  };
  video.addEventListener('play', schedule);
  video.addEventListener('loadeddata', draw);
  video.addEventListener('seeked', draw);
  if (!video.paused) schedule();
  else draw();

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    video.removeEventListener('play', schedule);
    video.removeEventListener('loadeddata', draw);
    video.removeEventListener('seeked', draw);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
};

export const AlphaVideo = forwardRef(({ webm, packed, poster, width, height, preload = 'auto', className = '', style }, ref) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const setRef = (el) => {
    videoRef.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  useEffect(() => {
    if (!PACKED || !videoRef.current || !canvasRef.current) return undefined;
    return startPackedRenderer(videoRef.current, canvasRef.current);
  }, []);

  if (WEBKIT && !PACKED) {
    return <img src={poster} alt="" width={width} height={height} decoding="async" className={className} style={style} />;
  }
  if (!WEBKIT) {
    return (
      <video ref={setRef} className={className} style={style} muted loop playsInline preload={preload} poster={poster} aria-hidden="true">
        <source src={webm} type="video/webm" />
      </video>
    );
  }
  return (
    <>
      {/* the packed source: decoded, never shown (kept tiny but rendered so
          WebKit doesn't treat it as hidden and pause it) */}
      <video
        ref={setRef}
        className="pointer-events-none absolute left-0 top-0 h-[2px] w-[2px] opacity-[0.01]"
        muted
        loop
        playsInline
        preload={preload}
        aria-hidden="true"
      >
        <source src={packed} type="video/mp4" />
      </video>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        aria-hidden="true"
        className={className}
        style={{ ...style, backgroundImage: `url(${poster})`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
      />
    </>
  );
});
AlphaVideo.displayName = 'AlphaVideo';
