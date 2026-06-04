import type { StaticImageData } from "next/image";

import projAnibrowse from "@/sections/Projects/assets/proj-anibrowse.png";
import projDroppin from "@/sections/Projects/assets/proj-droppin.png";
import projLoakampus from "@/sections/Projects/assets/proj-loakampus.png";
import projRenderer from "@/sections/Projects/assets/proj-renderer.png";
import projGoldberg from "@/sections/Projects/assets/proj-goldberg.png";
import projRiot from "@/sections/Projects/assets/proj-riot.png";
import projWalletX from "@/sections/Projects/assets/proj-walletx.png";

export { LOCALES, DEFAULT_LANG, LANGS, isLang } from "./locales";
export type { Lang } from "./locales";
import type { Lang } from "./locales";

type L<T> = Record<Lang, T>;

/* ───────────────────────── UI chrome ───────────────────────── */

export const UI: L<{
  nav: { about: string; experience: string; projects: string; contact: string };
  hero: { greeting: string; resume: string; talk: string; scroll: string };
  about: { index: string; title: string; toolbox: string; languagesLabel: string };
  experience: { index: string; title: string; now: string };
  projects: { index: string; title: string };
  contact: { index: string; title: string; prompt: string; talk: string; findMe: string };
  footer: { words: string[]; credit: string };
}> = {
  en: {
    nav: { about: "about", experience: "experience", projects: "projects", contact: "contact" },
    hero: { greeting: "greetings — i'm", resume: "download résumé", talk: "let's talk", scroll: "scroll" },
    about: { index: "01 / about", title: "about me.", toolbox: "my toolbox", languagesLabel: "languages" },
    experience: { index: "02 / experience", title: "where i've worked.", now: "now" },
    projects: { index: "03 / work", title: "featured projects." },
    contact: {
      index: "04 / contact",
      title: "get in touch.",
      prompt: "Let's build outstanding software together.",
      talk: "let's talk!",
      findMe: "or find me on",
    },
    footer: { words: ["LET'S BUILD", "OUTSTANDING SOFTWARE", "TOGETHER", "✦"], credit: "built with Next.js, Motion & React Bits" },
  },
  id: {
    nav: { about: "tentang", experience: "pengalaman", projects: "proyek", contact: "kontak" },
    hero: { greeting: "halo — saya", resume: "unduh résumé", talk: "mari bicara", scroll: "gulir" },
    about: { index: "01 / tentang", title: "tentang saya.", toolbox: "perkakas saya", languagesLabel: "bahasa" },
    experience: { index: "02 / pengalaman", title: "tempat saya bekerja.", now: "kini" },
    projects: { index: "03 / karya", title: "proyek unggulan." },
    contact: {
      index: "04 / kontak",
      title: "mari terhubung.",
      prompt: "Mari membangun perangkat lunak yang luar biasa bersama.",
      talk: "mari bicara!",
      findMe: "atau temukan saya di",
    },
    footer: { words: ["MARI MEMBANGUN", "PERANGKAT LUNAK HEBAT", "BERSAMA", "✦"], credit: "dibuat dengan Next.js, Motion & React Bits" },
  },
  zh: {
    nav: { about: "关于", experience: "经历", projects: "项目", contact: "联系" },
    hero: { greeting: "你好 — 我是", resume: "下载简历", talk: "联系我", scroll: "向下滚动" },
    about: { index: "01 / 关于", title: "关于我。", toolbox: "我的技术栈", languagesLabel: "语言" },
    experience: { index: "02 / 经历", title: "我工作过的地方。", now: "至今" },
    projects: { index: "03 / 作品", title: "精选项目。" },
    contact: {
      index: "04 / 联系",
      title: "保持联系。",
      prompt: "让我们一起打造出色的软件。",
      talk: "联系我！",
      findMe: "或在这些平台找到我",
    },
    footer: { words: ["一起打造", "出色的软件", "✦"], credit: "使用 Next.js、Motion 和 React Bits 构建" },
  },
};

/* ───────────────────────── Profile ───────────────────────── */

export const LINKS = {
  github: "https://github.com/metalboyrick",
  linkedin: "https://www.linkedin.com/in/richard-suli/",
  whatsapp: "https://wa.me/6281299095618",
  mail: "mailto:rsulisthio@gmail.com",
  resume: "/resume.pdf",
};

const PROFILE_I18N: L<{
  headline: string;
  location: string;
  tagline: string;
  blurb: string;
  bio: string;
  awards: string[];
  statLabels: string[];
}> = {
  en: {
    headline: "Software Engineer · Web3 · Trilingual",
    location: "Jakarta, Indonesia",
    tagline: "I build software that solves real problems.",
    blurb: "I work on the parts you click, the code behind them, and the blockchain bits.",
    bio: "Hi, I'm Richard. I build websites and apps — the parts you click on, the code that runs behind them, and blockchain (web3) features too. I've worked on big shopping apps, games, and crypto products. I studied at Tsinghua University, I speak three languages, and right now I'm building my own startup, Solder. Want to make something cool together?",
    awards: ["Mandiri Techsetter 2021 — 1st Place", "Top 60 · Alibaba GET Challenge"],
    statLabels: ["years building", "teams I've joined", "languages I speak"],
  },
  id: {
    headline: "Software Engineer · Web3 · Trilingual",
    location: "Jakarta, Indonesia",
    tagline: "Saya membuat software yang menyelesaikan masalah nyata.",
    blurb: "Saya mengerjakan bagian yang kamu klik, kode di baliknya, dan bagian blockchain.",
    bio: "Hai, saya Richard. Saya membuat website dan aplikasi — bagian yang kamu klik, kode yang berjalan di baliknya, dan fitur blockchain (web3). Saya pernah mengerjakan aplikasi belanja besar, game, dan produk kripto. Saya kuliah di Tsinghua, bisa tiga bahasa, dan sekarang sedang membangun startup sendiri, Solder. Mau buat sesuatu yang keren bareng?",
    awards: ["Juara 1 — Mandiri Techsetter 2021", "Top 60 · Alibaba GET Challenge"],
    statLabels: ["tahun berkarya", "tim yang diikuti", "bahasa yang dikuasai"],
  },
  zh: {
    headline: "软件工程师 · Web3 · 三语",
    location: "印尼雅加达",
    tagline: "我做能解决真实问题的软件。",
    blurb: "页面上你点的、背后跑的代码、还有区块链的部分，我都做。",
    bio: "你好，我是 Richard。我做网站和应用 —— 你点击的界面、背后运行的代码，还有区块链（web3）功能。我做过大型购物应用、游戏和加密产品。我在清华大学读书，会三种语言，现在正在创办自己的公司 Solder。要不要一起做点酷东西？",
    awards: ["Mandiri Techsetter 2021 — 冠军", "阿里巴巴 GET 挑战赛 · 全球前 60"],
    statLabels: ["年开发经验", "加入过的团队", "掌握的语言"],
  },
};

const STAT_VALUES = [
  { value: 5, suffix: "+" },
  { value: 9, suffix: "" },
  { value: 3, suffix: "" },
];

export function getProfile(lang: Lang) {
  const p = PROFILE_I18N[lang];
  return {
    name: "Richard Sulisthio",
    handle: "richard sulisthio",
    languages: ["English", "Bahasa Indonesia", "中文 Mandarin"],
    ...p,
    stats: STAT_VALUES.map((s, i) => ({ ...s, label: p.statLabels[i] })),
  };
}

/* ───────────────────────── Experience ───────────────────────── */

type ExpBase = {
  company: string;
  startDate: string;
  current?: boolean;
  endDate: L<string>;
  location: L<string>;
  role: L<string>;
  description: L<string[]>;
};

const PRESENT: L<string> = { en: "present", id: "sekarang", zh: "至今" };
const LOC = {
  jkt: { en: "Jakarta, Indonesia", id: "Jakarta, Indonesia", zh: "印尼雅加达" } as L<string>,
  sg: { en: "Singapore", id: "Singapura", zh: "新加坡" } as L<string>,
  bj: { en: "Beijing, China", id: "Beijing, Tiongkok", zh: "中国北京" } as L<string>,
};

const EXP: ExpBase[] = [
  {
    company: "Solder",
    startDate: "feb 2026",
    endDate: PRESENT,
    current: true,
    location: LOC.jkt,
    role: { en: "Founder", id: "Pendiri", zh: "创始人" },
    description: {
      en: ["Founded a startup giving apps and AI agents fast, reliable access to blockchain data."],
      id: ["Mendirikan startup yang memberi aplikasi dan AI agent akses cepat dan andal ke data blockchain."],
      zh: ["创办了一家初创公司，为应用和 AI 智能体提供快速、可靠的区块链数据访问。"],
    },
  },
  {
    company: "Superteam Indonesia",
    startDate: "oct 2025",
    endDate: PRESENT,
    current: true,
    location: LOC.jkt,
    role: { en: "Developer Relations", id: "Developer Relations", zh: "开发者关系" },
    description: {
      en: ["Grow the developer community through education, intros, and hands-on technical help."],
      id: ["Menumbuhkan komunitas developer lewat edukasi, koneksi, dan bantuan teknis langsung."],
      zh: ["通过教育、人脉对接和实操技术支持，壮大开发者社区。"],
    },
  },
  {
    company: "Quantum3Labs",
    startDate: "jun 2025",
    endDate: PRESENT,
    current: true,
    location: LOC.sg,
    role: { en: "Core Member", id: "Anggota Inti", zh: "核心成员" },
    description: {
      en: ["Ship Web3 and AI products that blockchain companies and their users rely on."],
      id: ["Merilis produk Web3 dan AI yang diandalkan perusahaan blockchain dan penggunanya."],
      zh: ["交付让区块链公司和用户都依赖的 Web3 与 AI 产品。"],
    },
  },
  {
    company: "MON Co. · Pixelmon",
    startDate: "oct 2023",
    endDate: { en: "jun 2025", id: "jun 2025", zh: "2025年6月" },
    location: LOC.sg,
    role: { en: "Software Engineer", id: "Software Engineer", zh: "软件工程师" },
    description: {
      en: [
        "Built the game logic and servers for a card game with 400,000+ monthly players (Pixelmon), using NestJS.",
        "Built the system that decides who gets free tokens during airdrops.",
        "Rewrote old code to be safer and easier to work with.",
        "Added buy-back and timed unboxing features for a real-world-asset project, and tested out new ideas.",
      ],
      id: [
        "Membangun logika game dan servernya untuk game kartu dengan 400.000+ pemain bulanan (Pixelmon), pakai NestJS.",
        "Membangun sistem yang menentukan siapa yang dapat token gratis saat airdrop.",
        "Menulis ulang kode lama agar lebih aman dan mudah dikerjakan.",
        "Menambah fitur buy-back dan unboxing terjadwal untuk proyek aset dunia nyata, dan menguji ide-ide baru.",
      ],
      zh: [
        "用 NestJS 为一款月活 40 万+ 的卡牌游戏（Pixelmon）做游戏逻辑和服务器。",
        "做了一套系统，决定空投时谁能拿到免费代币。",
        "重写旧代码，让它更安全、更好维护。",
        "为一个实物资产项目加了回购和定时开箱功能，还试验了新点子。",
      ],
    },
  },
  {
    company: "GASPACK",
    startDate: "apr 2023",
    endDate: { en: "sep 2023", id: "sep 2023", zh: "2023年9月" },
    location: LOC.jkt,
    role: { en: "Frontend Developer", id: "Frontend Developer", zh: "前端开发工程师" },
    description: {
      en: [
        "Built features for an NFT launch app and its mini-sites with Next.js.",
        "Added wallet login so 8,000+ people could create their own NFTs.",
      ],
      id: [
        "Membangun fitur untuk aplikasi peluncuran NFT dan mini-site-nya dengan Next.js.",
        "Menambah login wallet agar 8.000+ orang bisa membuat NFT mereka sendiri.",
      ],
      zh: [
        "用 Next.js 为一个 NFT 发布应用和它的小站点做功能。",
        "加了钱包登录，让 8000+ 人能自己铸造 NFT。",
      ],
    },
  },
  {
    company: "Tokopedia",
    startDate: "sep 2022",
    endDate: { en: "dec 2022", id: "des 2022", zh: "2022年12月" },
    location: LOC.jkt,
    role: { en: "Software Engineer, Web Platform", id: "Software Engineer, Web Platform", zh: "软件工程师 · Web 平台" },
    description: {
      en: [
        "Built features for the ads tool on Indonesia's biggest shopping app.",
        "Helped move the code to TypeScript and added lots of tests to catch bugs.",
      ],
      id: [
        "Membangun fitur untuk alat iklan di aplikasi belanja terbesar di Indonesia.",
        "Membantu memindahkan kode ke TypeScript dan menambah banyak tes untuk menangkap bug.",
      ],
      zh: [
        "为印尼最大购物应用的广告工具做功能。",
        "帮忙把代码迁移到 TypeScript，并加了很多测试来抓 bug。",
      ],
    },
  },
  {
    company: "ACY Finance",
    startDate: "jul 2021",
    endDate: { en: "dec 2021", id: "des 2021", zh: "2021年12月" },
    location: LOC.bj,
    role: { en: "Software Engineer, Front End", id: "Software Engineer, Front End", zh: "前端软件工程师" },
    description: {
      en: ["Built the live markets page traders used to follow coin prices and trends."],
      id: ["Membangun halaman pasar langsung yang dipakai trader untuk memantau harga dan tren koin."],
      zh: ["做了交易者用来追踪币价和趋势的实时行情页。"],
    },
  },
  {
    company: "Tsinghua University",
    startDate: "jul 2021",
    endDate: { en: "sep 2021", id: "sep 2021", zh: "2021年9月" },
    location: LOC.bj,
    role: { en: "Research Assistant", id: "Asisten Peneliti", zh: "研究助理" },
    description: {
      en: ["Rewrote a heart-scan program (Python) so doctors could read the results faster and spot problems sooner."],
      id: ["Menulis ulang program pemindai jantung (Python) agar dokter bisa membaca hasilnya lebih cepat dan menemukan masalah lebih awal."],
      zh: ["重写了一个心脏扫描程序（Python），让医生能更快读懂结果、更早发现问题。"],
    },
  },
];

const COMPANY_LOGO: Record<string, string> = {
  Solder: "/companies/solder.png",
  "Superteam Indonesia": "/companies/superteam.png",
  Quantum3Labs: "/companies/quantum3labs.png",
  "MON Co. · Pixelmon": "/companies/pixelmon.png",
  GASPACK: "/companies/gaspack.png",
  Tokopedia: "/companies/tokopedia.png",
  "ACY Finance": "/companies/acy.png",
  "Tsinghua University": "/companies/tsinghua.png",
};

export function getExperiences(lang: Lang) {
  return EXP.map((e) => ({
    company: e.company,
    logo: COMPANY_LOGO[e.company],
    startDate: e.startDate,
    current: e.current,
    endDate: e.endDate[lang],
    location: e.location[lang],
    role: e.role[lang],
    description: e.description[lang],
  }));
}

/* ───────────────────────── Projects ───────────────────────── */

export type ProjectLink = { kind: "github" | "figma" | "link"; url: string };

type ProjBase = {
  cover: StaticImageData | string;
  title: string;
  alt: L<string>;
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
  description: L<string>;
};

const PROJ: ProjBase[] = [
  {
    cover: "/projects/pact.png",
    title: "Pact Network",
    tags: ["web3", "infra", "TypeScript"],
    featured: true,
    alt: { en: "Pact Network website", id: "Situs Pact Network", zh: "Pact Network 网站" },
    links: [{ kind: "link", url: "https://www.pactnetwork.io" }],
    description: {
      en: "Insurance for paid online services. If a service breaks its promise, you automatically get your money back. Built at Quantum3Labs.",
      id: "Asuransi untuk layanan online berbayar. Kalau layanannya mengingkari janji, uangmu otomatis kembali. Dibangun di Quantum3Labs.",
      zh: "为付费在线服务提供的保险。如果服务没兑现承诺，你会自动拿回钱。在 Quantum3Labs 打造。",
    },
  },
  {
    cover: "/projects/solder.png",
    title: "Solder",
    tags: ["web3", "infra", "AI agents"],
    featured: true,
    alt: { en: "Solder website", id: "Situs Solder", zh: "Solder 网站" },
    links: [{ kind: "link", url: "https://solder.build" }],
    description: {
      en: "My startup — fast blockchain data services and infrastructure built for humans and AI agents alike.",
      id: "Startup saya — layanan dan infrastruktur data blockchain yang cepat, dibangun untuk manusia maupun AI agent.",
      zh: "我创办的初创公司 —— 为人类与 AI 智能体打造的高速区块链数据服务与基础设施。",
    },
  },
  {
    cover: "/projects/scaffoldstark.png",
    title: "Scaffold-Stark",
    tags: ["Starknet", "open-source", "dApp toolkit"],
    featured: true,
    alt: { en: "Scaffold-Stark toolkit website", id: "Situs toolkit Scaffold-Stark", zh: "Scaffold-Stark 工具包网站" },
    links: [
      { kind: "github", url: "https://github.com/Scaffold-Stark/scaffold-stark-2" },
      { kind: "link", url: "https://www.scaffoldstark.com" },
    ],
    description: {
      en: "An open-source starter kit for building apps on Starknet. It helps developers set up, build, and ship fast. Maintained with Quantum3Labs.",
      id: "Starter kit open-source untuk membangun aplikasi di Starknet. Membantu developer setup, membangun, dan rilis dengan cepat. Dikelola bersama Quantum3Labs.",
      zh: "用于在 Starknet 上构建应用的开源入门套件，帮开发者快速搭建、构建并上线。与 Quantum3Labs 共同维护。",
    },
  },
  {
    cover: projWalletX,
    title: "WalletX",
    tags: ["web3", "React", "Account Abstraction"],
    featured: true,
    alt: { en: "WalletX account-abstracted wallet", id: "Dompet account abstraction WalletX", zh: "WalletX 账户抽象钱包" },
    links: [
      { kind: "github", url: "https://github.com/scale-eth-team-x/" },
      { kind: "figma", url: "https://www.figma.com/file/Dp2eFkqKoZui8qZXuoqRq2/Scaling-Eth-Mockup" },
      { kind: "link", url: "https://ethglobal.com/showcase/walletx-ufxfy" },
    ],
    description: {
      en: "A crypto wallet you can customize to fit your needs. I built parts of the browser extension and the setup screen.",
      id: "Dompet kripto yang bisa kamu sesuaikan dengan kebutuhanmu. Saya membangun bagian ekstensi browser dan layar pengaturannya.",
      zh: "一个可以按需定制的加密钱包。我负责浏览器扩展和设置界面的部分开发。",
    },
  },
  {
    cover: projDroppin,
    title: "Droppin Protocol",
    tags: ["web3", "Next.js", "Polygon"],
    featured: true,
    alt: { en: "Droppin Protocol engagement dashboard", id: "Dasbor engagement Droppin Protocol", zh: "Droppin Protocol 互动仪表盘" },
    links: [
      { kind: "github", url: "https://github.com/droppin2023/client" },
      { kind: "link", url: "https://droppinprotocol.com" },
    ],
    description: {
      en: "Built the screens for an app that tracks and rewards real community participation.",
      id: "Membangun tampilan untuk aplikasi yang melacak dan memberi reward atas partisipasi komunitas yang nyata.",
      zh: "为一个追踪并奖励真实社区参与的应用做界面。",
    },
  },
  {
    cover: projAnibrowse,
    title: "AniBrowse",
    tags: ["Next.js", "GraphQL", "PWA"],
    featured: true,
    alt: { en: "AniBrowse installable anime browser", id: "Peramban anime AniBrowse", zh: "AniBrowse 可安装动漫浏览器" },
    links: [
      { kind: "github", url: "https://github.com/metalboyrick/ani-browse" },
      { kind: "figma", url: "https://www.figma.com/file/H6wtMImyiDDZ0mKF0UXvqz/AniBrowse" },
      { kind: "link", url: "https://ani-browse.vercel.app/" },
    ],
    description: {
      en: "An app for browsing anime that you can install like a real app. Works on your phone and your computer.",
      id: "Aplikasi untuk menjelajah anime yang bisa kamu instal seperti aplikasi sungguhan. Jalan di HP dan komputer.",
      zh: "一个可以像真应用一样安装的动漫浏览应用，手机和电脑都能用。",
    },
  },
  {
    cover: projLoakampus,
    title: "LoaKampus",
    tags: ["Android", "Firebase"],
    alt: { en: "LoaKampus second-hand marketplace", id: "Lapak barang bekas LoaKampus", zh: "LoaKampus 二手交易市场" },
    links: [
      { kind: "figma", url: "https://www.figma.com/file/tKue9tRtYJ7huRbPWLOuqj/LOAKAMPUS" },
      { kind: "link", url: "/loakampus.apk" },
    ],
    description: {
      en: "An app for second-hand transactions among Indonesian university students, built with the Android SDK and Firebase.",
      id: "Aplikasi transaksi barang bekas untuk mahasiswa Indonesia, dibuat dengan Android SDK dan Firebase.",
      zh: "面向印尼大学生的二手交易应用，使用 Android SDK 与 Firebase 构建。",
    },
  },
  {
    cover: projRenderer,
    title: "Simple Landscape Renderer",
    tags: ["C++", "OpenGL", "Graphics"],
    alt: { en: "3D landscape renderer in C++ and OpenGL", id: "Renderer lanskap 3D dengan C++ dan OpenGL", zh: "C++ 与 OpenGL 编写的 3D 地形渲染器" },
    links: [{ kind: "github", url: "https://github.com/metalboyrick/simple-landscape-renderer" }],
    description: {
      en: "A small 3D program (C++) that shows models with lights you can change and a camera you can move around.",
      id: "Program 3D kecil (C++) yang menampilkan model dengan cahaya yang bisa diubah dan kamera yang bisa digerakkan.",
      zh: "一个小型 3D 程序（C++），能展示模型，光照可调、相机可自由移动。",
    },
  },
  {
    cover: projRiot,
    title: "Riot City",
    tags: ["Game Jam", "JavaScript"],
    alt: { en: "Riot City 2D clicker game", id: "Game clicker 2D Riot City", zh: "Riot City 2D 点击游戏" },
    links: [
      { kind: "github", url: "https://github.com/metalboyrick/riot-city-game" },
      { kind: "link", url: "https://metalboyrick.itch.io/riot-city" },
    ],
    description: {
      en: "A web-based 2D clicker game — my entry for the Ludum Dare 49 game jam.",
      id: "Game clicker 2D berbasis web — karya saya untuk game jam Ludum Dare 49.",
      zh: "网页 2D 点击游戏 —— 我参加 Ludum Dare 49 游戏 jam 的作品。",
    },
  },
  {
    cover: projGoldberg,
    title: "Goldberg",
    tags: ["Godot", "Game Jam"],
    alt: { en: "Goldberg 2D puzzle game in Godot", id: "Game puzzle 2D Goldberg di Godot", zh: "Godot 制作的 Goldberg 2D 解谜游戏" },
    links: [
      { kind: "github", url: "https://github.com/metalboyrick/goldberg-game" },
      { kind: "link", url: "https://metalboyrick.itch.io/goldberg" },
    ],
    description: {
      en: "A 2D puzzle game built with Godot for Godot Wild Jam — ranked #2 for fun.",
      id: "Game puzzle 2D yang dibuat dengan Godot untuk Godot Wild Jam — peringkat #2 untuk keseruan.",
      zh: "用 Godot 为 Godot Wild Jam 制作的 2D 解谜游戏 —— 趣味性排名第 2。",
    },
  },
];

export function getProjects(lang: Lang) {
  return PROJ.map((p) => ({
    cover: p.cover,
    title: p.title,
    tags: p.tags,
    links: p.links,
    featured: p.featured,
    alt: p.alt[lang],
    description: p.description[lang],
  }));
}

export type Project = ReturnType<typeof getProjects>[number];
