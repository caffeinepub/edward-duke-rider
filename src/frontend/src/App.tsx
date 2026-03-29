import { Facebook, Instagram, Menu, X, Youtube } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  useBikeSpecs,
  useRiderProfile,
  useRiderStats,
} from "./hooks/useQueries";

// ---- Animated counter ----
function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ---- Speed Lines ----
function SpeedLines() {
  const lines = [
    { top: "28%", width: "40vw", delay: "0s", duration: "1.4s" },
    { top: "35%", width: "55vw", delay: "0.3s", duration: "1.1s" },
    { top: "42%", width: "30vw", delay: "0.6s", duration: "1.6s" },
    { top: "50%", width: "65vw", delay: "0.1s", duration: "1.2s" },
    { top: "58%", width: "45vw", delay: "0.8s", duration: "1.5s" },
    { top: "65%", width: "35vw", delay: "0.4s", duration: "1.3s" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {lines.map((l) => (
        <div
          key={l.top}
          className="speed-line"
          style={{
            top: l.top,
            width: l.width,
            animationDelay: l.delay,
            animationDuration: l.duration,
          }}
        />
      ))}
    </div>
  );
}

// ---- Parallax hero bg ----
function ParallaxHero({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{
          backgroundImage:
            "url('/assets/generated/duke-hero-sunset.dim_1400x800.jpg')",
          y,
        }}
      />
      {children}
    </div>
  );
}

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#rider", label: "Rider" },
  { href: "#machine", label: "Machine" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const galleryItems = [
  {
    src: "/assets/generated/duke-mountain-action.dim_800x600.jpg",
    title: "MOUNTAIN CONQUEST",
    sub: "Western Ghats Pass",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/assets/generated/duke-city-night.dim_800x600.jpg",
    title: "CITY HUNTER",
    sub: "Downtown After Dark",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/assets/generated/duke-silhouette-sunset.dim_800x600.jpg",
    title: "GOLDEN HOUR",
    sub: "NH 44, Sunset Chase",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/assets/generated/duke-engine-detail.dim_800x600.jpg",
    title: "PURE ENGINEERING",
    sub: "373cc Heart of Orange",
    span: "col-span-1 row-span-1",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: profile } = useRiderProfile();
  const { data: specs } = useBikeSpecs();
  const { data: stats } = useRiderStats();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── NAV ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[oklch(0.07_0.01_20/0.96)] backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
        data-ocid="nav.panel"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-0">
            <span className="font-display text-3xl tracking-[0.12em] text-foreground">
              EDW
            </span>
            <span
              className="font-display text-3xl tracking-[0.12em] text-primary animate-pulse-glow"
              style={{ textShadow: "0 0 20px oklch(0.68 0.22 42 / 0.7)" }}
            >
              ▸
            </span>
            <span className="font-display text-3xl tracking-[0.12em] text-foreground">
              RD
            </span>
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            data-ocid="nav.link"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-heading text-[11px] tracking-[0.25em] uppercase text-foreground/60 hover:text-primary transition-colors duration-200 font-semibold"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 text-[11px] tracking-[0.2em] font-heading font-bold uppercase hover:shadow-orange-glow transition-all duration-300"
            data-ocid="nav.primary_button"
          >
            RIDE WITH ME
          </a>

          <button
            type="button"
            className="md:hidden text-foreground/80 hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-card border-b border-border"
            >
              <nav className="flex flex-col px-6 py-6 gap-5">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-heading text-xs tracking-[0.25em] uppercase text-foreground/60 hover:text-primary transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ══════════════════════════════════════════
           SECTION 1: HERO
      ══════════════════════════════════════════ */}
      <section id="home">
        <ParallaxHero>
          {/* Heavy overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.05_0.01_20/0.95)] via-[oklch(0.05_0.01_20/0.7)] to-[oklch(0.05_0.01_20/0.3)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.05_0.01_20)] via-transparent to-[oklch(0.05_0.01_20/0.4)]" />

          {/* Speed lines from left */}
          <SpeedLines />

          {/* Content */}
          <div className="relative z-20 max-w-7xl mx-auto px-6 pt-28 pb-24 w-full">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading text-[11px] tracking-[0.4em] uppercase text-primary font-semibold mb-6"
            >
              KTM DUKE 390 &nbsp;·&nbsp; #READYTORACE &nbsp;·&nbsp; EST. 2019
            </motion.p>

            {/* Giant EDWORD letters */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display leading-none tracking-[0.06em] text-foreground"
                style={{ fontSize: "clamp(72px, 18vw, 220px)" }}
              >
                EDWORD
              </motion.h1>
            </div>

            {/* Subtitle line */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex items-center gap-4 mt-2 mb-8"
            >
              <div className="h-[1px] w-16 bg-primary" />
              <p className="font-heading text-sm md:text-base tracking-[0.25em] uppercase text-foreground/70 font-light">
                KTM DUKE 390 &nbsp;2014&nbsp; BORN TO RIDE
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#rider"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-heading font-bold text-xs tracking-[0.25em] uppercase hover:shadow-orange-glow transition-all duration-300"
                data-ocid="hero.primary_button"
              >
                MEET THE RIDER
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-3 border border-foreground/30 text-foreground/70 px-8 py-4 font-heading text-xs tracking-[0.25em] uppercase hover:border-primary hover:text-primary transition-all duration-300"
                data-ocid="hero.secondary_button"
              >
                VIEW GALLERY
              </a>
            </motion.div>
          </div>

          {/* Orange glowing bar at bottom */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
              className="h-[3px] bg-primary origin-left"
              style={{
                boxShadow:
                  "0 0 30px oklch(0.68 0.22 42 / 0.8), 0 0 60px oklch(0.68 0.22 42 / 0.4)",
              }}
            />
          </div>
        </ParallaxHero>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 2: ABOUT / RIDER
      ══════════════════════════════════════════ */}
      <section id="rider" className="relative py-0 overflow-hidden">
        {/* Chapter number backdrop */}
        <div className="absolute top-1/2 right-8 -translate-y-1/2 font-display text-[20vw] leading-none text-foreground/[0.025] pointer-events-none select-none z-0">
          01
        </div>

        <div className="relative z-10 grid md:grid-cols-[45fr_55fr] min-h-[600px]">
          {/* Left: portrait image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden"
            style={{ minHeight: "500px" }}
          >
            <img
              src="/assets/generated/edword-rider-portrait.dim_900x1100.jpg"
              alt="Edword the rider"
              className="w-full h-full object-cover object-center"
              style={{ minHeight: "500px" }}
            />
            {/* Right-side gradient to blend */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-50" />

            {/* Name overlay on image */}
            <div className="absolute bottom-0 left-0 p-8">
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary font-semibold mb-1">
                CHAPTER 01
              </p>
              <p className="font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/50">
                THE RIDER
              </p>
            </div>
          </motion.div>

          {/* Right: info */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center px-10 md:px-16 py-20 bg-card"
          >
            <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary font-semibold mb-4">
              EDWORD &nbsp;·&nbsp; KTM DUKE 390
            </p>
            <h2
              className="font-display leading-none text-foreground mb-8"
              style={{ fontSize: "clamp(48px, 7vw, 96px)" }}
            >
              EDWARD
            </h2>
            <p className="font-heading text-sm leading-7 text-foreground/60 font-light tracking-wide max-w-md mb-10">
              {profile?.bio ??
                "Born with grease on his hands and fire in his veins. Edward rides the KTM Duke 390 not just as transport — but as a way of life. From mountain hairpins to midnight highways, every road is a canvas and the Duke is his brush."}
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-0 border border-border">
              {[
                { value: "5+", label: "Years Riding" },
                { value: "87", label: "Total Rides" },
                { value: "14,850", label: "Kilometres" },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={`p-6 flex flex-col items-center text-center ${
                    i < 2 ? "border-r border-border" : ""
                  }`}
                  data-ocid={`rider.item.${i + 1}`}
                >
                  <p
                    className="font-display text-3xl md:text-4xl text-primary leading-none mb-2"
                    style={{ textShadow: "0 0 20px oklch(0.68 0.22 42 / 0.5)" }}
                  >
                    {s.value}
                  </p>
                  <p className="font-heading text-[9px] tracking-[0.3em] uppercase text-foreground/40">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 3: THE MACHINE
      ══════════════════════════════════════════ */}
      <section
        id="machine"
        className="relative min-h-[500px] flex items-center overflow-hidden"
      >
        {/* Full-bleed engine background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/duke-engine-detail.dim_800x600.jpg')",
          }}
        />
        {/* Heavy dark overlay */}
        <div className="absolute inset-0 bg-[oklch(0.05_0.01_20/0.88)]" />
        {/* Orange gradient accent from left */}
        <div
          className="absolute inset-y-0 left-0 w-1 bg-primary"
          style={{ boxShadow: "0 0 40px oklch(0.68 0.22 42 / 0.8)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: title */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary font-semibold mb-4">
                CHAPTER 02
              </p>
              <h2
                className="font-display leading-none text-foreground mb-6"
                style={{ fontSize: "clamp(52px, 8vw, 110px)" }}
              >
                THE
                <br />
                <span
                  className="text-primary"
                  style={{ textShadow: "0 0 40px oklch(0.68 0.22 42 / 0.6)" }}
                >
                  MACHINE
                </span>
              </h2>
              <p className="font-heading text-sm text-foreground/50 font-light tracking-wide leading-7 max-w-sm">
                Precision-engineered for those who demand more. The KTM Duke 390
                — an apex predator on any road.
              </p>
            </motion.div>

            {/* Right: specs table */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border border-border/50 bg-[oklch(0.07_0.01_20/0.7)] backdrop-blur-sm"
              data-ocid="machine.panel"
            >
              {[
                { label: "MODEL", value: specs?.model ?? "KTM Duke 390" },
                {
                  label: "ENGINE",
                  value: specs?.engine ?? "373cc Single-Cylinder",
                },
                { label: "POWER", value: specs?.power ?? "44 HP @ 9,000 RPM" },
                { label: "TOP SPEED", value: `${specs?.topSpeed ?? 167} km/h` },
                { label: "YEAR", value: `${specs?.year ?? 2023}` },
                { label: "CATEGORY", value: "Naked Streetfighter" },
              ].map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between px-7 py-5 ${
                    i < 5 ? "border-b border-border/30" : ""
                  } group hover:bg-primary/5 transition-colors duration-200`}
                  data-ocid={`machine.row.${i + 1}`}
                >
                  <span className="font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/40">
                    {row.label}
                  </span>
                  <span
                    className="font-heading font-semibold text-sm tracking-wide text-primary group-hover:text-foreground transition-colors"
                    style={{ textShadow: "0 0 15px oklch(0.68 0.22 42 / 0.3)" }}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 4: STATS TICKER
      ══════════════════════════════════════════ */}
      <section className="py-20 bg-primary relative overflow-hidden">
        {/* Subtle texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, oklch(0.06 0.01 20) 0px, transparent 1px, transparent 80px)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-primary-foreground/20">
            {[
              {
                value: Number(stats?.totalKm ?? 14850),
                suffix: " km",
                label: "TOTAL DISTANCE",
              },
              {
                value: Number(stats?.maxSpeed ?? 148),
                suffix: " km/h",
                label: "RECORD SPEED",
              },
              { value: 87, suffix: "", label: "TOTAL RIDES" },
              { value: 5, suffix: " yrs", label: "YEARS RIDING" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center py-6 px-4"
                data-ocid={`stats.item.${i + 1}`}
              >
                <p className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-none">
                  <CountUp target={s.value} suffix={s.suffix} />
                </p>
                <p className="font-heading text-[9px] tracking-[0.3em] uppercase text-primary-foreground/60 mt-3">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 5: GALLERY
      ══════════════════════════════════════════ */}
      <section id="gallery" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary font-semibold mb-3">
                CHAPTER 03
              </p>
              <h2
                className="font-display leading-none text-foreground"
                style={{ fontSize: "clamp(40px, 7vw, 90px)" }}
              >
                THE RIDES
              </h2>
            </div>
            <div className="hidden md:block h-[1px] flex-1 mx-8 bg-border" />
            <p className="hidden md:block font-heading text-[10px] tracking-[0.3em] uppercase text-foreground/30">
              04 FRAMES
            </p>
          </motion.div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative overflow-hidden group cursor-pointer gallery-card ${
                  i === 0 ? "row-span-2" : ""
                }`}
                style={{ aspectRatio: i === 0 ? "3/4" : "4/3" }}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Default dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.05_0.01_20/0.7)] via-transparent to-transparent" />

                {/* Hover: orange border slides in from bottom */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
                  style={{ boxShadow: "0 0 20px oklch(0.68 0.22 42 / 0.8)" }}
                />
                <div className="absolute inset-y-0 left-0 w-[3px] bg-primary origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 delay-100 ease-out" />

                {/* Title reveal from bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400 ease-out">
                  <p className="font-display text-lg md:text-xl tracking-[0.08em] text-foreground leading-tight">
                    {item.title}
                  </p>
                  <p className="font-heading text-[10px] tracking-[0.3em] uppercase text-primary mt-1">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 6: CONTACT
      ══════════════════════════════════════════ */}
      <section id="contact" className="relative py-28 overflow-hidden">
        {/* BG image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/duke-silhouette-sunset.dim_800x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-[oklch(0.05_0.01_20/0.92)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="font-heading text-[10px] tracking-[0.4em] uppercase text-primary font-semibold mb-4">
              CHAPTER 04 &nbsp;·&nbsp; GET IN TOUCH
            </p>
            <h2
              className="font-display leading-none text-foreground"
              style={{
                fontSize: "clamp(56px, 12vw, 140px)",
                textShadow: "0 0 60px oklch(0.68 0.22 42 / 0.2)",
              }}
            >
              LET'S RIDE
            </h2>
            <p className="font-heading text-sm font-light tracking-wide text-foreground/50 mt-5 max-w-sm mx-auto">
              Group rides, track days, gear talk — reach out and let's connect
              on two wheels.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="YOUR NAME"
              className="bg-[oklch(0.10_0.01_20/0.8)] border border-border text-foreground font-heading text-xs tracking-[0.2em] placeholder:text-foreground/25 px-6 py-4 focus:outline-none focus:border-primary transition-colors backdrop-blur-sm"
              data-ocid="contact.input"
            />
            <input
              type="email"
              placeholder="YOUR EMAIL"
              className="bg-[oklch(0.10_0.01_20/0.8)] border border-border text-foreground font-heading text-xs tracking-[0.2em] placeholder:text-foreground/25 px-6 py-4 focus:outline-none focus:border-primary transition-colors backdrop-blur-sm"
              data-ocid="contact.input"
            />
            <textarea
              rows={4}
              placeholder="YOUR MESSAGE"
              className="md:col-span-2 bg-[oklch(0.10_0.01_20/0.8)] border border-border text-foreground font-heading text-xs tracking-[0.2em] placeholder:text-foreground/25 px-6 py-4 focus:outline-none focus:border-primary transition-colors resize-none backdrop-blur-sm"
              data-ocid="contact.textarea"
            />
            <button
              type="submit"
              className="md:col-span-2 bg-primary text-primary-foreground font-heading font-bold text-xs tracking-[0.3em] uppercase px-8 py-5 hover:shadow-orange-glow transition-all duration-300"
              data-ocid="contact.submit_button"
            >
              SEND MESSAGE ▸
            </button>
          </motion.form>

          {/* Social */}
          <div className="flex items-center justify-center gap-5 mt-12">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Youtube, label: "YouTube" },
              { Icon: Facebook, label: "Facebook" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#contact"
                aria-label={label}
                className="p-3 border border-border/50 text-foreground/40 hover:border-primary hover:text-primary transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-0">
            <span className="font-display text-xl tracking-[0.12em] text-foreground">
              EDW
            </span>
            <span className="font-display text-xl tracking-[0.12em] text-primary">
              ▸
            </span>
            <span className="font-display text-xl tracking-[0.12em] text-foreground">
              RD
            </span>
          </a>

          <nav className="flex flex-wrap items-center gap-6">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-heading text-[10px] tracking-[0.25em] uppercase text-foreground/40 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <p className="text-foreground/30 font-heading text-[10px] tracking-[0.15em] uppercase">
            EDWARD &copy; {new Date().getFullYear()}
            &nbsp;&nbsp;&bull;&nbsp;&nbsp;
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Built with caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
