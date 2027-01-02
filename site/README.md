# auracode.hu: az új oldal forrása

Az élő oldal a `docs/` mappából megy ki. Ezt a `site/` mappa állítja elő, nem a `frontend/`.

Módosítás után a repó gyökerében:

    pip install pillow
    python3 site/live/live.py docs docs

- Szövegek és oldalak: `site/build.py`, kinézet: `site/site.css` és `site/live/live.css`
- Fordítások: `site/live/en.json`, `site/live/de.json` (kulcs a magyar szöveg)
- Jogi szövegek: `site/live/legal.txt`, sütikártya: `site/live/consent.json`

Figyelem: a `frontend/` build a régi oldalt írná vissza a `docs/` mappába.
