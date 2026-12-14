export type Locale = "id" | "en";

// Public facts only: never import the source CV/knowledge base into this app.
export const profile = {
  name: "Rofif Ramadhan Khoirulloh Sowija",
  shortName: "Rofif Ramadhan",
  email: "rofiframadhan123@gmail.com",
  github: "https://github.com/rofiframadhanks",
  linkedin: "https://www.linkedin.com/in/rofiframadhanks",
  portrait: "/portraits/rofif-black-tshirt-portrait.webp",
  portraitCutout: "/portraits/rofif-popout-hd.webp",
};
// Repository supplied by the portfolio owner, independently of the CV.
export const sidoraRepository = "https://github.com/Aldoptma0704/SIDORA";
export const skillGroups = [
  ["HTML", "CSS", "JavaScript", "React.js"],
  ["PHP", "Laravel", "MySQL"],
  ["Selenium WebDriver", "Figma", "Canva", "Adobe Creative Suite"],
];
export const additionalSkills = [
  "Python",
  "C++",
  "Java",
  "Microsoft Word",
  "Excel",
  "PowerPoint",
];

export interface Dictionary {
  meta: { title: string; description: string };
  navigation: {
    home: string;
    about: string;
    projects: string;
    experience: string;
    contact: string;
  };
  accessibility: {
    skip: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    toId: string;
    toEn: string;
    home: string;
    github: string;
    linkedin: string;
  };
  hero: {
    eyebrow: string;
    profession: string;
    intro: string;
    cta: string;
    previewCv: string;
    scroll: string;
    hello: string;
    detail: string;
  };
  about: {
    label: string;
    title: string;
    accent: string;
    paragraphs: string[];
    degree: string;
    gpa: string;
    location: string;
    portraitAlt: string;
    greeting: string;
  };
  skills: {
    label: string;
    title: string;
    accent: string;
    description: string;
    categories: string[];
    categoryNotes: string[];
    additional: string;
  };
  project: {
    label: string;
    title: string;
    accent: string;
    heading: string;
    summary: string;
    context: string;
    features: string[];
    contributionLabel: string;
    contribution: string;
    testingLabel: string;
    testing: string;
    illustration: string;
    year: string;
    repositoryLabel: string;
    repositoryHint: string;
  };
  experience: {
    label: string;
    title: string;
    accent: string;
    description: string;
    items: {
      role: string;
      organization: string;
      period: string;
      kind: string;
      highlights: string[];
      photo?: { src: string; alt: string; caption: string };
    }[];
    organizationsTitle: string;
    organizations: {
      name: string;
      role: string;
      period: string;
      summary: string;
    }[];
  };
  education: {
    label: string;
    title: string;
    accent: string;
    items: {
      school: string;
      degree: string;
      period: string;
      result: string;
      detail: string;
    }[];
    trainingTitle: string;
    training: { name: string; issuer: string; year: string }[];
  };
  contact: {
    label: string;
    title: string;
    accent: string;
    description: string;
    cta: string;
    location: string;
  };
  footer: { note: string; top: string };
}

export const dictionaries = {
  id: {
    meta: {
      title: "Rofif Ramadhan — Pengembangan Web & Sistem Informasi",
      description:
        "Portofolio Rofif Ramadhan Khoirulloh Sowija, lulusan Ilmu Komputer Universitas Lampung. Kenali proyek SIDORA, kemampuan web, dan pengalamannya.",
    },
    navigation: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
    },
    accessibility: {
      skip: "Lewati ke konten utama",
      openMenu: "Buka menu navigasi",
      closeMenu: "Tutup menu navigasi",
      language: "Pilih bahasa",
      toId: "Tampilkan dalam bahasa Indonesia",
      toEn: "Switch to English",
      home: "rofifrmdhn_ — kembali ke beranda",
      github: "Kunjungi GitHub Rofif",
      linkedin: "Kunjungi LinkedIn Rofif (buka tab baru)",
    },
    hero: {
      eyebrow: "SELAMAT DATANG DI RUANG KREATIF SAYA",
      profession: "Lulusan Ilmu Komputer · Pengembangan Web & Sistem Informasi",
      intro:
        "Halo, saya Rofif. Senang membangun aplikasi web, merangkai ide, dan terus belajar hal baru.",
      cta: "Jelajahi proyek",
      previewCv: "Lihat CV",
      scroll: "Gulir untuk mengenal saya",
      hello: "HALO!",
      detail: "KODE. KREASI. KOLABORASI.",
    },
    about: {
      label: "01 / DI BALIK LAYAR",
      title: "Sedikit tentang",
      accent: "saya.",
      paragraphs: [
        "Saya Rofif Ramadhan Khoirulloh Sowija, lulusan Ilmu Komputer Universitas Lampung. Saya tertarik pada pengembangan web dan bagaimana sistem informasi membantu pekerjaan sehari-hari.",
        "Saya menggunakan React.js, Laravel, JavaScript, dan MySQL untuk mengembangkan aplikasi web. Pengalaman membangun SIDORA mengajak saya terlibat dalam pengelolaan dokumen, alur persetujuan, akses berbasis peran, dan pengujian fungsional.",
        "Di luar kode, saya terlibat dalam desain, multimedia, serta kegiatan organisasi. Saya menghargai ketelitian, kolaborasi, dan proses belajar yang berkelanjutan.",
      ],
      degree: "S1 Ilmu Komputer",
      gpa: "IPK 3,59 / 4,00",
      location: "Berbasis di Bandar Lampung",
      portraitAlt:
        "Foto Rofif Ramadhan dengan efek keluar dari layar komputer pixel-art.",
      greeting: "Hai, saya Rofif!",
    },
    skills: {
      label: "02 / PERANGKAT KERJA",
      title: "Kemampuan &",
      accent: "teknologi.",
      description:
        "Teknologi dan perangkat yang saya gunakan untuk mengubah ide menjadi aplikasi dan karya visual.",
      categories: ["Frontend", "Backend & Database", "Testing & Design Tools"],
      categoryNotes: [
        "Membangun antarmuka web.",
        "Mengelola logika dan data aplikasi.",
        "Menguji fungsi dan mengolah ide visual.",
      ],
      additional: "Kemampuan lainnya",
    },
    project: {
      label: "03 / PROYEK PILIHAN",
      title: "Dari ide ke",
      accent: "implementasi.",
      heading: "Sistem pengelolaan surat berbasis web.",
      summary:
        "SIDORA adalah sistem pengelolaan persuratan yang saya kembangkan saat magang di Dinas Tenaga Kerja dan Transmigrasi Provinsi Lampung.",
      context:
        "Mendukung pengelolaan dokumen dengan alur persetujuan dan hak akses sesuai peran pengguna.",
      features: [
        "Pengelolaan dokumen",
        "Alur persetujuan",
        "Akses berbasis peran",
      ],
      contributionLabel: "KONTRIBUSI SAYA",
      contribution: "Pengembangan aplikasi web dan pengujian fungsional.",
      testingLabel: "PENGUJIAN",
      testing: "Pengujian fungsional menggunakan Selenium WebDriver.",
      illustration: "ILUSTRASI ALUR SISTEM",
      year: "PROYEK MAGANG / 2024",
      repositoryLabel: "Lihat kode di GitHub",
      repositoryHint: "Lihat kode di GitHub — SIDORA (buka tab baru)",
    },
    experience: {
      label: "04 / PERJALANAN SAYA",
      title: "Belajar melalui",
      accent: "pengalaman.",
      description:
        "Pengalaman teknis, kepemimpinan, dan kolaborasi yang membentuk cara saya bekerja.",
      items: [
        {
          role: "IT Intern — Pengembangan Web",
          organization: "Dinas Tenaga Kerja dan Transmigrasi Provinsi Lampung",
          period: "Juli – Agustus 2024",
          kind: "MAGANG",
          highlights: [
            "Mengembangkan SIDORA menggunakan Laravel dan MySQL.",
            "Mengimplementasikan pengelolaan dokumen, alur persetujuan, dan akses berbasis peran.",
            "Melakukan pengujian fungsional menggunakan Selenium WebDriver.",
          ],
          photo: {
            src: "/images/experience/internship-disnaker.jpeg",
            alt:
              "Empat orang berfoto di depan kantor Disnaker; salah satunya memegang laptop.",
            caption: "Dokumentasi bersama tim saat magang IT di Disnaker Lampung.",
          },
        },
        {
          role: "Ketua Pelaksana",
          organization:
            "Pelatihan Desain Grafis Untuk Mahasiswa Baru Ilmu Komputer 2024",
          period: "Juni 2024",
          kind: "KEPEMIMPINAN",
          highlights: [
            "Memimpin kegiatan dari perencanaan hingga evaluasi.",
            "Mengoordinasikan tim, mengawasi operasional, dan mengambil keputusan untuk mencapai tujuan kegiatan.",
          ],
          photo: {
            src: "/images/experience/event-chairperson.jpeg",
            alt: "Rofif berbicara di hadapan peserta sambil memegang mikrofon.",
            caption: "Menyampaikan sambutan sebagai ketua pelaksana.",
          },
        },
      ],
      organizationsTitle: "Ruang tumbuh lainnya",
      organizations: [
        {
          name: "HIMAKOM Universitas Lampung",
          role: "Anggota Divisi Media dan Informasi",
          period: "Januari – Desember 2024",
          summary:
            "Mengelola konten media sosial, mendokumentasikan kegiatan, dan mendukung citra digital organisasi.",
        },
        {
          name: "Computer Science Showdown 2024",
          role: "Anggota Divisi Desain dan Multimedia",
          period: "Oktober 2024",
          summary:
            "Mendesain konten media sosial serta mendokumentasikan kegiatan melalui foto, video, dan penyuntingan multimedia.",
        },
        {
          name: "Technology Social Net Play 2020",
          role: "Koordinator Divisi E-Sports & Anggota Divisi Desain",
          period: "Mei 2020 – April 2021",
          summary:
            "Membuat konten multimedia, mendokumentasikan kegiatan, dan mengoordinasikan kompetisi e-sports.",
        },
      ],
    },
    education: {
      label: "05 / TERUS BELAJAR",
      title: "Pendidikan &",
      accent: "pengembangan diri.",
      items: [
        {
          school: "Universitas Lampung",
          degree: "Sarjana Ilmu Komputer",
          period: "Agustus 2022 – Agustus 2026",
          result: "IPK 3,59 / 4,00",
          detail:
            "Mata kuliah relevan: Pemrograman Web, Sistem Basis Data, Analisis dan Perancangan Sistem Informasi, Rekayasa Perangkat Lunak, dan Interaksi Manusia dan Komputer.",
        },
        {
          school: "SMAN 15 Bandar Lampung",
          degree: "Ilmu Pengetahuan Alam (IPA)",
          period: "Agustus 2019 – April 2022",
          result: "Nilai akhir 86,84 / 100,00",
          detail:
            "Aktif di Technology Social Net Play (TSNP), organisasi siswa di bidang teknologi, desain, dan multimedia.",
        },
      ],
      trainingTitle: "Sertifikasi & pelatihan",
      training: [
        {
          name: "TOEFL English Proficiency Test",
          issuer: "Skor 453",
          year: "2026",
        },
        {
          name: "IoT and Artificial Intelligence in Business",
          issuer: "Jurusan Ilmu Komputer, Universitas Lampung",
          year: "2023",
        },
        { name: "Java Foundations", issuer: "Oracle Academy", year: "2023" },
        {
          name: "English Extracurricular Program",
          issuer: "Language Center, University of Lampung",
          year: "2022",
        },
      ],
    },
    contact: {
      label: "06 / MULAI PERCAKAPAN",
      title: "Punya peluang?",
      accent: "Mari terhubung.",
      description:
        "Mari berbincang tentang pengembangan web, sistem informasi, atau kesempatan untuk berkarya bersama.",
      cta: "Kirim email",
      location: "Bandar Lampung, Lampung, Indonesia",
    },
    footer: {
      note: "Dibuat dengan rasa ingin tahu & perhatian pada detail.",
      top: "Kembali ke atas",
    },
  },
  en: {
    meta: {
      title: "Rofif Ramadhan — Web Development & Information Systems",
      description:
        "The portfolio of Rofif Ramadhan Khoirulloh Sowija, a Computer Science graduate from Universitas Lampung. Explore SIDORA, technical skills, and experience.",
    },
    navigation: {
      home: "Home",
      about: "About",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    accessibility: {
      skip: "Skip to main content",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      language: "Choose language",
      toId: "Tampilkan dalam bahasa Indonesia",
      toEn: "Switch to English",
      home: "rofifrmdhn_ — back to home",
      github: "Visit Rofif on GitHub",
      linkedin: "Visit Rofif on LinkedIn (opens a new tab)",
    },
    hero: {
      eyebrow: "WELCOME TO MY LITTLE CORNER OF THE INTERNET",
      profession:
        "Computer Science Graduate · Web Development & Information Systems",
      intro:
        "Hi, I'm Rofif. I enjoy building web applications, connecting ideas, and learning something new.",
      cta: "Explore my project",
      previewCv: "View CV",
      scroll: "Scroll to get to know me",
      hello: "HELLO!",
      detail: "CODE. CREATE. COLLABORATE.",
    },
    about: {
      label: "01 / BEHIND THE SCREEN",
      title: "A little about",
      accent: "me.",
      paragraphs: [
        "I'm Rofif Ramadhan Khoirulloh Sowija, a Computer Science graduate from Universitas Lampung. I'm interested in web development and how information systems can support everyday work.",
        "I use React.js, Laravel, JavaScript, and MySQL to develop web applications. Building SIDORA gave me experience with document management, approval workflows, role-based access, and functional testing.",
        "Beyond code, I take part in design, multimedia, and organizational activities. I value thoughtful implementation, collaboration, and continuous learning.",
      ],
      degree: "Bachelor's in Computer Science",
      gpa: "GPA 3.59 / 4.00",
      location: "Based in Bandar Lampung",
      portraitAlt:
        "Portrait of Rofif Ramadhan appearing to emerge from a pixel-art computer screen.",
      greeting: "Hi, I'm Rofif!",
    },
    skills: {
      label: "02 / MY TOOLKIT",
      title: "Skills &",
      accent: "technologies.",
      description:
        "The technologies and tools I use to turn ideas into web applications and visual work.",
      categories: ["Frontend", "Backend & Database", "Testing & Design Tools"],
      categoryNotes: [
        "Building web interfaces.",
        "Working with application logic and data.",
        "Testing functionality and shaping visual ideas.",
      ],
      additional: "Also in my toolkit",
    },
    project: {
      label: "03 / SELECTED WORK",
      title: "From an idea to",
      accent: "implementation.",
      heading: "Web-based correspondence management.",
      summary:
        "SIDORA is a correspondence management system I developed during my internship at Dinas Tenaga Kerja dan Transmigrasi Provinsi Lampung.",
      context:
        "Supporting document management with approval workflows and access based on user roles.",
      features: [
        "Document management",
        "Approval workflows",
        "Role-based access",
      ],
      contributionLabel: "MY CONTRIBUTION",
      contribution: "Web application development and functional testing.",
      testingLabel: "TESTING",
      testing: "Functional testing with Selenium WebDriver.",
      illustration: "ILLUSTRATIVE SYSTEM WORKFLOW",
      year: "INTERNSHIP PROJECT / 2024",
      repositoryLabel: "View code on GitHub",
      repositoryHint: "View code on GitHub — SIDORA (opens a new tab)",
    },
    experience: {
      label: "04 / MY JOURNEY",
      title: "Learning through",
      accent: "experience.",
      description:
        "Technical work, leadership, and collaboration that shape the way I work.",
      items: [
        {
          role: "IT Intern — Web Development",
          organization: "Dinas Tenaga Kerja dan Transmigrasi Provinsi Lampung",
          period: "July – August 2024",
          kind: "INTERNSHIP",
          highlights: [
            "Developed SIDORA using Laravel and MySQL.",
            "Implemented document management, approval workflows, and role-based access.",
            "Performed functional testing with Selenium WebDriver.",
          ],
          photo: {
            src: "/images/experience/internship-disnaker.jpeg",
            alt:
              "Four people pose outside the Disnaker office; one of them is holding a laptop.",
            caption: "With the internship team at the Lampung labor office.",
          },
        },
        {
          role: "Chief Executive",
          organization:
            "Pelatihan Desain Grafis Untuk Mahasiswa Baru Ilmu Komputer 2024",
          period: "June 2024",
          kind: "LEADERSHIP",
          highlights: [
            "Led the event from planning through evaluation.",
            "Coordinated the team, oversaw operations, and made key decisions to achieve the event objectives.",
          ],
          photo: {
            src: "/images/experience/event-chairperson.jpeg",
            alt: "Rofif speaking to attendees while holding a microphone.",
            caption: "Giving remarks as event chair.",
          },
        },
      ],
      organizationsTitle: "More places I've grown",
      organizations: [
        {
          name: "HIMAKOM Universitas Lampung",
          role: "Media and Information Division Member",
          period: "January – December 2024",
          summary:
            "Managed social media content, documented activities, and supported the organization's digital presence.",
        },
        {
          name: "Computer Science Showdown 2024",
          role: "Design and Multimedia Division Member",
          period: "October 2024",
          summary:
            "Designed social media content and documented activities through photography, videography, and multimedia editing.",
        },
        {
          name: "Technology Social Net Play 2020",
          role: "E-Sports Division Coordinator & Design Division Member",
          period: "May 2020 – April 2021",
          summary:
            "Created multimedia content, documented activities, and coordinated e-sports competitions.",
        },
      ],
    },
    education: {
      label: "05 / ALWAYS LEARNING",
      title: "Education &",
      accent: "growth.",
      items: [
        {
          school: "Universitas Lampung",
          degree: "Bachelor's Degree in Computer Science",
          period: "August 2022 – August 2026",
          result: "GPA 3.59 / 4.00",
          detail:
            "Relevant coursework: Web Programming, Database Systems, Information Systems Analysis and Design, Software Engineering, and Human-Computer Interaction.",
        },
        {
          school: "SMAN 15 Bandar Lampung",
          degree: "Natural Sciences (IPA)",
          period: "August 2019 – April 2022",
          result: "Final score 86.84 / 100.00",
          detail:
            "Active in Technology Social Net Play (TSNP), a student organization focused on technology, design, and multimedia.",
        },
      ],
      trainingTitle: "Certifications & training",
      training: [
        {
          name: "TOEFL English Proficiency Test",
          issuer: "Score 453",
          year: "2026",
        },
        {
          name: "IoT and Artificial Intelligence in Business",
          issuer: "Department of Computer Science, University of Lampung",
          year: "2023",
        },
        { name: "Java Foundations", issuer: "Oracle Academy", year: "2023" },
        {
          name: "English Extracurricular Program",
          issuer: "Language Center, University of Lampung",
          year: "2022",
        },
      ],
    },
    contact: {
      label: "06 / SAY HELLO",
      title: "An opportunity in mind?",
      accent: "Let's connect.",
      description:
        "Let's talk about web development, information systems, or an opportunity to build something together.",
      cta: "Send an email",
      location: "Bandar Lampung, Lampung, Indonesia",
    },
    footer: {
      note: "Made with curiosity & an eye for detail.",
      top: "Back to top",
    },
  },
} satisfies Record<Locale, Dictionary>;

export function isLocale(value: string | undefined): value is Locale {
  return value === "id" || value === "en";
}
