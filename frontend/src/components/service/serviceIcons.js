import {
  BadgeCheck,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  CalendarCheck,
  ChartLine,
  CircleUser,
  Clock,
  Crosshair,
  Database,
  Dumbbell,
  FileBarChart,
  FlaskConical,
  FormInput,
  Gift,
  Globe,
  GraduationCap,
  Hammer,
  Image,
  Inbox,
  LayoutDashboard,
  Megaphone,
  Monitor,
  Palette,
  PhoneCall,
  Plug,
  Receipt,
  Scissors,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Stethoscope,
  Tag,
  Target,
  UtensilsCrossed,
  Workflow,
  Wrench,
} from 'lucide-react';

// One icon per service (navbar dropdown, cards, fallback hero visual)
export const SERVICE_ICONS = {
  'weboldal-keszites': Monitor,
  hirdeteskezeles: Megaphone,
  automatizacio: Workflow,
  'egyedi-szoftver-crm': Database,
};

// Same order as items[slug].deliverables.items
export const DELIVERABLE_ICONS = {
  'weboldal-keszites': [Palette, Smartphone, Search, FormInput, ShoppingCart, Globe],
  hirdeteskezeles: [Target, Image, Crosshair, ChartLine, FlaskConical, FileBarChart],
  automatizacio: [Inbox, CalendarCheck, Receipt, PhoneCall, Bell, BookOpen],
  'egyedi-szoftver-crm': [Database, LayoutDashboard, CircleUser, Plug, ShieldCheck, Wrench],
};

// Same order as items[slug].audience.items
export const AUDIENCE_ICONS = {
  'weboldal-keszites': [Scissors, UtensilsCrossed, Dumbbell, Hammer, ShoppingBag, Briefcase],
  hirdeteskezeles: [Scissors, UtensilsCrossed, Dumbbell, Hammer, ShoppingBag, Briefcase],
  automatizacio: [Scissors, Stethoscope, Hammer, Dumbbell, ShoppingBag, Briefcase],
  'egyedi-szoftver-crm': [Building2, Hammer, Scissors, Dumbbell, ShoppingBag, GraduationCap],
};

// Website page offer band: free demo, turnaround, fixed price, guarantee
export const OFFER_ICONS = [Gift, Clock, Tag, BadgeCheck];
