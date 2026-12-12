// Data Portofolio Muhammad Ilhamsyah — Web Development, Fullstack & TKJ

window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Ilhamsyah",
    shortName: "Ilhamsyah",
    roleTitles: [
      "Fullstack Web Developer",
      "Siswa TKJ — SMK Bina Rahayu",
      "Adobe Illustrator & UI Builder",
      "Network & MikroTik Enthusiast"
    ],
    email: "muhammadilhamsyah.dev@gmail.com",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=muhammadilhamsyah.dev@gmail.com",
    whatsappDisplay: "+62 858-9347-6246",
    whatsappUrl: "https://wa.me/6285893476246",
    instagramHandle: "@mhmdilh4m__",
    instagramUrl: "https://www.instagram.com/mhmdilh4m__?hvrq=MTkyczFkd3BwcGo0ag==",
    tiktokHandle: "@jefrihamm",
    tiktokUrl: "https://www.tiktok.com/@jefrihamm?is_from_webapp=1&sender_device=pc",
    photo: "assets/img/profile.jpg"
  },

  experiences: [
    {
      badge: "Web & Desain",
      org: "Proyek Mandiri & Kolaborasi UMKM",
      title: "Frontend Web Developer & Desain Grafis",
      icon: "code",
      points: [
        "Merancang antarmuka web modern yang responsif, bersih, dan terstruktur untuk kebutuhan portofolio maupun branding UMKM.",
        "Membuat aset visual, logo, dan X-banner promosi UMKM (seperti Kue Subuh Ibu Sabeni) menggunakan Adobe Illustrator.",
        "Mengoptimalkan performa halaman, aksesibilitas mobile, serta struktur HTML/CSS/JavaScript yang rapi."
      ]
    },
    {
      badge: "Fullstack",
      org: "Aplikasi Web & REST API",
      title: "Fullstack Web Developer",
      icon: "layers",
      points: [
        "Membangun alur aplikasi end-to-end mulai dari UI frontend, logika backend (Node.js / PHP), hingga penyimpanan basis data MySQL & PostgreSQL.",
        "Mengintegrasikan REST API, validasi form, manajemen autentikasi pengguna, serta dashboard monitoring data real-time.",
        "Mengelola deployment aplikasi web dan version control menggunakan Git serta GitHub."
      ]
    },
    {
      badge: "Praktikum TKJ",
      org: "SMK Bina Rahayu — Lab TKJ",
      title: "Praktikum Jaringan Komputer & Infrastruktur",
      icon: "network",
      points: [
        "Melakukan konfigurasi router MikroTik (DHCP Server, NAT, Hotspot, Bandwidth Limiter, Firewall, dan Routing Static/Dynamic).",
        "Merancang topologi jaringan LAN/VLAN dan simulasi routing/switching menggunakan Cisco Packet Tracer.",
        "Melakukan crimping kabel UTP (Straight & Cross), pengenalan terminasi Fiber Optic, perakitan PC, serta administrasi dasar Linux Server (Debian/Ubuntu)."
      ]
    },
    {
      badge: "Ketarunaan",
      org: "Pembinaan Karakter & Kedisiplinan",
      title: "Kegiatan Ketarunaan SMK",
      icon: "shield",
      points: [
        "Melatih kedisiplinan tinggi, ketepatan waktu, etika kerja, dan mental tangguh melalui pembinaan ketarunaan rutin.",
        "Mengasah kemampuan kepemimpinan, baris-berbaris (PBB), koordinasi tim, dan tanggung jawab dalam kegiatan lapangan.",
        "Menerapkan nilai ketarunaan (disiplin, rapi, dan fokus solusi) saat menangani troubleshooting jaringan maupun pengembangan proyek web."
      ]
    }
  ],

  techStack: [
    {
      category: "Frontend & Desain",
      subtitle: "Antarmuka Web & Aset Visual",
      icon: "layout",
      items: [
        { name: "HTML5 & Semantic Web", color: "#c2410c" },
        { name: "CSS3 & Responsive Grid", color: "#0369a1" },
        { name: "JavaScript (ES6+)", color: "#a16207" },
        { name: "TypeScript", color: "#1d4ed8" },
        { name: "React / Next.js", color: "#0e7490" },
        { name: "Tailwind CSS", color: "#0f766e" },
        { name: "Adobe Illustrator", color: "#b45309" },
        { name: "Figma UI/UX", color: "#be185d" }
      ]
    },
    {
      category: "Backend & Informatika",
      subtitle: "Logika Server, API & Database",
      icon: "database",
      items: [
        { name: "Node.js & Express", color: "#22c55e" },
        { name: "PHP & Laravel", color: "#ef4444" },
        { name: "RESTful API", color: "#6366f1" },
        { name: "MySQL", color: "#0ea5e9" },
        { name: "PostgreSQL", color: "#3b82f6" },
        { name: "Git & GitHub", color: "#f8fafc" },
        { name: "Python Dasar", color: "#eab308" },
        { name: "JSON & Auth JWT", color: "#c084fc" }
      ]
    },
    {
      category: "TKJ & Networking",
      subtitle: "Infrastruktur, Server & Router",
      icon: "server",
      items: [
        { name: "MikroTik RouterOS", color: "#22d3ee" },
        { name: "Cisco Packet Tracer", color: "#38bdf8" },
        { name: "Linux Debian / Ubuntu", color: "#f43f5e" },
        { name: "TCP/IP & Subnetting VLSM", color: "#10b981" },
        { name: "VLAN & Routing", color: "#818cf8" },
        { name: "Nginx / Apache Server", color: "#34d399" },
        { name: "Fiber Optic & Crimping UTP", color: "#fbbf24" },
        { name: "Wireshark & Troubleshooting", color: "#60a5fa" }
      ]
    }
  ],

  projects: [
    {
      id: "kue-subuh-sabeni",
      title: "UMKM Kue Subuh Ibu Sabeni — Desain Banner & Branding",
      category: "design",
      categoryLabel: "Adobe Illustrator • Proyek Nyata",
      featured: true,
      image: "assets/img/project-kue-subuh.jpg",
      shortDesc:
        "Proyek kolaborasi branding UMKM bersama SMK Bina Rahayu. Desain X-banner, logo usaha, dan tata letak katalog menu jajanan pasar mulai Rp 2.500 dibuat sepenuhnya menggunakan Adobe Illustrator.",
      fullDesc:
        "Proyek nyata di lingkungan SMK Bina Rahayu untuk membantu usaha UMKM Kue Subuh Ibu Sabeni memiliki media promosi visual yang menarik. Seluruh desain X-banner, logo UMKM, tipografi harga, dan tata letak katalog menu (Apem, Lontong, Donat, Ketan, Risol, Klepon) serta daftar paket Arisan, Hajatan, Snack Box, dan Acara Keluarga dikerjakan 100% menggunakan Adobe Illustrator tanpa bahasa pemrograman.",
      tags: ["Adobe Illustrator", "Desain X-Banner", "Logo & Layout", "UMKM Branding"],
      highlights: [
        "Dikerjakan 100% menggunakan Adobe Illustrator (desain vektor, tipografi, dan tata letak cetak) tanpa HTML/CSS/coding.",
        "Merancang logo UMKM, X-banner promosi, dan katalog menu (Apem, Lontong, Donat, Ketan, Risol, Klepon) mulai Rp 2.500.",
        "Kolaborasi langsung bersama program kewirausahaan SMK Bina Rahayu."
      ]
    },
    {
      id: "netpulse-tkj",
      title: "NetPulse TKJ — Dashboard Monitoring Jaringan & MikroTik",
      category: "tkj",
      categoryLabel: "TKJ & Fullstack Web",
      featured: false,
      image: "assets/img/project-netpulse.jpg",
      shortDesc:
        "Aplikasi web monitoring jaringan real-time untuk memantau trafik bandwidth, status uptime router MikroTik, klien hotspot aktif, dan log kesehatan perangkat lab TKJ.",
      fullDesc:
        "Menggabungkan keahlian TKJ dan Fullstack Web Development dalam satu dashboard terpusat. Sistem ini memvisualisasikan topologi node jaringan, grafik lalu lintas upload/download, notifikasi perangkat offline, serta manajemen voucher hotspot sekolah secara rapi.",
      tags: ["React", "Node.js", "MikroTik API", "Chart UI", "TCP/IP"],
      highlights: [
        "Visualisasi status router, access point, dan switch secara terstruktur.",
        "Monitoring pemakaian bandwidth harian dan deteksi latensi tinggi.",
        "Antarmuka web yang bersih dan responsif di desktop maupun ponsel."
      ]
    },
    {
      id: "tkj-lab-portal",
      title: "TKJ Lab & Subnetting Portal — Simulasi Topologi & Modul",
      category: "tkj",
      categoryLabel: "TKJ & Networking",
      featured: false,
      image: "assets/img/project-tkj-lab.jpg",
      shortDesc:
        "Platform web interaktif untuk membantu siswa TKJ menghitung subnetting IP/VLSM secara otomatis, mempelajari topologi jaringan, dan mengakses panduan konfigurasi Linux Debian.",
      fullDesc:
        "Dibangun sebagai alat bantu praktikum TKJ untuk mempercepat perhitungan blok IPv4, CIDR, Broadcast Address, hingga referensi perintah CLI MikroTik dan Linux Server (DNS, DHCP, Web Server Apache/Nginx).",
      tags: ["JavaScript", "VLSM Calculator", "Linux CLI", "Cisco Lab", "UI/UX"],
      highlights: [
        "Kalkulator Subnetting & VLSM instan untuk kebutuhan praktikum jaringan.",
        "Dokumentasi terstruktur konfigurasi DNS, DHCP, dan Firewall dasar.",
        "Referensi cheat-sheet perintah terminal Debian/Ubuntu dan RouterOS."
      ]
    },
    {
      id: "devflow-fullstack",
      title: "DevFlow Workspace — Sistem Manajemen Proyek & Katalog Web Fullstack",
      category: "web",
      categoryLabel: "Fullstack Web Development",
      featured: false,
      image: "assets/img/project-fullstack.jpg",
      shortDesc:
        "Aplikasi web fullstack modern dengan dashboard analitik, manajemen tugas tim, autentikasi pengguna, dan integrasi REST API berbasis database relasional.",
      fullDesc:
        "Aplikasi fullstack yang dirancang untuk melatih arsitektur frontend-backend terpisah. Dilengkapi fitur CRUD penuh, filter status proyek, desain komponen modular, dan pengalaman pengguna yang halus.",
      tags: ["Next.js", "Express API", "PostgreSQL", "Tailwind CSS", "REST API"],
      highlights: [
        "Arsitektur REST API terstruktur dengan validasi input dan autentikasi JWT.",
        "Tampilan dashboard analytics interaktif dengan kartu statistik 3D.",
        "Optimasi query database dan desain responsif lintas perangkat."
      ]
    }
  ],

  certificates: [
    {
      id: "cert-tkj-mtcna",
      domain: "tkj",
      domainLabel: "Sertifikat TKJ",
      year: "2026",
      title: "MTCNA (MikroTik Certified Network Associate)",
      issuer: "MikroTik Training & Kompetensi Jaringan",
      desc: "Kompetensi administrasi MikroTik RouterOS meliputi Firewall, NAT, DHCP, Bridging, Static Routing, Wireless, QoS Simple Queue, dan Tunneling.",
      skills: ["MTCNA", "RouterOS", "Firewall & NAT", "QoS & Routing"]
    },
    {
      id: "cert-tkj-ccna",
      domain: "tkj",
      domainLabel: "Sertifikat TKJ",
      year: "2026",
      title: "CCNA (Cisco Certified Network Associate)",
      issuer: "Cisco Networking Academy / Kompetensi Jaringan",
      desc: "Kompetensi jaringan enterprise mencakup IPv4/IPv6 Subnetting, VLAN & Inter-VLAN Routing, OSPF, EtherChannel, ACL, serta Network Security.",
      skills: ["CCNA", "OSPF & Switching", "VLAN & ACL", "IPv4/IPv6"]
    },
    {
      id: "cert-tkj-mikrotik",
      domain: "tkj",
      domainLabel: "Sertifikat TKJ",
      year: "2025",
      title: "Konfigurasi Jaringan & Manajemen Router MikroTik",
      issuer: "Program Keahlian TKJ — SMK Bina Rahayu",
      desc: "Kompetensi perancangan jaringan LAN/WLAN, konfigurasi NAT, DHCP, Firewall, Queue Bandwidth, dan Hotspot Management.",
      skills: ["MikroTik RouterOS", "NAT & Firewall", "Hotspot", "Subnetting"]
    },
    {
      id: "cert-tkj-security-wan",
      domain: "tkj",
      domainLabel: "Sertifikat TKJ",
      year: "2025",
      title: "Manajemen Jaringan LAN/WAN, VPN & Keamanan Jaringan",
      issuer: "Kompetensi Teknik Komputer & Jaringan",
      desc: "Implementasi segmentasi jaringan, analisis paket dengan Wireshark, konfigurasi VPN Tunnel, serta pengamanan dasar router dan server.",
      skills: ["LAN/WAN", "VPN Tunnel", "Network Security", "Wireshark"]
    },
    {
      id: "cert-tkj-infra",
      domain: "tkj",
      domainLabel: "Sertifikat TKJ",
      year: "2025",
      title: "Administrasi Server Linux & Infrastruktur Fiber Optic Dasar",
      issuer: "Praktikum Kompetensi Keahlian TKJ",
      desc: "Penguasaan instalasi Debian/Ubuntu Server, layanan DNS/DHCP/Web Server, crimping UTP, serta pengenalan terminasi Fiber Optic.",
      skills: ["Debian Server", "Apache/Nginx", "Crimping UTP", "Fiber Optic"]
    },
    {
      id: "cert-tkj-cisco",
      domain: "tkj",
      domainLabel: "Sertifikat TKJ",
      year: "2024",
      title: "Perancangan Topologi & Routing Switching (Packet Tracer)",
      issuer: "Pelatihan Jaringan Komputer Dasar",
      desc: "Simulasi topologi jaringan multi-segmen, konfigurasi VLAN Trunking, Static Routing, dan troubleshooting konektivitas.",
      skills: ["Cisco Packet Tracer", "VLAN", "Static Routing", "TCP/IP"]
    },
    {
      id: "cert-web-react-next",
      domain: "web",
      domainLabel: "Sertifikat Web Dev",
      year: "2026",
      title: "Modern Frontend Engineering — React, Next.js & Tailwind CSS",
      issuer: "Program Pengembangan Web Modern",
      desc: "Pembangunan antarmuka web berbasis komponen modular, state management, routing dinamis, dan optimasi performa halaman.",
      skills: ["React", "Next.js", "Tailwind CSS", "Component UI"]
    },
    {
      id: "cert-web-backend-api",
      domain: "web",
      domainLabel: "Sertifikat Web Dev",
      year: "2026",
      title: "Backend Development, REST API & Manajemen Database SQL",
      issuer: "Sertifikasi Pengembangan Aplikasi Fullstack",
      desc: "Perancangan arsitektur RESTful API, autentikasi JWT, validasi input, serta pengelolaan relasi database MySQL dan PostgreSQL.",
      skills: ["Node.js", "REST API", "PostgreSQL & MySQL", "JWT Auth"]
    },
    {
      id: "cert-web-frontend",
      domain: "web",
      domainLabel: "Sertifikat Web Dev",
      year: "2025",
      title: "Responsive Frontend Web Development & Modern UI/UX",
      issuer: "Pelatihan & Proyek Mandiri Web Development",
      desc: "Penguasaan HTML5 semantik, CSS3 Grid/Flexbox, desain antarmuka responsif, dan optimasi aksesibilitas web lintas perangkat.",
      skills: ["HTML5", "CSS3", "Responsive Design", "UI/UX"]
    },
    {
      id: "cert-web-js",
      domain: "web",
      domainLabel: "Sertifikat Web Dev",
      year: "2025",
      title: "JavaScript Interaktif & Pengembangan Aplikasi Fullstack",
      issuer: "Bootcamp / Studi Mandiri Informatika",
      desc: "Pemrograman JavaScript modern, manipulasi DOM, konsumsi REST API, manajemen state, serta integrasi backend dan database.",
      skills: ["JavaScript ES6+", "Node.js", "REST API", "MySQL"]
    },
    {
      id: "cert-web-git",
      domain: "web",
      domainLabel: "Sertifikat Web Dev",
      year: "2026",
      title: "Version Control Git, Deployment & Kolaborasi Proyek Web",
      issuer: "Sertifikasi Praktik Pengembangan Perangkat Lunak",
      desc: "Pengelolaan repository Git/GitHub, branching workflow, serta deployment proyek web statis maupun fullstack ke cloud hosting.",
      skills: ["Git", "GitHub", "CI/CD Dasar", "Web Deployment"]
    },
    {
      id: "cert-web-seo-perf",
      domain: "web",
      domainLabel: "Sertifikat Web Dev",
      year: "2025",
      title: "Web Performance, Semantic HTML & Technical SEO",
      issuer: "Studi Mandiri & Praktik Web Development",
      desc: "Optimasi kecepatan muat aset, struktur HTML semantik, meta tag SEO, serta pengujian aksesibilitas dan responsivitas web.",
      skills: ["Technical SEO", "Web Performance", "Semantic HTML", "Accessibility"]
    }
  ],

  achievements: [
    {
      title: "Implementasi Branding Adobe Illustrator UMKM Kue Subuh Ibu Sabeni",
      category: "Adobe Illustrator & Kewirausahaan",
      desc: "Merancang materi visual X-banner, logo, dan tata letak promosi cetak menggunakan Adobe Illustrator untuk UMKM lokal bersama SMK Bina Rahayu."
    },
    {
      title: "Penyelesaian Lab Topologi Jaringan & Hotspot Multi-VLAN TKJ",
      category: "Teknik Komputer & Jaringan",
      desc: "Merancang dan menguji konfigurasi router MikroTik, segmentasi IP VLSM, serta manajemen bandwidth stabil dalam simulasi dan praktikum lab sekolah."
    },
    {
      title: "Pengembangan Proyek Portofolio & Dashboard Web Fullstack",
      category: "Fullstack Web Development",
      desc: "Membangun antarmuka web modern berkarakter editorial yang memadukan estetika visual rapi dengan struktur backend dan database yang terorganisir."
    },
    {
      title: "Kedisiplinan & Prestasi Karakter Kegiatan Ketarunaan",
      category: "Ketarunaan SMK",
      desc: "Aktif mengikuti pembinaan ketarunaan untuk membentuk kepemimpinan, kekompakan tim, serta ketahanan kerja di bidang teknologi."
    }
  ],

  initialComments: [
    {
      id: "seed-1",
      name: "Raka Pratama",
      text: "Desain 3D portofolionya rapi banget! Kombinasi skill TKJ jaringan sama Fullstack Web-nya jarang ada yang seimbang begini. Sukses terus Ham!",
      time: "Hari ini • 10:15",
      avatar: ""
    },
    {
      id: "seed-2",
      name: "Dina Kartika",
      text: "Keren banget proyek Kue Subuh Ibu Sabeni-nya ikut membantu UMKM sekitar SMK Bina Rahayu. Tampilan websitenya elegan dan enak dilihat.",
      time: "Kemarin • 19:40",
      avatar: ""
    }
  ]
};
