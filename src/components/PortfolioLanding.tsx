"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import {
  CERTIFICATE,
  EDUCATION,
  EXPERIENCES,
  Locale,
  PROFILE,
  SELECTED_WORKS,
  SKILL_GROUPS,
} from "@/data/portfolio";

const UI_COPY = {
  id: {
    nav: {
      works: "Karya & Proyek",
      experience: "Pengalaman",
      capabilities: "Keahlian",
      background: "Pendidikan",
      contact: "Kontak",
    },
    hero: {
      basedIn: "Domisili",
      primaryStack: "Fokus Utama",
      degree: "Akademik",
      degreeVal: "S1 Sistem Informasi, Itenas",
      ctaPrimary: "Jelajahi Karya Pilihan",
      ctaCv: "Unduh CV (PDF)",
      copyEmail: "Salin Email",
      copied: "Email Tersalin",
      portraitCaption: "Aditia Muchlis — Bandung, ID",
    },
    works: {
      heading: "Karya & Sistem Pilihan",
      intro:
        "Rekam jejak proyek nyata yang pernah dibangun dan dipelihara—mulai dari sistem aplikasi bisnis berbasis Angular & CodeIgniter hingga CMS kustom dan situs korporasi.",
      selectPrompt: "Pilih entri untuk membaca rincian arsitektur",
      clientLabel: "Organisasi / Klien",
      roleLabel: "Peran",
      durationLabel: "Durasi",
      deliverableLabel: "Keluaran",
      highlightLabel: "Catatan Teknis & Kontribusi",
      stackLabel: "Teknologi yang Digunakan",
      visitLive: "Buka Situs Klien",
    },
    experience: {
      heading: "Riwayat Karier & Kontribusi",
      intro:
        "Perjalanan profesional lintas pengembangan produk in-house, agensi perangkat lunak, hingga pengerjaan proyek mandiri untuk klien bisnis.",
      filterAll: "Semua Peran",
    },
    capabilities: {
      heading: "Kapabilitas Teknis",
      intro:
        "Perangkat teknologi yang digunakan dalam produksi, dikelompokkan berdasarkan lapisan sistem dan konteks penggunaannya.",
    },
    background: {
      heading: "Pendidikan & Sertifikasi",
      educationSub: "Fondasi Akademik",
      certSub: "Sertifikasi Terverifikasi",
      verifyCert: "Lihat Sertifikat Resmi di freeCodeCamp",
    },
    contact: {
      heading: "Mari Bicarakan Proyek atau Kebutuhan Tim Anda.",
      body: "Sedang mencari engineer untuk membangun antarmuka aplikasi web, merapikan sistem berbasis Angular/CodeIgniter/Next.js, atau kolaborasi pengembangan produk? Kirimkan pesan langsung melalui surel.",
      sendEmail: "Kirim Email Langsung",
      downloadCv: "Unduh Curriculum Vitae",
      socialHeading: "Jejaring & Profil",
      colophon: "Dibangun statis dengan Next.js. Dirancang dengan pendekatan tipografi editorial.",
    },
  },
  en: {
    nav: {
      works: "Selected Work",
      experience: "Experience",
      capabilities: "Capabilities",
      background: "Education",
      contact: "Contact",
    },
    hero: {
      basedIn: "Location",
      primaryStack: "Core Stack",
      degree: "Education",
      degreeVal: "B.Sc. Information Systems, Itenas",
      ctaPrimary: "Explore Selected Work",
      ctaCv: "Download CV (PDF)",
      copyEmail: "Copy Email",
      copied: "Email Copied",
      portraitCaption: "Aditia Muchlis — Bandung, ID",
    },
    works: {
      heading: "Selected Works & Systems",
      intro:
        "Production systems, client platforms, and tools engineered across enterprise software divisions, agencies, and independent engagements.",
      selectPrompt: "Select an entry to inspect architectural details",
      clientLabel: "Client / Organization",
      roleLabel: "Role",
      durationLabel: "Engagement",
      deliverableLabel: "Deliverable",
      highlightLabel: "Engineering Focus & Contribution",
      stackLabel: "Implementation Stack",
      visitLive: "Visit Client Site",
    },
    experience: {
      heading: "Career Trajectory",
      intro:
        "Chronological engineering experience spanning two-year product development tenures, full-stack CMS delivery, and independent B2B web releases.",
      filterAll: "All Roles",
    },
    capabilities: {
      heading: "Technical Capabilities",
      intro:
        "Production-tested languages and frameworks organized by architectural layer and practical project context.",
    },
    background: {
      heading: "Academic Foundation & Credentials",
      educationSub: "Academic History",
      certSub: "Verified Certification",
      verifyCert: "Verify Certificate on freeCodeCamp",
    },
    contact: {
      heading: "Let’s Discuss Your Web System or Engineering Team.",
      body: "Looking for a web developer to build structured frontend interfaces, maintain Angular or CodeIgniter applications, or ship modern Next.js web platforms? Reach out directly via email.",
      sendEmail: "Send Direct Email",
      downloadCv: "Download Curriculum Vitae",
      socialHeading: "Profiles & Channels",
      colophon: "Statically exported with Next.js. Set in Newsreader & Plus Jakarta Sans.",
    },
  },
} as const;

export function PortfolioLanding() {
  const [locale, setLocale] = useState<Locale>("id");
  const [isDark, setIsDark] = useState(false);
  const [activeWorkId, setActiveWorkId] = useState<string>(SELECTED_WORKS[0].id);
  const [activeStackFilter, setActiveStackFilter] = useState<string>("ALL");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const savedLocale = localStorage.getItem("am-locale");
    if (savedLocale === "id" || savedLocale === "en") {
      setLocale(savedLocale);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("am-theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  const switchLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    try {
      localStorage.setItem("am-locale", nextLocale);
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const t = UI_COPY[locale];
  const activeWork =
    SELECTED_WORKS.find((item) => item.id === activeWorkId) ?? SELECTED_WORKS[0];

  const stackFilters = ["ALL", "Angular", "CodeIgniter", "JavaScript", "HTML5"];
  const filteredExperiences =
    activeStackFilter === "ALL"
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) =>
          exp.stack.some(
            (tech) => tech.toLowerCase() === activeStackFilter.toLowerCase()
          )
        );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-200">
      {/* Top Architectural Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 focus:outline-none"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border-strong)] bg-[var(--fg)] font-mono-tech text-xs font-medium text-[var(--bg)]">
              AM
            </span>
            <span className="text-sm font-semibold tracking-tight text-[var(--fg)]">
              {PROFILE.name}
            </span>
            <span className="hidden text-xs text-[var(--fg-muted)] sm:inline">
              / {PROFILE.location}
            </span>
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#works"
              className="text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
            >
              {t.nav.works}
            </a>
            <a
              href="#experience"
              className="text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
            >
              {t.nav.experience}
            </a>
            <a
              href="#capabilities"
              className="text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
            >
              {t.nav.capabilities}
            </a>
            <a
              href="#background"
              className="text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
            >
              {t.nav.background}
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-[var(--fg)] underline decoration-[var(--accent)] decoration-2 underline-offset-4"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Controls: Language + Theme + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5 text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => switchLocale("id")}
                aria-pressed={locale === "id"}
                className={`cursor-pointer px-2 py-1 transition-colors ${
                  locale === "id"
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => switchLocale("en")}
                aria-pressed={locale === "en"}
                className={`cursor-pointer px-2 py-1 transition-colors ${
                  locale === "en"
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col space-y-3 text-sm">
              <li>
                <a
                  href="#works"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1 font-medium text-[var(--fg)]"
                >
                  {t.nav.works}
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1 font-medium text-[var(--fg)]"
                >
                  {t.nav.experience}
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1 font-medium text-[var(--fg)]"
                >
                  {t.nav.capabilities}
                </a>
              </li>
              <li>
                <a
                  href="#background"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1 font-medium text-[var(--fg)]"
                >
                  {t.nav.background}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1 font-semibold text-[var(--accent)]"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ================= HERO SECTION ================= */}
        <section className="animate-reveal border-b border-[var(--border)] py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Editorial Thesis & Actions */}
            <div className="lg:col-span-8">
              <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--fg-secondary)]">
                <span className="font-medium text-[var(--accent)]">
                  {PROFILE.roleTitle[locale]}
                </span>
                <span aria-hidden="true" className="text-[var(--border)]">
                  /
                </span>
                <span>{PROFILE.availability[locale]}</span>
              </div>

              <h1 className="font-display text-3xl leading-[1.16] font-normal tracking-tight text-[var(--fg)] sm:text-5xl lg:text-[3.35rem]">
                {PROFILE.headline[locale]}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
                {PROFILE.leadParagraph[locale]}
              </p>

              {/* Action Bar */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#works"
                  className="inline-flex items-center justify-center bg-[var(--fg)] px-5 py-3 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  {t.hero.ctaPrimary}
                </a>

                <a
                  href={PROFILE.cvPath}
                  download="Aditia-Muchlis-Curriculum-Vitae.pdf"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <Download className="h-4 w-4" />
                  {t.hero.ctaCv}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--signal)]" />
                      <span className="font-medium text-[var(--fg)]">
                        {t.hero.copied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{t.hero.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Architectural Metadata Strip */}
              <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[var(--fg-muted)]">
                    {t.hero.basedIn}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--fg)]">
                    {PROFILE.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--fg-muted)]">
                    {t.hero.primaryStack}
                  </dt>
                  <dd className="mt-1 font-mono-tech text-xs text-[var(--fg)]">
                    Angular, CodeIgniter, JS/TS, MySQL
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--fg-muted)]">
                    {t.hero.degree}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--fg)]">
                    {t.hero.degreeVal}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Framed Editorial Portrait Column */}
            <div className="max-w-sm lg:col-span-4 lg:max-w-none lg:pl-4">
              <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] p-3">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img
                    src={PROFILE.portraitPath}
                    alt={
                      locale === "id"
                        ? "Potret Aditia Muchlis"
                        : "Portrait of Aditia Muchlis"
                    }
                    className="h-full w-full object-cover object-top contrast-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs text-[var(--fg-muted)]">
                  <span>{t.hero.portraitCaption}</span>
                  <span className="font-mono-tech">S1-SI &apos;21</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SELECTED WORKS INDEX & DOSSIER ================= */}
        <section
          id="works"
          className="scroll-mt-16 border-b border-[var(--border)] py-16 sm:py-20"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-normal tracking-tight text-[var(--fg)] sm:text-4xl">
              {t.works.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--fg-secondary)]">
              {t.works.intro}
            </p>
          </div>

          {/* Signature Interactive Index + Specification Dossier */}
          <div className="mt-10 grid grid-cols-1 border-t border-[var(--border)] lg:grid-cols-12">
            {/* Left Index List (Chronological/Sequential 01-05) */}
            <div
              role="tablist"
              aria-label={t.works.selectPrompt}
              className="divide-y divide-[var(--border)] border-b border-[var(--border)] lg:col-span-5 lg:border-r lg:border-b-0"
            >
              {SELECTED_WORKS.map((work) => {
                const isSelected = work.id === activeWork.id;
                return (
                  <button
                    key={work.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`work-panel-${work.id}`}
                    id={`work-tab-${work.id}`}
                    onClick={() => setActiveWorkId(work.id)}
                    className={`group flex w-full cursor-pointer items-start gap-4 px-4 py-5 text-left transition-colors sm:px-5 ${
                      isSelected
                        ? "bg-[var(--bg-elevated)]"
                        : "hover:bg-[var(--bg-subtle)]/60"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono-tech text-xs ${
                        isSelected
                          ? "font-medium text-[var(--accent)]"
                          : "text-[var(--fg-muted)]"
                      }`}
                    >
                      {work.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-base font-semibold tracking-tight ${
                            isSelected
                              ? "text-[var(--fg)]"
                              : "text-[var(--fg-secondary)] group-hover:text-[var(--fg)]"
                          }`}
                        >
                          {work.title}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--fg-muted)]">
                        {work.client}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 transition-transform ${
                        isSelected
                          ? "bg-[var(--accent)]"
                          : "bg-transparent group-hover:bg-[var(--border)]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Architectural Dossier Panel */}
            <div
              role="tabpanel"
              id={`work-panel-${activeWork.id}`}
              aria-labelledby={`work-tab-${activeWork.id}`}
              className="bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7 lg:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border)] pb-5">
                <div>
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    {activeWork.index} / {activeWork.domain[locale]}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-normal text-[var(--fg)] sm:text-3xl">
                    {activeWork.title}
                  </h3>
                </div>

                {activeWork.liveUrl && (
                  <a
                    href={activeWork.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
                  >
                    <span>{activeWork.liveLabel ?? t.works.visitLive}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Structured Specs Grid */}
              <dl className="grid grid-cols-2 gap-4 border-b border-[var(--border)] py-5 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[var(--fg-muted)]">
                    {t.works.clientLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--fg)]">
                    {activeWork.client}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--fg-muted)]">
                    {t.works.roleLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--fg)]">
                    {activeWork.role[locale]}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-[var(--fg-muted)]">
                    {t.works.deliverableLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--fg)]">
                    {activeWork.deliverableType[locale]} (
                    {activeWork.yearOrDuration[locale].trim()})
                  </dd>
                </div>
              </dl>

              {/* Narrative & Engineering Highlight */}
              <div className="mt-6 space-y-5">
                <p className="text-base leading-relaxed text-[var(--fg-secondary)]">
                  {activeWork.summary[locale]}
                </p>

                <div className="border-l-2 border-[var(--accent)] bg-[var(--bg)] px-4 py-3.5">
                  <p className="text-xs font-semibold text-[var(--fg)]">
                    {t.works.highlightLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {activeWork.engineeringHighlight[locale]}
                  </p>
                </div>
              </div>

              {/* Implementation Stack */}
              <div className="mt-7 pt-2">
                <p className="text-xs text-[var(--fg-muted)]">
                  {t.works.stackLabel}
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeWork.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-xs text-[var(--fg)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE LEDGER ================= */}
        <section
          id="experience"
          className="scroll-mt-16 border-b border-[var(--border)] py-16 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-normal tracking-tight text-[var(--fg)] sm:text-4xl">
                {t.experience.heading}
              </h2>
              <p className="mt-3 text-base text-[var(--fg-secondary)]">
                {t.experience.intro}
              </p>
            </div>

            {/* Interactive Stack Filter */}
            <div
              role="group"
              aria-label="Filter experience by technology"
              className="flex flex-wrap gap-1.5"
            >
              {stackFilters.map((filter) => {
                const active = activeStackFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveStackFilter(filter)}
                    aria-pressed={active}
                    className={`cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                        : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {filter === "ALL" ? t.experience.filterAll : filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {filteredExperiences.map((exp) => (
              <article
                key={exp.id}
                className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
              >
                {/* Left Metadata Column */}
                <div className="lg:col-span-4">
                  <p className="text-base font-semibold text-[var(--fg)]">
                    {exp.organization}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                    <span className="font-mono-tech">{exp.duration[locale]}</span>
                    <span aria-hidden="true">/</span>
                    <span>{exp.engagement[locale]}</span>
                  </div>
                </div>

                {/* Right Role & Description Column */}
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                      {exp.role[locale]}
                    </h3>
                    {exp.keyLink && (
                      <a
                        href={exp.keyLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] underline underline-offset-4"
                      >
                        {exp.keyLink.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                    {exp.description[locale]}
                  </p>

                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {exp.stack.map((item) => (
                      <li
                        key={item}
                        className="bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-xs text-[var(--fg-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= TECHNICAL CAPABILITIES MATRIX ================= */}
        <section
          id="capabilities"
          className="scroll-mt-16 border-b border-[var(--border)] py-16 sm:py-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-normal tracking-tight text-[var(--fg)] sm:text-4xl">
                {t.capabilities.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                {t.capabilities.intro}
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] lg:col-span-8">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category.en} className="py-6 first:pt-5">
                  <h3 className="text-sm font-semibold text-[var(--accent)]">
                    {group.category[locale]}
                  </h3>
                  <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="border-l border-[var(--border)] pl-3.5"
                      >
                        <dt className="font-mono-tech text-sm font-medium text-[var(--fg)]">
                          {skill.name}
                        </dt>
                        <dd className="mt-0.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                          {skill.context[locale]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EDUCATION & VERIFIED CREDENTIALS ================= */}
        <section
          id="background"
          className="scroll-mt-16 border-b border-[var(--border)] py-16 sm:py-20"
        >
          <h2 className="font-display text-2xl font-normal tracking-tight text-[var(--fg)] sm:text-4xl">
            {t.background.heading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Academic History */}
            <div className="lg:col-span-7">
              <h3 className="border-b border-[var(--border)] pb-2.5 text-sm font-semibold text-[var(--fg)]">
                {t.background.educationSub}
              </h3>
              <div className="divide-y divide-[var(--border)]">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.period}
                    className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-start"
                  >
                    <div>
                      <p className="text-base font-semibold text-[var(--fg)]">
                        {edu.degree[locale]}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--fg-secondary)]">
                        {edu.institution}
                      </p>
                      <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--fg-muted)]">
                        {edu.note[locale]}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-tech text-xs text-[var(--fg-muted)]">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Certification Box */}
            <div className="lg:col-span-5">
              <h3 className="border-b border-[var(--border)] pb-2.5 text-sm font-semibold text-[var(--fg)]">
                {t.background.certSub}
              </h3>
              <div className="mt-5 border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    {CERTIFICATE.issuer}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--signal)]">
                    Verified
                  </span>
                </div>
                <p className="mt-2 font-display text-xl text-[var(--fg)]">
                  {CERTIFICATE.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {CERTIFICATE.description[locale]}
                </p>
                <a
                  href={CERTIFICATE.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--fg)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent)]"
                >
                  <span>{t.background.verifyCert}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT & COLOPHON ================= */}
        <footer id="contact" className="scroll-mt-16 py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl leading-tight font-normal tracking-tight text-[var(--fg)] sm:text-5xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--fg-secondary)]">
                {t.contact.body}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center bg-[var(--fg)] px-5 py-3 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  {t.contact.sendEmail} — {PROFILE.email}
                </a>
                <a
                  href={PROFILE.cvPath}
                  download="Aditia-Muchlis-Curriculum-Vitae.pdf"
                  className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
                >
                  <Download className="h-4 w-4" />
                  {t.contact.downloadCv}
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[var(--border)] lg:pl-8">
              <p className="text-xs font-semibold text-[var(--fg-muted)]">
                {t.contact.socialHeading}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {PROFILE.socials.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
                    >
                      <span className="font-medium text-[var(--fg)]">
                        {soc.label}
                      </span>
                      <span className="font-mono-tech text-xs text-[var(--fg-muted)] group-hover:text-[var(--accent)]">
                        {soc.handle}
                      </span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {PROFILE.name}. Bandung,
              Indonesia.
            </p>
            <p>{t.contact.colophon}</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
