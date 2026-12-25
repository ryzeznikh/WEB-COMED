/* ==========================================================================
   DATA SITUS COMED  —  cukup edit file ini untuk mengganti isi website
   --------------------------------------------------------------------------
   - Teks dwibahasa ditulis { en: "...", id: "..." }. Bahasa default: Inggris.
   - Teks di dalam [kurung siku] adalah PENANDA. Ganti dengan data asli.
     Di website, penanda otomatis diberi garis putus-putus agar mudah dicari.
   - Kolom yang dikosongkan ("") tidak menjadi tautan rusak.
   - Foto/gambar: taruh berkas di folder yang sama (mis. "foto/ketua.jpg"),
     lalu tulis path-nya.
   ========================================================================== */

/* ---------- 1. KONTAK & PENGATURAN UMUM ---------- */
window.COMED_CONFIG = {
  email:    "",                 // contoh: "comed@contoh.ac.id"
  whatsapp: "",                 // hanya angka, contoh: "6281234567890"
  joinLink: "",                 // link formulir pendaftaran
  footerImage: "",              // foto laut milik COMED untuk latar footer (opsional)
  secretariat: { en: "COMED Secretariat", id: "Sekretariat COMED" },
  address: {
    en: "Faculty of Fisheries and Marine Science, Universitas Diponegoro, Tembalang, Semarang",
    id: "Fakultas Perikanan dan Ilmu Kelautan, Universitas Diponegoro, Tembalang, Semarang"
  },
  tagline: {
    en: "A community at Universitas Diponegoro learning to model the ocean together.",
    id: "Komunitas di Universitas Diponegoro yang belajar memodelkan laut bersama-sama."
  }
};

/* ---------- 2. MEDIA SOSIAL ----------
   Ubah show:true HANYA untuk akun yang benar-benar dimiliki COMED.        */
window.COMED_SOCIALS = [
  { id: "instagram", name: "Instagram", show: true,  handle: { en: "[Instagram account]", id: "[isi akun Instagram]" }, url: "",
    desc: { en: "Activity documentation and community updates.", id: "Dokumentasi kegiatan dan kabar komunitas." } },
  { id: "linkedin",  name: "LinkedIn",  show: false, handle: { en: "[LinkedIn page name]", id: "[isi nama halaman LinkedIn]" }, url: "",
    desc: { en: "Professional network and collaboration.", id: "Jejaring profesional dan kolaborasi." } },
  { id: "youtube",   name: "YouTube",   show: false, handle: { en: "[channel name]", id: "[isi nama kanal]" }, url: "",
    desc: { en: "Recorded classes and talks.", id: "Rekaman kelas dan diskusi." } },
  { id: "facebook",  name: "Facebook",  show: false, handle: { en: "[page name]", id: "[isi nama halaman]" }, url: "",
    desc: { en: "Announcements and activity archive.", id: "Pengumuman dan arsip kegiatan." } },
  { id: "tiktok",    name: "TikTok",    show: false, handle: { en: "[TikTok account]", id: "[isi akun TikTok]" }, url: "",
    desc: { en: "Short educational videos.", id: "Video edukasi singkat." } },
  { id: "x",         name: "X",         show: false, handle: { en: "[X account]", id: "[isi akun X]" }, url: "",
    desc: { en: "Quick updates.", id: "Info singkat terbaru." } }
];

/* ---------- 3. ABOUT US ---------- */
window.COMED_ABOUT = {
  definition: {
    en: "COMED (Community of Ocean Modelling) is a community of students and researchers focused on numerical ocean modelling. We learn to build models from the ground up, from processing field data and constructing grids to validating simulation results, then apply them to real cases in Indonesian waters.",
    id: "COMED (Community of Ocean Modelling) adalah komunitas mahasiswa dan peneliti yang berfokus pada pemodelan numerik oseanografi. Kami belajar menyusun model dari awal, mulai dari mengolah data lapangan dan membangun grid hingga memvalidasi hasil simulasi, lalu menerapkannya pada kasus nyata di perairan Indonesia."
  },
  photo: "",   // foto kegiatan untuk "Who we are", contoh: "kegiatan.jpg"
  founded: { en: "[year established]", id: "[isi tahun berdiri]" },
  focus: { en: "Numerical ocean modelling", id: "Pemodelan numerik oseanografi" },
  vision: { en: "[write COMED's vision]", id: "[isi visi COMED]" },
  mission: [
    { en: "[write mission point 1]", id: "[isi misi 1]" },
    { en: "[write mission point 2]", id: "[isi misi 2]" },
    { en: "[write mission point 3]", id: "[isi misi 3]" }
  ],
  history: { en: "[write a short history of COMED]", id: "[isi sejarah singkat COMED]" },
  logo: { en: "[explain the meaning of the community logo]", id: "[isi penjelasan logo komunitas]" },
  activities: [
    { title: { en: "Modelling training", id: "Pelatihan pemodelan" },
      text:  { en: "Introduction to the software and workflow of numerical simulation.", id: "Pengenalan perangkat lunak dan alur kerja simulasi numerik." } },
    { title: { en: "Discussion and sharing", id: "Diskusi dan berbagi" },
      text:  { en: "Regular meetings on obstacles, results and validation methods.", id: "Pertemuan rutin untuk membahas kendala, hasil, dan metode validasi." } },
    { title: { en: "Guest lectures", id: "Kuliah tamu" },
      text:  { en: "Academics and practitioners in coastal and ocean modelling.", id: "Menghadirkan akademisi dan praktisi pemodelan pesisir dan laut." } },
    { title: { en: "Collaborative projects", id: "Proyek kolaborasi" },
      text:  { en: "Studies of real locations with lecturers and partners.", id: "Mengerjakan kajian di wilayah nyata bersama dosen dan mitra." } }
  ]
};

/* ---------- 4. STRUKTUR ORGANISASI ---------- */
window.COMED_ORG = {
  chair: { role: { en: "Chairperson", id: "Ketua" }, name: { en: "[chairperson name]", id: "[isi nama ketua]" }, photo: "" },
  vice:  { role: { en: "Vice Chairperson", id: "Wakil Ketua" }, name: { en: "[vice chairperson name]", id: "[isi nama wakil ketua]" }, photo: "" },
  // Home "Our Divisions" dan halaman Struktur memakai daftar yang sama.
  divisions: [   // tambah atau hapus divisi sesuai kebutuhan; programs isi 2-3
    { name:    { en: "[division 1 name]", id: "[nama divisi 1]" },
      summary: { en: "[one sentence about this division]", id: "[satu kalimat tentang divisi ini]" },
      task:    { en: "[responsibilities of this division in one or two sentences]", id: "[tugas divisi dalam satu atau dua kalimat]" },
      programs: [
      { en: "[work programme 1]", id: "[program kerja 1]" },
      { en: "[work programme 2]", id: "[program kerja 2]" },
      { en: "[work programme 3]", id: "[program kerja 3]" }
      ],
      head:    { en: "[head of division name]", id: "[nama ketua divisi]" }, photo: "" },
    { name:    { en: "[division 2 name]", id: "[nama divisi 2]" },
      summary: { en: "[one sentence about this division]", id: "[satu kalimat tentang divisi ini]" },
      task:    { en: "[responsibilities of this division in one or two sentences]", id: "[tugas divisi dalam satu atau dua kalimat]" },
      programs: [
      { en: "[work programme 1]", id: "[program kerja 1]" },
      { en: "[work programme 2]", id: "[program kerja 2]" },
      { en: "[work programme 3]", id: "[program kerja 3]" }
      ],
      head:    { en: "[head of division name]", id: "[nama ketua divisi]" }, photo: "" },
    { name:    { en: "[division 3 name]", id: "[nama divisi 3]" },
      summary: { en: "[one sentence about this division]", id: "[satu kalimat tentang divisi ini]" },
      task:    { en: "[responsibilities of this division in one or two sentences]", id: "[tugas divisi dalam satu atau dua kalimat]" },
      programs: [
      { en: "[work programme 1]", id: "[program kerja 1]" },
      { en: "[work programme 2]", id: "[program kerja 2]" },
      { en: "[work programme 3]", id: "[program kerja 3]" }
      ],
      head:    { en: "[head of division name]", id: "[nama ketua divisi]" }, photo: "" }
  ]
};

/* ---------- 5. BERITA & KEGIATAN ----------
   Tambah berita baru di sini. Urutan otomatis: tanggal terbaru di atas.
   date  : "YYYY-MM-DD"
   image : path gambar
   url   : tautan selengkapnya (luar situs). Jika kosong, "Read more" membuka
           halaman berita di situs ini yang menampilkan isi "body".          */
window.COMED_NEWS = [1,2,3].map(function (n) {
  return {
    id: "news-" + n, date: "", image: "", url: "",
    title:   { en: "[news title " + n + "]", id: "[isi judul berita " + n + "]" },
    summary: { en: "[one or two sentences summarising the news]", id: "[isi ringkasan berita satu atau dua kalimat]" },
    body:    { en: "[write the full story]", id: "[isi berita lengkap]" }
  };
});
/* Setelah punya berita asli, ganti seluruh blok di atas dengan bentuk:
window.COMED_NEWS = [
  { id: "judul-singkat", date: "2027-01-15", image: "foto/berita.jpg", url: "",
    title: { en: "...", id: "..." }, summary: { en: "...", id: "..." }, body: { en: "...", id: "..." } }
];                                                                            */

/* ---------- 6. BIDANG KAJIAN ----------
   Definisi, lingkup, dan tahapan di bawah adalah DRAF umum. Mohon diperiksa
   dan disesuaikan oleh tim COMED sebelum dipublikasikan.                   */
window.COMED_SERVICES = [
  {
    "id": "hydrodynamics",
    "icon": "waves",
    "name": {
      "en": "Hydrodynamics",
      "id": "Hidrodinamika"
    },
    "summary": {
      "en": "Tides, currents and water-mass circulation in coastal waters, bays and straits.",
      "id": "Pasang surut, arus, dan sirkulasi massa air di perairan pesisir, teluk, dan selat."
    },
    "definition": {
      "en": "Hydrodynamic modelling solves the equations of water motion numerically to describe how water level and currents change in space and time.",
      "id": "Pemodelan hidrodinamika menyelesaikan persamaan gerak air secara numerik untuk menggambarkan perubahan muka air dan arus terhadap ruang dan waktu."
    },
    "scope": [
      {
        "en": "Tidal simulation and water-level prediction",
        "id": "Simulasi pasang surut dan prediksi muka air"
      },
      {
        "en": "Current patterns and residual circulation",
        "id": "Pola arus dan sirkulasi residu"
      },
      {
        "en": "Influence of river discharge and wind",
        "id": "Pengaruh debit sungai dan angin"
      },
      {
        "en": "Dispersion of suspended or dissolved material",
        "id": "Penyebaran material tersuspensi atau terlarut"
      }
    ],
    "stages": [
      {
        "title": {
          "en": "Data collection",
          "id": "Pengumpulan data"
        },
        "text": {
          "en": "Bathymetry, coastline, tides, wind and river discharge.",
          "id": "Batimetri, garis pantai, pasang surut, angin, dan debit sungai."
        }
      },
      {
        "title": {
          "en": "Grid and boundary setup",
          "id": "Grid dan syarat batas"
        },
        "text": {
          "en": "Build the computational grid and define open boundaries.",
          "id": "Menyusun grid perhitungan dan menetapkan batas terbuka."
        }
      },
      {
        "title": {
          "en": "Simulation and validation",
          "id": "Simulasi dan validasi"
        },
        "text": {
          "en": "Run the model and compare it with observations.",
          "id": "Menjalankan model dan membandingkannya dengan data pengamatan."
        }
      },
      {
        "title": {
          "en": "Analysis and reporting",
          "id": "Analisis dan pelaporan"
        },
        "text": {
          "en": "Maps, time series, animations and a written report.",
          "id": "Peta, deret waktu, animasi, dan laporan."
        }
      }
    ]
  },
  {
    "id": "waves",
    "icon": "breakwater",
    "name": {
      "en": "Waves & Coastal Structures",
      "id": "Gelombang & Struktur Pantai"
    },
    "summary": {
      "en": "Wave generation and transformation, and the performance of coastal structures.",
      "id": "Pembangkitan dan transformasi gelombang serta efektivitas bangunan pantai."
    },
    "definition": {
      "en": "Wave modelling describes how waves are generated by wind and how they change as they approach the coast and meet structures such as breakwaters.",
      "id": "Pemodelan gelombang menggambarkan bagaimana gelombang dibangkitkan angin dan berubah saat mendekati pantai serta bertemu bangunan seperti pemecah gelombang."
    },
    "scope": [
      {
        "en": "Wave climate and dominant direction analysis",
        "id": "Analisis iklim gelombang dan arah dominan"
      },
      {
        "en": "Refraction, diffraction, shoaling and breaking",
        "id": "Refraksi, difraksi, pendangkalan, dan gelombang pecah"
      },
      {
        "en": "Evaluation of breakwaters, jetties and seawalls",
        "id": "Evaluasi pemecah gelombang, jeti, dan tembok laut"
      },
      {
        "en": "Comparison of structure layout alternatives",
        "id": "Perbandingan alternatif tata letak struktur"
      }
    ],
    "stages": [
      {
        "title": {
          "en": "Wind and wave data",
          "id": "Data angin dan gelombang"
        },
        "text": {
          "en": "Collect records and determine design conditions.",
          "id": "Mengumpulkan data dan menentukan kondisi rencana."
        }
      },
      {
        "title": {
          "en": "Existing condition",
          "id": "Kondisi eksisting"
        },
        "text": {
          "en": "Model wave transformation without changes.",
          "id": "Memodelkan transformasi gelombang tanpa perubahan."
        }
      },
      {
        "title": {
          "en": "Structure scenarios",
          "id": "Skenario struktur"
        },
        "text": {
          "en": "Add structures and compare wave heights.",
          "id": "Menambahkan struktur dan membandingkan tinggi gelombang."
        }
      },
      {
        "title": {
          "en": "Recommendation",
          "id": "Rekomendasi"
        },
        "text": {
          "en": "Summarise performance and layout improvements.",
          "id": "Merangkum efektivitas dan perbaikan tata letak."
        }
      }
    ]
  },
  {
    "id": "sediment",
    "icon": "layers",
    "name": {
      "en": "Sediment & Morphology",
      "id": "Sedimen & Morfologi"
    },
    "summary": {
      "en": "Sediment transport, deposition and coastline change over time.",
      "id": "Transpor sedimen, sedimentasi, dan perubahan garis pantai dari waktu ke waktu."
    },
    "definition": {
      "en": "Morphological modelling links currents and waves with sediment movement to estimate where the seabed and coastline erode or accrete.",
      "id": "Pemodelan morfologi menghubungkan arus dan gelombang dengan pergerakan sedimen untuk memperkirakan lokasi erosi dan akresi dasar laut serta garis pantai."
    },
    "scope": [
      {
        "en": "Suspended and bed-load transport",
        "id": "Transpor sedimen melayang dan dasar"
      },
      {
        "en": "Sedimentation in river mouths and channels",
        "id": "Sedimentasi muara dan alur"
      },
      {
        "en": "Coastline change",
        "id": "Perubahan garis pantai"
      },
      {
        "en": "Seasonal scenarios",
        "id": "Skenario musiman"
      }
    ],
    "stages": [
      {
        "title": {
          "en": "Field and secondary data",
          "id": "Data lapangan dan sekunder"
        },
        "text": {
          "en": "Bathymetry, sediment samples, coastline and forcing.",
          "id": "Batimetri, sampel sedimen, garis pantai, dan gaya pembangkit."
        }
      },
      {
        "title": {
          "en": "Coupled model setup",
          "id": "Penyusunan model gabungan"
        },
        "text": {
          "en": "Combine hydrodynamics, waves and sediment.",
          "id": "Menggabungkan hidrodinamika, gelombang, dan sedimen."
        }
      },
      {
        "title": {
          "en": "Calibration",
          "id": "Kalibrasi"
        },
        "text": {
          "en": "Adjust parameters against observations.",
          "id": "Menyesuaikan parameter terhadap data pengamatan."
        }
      },
      {
        "title": {
          "en": "Change analysis",
          "id": "Analisis perubahan"
        },
        "text": {
          "en": "Map erosion, deposition and coastline shifts.",
          "id": "Memetakan erosi, deposisi, dan pergeseran garis pantai."
        }
      }
    ]
  },
  {
    "id": "energy",
    "icon": "bolt",
    "name": {
      "en": "Ocean Energy",
      "id": "Energi Laut"
    },
    "summary": {
      "en": "Assessment of current and tidal energy potential for electricity generation.",
      "id": "Kajian potensi energi arus dan pasang surut sebagai sumber pembangkit listrik."
    },
    "definition": {
      "en": "Ocean energy assessment uses current and tidal models to find where the water moves fast and consistently enough to be considered for power generation.",
      "id": "Kajian energi laut memakai model arus dan pasang surut untuk menemukan lokasi dengan aliran yang cukup cepat dan konsisten bagi pembangkitan listrik."
    },
    "scope": [
      {
        "en": "Current speed mapping",
        "id": "Pemetaan kecepatan arus"
      },
      {
        "en": "Power density calculation",
        "id": "Perhitungan kerapatan daya"
      },
      {
        "en": "Annual energy estimate",
        "id": "Estimasi energi tahunan"
      },
      {
        "en": "Initial screening of candidate sites",
        "id": "Penapisan awal lokasi potensial"
      }
    ],
    "stages": [
      {
        "title": {
          "en": "Domain setup",
          "id": "Penyusunan domain"
        },
        "text": {
          "en": "Define the area, bathymetry and boundaries.",
          "id": "Menentukan wilayah, batimetri, dan syarat batas."
        }
      },
      {
        "title": {
          "en": "Current simulation",
          "id": "Simulasi arus"
        },
        "text": {
          "en": "Run over several tidal cycles.",
          "id": "Menjalankan beberapa siklus pasang surut."
        }
      },
      {
        "title": {
          "en": "Validation",
          "id": "Validasi"
        },
        "text": {
          "en": "Compare speeds with measurements.",
          "id": "Membandingkan kecepatan dengan data pengukuran."
        }
      },
      {
        "title": {
          "en": "Potential assessment",
          "id": "Penilaian potensi"
        },
        "text": {
          "en": "Compute power density and energy estimates.",
          "id": "Menghitung kerapatan daya dan estimasi energi."
        }
      }
    ]
  },
  {
    "id": "flooding",
    "icon": "drop",
    "name": {
      "en": "Tidal Flooding",
      "id": "Banjir Rob"
    },
    "summary": {
      "en": "Coastal inundation from tides, land subsidence and sea-level rise.",
      "id": "Genangan pesisir akibat pasang, penurunan tanah, dan kenaikan muka laut."
    },
    "definition": {
      "en": "Tidal flood modelling simulates how seawater inundates low-lying coastal land under present and projected conditions.",
      "id": "Pemodelan banjir rob menyimulasikan bagaimana air laut menggenangi daratan pesisir yang rendah pada kondisi saat ini dan proyeksi."
    },
    "scope": [
      {
        "en": "Inundation depth and extent",
        "id": "Kedalaman dan luas genangan"
      },
      {
        "en": "Highest-tide scenarios",
        "id": "Skenario pasang tertinggi"
      },
      {
        "en": "Effect of land subsidence and sea-level rise",
        "id": "Pengaruh penurunan tanah dan kenaikan muka laut"
      },
      {
        "en": "Support for coastal planning",
        "id": "Dukungan perencanaan pesisir"
      }
    ],
    "stages": [
      {
        "title": {
          "en": "Elevation data",
          "id": "Data elevasi"
        },
        "text": {
          "en": "Topography, bathymetry and subsidence.",
          "id": "Topografi, batimetri, dan penurunan tanah."
        }
      },
      {
        "title": {
          "en": "Scenario design",
          "id": "Penyusunan skenario"
        },
        "text": {
          "en": "Set tide and sea-level conditions.",
          "id": "Menetapkan kondisi pasang dan muka laut."
        }
      },
      {
        "title": {
          "en": "Inundation simulation",
          "id": "Simulasi genangan"
        },
        "text": {
          "en": "Run the model for each scenario.",
          "id": "Menjalankan model untuk tiap skenario."
        }
      },
      {
        "title": {
          "en": "Flood mapping",
          "id": "Pemetaan genangan"
        },
        "text": {
          "en": "Map depth and extent per scenario.",
          "id": "Memetakan kedalaman dan luas per skenario."
        }
      }
    ]
  }
];

/* ---------- 7. PROYEK ----------
   SEMUA MASIH DATA CONTOH (contoh:true). Ganti dengan proyek asli.
   Label "data contoh" hilang otomatis jika contoh:false.
   service : id bidang kajian di atas.  status : "ongoing" atau "done".
   lat/lng : lokasi penanda.      bounds : [[selatan,barat],[utara,timur]].  */
window.COMED_PROJECTS = [
  {
    "id": "semarang-demak",
    "contoh": true,
    "service": "sediment",
    "title": {
      "en": "Semarang–Demak Coastal Morphology",
      "id": "Morfologi Pesisir Semarang–Demak"
    },
    "region": {
      "en": "Semarang–Demak coast",
      "id": "Pesisir Semarang–Demak"
    },
    "province": {
      "en": "Central Java",
      "id": "Jawa Tengah"
    },
    "lat": -6.93,
    "lng": 110.52,
    "bounds": [
      [
        -7.02,
        110.3
      ],
      [
        -6.82,
        110.72
      ]
    ],
    "year": 2026,
    "status": "ongoing",
    "grid": {
      "en": "Curvilinear, 50–400 m",
      "id": "Curvilinear, 50–400 m"
    },
    "summary": {
      "en": "Study of coastline change and sedimentation patterns along the Semarang–Demak coast using hydrodynamic and morphological models driven by tides and waves.",
      "id": "Kajian perubahan garis pantai dan pola sedimentasi di pesisir Semarang–Demak menggunakan model hidrodinamika dan morfologi yang digerakkan oleh pasang surut dan gelombang."
    },
    "tasks": [
      {
        "en": "Collect bathymetry, coastline and tidal data",
        "id": "Mengumpulkan data batimetri, garis pantai, dan data pasang surut"
      },
      {
        "en": "Build a curvilinear grid with finer resolution nearshore",
        "id": "Menyusun grid curvilinear dengan resolusi lebih rapat di dekat pantai"
      },
      {
        "en": "Run tidal and seasonal wave simulations",
        "id": "Menjalankan simulasi pasang surut dan gelombang musiman"
      },
      {
        "en": "Calibrate and validate against observations",
        "id": "Kalibrasi dan validasi terhadap data pengamatan"
      },
      {
        "en": "Analyse coastline change and sediment distribution",
        "id": "Menganalisis perubahan garis pantai dan sebaran sedimen"
      }
    ],
    "outputs": [
      {
        "type": {
          "en": "Report",
          "id": "Laporan"
        },
        "name": {
          "en": "Technical report on coastal morphology",
          "id": "Laporan teknis kajian morfologi pesisir"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Map",
          "id": "Peta"
        },
        "name": {
          "en": "Coastline change map",
          "id": "Peta perubahan garis pantai"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Animation",
          "id": "Animasi"
        },
        "name": {
          "en": "Suspended sediment animation",
          "id": "Animasi sebaran sedimen tersuspensi"
        },
        "href": ""
      }
    ],
    "tools": [
      "Delft3D",
      "QGIS",
      "Python"
    ]
  },
  {
    "id": "benoa",
    "contoh": true,
    "service": "hydrodynamics",
    "title": {
      "en": "Tidal Hydrodynamics of Benoa Waters",
      "id": "Hidrodinamika Pasang Surut Perairan Benoa"
    },
    "region": {
      "en": "Benoa waters",
      "id": "Perairan Benoa"
    },
    "province": {
      "en": "Bali",
      "id": "Bali"
    },
    "lat": -8.76,
    "lng": 115.22,
    "bounds": [
      [
        -8.86,
        115.08
      ],
      [
        -8.66,
        115.36
      ]
    ],
    "year": 2026,
    "status": "done",
    "grid": {
      "en": "Rectilinear, 100–300 m",
      "id": "Rectilinear, 100–300 m"
    },
    "summary": {
      "en": "Tide and current simulation in Benoa waters, validated against water-level observations from the nearest tide station.",
      "id": "Simulasi pasang surut dan arus di perairan Benoa, divalidasi dengan data pengamatan muka air dari stasiun pasut terdekat."
    },
    "tasks": [
      {
        "en": "Prepare bathymetry and open boundaries from secondary data",
        "id": "Menyiapkan batimetri dan syarat batas terbuka dari data sekunder"
      },
      {
        "en": "Run a one-month tidal simulation",
        "id": "Menjalankan simulasi pasang surut selama satu bulan"
      },
      {
        "en": "Compare modelled and observed water levels",
        "id": "Membandingkan muka air model dengan data pengamatan"
      },
      {
        "en": "Compute error metrics (NRMSE, MAE) and analyse phase differences",
        "id": "Menghitung metrik kesalahan (NRMSE, MAE) dan menganalisis selisih fase"
      }
    ],
    "outputs": [
      {
        "type": {
          "en": "Report",
          "id": "Laporan"
        },
        "name": {
          "en": "Tidal model validation report",
          "id": "Laporan validasi model pasang surut"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Chart",
          "id": "Grafik"
        },
        "name": {
          "en": "Modelled and observed water-level comparison",
          "id": "Perbandingan muka air model dan pengamatan"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Map",
          "id": "Peta"
        },
        "name": {
          "en": "Current speed maps at flood and ebb",
          "id": "Peta kecepatan arus saat pasang dan surut"
        },
        "href": ""
      }
    ],
    "tools": [
      "Delft3D",
      "MATLAB",
      "Excel"
    ]
  },
  {
    "id": "glagah",
    "contoh": true,
    "service": "waves",
    "title": {
      "en": "Glagah River Mouth Breakwater Evaluation",
      "id": "Evaluasi Pemecah Gelombang Muara Glagah"
    },
    "region": {
      "en": "Glagah river mouth, Kulon Progo",
      "id": "Muara Sungai Glagah, Kulon Progo"
    },
    "province": {
      "en": "Special Region of Yogyakarta",
      "id": "DI Yogyakarta"
    },
    "lat": -7.92,
    "lng": 110.06,
    "bounds": [
      [
        -7.98,
        109.98
      ],
      [
        -7.86,
        110.14
      ]
    ],
    "year": 2026,
    "status": "done",
    "grid": {
      "en": "Flexible mesh, 20–200 m",
      "id": "Flexible mesh, 20–200 m"
    },
    "summary": {
      "en": "Evaluation of how well the river-mouth breakwaters reduce wave energy and protect the channel from sedimentation.",
      "id": "Evaluasi efektivitas pemecah gelombang di muara dalam meredam energi gelombang dan menjaga alur muara dari sedimentasi."
    },
    "tasks": [
      {
        "en": "Prepare wave and wind data from dominant-direction analysis",
        "id": "Menyusun data gelombang dan angin hasil analisis arah dominan"
      },
      {
        "en": "Model wave transformation before and after the structure",
        "id": "Memodelkan transformasi gelombang sebelum dan sesudah struktur"
      },
      {
        "en": "Compare wave heights inside and outside the basin",
        "id": "Membandingkan tinggi gelombang di dalam dan luar kolam muara"
      },
      {
        "en": "Recommend improvements to the structure layout",
        "id": "Menyusun rekomendasi perbaikan tata letak struktur"
      }
    ],
    "outputs": [
      {
        "type": {
          "en": "Report",
          "id": "Laporan"
        },
        "name": {
          "en": "Breakwater performance evaluation report",
          "id": "Laporan evaluasi efektivitas pemecah gelombang"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Map",
          "id": "Peta"
        },
        "name": {
          "en": "Wave height distribution map",
          "id": "Peta sebaran tinggi gelombang"
        },
        "href": ""
      }
    ],
    "tools": [
      "MIKE 21",
      "SWAN",
      "QGIS"
    ]
  },
  {
    "id": "selat-lombok",
    "contoh": true,
    "service": "energy",
    "title": {
      "en": "Lombok Strait Current Energy Potential",
      "id": "Potensi Energi Arus Selat Lombok"
    },
    "region": {
      "en": "Lombok Strait",
      "id": "Selat Lombok"
    },
    "province": {
      "en": "Bali – West Nusa Tenggara",
      "id": "Bali – Nusa Tenggara Barat"
    },
    "lat": -8.62,
    "lng": 115.78,
    "bounds": [
      [
        -9.05,
        115.4
      ],
      [
        -8.2,
        116.2
      ]
    ],
    "year": 2026,
    "status": "ongoing",
    "grid": {
      "en": "Flexible mesh, 200–2000 m",
      "id": "Flexible mesh, 200–2000 m"
    },
    "summary": {
      "en": "3D current modelling in the strait to map high-velocity locations and estimate the electrical power potential of ocean currents.",
      "id": "Pemodelan 3D arus di selat untuk memetakan lokasi berkecepatan tinggi dan menghitung potensi daya listrik dari arus laut."
    },
    "tasks": [
      {
        "en": "Set up the model domain and north–south boundaries",
        "id": "Menyusun domain model dan syarat batas utara–selatan"
      },
      {
        "en": "Run 3D current simulations over several tidal cycles",
        "id": "Menjalankan simulasi arus 3D selama beberapa siklus pasang surut"
      },
      {
        "en": "Validate current speed against measurements",
        "id": "Validasi kecepatan arus terhadap data pengukuran"
      },
      {
        "en": "Compute power density and annual energy estimate",
        "id": "Menghitung kerapatan daya dan estimasi energi tahunan"
      }
    ],
    "outputs": [
      {
        "type": {
          "en": "Model",
          "id": "Model"
        },
        "name": {
          "en": "3D current model of Lombok Strait",
          "id": "Model arus 3D Selat Lombok"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Map",
          "id": "Peta"
        },
        "name": {
          "en": "Current power density map",
          "id": "Peta kerapatan daya arus"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Report",
          "id": "Laporan"
        },
        "name": {
          "en": "Current energy potential summary",
          "id": "Ringkasan potensi energi arus"
        },
        "href": ""
      }
    ],
    "tools": [
      "MIKE 3",
      "MATLAB",
      "Python"
    ]
  },
  {
    "id": "pekalongan",
    "contoh": true,
    "service": "flooding",
    "title": {
      "en": "Pekalongan Tidal Flood Scenarios",
      "id": "Skenario Banjir Rob Kota Pekalongan"
    },
    "region": {
      "en": "Pekalongan City",
      "id": "Kota Pekalongan"
    },
    "province": {
      "en": "Central Java",
      "id": "Jawa Tengah"
    },
    "lat": -6.87,
    "lng": 109.68,
    "bounds": [
      [
        -6.98,
        109.52
      ],
      [
        -6.78,
        109.86
      ]
    ],
    "year": 2026,
    "status": "ongoing",
    "grid": {
      "en": "Flexible mesh, 30–300 m",
      "id": "Flexible mesh, 30–300 m"
    },
    "summary": {
      "en": "Coastal inundation simulation under several tide and sea-level-rise scenarios to support coastal zone planning.",
      "id": "Simulasi genangan pesisir pada beberapa skenario pasang dan kenaikan muka laut untuk mendukung perencanaan pengelolaan wilayah pesisir."
    },
    "tasks": [
      {
        "en": "Process topography and land subsidence data",
        "id": "Mengolah data topografi dan penurunan tanah"
      },
      {
        "en": "Define highest-tide and sea-level-rise scenarios",
        "id": "Menetapkan skenario pasang tertinggi dan kenaikan muka laut"
      },
      {
        "en": "Run inundation simulations",
        "id": "Menjalankan simulasi genangan"
      },
      {
        "en": "Map flood depth and extent per scenario",
        "id": "Memetakan kedalaman dan luas genangan per skenario"
      }
    ],
    "outputs": [
      {
        "type": {
          "en": "Map",
          "id": "Peta"
        },
        "name": {
          "en": "Inundation maps per scenario",
          "id": "Peta genangan per skenario"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Report",
          "id": "Laporan"
        },
        "name": {
          "en": "Tidal flood scenario report",
          "id": "Laporan skenario banjir rob"
        },
        "href": ""
      }
    ],
    "tools": [
      "Delft3D FM",
      "QGIS"
    ]
  },
  {
    "id": "teluk-jakarta",
    "contoh": true,
    "service": "hydrodynamics",
    "title": {
      "en": "Jakarta Bay Current Circulation",
      "id": "Sirkulasi Arus Teluk Jakarta"
    },
    "region": {
      "en": "Jakarta Bay",
      "id": "Teluk Jakarta"
    },
    "province": {
      "en": "DKI Jakarta",
      "id": "DKI Jakarta"
    },
    "lat": -6.04,
    "lng": 106.86,
    "bounds": [
      [
        -6.16,
        106.66
      ],
      [
        -5.88,
        107.06
      ]
    ],
    "year": 2025,
    "status": "done",
    "grid": {
      "en": "Curvilinear, 100–500 m",
      "id": "Curvilinear, 100–500 m"
    },
    "summary": {
      "en": "Modelling of circulation patterns in Jakarta Bay to understand how water masses and suspended material from river mouths spread.",
      "id": "Pemodelan pola sirkulasi arus di Teluk Jakarta untuk memahami penyebaran massa air dan material tersuspensi dari muara sungai."
    },
    "tasks": [
      {
        "en": "Build the bay grid and bathymetry",
        "id": "Menyusun grid dan batimetri teluk"
      },
      {
        "en": "Apply river discharge and tidal forcing",
        "id": "Memasukkan debit sungai dan gaya pasang surut"
      },
      {
        "en": "Simulate west and east monsoon circulation",
        "id": "Simulasi sirkulasi musim barat dan musim timur"
      },
      {
        "en": "Analyse residual current patterns",
        "id": "Analisis pola arus residu"
      }
    ],
    "outputs": [
      {
        "type": {
          "en": "Report",
          "id": "Laporan"
        },
        "name": {
          "en": "Bay circulation pattern report",
          "id": "Laporan pola sirkulasi arus teluk"
        },
        "href": ""
      },
      {
        "type": {
          "en": "Animation",
          "id": "Animasi"
        },
        "name": {
          "en": "Tidal current animation",
          "id": "Animasi arus pasang surut"
        },
        "href": ""
      }
    ],
    "tools": [
      "Delft3D",
      "Python"
    ]
  }
];
