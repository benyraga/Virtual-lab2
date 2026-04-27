import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const modules = [
  {
    id: 1,
    slug: "modul-1",
    icon: "⚡",
    title: "Penyearah Setengah Gelombang",
    subtitle: "Half-Wave Rectifier",
    objectives: [
      "Memahami prinsip kerja dioda sebagai penyearah",
      "Menganalisis bentuk gelombang tegangan output",
      "Menghitung nilai tegangan rata-rata dan RMS",
      "Memahami pengaruh beban resistif dan induktif",
    ],
    tools: ["Dioda 1N4007", "Transformator step-down", "Resistor 100Ω", "Kapasitor 1000μF", "Osiloskop"],
    duration: "3 × 50 menit",
    color: "from-blue-600 to-blue-800",
    bgLight: "bg-blue-50",
    textColor: "text-blue-700",
  },
  {
    id: 2,
    slug: "modul-2",
    icon: "🔄",
    title: "Penyearah Gelombang Penuh",
    subtitle: "Full-Wave Rectifier",
    objectives: [
      "Memahami konfigurasi jembatan dioda (bridge)",
      "Menganalisis gelombang output penyearah penuh",
      "Mempelajari efek filter kapasitor pada ripple",
      "Membandingkan kinerja dengan penyearah setengah gelombang",
    ],
    tools: ["4× Dioda 1N4007", "Transformator CT", "Kapasitor Elektrolit", "Resistor Beban", "Multimeter Digital"],
    duration: "3 × 50 menit",
    color: "from-indigo-600 to-indigo-800",
    bgLight: "bg-indigo-50",
    textColor: "text-indigo-700",
  },
  {
    id: 3,
    slug: "modul-3",
    icon: "🔆",
    title: "Pengatur Tegangan AC (TRIAC)",
    subtitle: "AC Voltage Controller",
    objectives: [
      "Memahami prinsip kerja TRIAC dan DIAC",
      "Menganalisis pengendalian sudut penalaan",
      "Mengatur daya yang dikirim ke beban AC",
      "Memahami aplikasi pengatur kecepatan kipas dan dimmer",
    ],
    tools: ["TRIAC BT136", "DIAC DB3", "Resistor variabel (potensio)", "Kapasitor", "Osiloskop dual channel"],
    duration: "3 × 50 menit",
    color: "from-violet-600 to-violet-800",
    bgLight: "bg-violet-50",
    textColor: "text-violet-700",
  },
  {
    id: 4,
    slug: "modul-4",
    icon: "🎯",
    title: "Thyristor (SCR)",
    subtitle: "Silicon Controlled Rectifier",
    objectives: [
      "Memahami konstruksi dan karakteristik SCR",
      "Menganalisis tiga mode operasi thyristor",
      "Mempelajari teknik pengapian (firing) gate",
      "Memahami cara turn-on dan turn-off SCR",
    ],
    tools: ["SCR TYN612", "Sinyal generator", "Resistor Gate", "Osiloskop", "Power Supply DC"],
    duration: "3 × 50 menit",
    color: "from-red-600 to-red-800",
    bgLight: "bg-red-50",
    textColor: "text-red-700",
  },
  {
    id: 5,
    slug: "modul-5",
    icon: "🔃",
    title: "Konverter Terkontrol Fasa",
    subtitle: "Phase Controlled Converter",
    objectives: [
      "Memahami penyearah setengah gelombang terkontrol",
      "Menganalisis penyearah gelombang penuh terkontrol",
      "Menghitung tegangan output rata-rata fungsi sudut α",
      "Memahami aplikasi pengaturan kecepatan motor DC",
    ],
    tools: ["2× SCR", "Pulse generator", "Motor DC kecil", "Osiloskop", "Transformator"],
    duration: "3 × 50 menit",
    color: "from-orange-600 to-orange-800",
    bgLight: "bg-orange-50",
    textColor: "text-orange-700",
  },
  {
    id: 6,
    slug: "modul-6",
    icon: "⬆️",
    title: "Konverter DC-DC (Chopper)",
    subtitle: "DC-DC Converter",
    objectives: [
      "Memahami prinsip konverter Buck (penurun tegangan)",
      "Memahami prinsip konverter Boost (penaik tegangan)",
      "Menganalisis pengaruh duty cycle terhadap tegangan output",
      "Merancang nilai induktor dan kapasitor filter",
    ],
    tools: ["MOSFET IRF540", "Dioda Schottky", "Induktor 100μH", "Kapasitor 470μF", "PWM Generator (555 Timer)"],
    duration: "3 × 50 menit",
    color: "from-green-600 to-green-800",
    bgLight: "bg-green-50",
    textColor: "text-green-700",
  },
  {
    id: 7,
    slug: "modul-7",
    icon: "〰️",
    title: "Inverter",
    subtitle: "DC to AC Converter",
    objectives: [
      "Memahami prinsip konversi DC ke AC",
      "Menganalisis inverter gelombang kotak (square wave)",
      "Memahami teknik modulasi lebar pulsa (PWM)",
      "Menganalisis Total Harmonic Distortion (THD)",
    ],
    tools: ["4× MOSFET IRFZ44N", "Driver IC IR2110", "Mikrokontroler/Arduino", "Osiloskop FFT", "Beban induktif"],
    duration: "3 × 50 menit",
    color: "from-teal-600 to-teal-800",
    bgLight: "bg-teal-50",
    textColor: "text-teal-700",
  },
  {
    id: 8,
    slug: "modul-8",
    icon: "🔧",
    title: "Kontrol Kecepatan Motor DC",
    subtitle: "DC Motor Speed Control",
    objectives: [
      "Memahami model matematis motor DC",
      "Mengimplementasikan kontrol kecepatan open-loop",
      "Merancang kontroler PID sederhana untuk kecepatan motor",
      "Menganalisis respons transien dan steady-state",
    ],
    tools: ["Motor DC 12V", "H-Bridge L298N", "Encoder optik", "Arduino/mikrokontroler", "Osiloskop"],
    duration: "3 × 50 menit",
    color: "from-pink-600 to-pink-800",
    bgLight: "bg-pink-50",
    textColor: "text-pink-700",
  },
];

const rules = [
  "Mahasiswa wajib mempelajari modul sebelum pelaksanaan praktikum.",
  "Toleransi keterlambatan adalah 10 menit; lewat batas tersebut dinyatakan tidak hadir (inhal).",
  "Laporan sementara dikumpulkan maksimal 30 menit sebelum praktikum dimulai.",
  "Dilarang membawa makanan dan minuman ke dalam laboratorium.",
  "Wajib mengikuti sesi responsi di akhir seluruh rangkaian praktikum.",
  "Maksimum 2 modul inhal; lebih dari itu nilai praktikum maksimal D.",
  "Praktikan harus menguasai keselamatan dan kesehatan kerja (K3) laboratorium.",
  "Pergantian shift kelompok diperbolehkan dengan konfirmasi asisten minimal 1 jam sebelum praktikum.",
];

const grading = [
  { label: "Tugas Pendahuluan", weight: "10%", color: "bg-blue-500" },
  { label: "Laporan / Project", weight: "30%", color: "bg-indigo-500" },
  { label: "Kinerja Praktikum", weight: "30%", color: "bg-violet-500" },
  { label: "Responsi / Partisipasi", weight: "25%", color: "bg-pink-500" },
  { label: "Sosialisasi", weight: "5%", color: "bg-green-500" },
];

export default function PraktikumPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Beranda</Link>
            <span>›</span>
            <span className="text-white">Praktikum</span>
          </div>
          <h1 className="text-4xl font-black mb-3">
            Panduan <span className="text-yellow-400">Praktikum</span>
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl">
            Praktikum Elektronika Daya – Program Studi Teknik Elektro, Fakultas Teknik Industri, Universitas Pertamina
          </p>
        </div>
      </section>

      {/* Rules */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Tata Tertib */}
            <div>
              <h2 className="text-2xl font-black text-blue-900 mb-2">Tata Tertib Praktikum</h2>
              <p className="text-gray-500 text-sm mb-5">
                Seluruh peserta wajib mematuhi peraturan berikut selama pelaksanaan praktikum.
              </p>
              <ol className="space-y-3">
                {rules.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-700 text-sm leading-relaxed">{r}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Penilaian + K3 */}
            <div className="space-y-8">
              {/* Penilaian */}
              <div>
                <h2 className="text-2xl font-black text-blue-900 mb-2">Komponen Penilaian</h2>
                <p className="text-gray-500 text-sm mb-5">Bobot penilaian praktikum Elektronika Daya.</p>
                <div className="space-y-3">
                  {grading.map((g) => (
                    <div key={g.label} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full flex-shrink-0 ${g.color}`} />
                      <span className="flex-1 text-sm text-gray-700">{g.label}</span>
                      <span className="font-bold text-blue-900 text-sm">{g.weight}</span>
                    </div>
                  ))}
                </div>
                {/* Bar chart visualization */}
                <div className="mt-4 h-6 rounded-full overflow-hidden flex">
                  {grading.map((g) => (
                    <div
                      key={g.label}
                      className={`${g.color} h-full`}
                      style={{ width: g.weight }}
                      title={`${g.label}: ${g.weight}`}
                    />
                  ))}
                </div>
              </div>

              {/* K3 */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">
                <h3 className="font-bold text-yellow-800 mb-3 flex items-center gap-2">
                  <span>⚠️</span> Keselamatan & Kesehatan Kerja (K3)
                </h3>
                <ul className="space-y-1.5 text-sm text-yellow-900">
                  {[
                    "Perhatikan sumber listrik dan cara menghidupkan/mematikannya.",
                    "Hindari kabel yang terkelupas atau peralatan yang rusak.",
                    "Dilarang membawa bahan mudah terbakar ke laboratorium.",
                    "Keringkan tangan sebelum menyentuh peralatan listrik.",
                    "Segera laporkan kerusakan peralatan kepada asisten.",
                  ].map((k, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-yellow-600 mt-0.5">•</span>
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module List */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-blue-900 mb-2">Daftar Modul Praktikum</h2>
            <p className="text-gray-500">Klik modul untuk melihat materi teori, prosedur percobaan, dan simulasi.</p>
          </div>
          <div className="space-y-4">
            {modules.map((mod) => (
              <Link
                key={mod.id}
                href={`/modul/${mod.slug}`}
                className="group block bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Color strip */}
                  <div className={`bg-gradient-to-br ${mod.color} text-white p-5 md:w-48 flex-shrink-0 flex flex-col items-center justify-center text-center`}>
                    <div className="text-3xl mb-1">{mod.icon}</div>
                    <div className="text-xs font-bold opacity-75">Modul {mod.id}</div>
                    <div className="text-sm font-bold mt-1 leading-tight">{mod.subtitle}</div>
                  </div>
                  {/* Content */}
                  <div className="flex-1 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <h3 className="font-bold text-blue-900 text-lg">{mod.title}</h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full flex-shrink-0">
                        ⏱ {mod.duration}
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-semibold text-gray-400 uppercase mb-1">Tujuan</div>
                        <ul className="space-y-0.5">
                          {mod.objectives.slice(0, 2).map((o, i) => (
                            <li key={i} className="text-xs text-gray-600 flex items-start gap-1">
                              <span className="text-green-500 mt-0.5">✓</span> {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-400 uppercase mb-1">Alat & Komponen</div>
                        <div className="flex flex-wrap gap-1">
                          {mod.tools.slice(0, 3).map((t) => (
                            <span key={t} className={`text-xs px-2 py-0.5 rounded-full ${mod.bgLight} ${mod.textColor}`}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center px-4 text-blue-600 group-hover:text-yellow-600 transition-colors">
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Format Laporan */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-black text-blue-900 mb-6 text-center">Format Laporan Praktikum</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { no: "1", title: "Cover", desc: "Nama praktikan, NIM, kelompok, judul modul, logo, dan identitas program studi." },
              { no: "2", title: "BAB I – Pendahuluan", desc: "Latar belakang, tujuan, dan manfaat percobaan." },
              { no: "3", title: "BAB II – Dasar Teori", desc: "Teori pendukung yang relevan dengan topik percobaan." },
              { no: "4", title: "BAB III – Metodologi", desc: "Alat dan bahan, rangkaian percobaan, dan langkah kerja." },
              { no: "5", title: "BAB IV – Data & Analisis", desc: "Data hasil percobaan, grafik, dan pembahasan mendalam." },
              { no: "6", title: "BAB V – Kesimpulan", desc: "Kesimpulan dan saran dari hasil percobaan (min. 1 halaman)." },
              { no: "7", title: "Daftar Pustaka", desc: "Referensi format IEEE (jurnal, buku teks, prosiding)." },
              { no: "8", title: "Lampiran", desc: "Blanko percobaan, tugas modul, dan tugas pendahuluan." },
            ].map((item) => (
              <div key={item.no} className="flex gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-blue-900 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {item.no}
                </div>
                <div>
                  <div className="font-semibold text-blue-900 text-sm">{item.title}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900">
            <strong>Format Penulisan:</strong> Kertas A4, Times New Roman 12pt, spasi 1.5, margin Top/Bottom 3cm, Left 4cm, Right 3cm.
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
