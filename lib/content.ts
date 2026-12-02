// Single source of truth for the public portfolio copy.
// Everything here is about Ivan's own story; keep private details
// (IDs, addresses, phone numbers, family names) out of this file.

export const profile = {
  name: "Sai Han Htet",
  nickname: "Ivan",
  role: "Software engineer",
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
  { label: "Works at", value: "DataSea" },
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
      "Some of my favourite memories are family days at Shwedagon Pagoda and getting soaked every Thingyan, the water festival that welcomes the new year.",
      "At 13 I wrote my first lines of Python. A computer will patiently do anything you can explain to it clearly — I liked that then, and I still do.",
    ],
    photos: [
      {
        src: "/photos/shwedagon-family.jpg",
        alt: "Ivan as a child in a golden ceremonial costume with his family at Shwedagon Pagoda",
        caption: "With my family at Shwedagon Pagoda",
        w: 720,
        h: 960,
      },
      {
        src: "/photos/shwedagon-procession.jpg",
        alt: "A family procession with golden umbrellas going up the escalator at Shwedagon Pagoda",
        caption: "Golden umbrellas, all the way up",
        w: 720,
        h: 960,
      },
      {
        src: "/photos/thingyan.jpg",
        alt: "Young Ivan in a yellow T-shirt holding a water gun on a wet Yangon street during Thingyan",
        caption: "Thingyan in Yangon, armed and ready",
        w: 620,
        h: 810,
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
    photos: [
      {
        src: "/photos/yangon-room.jpg",
        alt: "Ivan taking a mirror selfie with big headphones on, at home in Yangon",
        caption: "Headphones on, studying at home in Yangon",
        w: 702,
        h: 1000,
      },
    ],
  },
  {
    id: "teaching",
    no: "03",
    place: "Yangon",
    years: "2022 – 2023",
    title: "Teaching what I had just learned",
    body: [
      "In February 2022, Light English Class For All gave me my first job: teaching IGCSE O Level Computer Science to students not much younger than me.",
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
        w: 1526,
        h: 470,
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
      "Alongside class I started working: an internship with CLaaS2SaaS building Power Platform apps, then software engineering for Seinn Yaung So's machinery marketplace and Workify's maintenance platform. Today I'm a software engineer at DataSea, an AI training-data company, working remotely from Bangkok.",
      "In the evenings I build small tools for people back home, and I've started learning cybersecurity too.",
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
    "Sai Han Htet (Ivan) is a software engineer from Myanmar, based in Bangkok. Born in Mandalay in 2006 and raised in Yangon, he taught himself to code at 13, earned A grades in IGCSE Computer Science and Physics, and taught IGCSE Computer Science before he turned 18.",
  long:
    "Since moving to Thailand in 2023 he has completed a Higher Diploma in Software Engineering, studied for a BSc in Computer Science with the University of Roehampton, and shipped production software at CLaaS2SaaS, Seinn Yaung So Manufacturing and Workify. He is now a software engineer at DataSea. In his own time he builds tools in and for his community — a point-of-sale system for his family's shop in Yangon, a Burmese voice-over studio, and an app that reminds foreigners in Thailand of their 90-day reports.",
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
    role: "Software engineer",
    org: "DataSea",
    where: "Remote · Los Angeles",
    years: "Aug 2026 – now",
    body: "Build the website and lead funnel for an AI training-data company: marketing pages, inquiry and waitlist flows, and the admin panel the team uses to follow up.",
  },
  {
    role: "Software engineer",
    org: "Workify",
    where: "Remote · United States",
    years: "May – Jul 2026",
    body: "Worked on Workify's web platform for machinery dealers, which brings maintenance, assets and repair knowledge into one place.",
  },
  {
    role: "Software engineer",
    org: "Seinn Yaung So Manufacturing Co., Ltd",
    where: "Hybrid · Thailand",
    years: "Jan – May 2026",
    body: "Built and maintained the company's bilingual machinery marketplace: front-end and back-end changes, product and dealer data, performance, documentation and support.",
  },
  {
    role: "Technology associate (intern)",
    org: "CLaaS2SaaS",
    where: "Remote · Singapore",
    years: "Apr 2025 – Jan 2026",
    body: "Built business apps and automated workflows with Power Apps, Power Pages and Dataverse; worked on full-stack, UI and cloud-migration projects.",
  },
  {
    role: "Computer science instructor",
    org: "Light English Class For All",
    where: "Hybrid · Yangon",
    years: "Feb 2022 – Mar 2023",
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

export type Shipped = {
  name: string;
  role: string;
  what: string;
  stack: string[];
  href: string;
  image: string;
};

export const shipped: Shipped[] = [
  {
    name: "DataSea",
    role: "Software engineer · 2026 – now",
    what: "Website for an AI training-data company, with contact and waitlist funnels and an admin panel for leads.",
    stack: ["Next.js", "React", "Supabase", "Resend"],
    href: "https://www.joindatasea.com/",
    image: "/photos/work-datasea.jpg",
  },
  {
    name: "Seinn Yaung So",
    role: "Software engineer · 2026",
    what: "Bilingual Burmese–English marketplace for a Yangon farm-machinery company: showroom, sales, spare parts and service.",
    stack: ["Next.js", "next-intl", "Prisma", "Supabase"],
    href: "https://seinnyaungso.com/en",
    image: "/photos/work-seinnyaungso.jpg",
  },
  {
    name: "Workify",
    role: "Software engineer · 2026",
    what: "Maintenance and asset-management platform for machinery dealers, from fault alerts to guided repair.",
    stack: ["Next.js", "Supabase", "Drizzle", "Stripe"],
    href: "https://joinworkify.com/",
    image: "/photos/work-workify.jpg",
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
  { title: "Introduction to Cybersecurity", org: "Cisco Networking Academy", years: "Feb 2026" },
  { title: "NDG Linux Unhatched", org: "Cisco Networking Academy", years: "Feb 2026" },
  { title: "AWS Academy Cloud Architecting", org: "Amazon Web Services", years: "Jul 2023" },
  { title: "AWS Academy Cloud Foundations", org: "Amazon Web Services", years: "Mar 2023" },
  { title: "JavaScript Algorithms and Data Structures", org: "freeCodeCamp", years: "Jan 2023" },
  { title: "Fundamental IT Engineer (FE)", org: "ITPEC", years: "2022 – 2023" },
  { title: "Responsive Web Design", org: "freeCodeCamp", years: "Nov 2021" },
];

export const toolbox = [
  { group: "Code", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "Dart", "PHP"] },
  { group: "Web", items: ["React", "Next.js", "Node.js", "Django", "Laravel", "Tailwind CSS"] },
  { group: "Apps", items: ["React Native / Expo", "Electron", "Electrobun", "Flutter"] },
  { group: "Data", items: ["PostgreSQL", "SQLite", "MongoDB", "Supabase", "Neon"] },
  { group: "Business", items: ["Power Apps", "Power Pages", "Dataverse"] },
  { group: "Everyday", items: ["Git", "Linux", "AWS", "Vercel"] },
];

export const languages = [
  { name: "Burmese", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Thai", level: "Basic" },
  { name: "Japanese", level: "Basic" },
];
