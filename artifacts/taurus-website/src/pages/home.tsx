import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Map,
  Leaf,
  Tractor,
  Satellite,
  CheckCircle2,
  Cloud,
  Bug,
  FileBarChart2,
  Layers,
  Smartphone,
  Radio,
  Thermometer,
  Droplets,
  Globe,
  Menu,
  X
} from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Lang } from "@/i18n/translations";
import { LazyImage } from "@/components/LazyImage";
import { THUMBNAILS } from "@/generated/thumbnails";
import { nitrocropImageInfo } from "@/lib/nitrocrop-images";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};


/* ─── Colors ─── */
const GREEN  = "#2d9b4e";
const BLUE   = "#3b82f6";
const TEAL   = "#0d9488";
const NAVY   = "#1e293b";
const AMBER  = "#f59e0b";
const RED_   = "#ef4444";


/* Language-specific screenshots for features tabs */
const FEATURE_TAB_IMGS: Record<string, { src: string; width: number; height: number; placeholder: string | undefined }[]> = {
  it: [
    { src: "/app-vrt-maps.webp",     width: 6097, height: 2806, placeholder: THUMBNAILS["app-vrt-maps"]     },
    { src: "/app-prescrizione.webp", width: 6156, height: 3226, placeholder: THUMBNAILS["app-prescrizione"] },
    { src: "/app-malattie.webp",     width: 4169, height: 3350, placeholder: THUMBNAILS["app-malattie"]     },
    { src: "/app-meteo.webp",        width: 4517, height: 3104, placeholder: THUMBNAILS["app-meteo"]        },
    { src: "/app-irrigazione.webp",  width: 2488, height: 2725, placeholder: THUMBNAILS["app-irrigazione"]  },
  ],
  en: [
    { src: "/screen-en-maps.webp",         width: 1408, height: 768, placeholder: THUMBNAILS["screen-en-maps"]         },
    { src: "/screen-en-prescription.webp", width: 1408, height: 768, placeholder: THUMBNAILS["screen-en-prescription"] },
    { src: "/screen-en-diseases.webp",     width: 1408, height: 768, placeholder: THUMBNAILS["screen-en-diseases"]     },
    { src: "/screen-en-weather.webp",      width: 1408, height: 768, placeholder: THUMBNAILS["screen-en-weather"]      },
    { src: "/screen-en-irrigation.webp",   width: 1408, height: 768, placeholder: THUMBNAILS["screen-en-irrigation"]   },
  ],
  es: [
    { src: "/screen-es-maps.webp",         width: 1408, height: 768, placeholder: THUMBNAILS["screen-es-maps"]         },
    { src: "/screen-es-prescription.webp", width: 1408, height: 768, placeholder: THUMBNAILS["screen-es-prescription"] },
    { src: "/screen-es-diseases.webp",     width: 1408, height: 768, placeholder: THUMBNAILS["screen-es-diseases"]     },
    { src: "/screen-es-weather.webp",      width: 1408, height: 768, placeholder: THUMBNAILS["screen-es-weather"]      },
    { src: "/screen-es-irrigation.webp",   width: 1408, height: 768, placeholder: THUMBNAILS["screen-es-irrigation"]   },
  ],
};

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "it", label: "IT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export default function Home() {
  const { lang, setLang, t } = useLanguage();
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-background text-foreground font-sans">

      {/* ─── NAVBAR ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-border shadow-sm">
        <div className="flex items-center justify-between gap-3 px-4 py-3 lg:px-12">
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/taurus-logo.webp"
              alt="Taurus Agriculture Solution"
              className="h-9 w-auto group-hover:opacity-90 transition-opacity"
              width={1952}
              height={2166}
              data-testid="img-navbar-logo"
            />
          </Link>

          <div className="hidden 2xl:flex min-w-0 items-center gap-5 text-sm font-medium whitespace-nowrap">
            {[
              { href: "#chi-siamo",  label: t.nav.chiSiamo    },
              { href: "#farm-vrt",   label: t.nav.ilProdotto  },
              { href: "/funzionalita", label: t.nav.funzionalita },
              { href: "/malattie",   label: t.nav.malattie    },
              { href: "/soluzioni",  label: t.nav.soluzioni   },
              { href: "https://blog.taurusagsolution.com/auth", label: t.nav.blog, external: true }
            ].map(({ href, label, external }) => (
              href.startsWith("/") ? (
                <Link key={href} href={href} className="text-foreground/70 hover:text-primary transition-colors" data-testid={`link-nav-${href.slice(1)}`}>
                  {label}
                </Link>
              ) : (
              <a
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="text-foreground/70 hover:text-primary transition-colors"
                data-testid={external ? "link-nav-blog" : `link-nav-${href.slice(1)}`}
              >
                {label}
              </a>
              )
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(o => !o)}
                className="flex min-h-[44px] min-w-[44px] items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm font-medium text-foreground/70 hover:text-foreground hover:border-foreground/30 transition-colors"
                data-testid="btn-lang-switcher"
                aria-label="Select language"
                aria-expanded={langOpen}
              >
                <Globe className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang.toUpperCase()}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-32 rounded-xl border border-border bg-white shadow-lg overflow-hidden z-50"
                  >
                    {LANG_OPTIONS.map(opt => (
                      <button
                        key={opt.code}
                        onClick={() => { setLang(opt.code); setLangOpen(false); }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
                        style={{ color: lang === opt.code ? GREEN : NAVY, fontWeight: lang === opt.code ? 700 : 500 }}
                        data-testid={`btn-lang-${opt.code}`}
                      >
                        <span>{opt.label}</span>
                        {lang === opt.code && <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GREEN }} />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Demo text + App button — desktop only */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="hidden 2xl:flex flex-col items-start leading-tight">
                <span className="text-sm font-semibold" style={{ color: GREEN }} data-testid="btn-nav-demo">{t.nav.richiediDemo}</span>
                <a href="mailto:info@taurusagsolution.com" className="text-[11px] hover:underline" style={{ color: GREEN }}>info@taurusagsolution.com</a>
              </div>
              <Button
                className="min-h-11 rounded-full px-5 font-medium text-sm border"
                variant="outline"
                asChild
              >
                <a href="https://vrt.taurusagsolution.com" target="_blank" rel="noopener noreferrer" data-testid="btn-nav-app">{t.nav.accediApp}</a>
              </Button>
              <Button className="min-h-11 rounded-full px-5 font-medium text-sm border" variant="outline" asChild>
                <a href="https://nitrocrop.taurusagsolution.com/" target="_blank" rel="noopener noreferrer" data-testid="btn-nav-nitrocrop">{t.nav.accediNitro}</a>
              </Button>
            </div>

            {/* Hamburger — mobile only */}
            <button
              className="2xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              data-testid="btn-mobile-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              id="mobile-navigation"
              className="2xl:hidden max-h-[calc(100dvh-76px)] overflow-x-hidden overflow-y-auto border-t border-border bg-white"
            >
              <div className="flex flex-col px-4 py-4 gap-1">
                {[
                  { href: "#chi-siamo",  label: t.nav.chiSiamo    },
                  { href: "#farm-vrt",   label: t.nav.ilProdotto  },
                  { href: "/funzionalita", label: t.nav.funzionalita },
                  { href: "/malattie",   label: t.nav.malattie    },
                  { href: "/soluzioni",  label: t.nav.soluzioni   },
                  { href: "https://blog.taurusagsolution.com/auth", label: t.nav.blog, external: true }
                ].map(({ href, label, external }) => (
                  href.startsWith("/") ? (
                    <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="py-3 px-2 text-base font-medium text-foreground/80 hover:text-primary border-b border-border last:border-0 transition-colors" data-testid={`link-mobile-nav-${href.slice(1)}`}>
                      {label}
                    </Link>
                  ) : (
                  <a
                    key={href}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 px-2 text-base font-medium text-foreground/80 hover:text-primary border-b border-border last:border-0 transition-colors"
                    data-testid={external ? "link-mobile-nav-blog" : `link-mobile-nav-${href.slice(1)}`}
                  >
                    {label}
                  </a>
                  )
                ))}
                <div className="pt-3 flex flex-col gap-2">
                  <div className="flex flex-col items-start leading-tight py-1" data-testid="btn-mobile-demo">
                    <span className="text-sm font-semibold" style={{ color: GREEN }}>{t.nav.richiediDemo}</span>
                    <a href="mailto:info@taurusagsolution.com" onClick={() => setMenuOpen(false)} className="text-[12px] hover:underline" style={{ color: GREEN }}>info@taurusagsolution.com</a>
                  </div>
                  <Button
                    className="min-h-11 w-full rounded-full font-medium border"
                    variant="outline"
                    asChild
                  >
                    <a href="https://vrt.taurusagsolution.com" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} data-testid="btn-mobile-app">{t.nav.accediApp}</a>
                  </Button>
                  <Button className="min-h-11 w-full rounded-full font-medium border" variant="outline" asChild>
                    <a href="https://nitrocrop.taurusagsolution.com/" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} data-testid="btn-mobile-nitrocrop">{t.nav.accediNitro}</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* ─── HERO ─── */}
        <section
          className="relative pt-24 pb-0 lg:pt-44 overflow-hidden"
          style={{ background: `linear-gradient(145deg, #0f1e14 0%, #1a3228 55%, #0f2430 100%)` }}
        >
          <div className="absolute right-0 top-0 w-[700px] h-[700px] rounded-full blur-[130px] opacity-20 translate-x-1/3 -translate-y-1/4" style={{ backgroundColor: GREEN }} />
          <div className="absolute left-0 bottom-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-15 -translate-x-1/3" style={{ backgroundColor: TEAL }} />

          <div className="container relative z-10 mx-auto px-6 lg:px-12 pb-20">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

              {/* ── Left: text ── */}
              <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
                <motion.div
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6 border"
                  style={{ backgroundColor: `${GREEN}22`, borderColor: `${GREEN}55`, color: "#4ade80" }}
                >
                  <Leaf className="w-4 h-4" />
                  <span>{t.hero.badge}</span>
                </motion.div>

                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5 mb-6">
                  <img src="/taurus-logo.webp" alt="Taurus Agriculture Solution logo" className="w-16 sm:w-20 xl:w-24 h-auto flex-shrink-0 drop-shadow-xl" width={1952} height={2166} />
                  <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-tight text-white">
                    {t.hero.h1Line1}<br />
                    <span style={{ color: "#4ade80" }}>{t.hero.h1Line2}</span>
                  </h1>
                </motion.div>

                <motion.p variants={fadeUp} className="text-lg lg:text-xl mb-10 max-w-xl leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                  {t.hero.p}
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-4">
                    <Button size="lg" className="text-white rounded-full px-8 h-14 text-base font-medium" style={{ backgroundColor: GREEN, boxShadow: `0 0 24px ${GREEN}55` }} asChild>
                      <a href="#chi-siamo" data-testid="btn-hero-discover">
                        {t.hero.btnDiscover} <ArrowRight className="w-5 h-5 ml-2" />
                      </a>
                    </Button>
                  </div>
                </motion.div>

                {/* Images grid — mobile only */}
                <motion.div variants={fadeUp} className="lg:hidden mt-8 flex flex-col gap-3">
                  <img src="/img-tractor-tablet.webp" alt="Agricoltore su trattore con tablet Taurus 2.0 VRT" className="w-full h-44 object-cover rounded-2xl shadow-xl" width={800} height={533} />
                  <div className="grid grid-cols-2 gap-3">
                    <img src="/img-tractor-app-botte.webp" alt="App Taurus nel palmo della mano" className="w-full h-32 object-cover rounded-2xl shadow-xl" width={1408} height={768} />
                    <img src="/img-tractor-sprayer.webp" alt="Trattore in campo con sistema VRT" className="w-full h-32 object-cover rounded-2xl shadow-xl" width={800} height={533} />
                  </div>
                </motion.div>
              </motion.div>

              {/* ── Right: images — desktop only ── */}
              <motion.div
                initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden lg:flex flex-col gap-3"
              >
                <img
                  src="/img-tractor-tablet.webp"
                  alt="Agricoltore su trattore con tablet Taurus 2.0 VRT"
                  className="w-full h-[220px] object-cover rounded-2xl shadow-2xl"
                  style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                  width={800} height={533}
                />
                <div className="grid grid-cols-2 gap-3">
                  <img
                    src="/img-tractor-app-botte.webp"
                    alt="App Taurus nel palmo della mano"
                    className="w-full h-[170px] object-cover rounded-2xl shadow-2xl"
                    style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                    width={1408} height={768}
                  />
                  <img
                    src="/img-tractor-sprayer.webp"
                    alt="Trattore in campo con sistema VRT"
                    className="w-full h-[170px] object-cover rounded-2xl shadow-2xl"
                    style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                    width={800} height={533}
                  />
                </div>
              </motion.div>

            </div>
          </div>

          {/* Aerial field strip */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}
            className="relative w-full h-[300px] lg:h-[420px] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 z-10" />
            <LazyImage src="/img-aerial-field.webp" alt="Campi agricoli di precisione visti dall'alto" className="w-full h-full object-cover object-center" containerClassName="relative w-full h-full" loading="eager" fetchPriority="high" dark width={1280} height={1244} placeholder={THUMBNAILS["img-aerial-field"]} data-testid="img-hero-aerial" />
            <div className="absolute bottom-5 left-0 right-0 z-20 px-6 flex flex-wrap gap-2 justify-center">
              {t.hero.aerialStats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="bg-white/90 backdrop-blur rounded-xl px-4 py-2.5 shadow-lg border border-border"
                >
                  <div className="text-lg font-bold leading-tight" style={{ color: GREEN }}>{s.val}</div>
                  <div className="text-xs text-foreground/70 leading-tight">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ─── CHI SIAMO ─── */}
        <section id="chi-siamo" className="py-16 lg:py-24 bg-white border-b border-border">
          <div className="container mx-auto px-5 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6 border" style={{ backgroundColor: `${GREEN}12`, borderColor: `${GREEN}35`, color: GREEN }}>
                  <Leaf className="w-4 h-4" />
                  <span>{t.about.badge}</span>
                </motion.div>

                <motion.h2 variants={fadeUp} className="text-3xl lg:text-5xl font-bold leading-tight mb-6" style={{ color: NAVY }}>
                  {t.about.h2Line1}<br />
                  <span style={{ color: GREEN }}>{t.about.h2Line2}</span>
                </motion.h2>

                <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-5 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
                <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">{t.about.p2}</motion.p>

                <motion.div variants={fadeUp} className="flex flex-col items-start gap-0.5">
                  <span className="text-base font-semibold" style={{ color: GREEN }}>{t.about.cta}</span>
                  <a href="mailto:info@taurusagsolution.com" className="text-sm hover:underline" style={{ color: GREEN }} data-testid="btn-about-demo">info@taurusagsolution.com</a>
                </motion.div>
              </motion.div>

              {/* Pillars grid */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 gap-4">
                {[
                  { color: GREEN },
                  { color: BLUE },
                  { color: TEAL },
                  { color: AMBER },
                ].map((meta, i) => {
                  const p = t.about.pillars[i];
                  return (
                    <motion.div key={p.title} variants={fadeUp} className="p-4 lg:p-6 rounded-2xl bg-muted border border-border hover:shadow-md transition-shadow" data-testid={`card-pillar-${i}`}>
                      <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center text-sm font-bold tracking-wide mb-3 lg:mb-4" style={{ backgroundColor: `${meta.color}15`, color: meta.color }}>{String(i + 1).padStart(2, "0")}</div>
                      <h3 className="font-bold text-base mb-2" style={{ color: NAVY }}>{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-border"
            >
              {[GREEN, TEAL, BLUE, AMBER].map((color, i) => {
                const s = t.about.stats[i];
                return (
                  <div key={i} className="bg-white px-6 py-6 flex flex-col gap-1">
                    <span className="text-xl font-bold" style={{ color }}>{s.val}</span>
                    <span className="text-sm text-muted-foreground">{s.label}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ─── PRODUCT OVERVIEW ─── */}
        <section id="farm-vrt" aria-labelledby="products-heading" className="bg-white py-16 lg:py-24 border-b border-border scroll-mt-20">
          <div className="container mx-auto px-5 lg:px-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-3xl mx-auto text-center mb-10 lg:mb-14">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 border" style={{ backgroundColor: `${GREEN}12`, borderColor: `${GREEN}40`, color: GREEN }}>
                <Leaf className="w-4 h-4" aria-hidden="true" />
                <span>{t.productBridge.badge}</span>
              </motion.div>
              <motion.h2 id="products-heading" variants={fadeUp} className="text-3xl lg:text-5xl font-bold mb-4" style={{ color: NAVY }}>{t.productBridge.h2}</motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.productBridge.p}</motion.p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5 lg:gap-7 max-w-5xl mx-auto">
              <motion.a
                href="https://vrt.taurusagsolution.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35 }}
                className="group flex min-h-[270px] flex-col rounded-3xl border border-border bg-muted/70 p-6 lg:p-8 text-left shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-primary"
                data-testid="card-product-farm"
              >
                <div className="mb-8 flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${GREEN}18`, color: GREEN }}>
                    <Tractor className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground">FARM 2.0 VRT</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold mb-3" style={{ color: NAVY }}>{t.productBridge.farmTitle}</h3>
                <p className="text-base leading-relaxed text-muted-foreground mb-7 max-w-md">{t.productBridge.farmDescription}</p>
                <span className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border px-4 py-2 font-semibold" style={{ color: GREEN, borderColor: GREEN }}>
                  {t.productBridge.farmCta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </motion.a>

              <motion.a
                href="https://nitrocrop.taurusagsolution.com/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-3xl border p-6 lg:p-8 text-left shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-primary"
                style={{ borderColor: `${TEAL}45`, background: `linear-gradient(135deg, ${TEAL}0c, ${GREEN}13)` }}
                data-testid="card-product-nitrocrop"
              >
                <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: TEAL }} aria-hidden="true" />
                <div className="relative mb-8 flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${TEAL}18`, color: TEAL }}>
                    <Satellite className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border px-3 py-1 text-xs font-semibold tracking-wide" style={{ color: TEAL, borderColor: `${TEAL}40`, backgroundColor: "rgba(255,255,255,.75)" }}>NDVI</span>
                </div>
                <h3 className="relative text-2xl lg:text-3xl font-bold mb-3" style={{ color: NAVY }}>{t.productBridge.nitroTitle}</h3>
                <p className="relative text-base leading-relaxed text-muted-foreground mb-7 max-w-md">{t.productBridge.nitroDescription}</p>
                <span className="relative mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border px-4 py-2 font-semibold" style={{ color: TEAL, borderColor: TEAL }}>
                  {t.productBridge.nitroCta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </motion.a>
            </div>
            <aside id="connected-products" className="mx-auto mt-6 max-w-5xl scroll-mt-24 rounded-2xl border border-primary/20 bg-[#f3faf5] p-5 sm:p-6" aria-labelledby="connected-products-heading">
              <h3 id="connected-products-heading" className="mb-2 text-xl font-bold" style={{ color: NAVY }}>{t.productBridge.integrationTitle}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{t.productBridge.integrationText}</p>
            </aside>
          </div>
        </section>

        {/* ─── NITROCROP NDVI ─── */}
        <section id="nitrocrop-ndvi" aria-labelledby="nitrocrop-heading" className="scroll-mt-20 overflow-hidden border-b border-border bg-[#f4f8f4] py-16 lg:py-24">
          <div className="container mx-auto px-5 lg:px-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold mb-5" style={{ backgroundColor: `${TEAL}10`, borderColor: `${TEAL}35`, color: TEAL }}>
                <Satellite className="h-4 w-4" aria-hidden="true" />
                <span>{t.nitrocrop.badge}</span>
              </motion.div>
              <motion.h2 id="nitrocrop-heading" variants={fadeUp} className="text-4xl font-bold tracking-tight lg:text-6xl mb-4" style={{ color: NAVY }}>{t.nitrocrop.title}</motion.h2>
              <motion.p variants={fadeUp} className="text-xl font-semibold mb-4" style={{ color: TEAL }}>{t.nitrocrop.slogan}</motion.p>
              <motion.p variants={fadeUp} className="mx-auto max-w-2xl text-base lg:text-lg leading-relaxed text-muted-foreground">{t.nitrocrop.intro}</motion.p>
            </motion.div>

            <div className="mx-auto max-w-6xl">
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
                <h3 className="text-2xl lg:text-3xl font-bold" style={{ color: NAVY }}>{t.nitrocrop.featuresHeading}</h3>
                <span className="hidden sm:block text-xs font-mono tracking-[0.18em] text-muted-foreground">NDVI</span>
              </div>
              <figure className="mb-8 overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
                <LazyImage
                  src={lang === "it" ? "/nitrocrop-field-sensors.webp" : t.nitrocrop.features[1].image}
                  alt={lang === "it" ? t.nitrocrop.fieldImageAlt : t.nitrocrop.features[1].alt}
                  className="block h-auto w-full"
                  containerClassName="relative"
                  width={lang === "it" ? 1397 : 1000}
                  height={lang === "it" ? 1103 : 660}
                  placeholder={THUMBNAILS[lang === "it" ? "nitrocrop-field-sensors" : nitrocropImageInfo(t.nitrocrop.features[1].image).key]}
                  data-testid="img-nitrocrop-field-sensors"
                />
                <figcaption className="px-6 py-5 text-sm leading-relaxed text-muted-foreground">{t.nitrocrop.features[1].description}</figcaption>
              </figure>
              <div className="space-y-6 lg:space-y-8">
                {[t.nitrocrop.features[0], t.nitrocrop.features[3]].map((feature, i) => {
                  const { key: imageKey, ...size } = nitrocropImageInfo(feature.image);
                  return (
                    <motion.article
                      key={feature.image}
                      id={i === 1 ? "nitrocrop-maps" : undefined}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.5 }}
                      className={`grid scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-white shadow-sm lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
                    >
                      <figure className="flex min-h-[250px] flex-col items-center justify-center gap-5 bg-[#eef4ef] p-4 sm:p-6 lg:p-8">
                        <LazyImage
                          src={feature.image}
                          alt={feature.alt}
                          className="block h-auto max-h-[440px] w-full object-contain"
                          containerClassName="relative flex w-full items-center justify-center"
                          width={size.width}
                          height={size.height}
                          placeholder={THUMBNAILS[imageKey]}
                          data-testid={`img-nitrocrop-${imageKey}`}
                        />
                        {i === 1 && (
                          <>
                            <LazyImage
                              src={t.nitrocrop.features[4].image}
                              alt={t.nitrocrop.features[4].alt}
                              className="block h-auto w-full object-contain"
                              containerClassName="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] overflow-hidden rounded-xl border border-border bg-white shadow-sm"
                              width={nitrocropImageInfo(t.nitrocrop.features[4].image).width}
                              height={nitrocropImageInfo(t.nitrocrop.features[4].image).height}
                              placeholder={THUMBNAILS[nitrocropImageInfo(t.nitrocrop.features[4].image).key]}
                              data-testid="img-nitrocrop-map-doses"
                            />
                            <p className="text-center text-xs leading-relaxed text-muted-foreground">{t.nitrocrop.features[4].caption}</p>
                          </>
                        )}
                        <figcaption className="sr-only">{feature.caption}</figcaption>
                      </figure>
                      <div className="flex flex-col justify-center px-6 py-7 sm:px-8 lg:px-10 lg:py-10">
                        <h4 className="text-2xl font-bold mb-3" style={{ color: NAVY }}>{feature.title}</h4>
                        <p className="text-base leading-relaxed text-muted-foreground mb-5">{feature.description}</p>
                        <p className="border-l-2 pl-4 text-sm leading-relaxed text-foreground/70" style={{ borderColor: TEAL }}>{feature.caption}</p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
              <p className="mt-5 text-right text-xs text-muted-foreground">{t.nitrocrop.screenshotNote}</p>
            </div>

            <div className="mx-auto mt-14 max-w-6xl lg:mt-20">
              <div className="rounded-3xl p-7 lg:p-9" style={{ backgroundColor: NAVY }}>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${GREEN}30`, color: "#7ed89a" }}>
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold mb-5 text-white">{t.nitrocrop.benefitsHeading}</h3>
                <ul className="space-y-4">
                  {t.nitrocrop.benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/75">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#7ed89a" }} aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>


        {/* ─── TRACTOR BANNER ─── */}
        <section className="relative min-h-[420px] lg:h-[620px] overflow-hidden flex items-center">
          <div className="absolute inset-0">
            <LazyImage src="/img-tractor-tablet.webp" alt="Trattorista che utilizza il software su tablet in campo" className="w-full h-full object-cover object-center" containerClassName="relative w-full h-full overflow-hidden" dark width={1280} height={853} placeholder={THUMBNAILS["img-tractor-tablet"]} data-testid="img-tractor-banner" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/75 to-white/90 lg:bg-gradient-to-r lg:from-white/95 lg:via-white/70 lg:to-transparent" />
          </div>
          <div className="container relative z-10 mx-auto px-6 lg:px-12 py-16 lg:py-0">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-xl">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-5 border" style={{ backgroundColor: `${GREEN}18`, borderColor: `${GREEN}40`, color: GREEN }}>
                <Tractor className="w-4 h-4" />
                <span>{t.tractorBanner.badge}</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-4xl lg:text-6xl font-bold leading-tight mb-5" style={{ color: NAVY }}>
                {t.tractorBanner.h2Line1}<br />
                <span style={{ color: GREEN }}>{t.tractorBanner.h2Line2}<br />{t.tractorBanner.h2Line3}</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-lg mb-8 leading-relaxed" style={{ color: `${NAVY}bb` }}>
                {t.tractorBanner.p}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                {["Topcon", "Trimble", "GeoTIFF", "SHP"].map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs font-mono font-semibold rounded-full border" style={{ backgroundColor: `${GREEN}12`, borderColor: `${GREEN}40`, color: GREEN }}>
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── FEATURES + SCREENSHOTS ─── */}
        <section className="py-16 lg:py-24 bg-muted border-y border-border">
          <div className="container mx-auto px-5 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
                <motion.h2 variants={fadeUp} className="text-3xl lg:text-5xl font-bold mb-4" style={{ color: NAVY }}>
                  {t.features.h2Line1}<br />{t.features.h2Line2}
                </motion.h2>
                <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8">{t.features.p}</motion.p>
                <motion.div variants={staggerContainer} className="space-y-5">
                  {t.features.list.map((f, i) => (
                    <motion.div key={i} variants={fadeUp} className="flex gap-4">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${GREEN}18`, border: `1.5px solid ${GREEN}40` }}>
                        <CheckCircle2 className="w-5 h-5" style={{ color: GREEN }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-0.5" style={{ color: NAVY }}>{f.title}</h3>
                        <p className="text-muted-foreground text-sm">{f.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
                {/* Screenshot tabs */}
                <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide flex-nowrap lg:flex-wrap">
                  {t.features.tabs.map((label, i) => {
                    const colors = [TEAL, GREEN, RED_, BLUE, "#0ea5e9"];
                    const c = colors[i];
                    return (
                      <button key={i} onClick={() => setActiveScreenshot(i)} className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all border" style={activeScreenshot === i ? { backgroundColor: c, color: "white", borderColor: c } : { backgroundColor: "transparent", color: c, borderColor: `${c}60` }} data-testid={`tab-screenshot-${i}`}>
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="absolute inset-0 rounded-3xl blur-2xl opacity-10 pointer-events-none" style={{ backgroundColor: GREEN, top: "2.5rem" }} />
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl">
                  {FEATURE_TAB_IMGS[lang].map((img, i) => (
                    <div key={`${lang}-${i}`} className="relative" style={{ display: activeScreenshot === i ? "block" : "none" }}>
                      <LazyImage src={img.src} alt={t.features.tabs[i]} className="w-full h-auto block" containerClassName="relative" width={img.width} height={img.height} placeholder={img.placeholder} data-testid={`screenshot-${i}`} />
                      {/* Hide side panel text in VRT maps screens (IT only) */}
                      {lang === "it" && (i === 0 || i === 1) && (
                        <div className="absolute bg-white" style={{ top: 0, right: 0, width: "37%", height: "100%" }} />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* ─── SMARTPHONE ─── */}
        <section className="relative overflow-hidden">
          <div className="grid lg:grid-cols-2 min-h-[540px]">
            <div className="relative h-[320px] lg:h-auto overflow-hidden">
              <LazyImage src="/img-tractor-app-botte.webp" alt="Agricoltore in cabina di trattore con l'app su tablet" className="w-full h-full object-cover object-center" containerClassName="relative w-full h-full" width={1408} height={768} placeholder={THUMBNAILS["img-tractor-app-botte"]} data-testid="img-tractor-app-botte" />
              <div className="absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(to right, transparent, white)" }} />
              <div className="absolute inset-0 lg:hidden" style={{ background: "linear-gradient(to top, white 30%, transparent)" }} />
            </div>
            <div className="bg-white flex items-center px-6 lg:px-16 py-10 lg:py-16">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-lg">
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-5 border" style={{ backgroundColor: `${TEAL}12`, borderColor: `${TEAL}40`, color: TEAL }}>
                  <Smartphone className="w-4 h-4" />
                  <span>{t.smartphone.badge}</span>
                </motion.div>
                <motion.h2 variants={fadeUp} className="text-3xl lg:text-5xl font-bold leading-tight mb-5" style={{ color: NAVY }}>
                  {t.smartphone.h2Line1}<br />
                  <span style={{ color: GREEN }}>{t.smartphone.h2Line2}</span>
                </motion.h2>
                <motion.p variants={fadeUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">{t.smartphone.p}</motion.p>
                <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Satellite,   color: BLUE  },
                    { icon: Radio,       color: TEAL  },
                    { icon: Thermometer, color: GREEN },
                    { icon: Droplets,    color: BLUE  },
                  ].map(({ icon: Icon, color }, i) => (
                    <motion.div key={i} variants={fadeUp} className="flex items-center gap-3 p-3 rounded-xl bg-muted border border-border">
                      <Icon className="w-5 h-5 shrink-0" style={{ color }} />
                      <span className="text-sm font-medium" style={{ color: NAVY }}>{t.smartphone.features[i]}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── MACHINERY, CONNECTIONS & FARM ACTIVITIES ─── */}
        <section id="macchine" className="relative overflow-hidden border-y border-border bg-[#f3faf5] py-16 lg:py-24">
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full opacity-30 blur-3xl" style={{ backgroundColor: `${GREEN}30` }} />
          <div className="container relative mx-auto px-5 lg:px-12">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={staggerContainer}>
                <motion.div variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium" style={{ backgroundColor: `${GREEN}12`, borderColor: `${GREEN}35`, color: GREEN }}>
                  <Tractor className="h-4 w-4" />
                  <span>{t.machinery.badge}</span>
                </motion.div>
                <motion.h2 variants={fadeUp} className="mb-5 text-3xl font-bold leading-tight lg:text-5xl" style={{ color: NAVY }}>
                  {t.machinery.h2Line1}<br />
                  <span style={{ color: GREEN }}>{t.machinery.h2Line2}</span>
                </motion.h2>
                <motion.p variants={fadeUp} className="mb-8 text-lg leading-relaxed text-muted-foreground">{t.machinery.p}</motion.p>

                <motion.div variants={staggerContainer} className="space-y-4">
                  {t.machinery.features.map((feature, i) => {
                    const Icon = [Tractor, Cloud, FileBarChart2][i];
                    return (
                      <motion.div key={feature.title} variants={fadeUp} className="flex gap-4 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${[GREEN, TEAL, BLUE][i]}15` }}>
                          <Icon className="h-5 w-5" style={{ color: [GREEN, TEAL, BLUE][i] }} />
                        </div>
                        <div>
                          <h3 className="mb-1 font-semibold" style={{ color: NAVY }}>{feature.title}</h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                <motion.div variants={fadeUp} className="mt-6 rounded-2xl border border-white/80 bg-white/70 p-4">
                  <p className="mb-3 text-sm font-semibold" style={{ color: NAVY }}>{t.machinery.activityTitle}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {t.machinery.activityStatuses.map((status, i) => (
                      <div key={status} className="flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 py-2 text-center text-xs font-medium sm:text-sm" style={{ backgroundColor: `${[BLUE, AMBER, GREEN][i]}12`, color: [BLUE, "#b7791f", GREEN][i] }}>
                        {i === 2 ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <Radio className="h-4 w-4 shrink-0" />}
                        <span>{status}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              <motion.figure initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }} className="relative">
                <div className="absolute -inset-5 rounded-[2rem] opacity-20 blur-2xl" style={{ backgroundColor: GREEN }} />
                <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-3 shadow-xl sm:p-5">
                  <LazyImage
                    src="/farm-machinery-activities.webp"
                    alt={t.machinery.imageAlt}
                    className="block h-auto w-full"
                    containerClassName="relative"
                    width={1800}
                    height={1657}
                    placeholder={THUMBNAILS["farm-machinery-activities"]}
                    data-testid="img-farm-machinery-activities"
                  />
                </div>
                <figcaption className="relative mt-4 text-center text-sm text-muted-foreground">{t.machinery.imageCaption}</figcaption>
              </motion.figure>
            </div>
          </div>
        </section>

        {/* ─── IoT BANNER ─── */}
        <section className="relative h-[340px] lg:h-[420px] overflow-hidden flex items-center justify-center">
          <LazyImage src="/img-iot-connect.webp" alt="Rete IoT satellite drone sensori" className="w-full h-full object-cover object-center" containerClassName="absolute inset-0 overflow-hidden" dark width={1408} height={768} placeholder={THUMBNAILS["img-iot-connect"]} data-testid="img-iot-connect" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(15,30,20,0.65), rgba(15,30,20,0.85))" }} />
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative z-10 text-center px-6 max-w-3xl">
            <p className="text-sm font-mono tracking-widest uppercase mb-3" style={{ color: "#4ade80" }}>{t.iot.overline}</p>
            <h2 className="text-3xl lg:text-5xl font-bold text-white drop-shadow-lg">
              {t.iot.h2Line1}<br />
              <span style={{ color: "#4ade80" }}>{t.iot.h2Line2}</span>
            </h2>
          </motion.div>
        </section>

        {/* ─── REMOTE SENSING & DRONES ─── */}
        <section id="telerilevamento" className="py-12 lg:py-16 bg-white border-t border-border">
          <div className="container mx-auto px-5 lg:px-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6" style={{ color: NAVY }}>{t.remoteSensing.h2}</h2>
              <p className="text-lg text-muted-foreground">{t.remoteSensing.p}</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 lg:gap-8">
              {[
                { icon: Satellite, color: TEAL },
                { icon: Map,       color: BLUE },
                { icon: Cloud,     color: AMBER },
              ].map(({ icon: Icon, color }, i) => {
                const card = t.remoteSensing.cards[i];
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-8 rounded-3xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ backgroundColor: `${color}15` }}>
                      <Icon className="w-7 h-7" style={{ color }} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: NAVY }}>{card.title}</h3>
                    <p className="text-muted-foreground">{card.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── BLOG EDITORIAL STRIP ─── */}
        <section id="blog" aria-labelledby="blog-heading" className="scroll-mt-20 bg-white py-10 lg:py-14 border-t border-border">
          <div className="container mx-auto px-5 lg:px-12">
            <aside className="mx-auto max-w-4xl rounded-3xl border border-border bg-[#f7faf7] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide" style={{ backgroundColor: `${GREEN}10`, borderColor: `${GREEN}30`, color: GREEN }}>
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.blog.badge}</span>
                  </div>
                  <h2 id="blog-heading" className="mb-2 text-xl font-bold sm:text-2xl" style={{ color: NAVY }}>
                    {t.blog.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {t.blog.p}
                  </p>
                </div>
                <a
                  href="https://blog.taurusagsolution.com/auth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                  style={{ borderColor: GREEN, color: GREEN }}
                  data-testid="link-blog-cta"
                >
                  <span>{t.blog.cta}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* ─── CONTACT CTA ─── */}
        <section id="contact" className="py-16 lg:py-28 bg-white">
          <div className="container mx-auto px-5 lg:px-12">
            <div className="max-w-4xl mx-auto rounded-3xl lg:rounded-[2.5rem] p-8 lg:p-16 text-center relative overflow-hidden border" style={{ background: `linear-gradient(135deg, #0f1e14 0%, #1a3228 100%)`, borderColor: `${GREEN}40` }}>
              <div className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full blur-[80px] opacity-20 translate-x-1/3 -translate-y-1/3" style={{ backgroundColor: GREEN }} />
              <div className="relative z-10">
                <h2 className="text-2xl lg:text-5xl font-bold mb-4 lg:mb-6 text-white">{t.contact.h2}</h2>
                <p className="text-base lg:text-xl mb-6 lg:mb-8 max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>{t.contact.p}</p>
                <a
                  href="mailto:info@taurusagsolution.com"
                  className="inline-block text-xl font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
                  style={{ color: GREEN }}
                  data-testid="link-contact-email"
                >
                  info@taurusagsolution.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="bg-white border-t border-border py-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img src="/taurus-logo.webp" alt="Taurus Logo" className="h-8 w-auto opacity-70" width={1952} height={2166} />
              <span className="font-medium text-sm" style={{ color: NAVY }}>Taurus Agriculture Solution</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <a
                href="https://blog.taurusagsolution.com/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-primary transition-colors"
                data-testid="link-footer-blog"
              >
                {t.nav.blog} · blog.taurusagsolution.com
              </a>
              <span>&copy; {new Date().getFullYear()} Taurus Agriculture Solution. {t.footer.rights}</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
