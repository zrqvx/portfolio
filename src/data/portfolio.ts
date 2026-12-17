export type Locale = "id" | "en";

export interface SelectedWork {
  id: string;
  index: string;
  title: string;
  client: string;
  domain: { id: string; en: string };
  role: { id: string; en: string };
  yearOrDuration: { id: string; en: string };
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  summary: { id: string; en: string };
  engineeringHighlight: { id: string; en: string };
  deliverableType: { id: string; en: string };
}

export interface ExperienceItem {
  id: string;
  role: { id: string; en: string };
  organization: string;
  duration: { id: string; en: string };
  engagement: { id: string; en: string };
  stack: string[];
  description: { id: string; en: string };
  keyLink?: { label: string; url: string };
}

export interface EducationItem {
  degree: { id: string; en: string };
  institution: string;
  period: string;
  note: { id: string; en: string };
}

export interface SkillGroup {
  category: { id: string; en: string };
  items: {
    name: string;
    context: { id: string; en: string };
  }[];
}

export const PROFILE = {
  name: "Aditia Muchlis",
  shortName: "Aditia M.",
  handle: "@aditiamuchlis23",
  location: "Bandung, Indonesia",
  email: "aditiamuchlis23@gmail.com",
  cvPath: "/cv/Aditia-Muchlis-CV.pdf",
  portraitPath: "/images/aditia-portrait.jpg",
  fullPortraitPath: "/images/aditia-portrait-full.jpg",
  roleTitle: {
    id: "Full-Stack & Frontend Web Engineer",
    en: "Full-Stack & Frontend Web Engineer",
  },
  headline: {
    id: "Membangun aplikasi web enterprise, sistem CMS, dan antarmuka bisnis yang terstruktur dan tahan uji.",
    en: "Building structured enterprise web applications, custom CMS platforms, and resilient business interfaces.",
  },
  leadParagraph: {
    id: "Berangkat dari latar belakang Sistem Informasi (Itenas Bandung) dengan pengalaman praktis merancang dan mengembangkan aplikasi berbasis Angular, CodeIgniter, PHP, dan ekosistem JavaScript modern—mulai dari sistem konten eFishery hingga pengembangan produk di Adhikari Inovasi Indonesia.",
    en: "Grounded in Information Systems (Itenas Bandung) with hands-on experience engineering web applications across Angular, CodeIgniter, PHP, and modern JavaScript—from internal content systems for eFishery to two years of product engineering at Adhikari Inovasi Indonesia.",
  },
  availability: {
    id: "Terbuka untuk kolaborasi proyek web & peran engineering",
    en: "Open for web engineering roles & select project collaborations",
  },
  socials: [
    {
      label: "Instagram",
      handle: "@aditiamuchlis23",
      url: "https://www.instagram.com/aditiamuchlis23",
    },
    {
      label: "Facebook",
      handle: "@aditiamuchlis23",
      url: "https://www.facebook.com/aditiamuchlis23",
    },
    {
      label: "freeCodeCamp",
      handle: "aditiamuchlis23",
      url: "https://www.freecodecamp.org/certification/aditiamuchlis23/responsive-web-design",
    },
  ],
};

export const SELECTED_WORKS: SelectedWork[] = [
  {
    id: "adhikari-suite",
    index: "01",
    title: "Enterprise Application Suite",
    client: "Adhikari Inovasi Indonesia",
    domain: {
      id: "Sistem Aplikasi Bisnis",
      en: "Enterprise Web Systems",
    },
    role: {
      id: "Frontend & Project Web Developer",
      en: "Frontend & Project Web Developer",
    },
    yearOrDuration: {
      id: " Kontrak 2 Tahun",
      en: "2-Year Tenure",
    },
    stack: ["Angular", "CodeIgniter", "JavaScript", "MySQL", "HTML/CSS"],
    summary: {
      id: "Mengembangkan fondasi antarmuka dan modul aplikasi web di divisi Project Development menggunakan arsitektur terpisah antara frontend Angular dan backend CodeIgniter.",
      en: "Engineered core web application modules inside the Project Development division, pairing structured Angular client interfaces with CodeIgniter backend services.",
    },
    engineeringHighlight: {
      id: "Standarisasi komponen form, alur data modular, dan pemeliharaan lintas siklus rilis produksi selama dua tahun penuh.",
      en: "Standardized modular data flows, form architectures, and maintainable UI patterns across two years of production delivery.",
    },
    deliverableType: {
      id: "Aplikasi Web Produksi",
      en: "Production Web App",
    },
  },
  {
    id: "efishery-cms",
    index: "02",
    title: "Custom Content Management System",
    client: "eFishery (via Muka IT Solution)",
    domain: {
      id: "Aquaculture Tech / Internal Platform",
      en: "Aquaculture Tech / Internal Platform",
    },
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    yearOrDuration: {
      id: "Proyek 6 Bulan",
      en: "6-Month Engagement",
    },
    stack: ["CodeIgniter", "PHP", "MySQL", "JavaScript", "CSS"],
    liveUrl: "https://efishery.com",
    liveLabel: "efishery.com",
    summary: {
      id: "Membangun aplikasi Web CMS kustom dari sisi database hingga antarmuka editorial untuk mendukung pengelolaan konten digital klien eFishery.",
      en: "Built a bespoke Web App Content Management System end-to-end—covering relational schema design, role workflows, and editorial dashboards for eFishery.",
    },
    engineeringHighlight: {
      id: "Arsitektur MVC di CodeIgniter dengan manajemen konten terstruktur sehingga tim non-teknis dapat memperbarui publikasi dengan cepat.",
      en: "Clean MVC architecture in CodeIgniter tailored for fast, reliable publishing workflows by non-technical operational teams.",
    },
    deliverableType: {
      id: "Platform CMS Full-Stack",
      en: "Full-Stack CMS Platform",
    },
  },
  {
    id: "corporate-web-presence",
    index: "03",
    title: "B2B Industrial & Export Web Presence",
    client: "Karya Mitra Lestari & Indococotama",
    domain: {
      id: "Profil Korporasi & Ekspor Komoditas",
      en: "Corporate & Commodity Export",
    },
    role: {
      id: "Independent Frontend Developer",
      en: "Independent Frontend Developer",
    },
    yearOrDuration: {
      id: "Mandiri · 2 Proyek Klien",
      en: "Independent · 2 Client Releases",
    },
    stack: ["Semantic HTML5", "Custom CSS", "Vanilla JavaScript"],
    liveUrl: "https://indococotama.com",
    liveLabel: "indococotama.com",
    summary: {
      id: "Merancang dan mengimplementasikan landing page profil perusahaan untuk Karya Mitra Lestari serta Indococotama tanpa ketergantungan framework berat agar pemuatan halaman tetap ringan.",
      en: "Designed and shipped lightweight corporate landing pages for Karya Mitra Lestari and Indococotama using zero-bloat semantic HTML, CSS, and JavaScript.",
    },
    engineeringHighlight: {
      id: "Tata letak responsif lintas perangkat untuk menyajikan katalog produk dan kredibilitas bisnis B2B secara langsung.",
      en: "Responsive cross-device layouts focused on B2B product clarity, fast first paint, and direct buyer inquiry conversion.",
    },
    deliverableType: {
      id: "Landing Page Korporasi",
      en: "Corporate Landing Pages",
    },
  },
  {
    id: "mobilus-portal",
    index: "04",
    title: "Corporate Frontend & Data Migration",
    client: "Mobilus Interactive",
    domain: {
      id: "Agensi Digital & Sistem Data",
      en: "Interactive Agency & Data Ops",
    },
    role: {
      id: "Frontend Web Developer & Data Specialist",
      en: "Frontend Web Developer & Data Specialist",
    },
    yearOrDuration: {
      id: "Program 3 Bulan",
      en: "3-Month Program",
    },
    stack: ["Angular", "TypeScript/JS", "HTML/CSS", "Data Migration"],
    summary: {
      id: "Membangun antarmuka web perusahaan berbasis Angular sekaligus menangani validasi dan migrasi data terstruktur antar sistem.",
      en: "Developed Angular-based corporate web interfaces while executing structured data validation and migration workflows.",
    },
    engineeringHighlight: {
      id: "Menjembatani akurasi struktur data mentah pada proses migrasi dengan tampilan komponen frontend yang bersih.",
      en: "Bridged raw data integrity during system migration directly with clean component rendering on the Angular frontend.",
    },
    deliverableType: {
      id: "UI Angular & Migrasi Data",
      en: "Angular UI & Data Ops",
    },
  },
  {
    id: "annuity-calculator",
    index: "05",
    title: "Financial Annuity Calculator (Android)",
    client: "Personal Engineering Project",
    domain: {
      id: "Kalkulasi Keuangan",
      en: "Financial Computation",
    },
    role: {
      id: "Mobile Apps Developer (Android)",
      en: "Mobile Apps Developer (Android)",
    },
    yearOrDuration: {
      id: "Sprint 1 Bulan",
      en: "1-Month Sprint",
    },
    stack: ["Android Native", "Financial Math", "Mobile UI"],
    summary: {
      id: "Aplikasi perangkat bergerak untuk menghitung rangkaian pembayaran dan penerimaan uang berkala dengan interval waktu tetap berdasarkan rumus anuitas keuangan.",
      en: "Native Android utility engineered to compute periodic cash-flow payments and receipts over fixed intervals using financial annuity formulas.",
    },
    engineeringHighlight: {
      id: "Translasi formula anuitas finansial menjadi input layar sentuh yang ringkas dan bebas salah hitung.",
      en: "Translated multi-period financial annuity equations into an immediate, error-resistant mobile form workflow.",
    },
    deliverableType: {
      id: "Aplikasi Android",
      en: "Android Utility",
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-adhikari",
    role: {
      id: "Front Web Developer (Project Development)",
      en: "Front Web Developer (Project Development)",
    },
    organization: "Adhikari Inovasi Indonesia",
    duration: { id: "2 Tahun", en: "2 Years" },
    engagement: { id: "Penuh Waktu", en: "Full-Time" },
    stack: ["Angular", "CodeIgniter", "JavaScript", "PHP", "MySQL"],
    description: {
      id: "Berperan di divisi Project Development dalam merancang dan membangun berbagai aplikasi berbasis web menggunakan kombinasi framework Angular dan CodeIgniter sebagai fondasi utama.",
      en: "Worked within the Project Development division building production web applications using Angular and CodeIgniter as the core architectural stack.",
    },
  },
  {
    id: "exp-freelance",
    role: {
      id: "Frontend Web Developer",
      en: "Frontend Web Developer",
    },
    organization: "Freelance / Independent",
    duration: { id: "2 Bulan", en: "2 Months" },
    engagement: { id: "Proyek Klien", en: "Client Contract" },
    stack: ["HTML5", "CSS3", "JavaScript"],
    description: {
      id: "Bekerja secara mandiri merancang dan meluncurkan landing page perusahaan untuk karyamitralestari.com serta indococotama.com dengan fokus pada kecepatan muat dan tampilan responsif.",
      en: "Independently built and delivered responsive corporate landing pages for karyamitralestari.com and indococotama.com using clean HTML, CSS, and JavaScript.",
    },
    keyLink: {
      label: "karyamitralestari.com",
      url: "https://karyamitralestari.com/index.html",
    },
  },
  {
    id: "exp-muka",
    role: {
      id: "Full-Stack Web Developer",
      en: "Full-Stack Web Developer",
    },
    organization: "Muka IT Solution",
    duration: { id: "6 Bulan", en: "6 Months" },
    engagement: { id: "Magang Engineering", en: "Engineering Internship" },
    stack: ["CodeIgniter", "PHP", "MySQL", "CMS Architecture"],
    description: {
      id: "Mengembangkan Web App Content Management System (CMS) untuk klien efishery.com menggunakan CodeIgniter Framework.",
      en: "Engineered a custom Web App Content Management System (CMS) for client efishery.com powered by the CodeIgniter PHP framework.",
    },
    keyLink: {
      label: "efishery.com",
      url: "https://efishery.com",
    },
  },
  {
    id: "exp-mobilus",
    role: {
      id: "Front-End Web Developer & Data Entry",
      en: "Front-End Web Developer & Data Migration",
    },
    organization: "Mobilus Interactive",
    duration: { id: "3 Bulan", en: "3 Months" },
    engagement: { id: "Magang", en: "Internship" },
    stack: ["Angular", "JavaScript", "Data Migration"],
    description: {
      id: "Mengembangkan antarmuka web perusahaan dengan Angular serta mengeksekusi penyiapan dan entri data terstruktur untuk kebutuhan migrasi sistem.",
      en: "Built corporate frontend views in Angular and handled structured data preparation and entry for system-wide data migration.",
    },
  },
  {
    id: "exp-android",
    role: {
      id: "Mobile Apps Developer (Android)",
      en: "Mobile Apps Developer (Android)",
    },
    organization: "Independent Project",
    duration: { id: "1 Bulan", en: "1 Month" },
    engagement: { id: "Pengembangan Mandiri", en: "Self-Directed" },
    stack: ["Android", "Financial Annuity Logic"],
    description: {
      id: "Membuat aplikasi kalkulator finansial di Android untuk menghitung rangkaian pembayaran atau penerimaan uang berkala pada skema anuitas.",
      en: "Created a standalone Android calculator for computing periodic payment and receipt schedules under financial annuity models.",
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: {
      id: "Sarjana (S1) Sistem Informasi",
      en: "B.Sc. (S1) in Information Systems",
    },
    institution: "Institut Teknologi Nasional (Itenas), Bandung",
    period: "2015 – 2021",
    note: {
      id: "Fokus pada rekayasa sistem informasi bisnis, basis data relasional, dan pengembangan aplikasi web.",
      en: "Focused on business information systems engineering, relational databases, and web application development.",
    },
  },
  {
    degree: {
      id: "Sekolah Menengah Atas — Jurusan IPA",
      en: "Senior High School — Natural Sciences (IPA)",
    },
    institution: "Madrasah Aliyah Al-Inayah",
    period: "2012 – 2015",
    note: {
      id: "Ilmu Pengetahuan Alam & matematika dasar.",
      en: "Natural sciences and foundational mathematics.",
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: {
      id: "Arsitektur Frontend",
      en: "Frontend Architecture",
    },
    items: [
      {
        name: "Angular",
        context: {
          id: "SPA enterprise & sistem modular (Adhikari, Mobilus)",
          en: "Enterprise SPAs & modular UI systems (Adhikari, Mobilus)",
        },
      },
      {
        name: "JavaScript & TypeScript",
        context: {
          id: "Logika antarmuka interaktif, DOM, & state aplikasi",
          en: "Interactive client logic, DOM scripting, & app state",
        },
      },
      {
        name: "HTML5 & Responsive CSS",
        context: {
          id: "Markup semantik, tata letak presisi lintas layar",
          en: "Semantic markup & cross-viewport responsive layouts",
        },
      },
      {
        name: "Next.js & React",
        context: {
          id: "Arsitektur web statis modern & komponen terstruktur",
          en: "Modern static web generation & component architecture",
        },
      },
    ],
  },
  {
    category: {
      id: "Backend & Data",
      en: "Backend & Data Systems",
    },
    items: [
      {
        name: "CodeIgniter",
        context: {
          id: "MVC web app & custom CMS (eFishery, Adhikari)",
          en: "MVC web applications & custom CMS (eFishery, Adhikari)",
        },
      },
      {
        name: "PHP",
        context: {
          id: "Pemrosesan sisi server, autentikasi, & integrasi bisnis",
          en: "Server-side logic, authentication, & business workflows",
        },
      },
      {
        name: "MySQL",
        context: {
          id: "Pemodelan skema relasional, query, & migrasi data",
          en: "Relational schema modeling, queries, & data migration",
        },
      },
    ],
  },
  {
    category: {
      id: "Sertifikasi & Bahasa",
      en: "Credentials & Languages",
    },
    items: [
      {
        name: "Responsive Web Design",
        context: {
          id: "Tersertifikasi resmi oleh freeCodeCamp.org",
          en: "Verified developer certification by freeCodeCamp.org",
        },
      },
      {
        name: "Bahasa Indonesia",
        context: {
          id: "Penutur asli — komunikasi teknis & bisnis",
          en: "Native speaker — technical & stakeholder communication",
        },
      },
      {
        name: "English",
        context: {
          id: "Dokumentasi teknis, kolaborasi kode, & referensi spesifikasi",
          en: "Technical documentation, codebases, & specification reading",
        },
      },
    ],
  },
];

export const CERTIFICATE = {
  title: "Responsive Web Design Certification",
  issuer: "freeCodeCamp.org",
  url: "https://www.freecodecamp.org/certification/aditiamuchlis23/responsive-web-design",
  description: {
    id: "Menyelesaikan kurikulum dan proyek verifikasi desain web responsif mencakup HTML semantik, CSS Grid/Flexbox, serta aksesibilitas antarmuka.",
    en: "Completed verified curriculum and responsive layout engineering projects covering semantic HTML, CSS Grid/Flexbox, and web accessibility.",
  },
};
