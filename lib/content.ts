// Single source of truth for the public portfolio copy.
// Everything here is about Ivan's own story; keep private details
// (IDs, addresses, phone numbers, family names) out of this file.

export const profile = {
  name: "Sai Han Htet",
  nickname: "Ivan",
  role: "Full-stack developer",
  base: "Bangkok, Thailand",
  from: "Yangon, Myanmar",
  email: "sai.hanhtetsan@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/saihanhtet", handle: "saihanhtet" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sai-han-htet", handle: "sai-han-htet" },
    { label: "Facebook", href: "https://www.facebook.com/hanhtet.ivan", handle: "hanhtet.ivan" },
    { label: "Instagram", href: "https://www.instagram.com/hanhtet.ivan/", handle: "hanhtet.ivan" },
  ],
};

export const facts = [
  { label: "Born in", value: "Mandalay" },
  { label: "Grew up in", value: "Yangon" },
  { label: "Lives in", value: "Bangkok" },
  { label: "First code", value: "Python, at 13" },
];

export type Photo = { src: string; alt: string; caption: string; w: number; h: number };

export type Chapter = {
  id: string;
  no: string;
  place: string;
  years: string;
  title: string;
  body: string[];
  highlights?: { label: string; value: string }[];
  photos?: Photo[];
  boardingPass?: boolean;
};

export const chapters: Chapter[] = [
  {
    id: "yangon",
    no: "01",
    place: "Mandalay → Yangon",
    years: "2006 – 2019",
    title: "Where it started",
    body: [
      "I was born in Mandalay and grew up in Yangon, going to school in Tamwe township.",
      "At 13 I wrote my first lines of Python. A computer will patiently do anything you can explain to it clearly — I liked that then, and I still do.",
    ],
    photos: [
      {
        src: "/photos/yangon-room.jpg",
        alt: "Ivan taking a mirror selfie with big headphones on, in his room in Yangon",
        caption: "My corner in Yangon, headphones on",
        w: 843,
        h: 1200,
      },
    ],
  },
  {
    id: "paused",
    no: "02",
    place: "Yangon",
    years: "2020 – 2023",
    title: "When school paused, I kept learning",
    body: [
      "In 2020 the classrooms closed, and for a while my schooling paused. I kept going on my own, one course and one small program at a time.",
      "That same year I joined a COVID-19 relief team, helping carry food and medicine to families who needed it. It taught me something I still believe: steady, small help matters more than big promises.",
      "At 17, after six months of study, I sat the IGCSE O Levels. Then I kept stacking: the ITPEC IT exam, and a Pearson BTEC diploma in IT.",
    ],
    highlights: [
      { label: "IGCSE Computer Science", value: "A" },
      { label: "IGCSE Physics", value: "A" },
      { label: "BTEC Level 3 Diploma in IT", value: "Distinction" },
    ],
  },
  {
    id: "teaching",
    no: "03",
    place: "Yangon",
    years: "2022 – 2023",
    title: "Teaching what I had just learned",
    body: [
      "Light English Class For All gave me my first job: teaching IGCSE O Level Computer Science to students not much younger than me.",
      "I planned the lessons, kept the class schedules and student records, and built the school a website. Teaching made me a better learner — you only really understand something once you can explain it kindly to someone else.",
    ],
    photos: [
      {
        src: "/photos/teaching-ceremony.jpg",
        alt: "Ivan in a face mask at the Light English Class For All certificate ceremony hall",
        caption: "Certificate day at Light English Class For All · Nov 2023",
        w: 900,
        h: 1200,
      },
      {
        src: "/photos/teaching-hall.jpg",
        alt: "Ivan smiling at the award ceremony under chandeliers",
        caption: "Same day, mask off",
        w: 1400,
        h: 1050,
      },
    ],
  },
  {
    id: "leaving",
    no: "04",
    place: "Yangon → Bangkok",
    years: "9 Dec 2023",
    title: "A one-way ticket",
    body: [
      "In December 2023 I flew to Bangkok to keep studying. I had a window seat, and I took far too many photos of clouds.",
      "By dusk Bangkok was under the wing. The next morning I made coffee by the window and started again.",
    ],
    boardingPass: true,
    photos: [
      {
        src: "/photos/yangon-airport.jpg",
        alt: "A plane at the gate, seen through the departure lounge windows at Yangon airport",
        caption: "Yangon airport, waiting to board",
        w: 1600,
        h: 739,
      },
      {
        src: "/photos/flight-wing.jpg",
        alt: "An aeroplane wing over a sea of clouds",
        caption: "Somewhere over the border",
        w: 924,
        h: 1200,
      },
      {
        src: "/photos/bangkok-descent.jpg",
        alt: "The wing over Bangkok's suburbs during descent at dusk",
        caption: "First look at Bangkok",
        w: 924,
        h: 1200,
      },
      {
        src: "/photos/bangkok-morning.jpg",
        alt: "A paper cup of coffee held up against a balcony window at sunrise",
        caption: "First morning, first coffee",
        w: 924,
        h: 1200,
      },
    ],
  },
  {
    id: "bangkok",
    no: "05",
    place: "Bangkok",
    years: "2023 – now",
    title: "Building, studying, building",
    body: [
      "In Bangkok I finished a Higher Diploma in Software Engineering with Lithan, then moved on to the University of Roehampton's BSc in Computer Science.",
      "Alongside class I work: first remotely with CLaaS2SaaS on Power Platform apps, and now as the full-stack developer for Seinn Yaung So Manufacturing, looking after the e-commerce site the business runs on every day. In the evenings I build small tools for people back home.",
    ],
    photos: [
      {
        src: "/photos/cafe.jpg",
        alt: "Ivan standing in a bright greenhouse cafe with plants",
        caption: "A slow morning between deadlines",
        w: 866,
        h: 1200,
      },
    ],
  },
];

export const next = {
  title: "What comes next",
  body: "I want to go deeper — a full computer science degree abroad on scholarship, with Taiwan at the top of my list — and keep building software for people in Myanmar and across Southeast Asia: apps that speak Burmese, tools that help small shops, and reminders for people living far from home.",
};

export const bio = {
  short:
    "Sai Han Htet (Ivan) is a full-stack developer from Myanmar, based in Bangkok. Born in Mandalay in 2006 and raised in Yangon, he taught himself to code at 13, earned A grades in IGCSE Computer Science and Physics, and taught IGCSE Computer Science before he turned 18.",
  long:
    "Since moving to Thailand in 2023 he has completed a Higher Diploma in Software Engineering, studied for a BSc in Computer Science with the University of Roehampton, and worked on production software: Power Platform apps for CLaaS2SaaS and, today, the e-commerce platform of Seinn Yaung So Manufacturing. In his own time he builds tools in and for his community — a point-of-sale system for his family's shop in Yangon, a Burmese voice-over studio, and an app that reminds foreigners in Thailand of their 90-day reports.",
  values: [
    {
      title: "Software in my own language",
      body: "Most tools don't speak Burmese well. I build ones that do, from narrated videos to translated reading.",
    },
    {
      title: "Small businesses first",
      body: "My parents run a snack and bakery shop. I build for counters like theirs: offline-first, quick to learn.",
    },
    {
      title: "Help for people far from home",
      body: "I know what it's like to be new in a country. Small reminders and clear paperwork make a real difference.",
    },
  ],
};

export const work = [
  {
    role: "Full-stack developer",
    org: "Seinn Yaung So Manufacturing Co., Ltd",
    where: "Bangkok",
    years: "2026 – now",
    body: "Own the company's e-commerce site end to end: front-end and back-end changes, product and dealer data, performance, documentation and day-to-day support for the team.",
  },
  {
    role: "Technology associate",
    org: "CLaaS2SaaS",
    where: "Remote",
    years: "2025 – 2026",
    body: "Built business apps and automated workflows with Power Apps, Power Pages and Dataverse; worked on full-stack, UI and cloud-migration projects.",
  },
  {
    role: "Computer science instructor",
    org: "Light English Class For All",
    where: "Yangon",
    years: "2022 – 2023",
    body: "Taught the IGCSE O Level Computer Science curriculum, planned lessons and schedules, kept student records, and built the school's website.",
  },
  {
    role: "Relief volunteer",
    org: "COVID-19 community relief",
    where: "Yangon",
    years: "2020",
    body: "Helped distribute food and medicine to affected families and organise community outreach.",
  },
];

export type Project = {
  name: string;
  why: string;
  what: string;
  stack: string[];
  href?: string;
  featured?: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    name: "InformMe",
    year: "2026",
    featured: true,
    why: "Every foreigner in Thailand has to report their address every 90 days, and it's easy to forget.",
    what: "An Android app that tracks each deadline and sends a reminder before it's due. Visa data stays on the phone.",
    stack: ["Expo", "React Native", "SQLite", "Supabase"],
    href: "https://github.com/saihanhtet/InformMe",
  },
  {
    name: "Aung Su Chwe POS",
    year: "2026",
    featured: true,
    why: "My parents' shop in Yangon needed a till that keeps working when the internet doesn't.",
    what: "A desktop point-of-sale with barcode scanning and receipts, offline-first on SQLite, syncing to the cloud when it can.",
    stack: ["Electrobun", "React", "SQLite", "Supabase"],
    href: "https://github.com/saihanhtet/aungsuchwe-pos",
  },
  {
    name: "Voice Studio",
    year: "2026",
    why: "Making a Burmese video with voice-over and subtitles took hours.",
    what: "A desktop app that turns a script into a narrated video with Burmese text-to-speech and timed captions.",
    stack: ["Bun", "Electrobun", "TypeScript"],
    href: "https://github.com/saihanhtet/voiceover-mm",
  },
  {
    name: "Novi",
    year: "2025",
    why: "Good novels rarely reach readers in their own language.",
    what: "A mobile reader that detects a book's language and translates it with AI, so you can read it in yours.",
    stack: ["Flutter", "Dart", "AI translation"],
  },
  {
    name: "Light English Class website",
    year: "2024",
    why: "The school I taught at needed a home online.",
    what: "A website and backend for Light English Class For All, built while I was teaching there.",
    stack: ["React", "Vite", "Python"],
    href: "https://github.com/saihanhtet/LightEnglishClassForAll",
  },
];

export const education = [
  {
    title: "BSc Computer Science (top-up)",
    org: "University of Roehampton",
    years: "2024 – 2026",
    note: "Studied in Bangkok · certificate expected Jan 2027",
  },
  {
    title: "Higher Diploma in Software Engineering",
    org: "Lithan EduCLaaS",
    years: "2023 – 2024",
  },
  {
    title: "BTEC International Level 3 Foundation Diploma in IT",
    org: "Pearson",
    years: "2022 – 2023",
    note: "Distinction",
  },
  {
    title: "IGCSE O Level",
    org: "Cambridge",
    years: "Sat at 17",
    note: "A Physics · A Computer Science · B Mathematics",
  },
];

export const certificates = [
  { title: "Fundamental IT Engineer (FE)", org: "ITPEC", years: "2022 – 2023" },
  { title: "Introduction to Cybersecurity", org: "Cisco Networking Academy" },
  { title: "Linux Unhatched", org: "Cisco Networking Academy" },
];

export const toolbox = [
  { group: "Code", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "Dart", "PHP"] },
  { group: "Web", items: ["React", "Next.js", "Node.js", "Django", "Laravel", "Tailwind CSS"] },
  { group: "Apps", items: ["React Native / Expo", "Electron", "Electrobun", "Flutter"] },
  { group: "Data", items: ["PostgreSQL", "SQLite", "MongoDB", "Supabase", "Neon"] },
  { group: "Business", items: ["Power Apps", "Power Pages", "Dataverse"] },
  { group: "Everyday", items: ["Git", "Linux", "Vercel"] },
];

export const languages = [
  { name: "Burmese", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Thai", level: "Basic" },
  { name: "Japanese", level: "Basic" },
];
