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
    description:
      "Mempelajari prinsip kerja penyearah setengah gelombang menggunakan dioda, analisis gelombang tegangan dan arus keluaran.",
    topics: ["Prinsip Dioda", "Gelombang Output", "Ripple Factor", "Efisiensi"],
    color: "from-blue-600 to-blue-800",
    badge: "Modul 1",
  },
  {
    id: 2,
    slug: "modul-2",
    icon: "🔄",
    title: "Penyearah Gelombang Penuh",
    subtitle: "Full-Wave Rectifier",
    description:
      "Mempelajari konfigurasi jembatan dioda untuk penyearahan gelombang penuh dan filter kapasitor.",
    topics: ["Bridge Rectifier", "Filter Kapasitor", "Regulasi Tegangan", "PIV Dioda"],
    color: "from-indigo-600 to-indigo-800",
    badge: "Modul 2",
  },
  {
    id: 3,
    slug: "modul-3",
    icon: "🔆",
    title: "Pengatur Tegangan AC (TRIAC)",
    subtitle: "AC Voltage Controller",
    description:
      "Memahami cara kerja TRIAC sebagai pengontrol tegangan AC dan sudut penalaan (firing angle).",
    topics: ["Prinsip TRIAC", "Sudut Penalaan", "Kontrol Daya", "Aplikasi Industri"],
    color: "from-violet-600 to-violet-800",
    badge: "Modul 3",
  },
  {
    id: 4,
    slug: "modul-4",
    icon: "🎯",
    title: "Thyristor (SCR)",
    subtitle: "Silicon Controlled Rectifier",
    description:
      "Memahami prinsip dan cara kerja thyristor, konstruksi, dan karakteristik sebagai sakelar daya.",
    topics: ["Konstruksi SCR", "Mode Operasi", "Kurva Karakteristik", "Turn-On/Off"],
    color: "from-red-600 to-red-800",
    badge: "Modul 4",
  },
  {
    id: 5,
    slug: "modul-5",
    icon: "🔃",
    title: "Konverter Terkontrol Fasa",
    subtitle: "Phase Controlled Converter",
    description:
      "Mempelajari konverter satu fasa semiconverter dan full converter menggunakan thyristor.",
    topics: ["Single Phase Semiconverter", "Full Converter", "Sudut Alpha", "Dual Converter"],
    color: "from-orange-600 to-orange-800",
    badge: "Modul 5",
  },
  {
    id: 6,
    slug: "modul-6",
    icon: "⬆️",
    title: "Konverter DC-DC (Chopper)",
    subtitle: "DC-DC Converter",
    description:
      "Menganalisis konverter penaik tegangan (Buck-Boost) dan menurunkan tegangan (Buck) DC-DC.",
    topics: ["Buck Converter", "Boost Converter", "Duty Cycle", "Induktor & Kapasitor"],
    color: "from-green-600 to-green-800",
    badge: "Modul 6",
  },
  {
    id: 7,
    slug: "modul-7",
    icon: "〰️",
    title: "Inverter",
    subtitle: "DC to AC Converter",
    description:
      "Memahami prinsip inverter satu fasa dan tiga fasa, teknik PWM untuk menghasilkan tegangan AC.",
    topics: ["Single Phase Inverter", "Three Phase Inverter", "PWM Technique", "THD Analysis"],
    color: "from-teal-600 to-teal-800",
    badge: "Modul 7",
  },
  {
    id: 8,
    slug: "modul-8",
    icon: "🔧",
    title: "Kontrol Motor DC",
    subtitle: "DC Motor Speed Control",
    description:
      "Aplikasi elektronika daya untuk pengaturan kecepatan motor DC menggunakan konverter.",
    topics: ["Motor DC Model", "Speed Control", "Torque Control", "Closed Loop"],
    color: "from-pink-600 to-pink-800",
    badge: "Modul 8",
  },
];

const features = [
  {
    icon: "📱",
    title: "Interaktif & Responsif",
    description: "Dapat diakses dari berbagai perangkat – laptop, tablet, maupun smartphone.",
  },
  {
    icon: "🖥️",
    title: "Simulasi Web",
    description: "Simulasi rangkaian elektronika daya berbasis web tanpa instalasi software tambahan.",
  },
  {
    icon: "📝",
    title: "Kuis & Evaluasi",
    description: "Latihan soal interaktif untuk mengukur pemahaman setiap materi modul.",
  },
  {
    icon: "📊",
    title: "Visualisasi Sinyal",
    description: "Grafik gelombang tegangan dan arus secara real-time untuk setiap simulasi.",
  },
  {
    icon: "📚",
    title: "Materi Lengkap",
    description: "Teori dasar, prosedur percobaan, dan analisis hasil untuk setiap topik.",
  },
  {
    icon: "🎓",
    title: "Berbasis Kompetensi",
    description: "Dirancang sesuai capaian pembelajaran Program Studi Teknik Elektro.",
  },
];

const stats = [
  { value: "8", label: "Modul Praktikum", icon: "📘" },
  { value: "40+", label: "Topik Materi", icon: "📖" },
  { value: "100+", label: "Soal Latihan", icon: "✏️" },
  { value: "8", label: "Simulasi Interaktif", icon: "🖥️" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 overflow-hidden pt-20">
        {/* Animated circuit grid */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="circuit" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#60a5fa" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="2" fill="#60a5fa" />
                <circle cx="60" cy="60" r="2" fill="#60a5fa" />
                <circle cx="30" cy="30" r="1.5" fill="#60a5fa" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 right-10 w-32 h-32 opacity-20 animate-float">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="45" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 4" />
            <path d="M20 50 L80 50 M50 20 L50 80" stroke="#fbbf24" strokeWidth="2" />
            <circle cx="50" cy="50" r="10" fill="#fbbf24" opacity="0.5" />
          </svg>
        </div>
        <div className="absolute bottom-1/4 left-10 w-24 h-24 opacity-20 animate-float" style={{ animationDelay: "1s" }}>
          <svg viewBox="0 0 100 100" fill="none">
            <rect x="10" y="10" width="80" height="80" stroke="#60a5fa" strokeWidth="2" strokeDasharray="6 3" />
            <circle cx="50" cy="50" r="15" stroke="#60a5fa" strokeWidth="2" />
          </svg>
        </div>

        {/* Sine wave decoration */}
        <div className="absolute bottom-0 left-0 right-0 opacity-20">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full">
            <path
              d="M0,60 C180,100 360,20 540,60 C720,100 900,20 1080,60 C1260,100 1440,20 1440,60 L1440,120 L0,120 Z"
              fill="#fbbf24"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-white">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-blue-900 px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-lg">
                <span className="animate-pulse-glow">●</span> Berbasis Web Simulation
              </div>
              <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
                E-Modul Interaktif
                <span className="block text-yellow-400">Elektronika Daya</span>
              </h1>
              <p className="text-blue-200 text-lg mb-3">
                Program Studi Teknik Elektro
              </p>
              <p className="text-blue-300 text-base mb-6">
                Fakultas Teknik Industri – Universitas Pertamina
              </p>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Media pembelajaran interaktif berbasis simulasi web untuk mata kuliah Praktikum
                Elektronika Daya. Pelajari teori, simulasikan rangkaian, dan uji pemahamanmu
                langsung di browser.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/praktikum"
                  className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors shadow-lg hover:shadow-xl"
                >
                  Mulai Praktikum →
                </Link>
                <Link
                  href="/modul"
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-900 transition-colors"
                >
                  Lihat Semua Modul
                </Link>
              </div>
            </div>

            {/* Right: Animated oscilloscope-style display */}
            <div className="hidden md:flex justify-center animate-fade-in">
              <div className="w-full max-w-md">
                <div className="bg-gray-900 rounded-2xl p-6 shadow-2xl border border-blue-700">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-gray-400 text-xs font-mono">oscilloscope.sim</span>
                  </div>
                  <div className="bg-black rounded-lg p-4 h-48 flex items-center justify-center relative overflow-hidden">
                    <svg viewBox="0 0 400 180" className="w-full h-full">
                      {/* Grid */}
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <line key={`vg${i}`} x1={i * 50} y1="0" x2={i * 50} y2="180" stroke="#1a3a1a" strokeWidth="0.5" />
                      ))}
                      {[0, 1, 2, 3].map((i) => (
                        <line key={`hg${i}`} x1="0" y1={i * 45} x2="400" y2={i * 45} stroke="#1a3a1a" strokeWidth="0.5" />
                      ))}
                      {/* Sine wave - input */}
                      <path
                        d="M0,90 C25,20 75,20 100,90 C125,160 175,160 200,90 C225,20 275,20 300,90 C325,160 375,160 400,90"
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="2"
                      />
                      {/* Rectified wave - output */}
                      <path
                        d="M0,90 C25,20 75,20 100,90 C125,20 175,20 200,90 C225,20 275,20 300,90 C325,20 375,20 400,90"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                      {/* Labels */}
                      <text x="5" y="15" fill="#fbbf24" fontSize="9" fontFamily="monospace">Vin (AC)</text>
                      <text x="5" y="28" fill="#34d399" fontSize="9" fontFamily="monospace">Vout (DC)</text>
                    </svg>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { label: "Freq", value: "50 Hz" },
                      { label: "Vp", value: "311 V" },
                      { label: "Vdc", value: "197 V" },
                    ].map((d) => (
                      <div key={d.label} className="bg-gray-800 rounded p-2 text-center">
                        <div className="text-green-400 font-mono text-sm font-bold">{d.value}</div>
                        <div className="text-gray-500 text-xs">{d.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-10 shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl mb-1">{s.icon}</div>
                <div className="text-3xl font-black text-blue-900">{s.value}</div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-1 rounded-full mb-3">
              Keunggulan
            </span>
            <h2 className="text-3xl font-black text-blue-900 mb-3">Fitur E-Modul Interaktif</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Dirancang khusus untuk mendukung pembelajaran Elektronika Daya secara mandiri
              dan interaktif berbasis simulasi web.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 card-hover"
              >
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-blue-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-semibold px-4 py-1 rounded-full mb-3">
              Kurikulum
            </span>
            <h2 className="text-3xl font-black text-blue-900 mb-3">Modul Praktikum</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Delapan modul praktikum terstruktur mencakup topik utama Elektronika Daya
              dari penyearah hingga kontrol motor.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {modules.map((mod) => (
              <Link
                key={mod.id}
                href={`/modul/${mod.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover"
              >
                <div className={`bg-gradient-to-br ${mod.color} p-5 text-white`}>
                  <div className="text-3xl mb-2">{mod.icon}</div>
                  <div className="text-xs font-bold opacity-75 mb-1">{mod.badge}</div>
                  <div className="font-bold text-sm leading-tight">{mod.title}</div>
                  <div className="text-xs opacity-75 mt-0.5">{mod.subtitle}</div>
                </div>
                <div className="p-4">
                  <p className="text-gray-500 text-xs leading-relaxed mb-3">{mod.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {mod.topics.slice(0, 2).map((t) => (
                      <span key={t} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 text-blue-600 text-xs font-semibold group-hover:text-yellow-600 transition-colors">
                    Buka Modul →
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/modul"
              className="inline-flex items-center gap-2 bg-blue-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors shadow"
            >
              Lihat Semua Modul
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-4">Siap Memulai Praktikum?</h2>
          <p className="text-blue-200 mb-8 text-lg">
            Pelajari teori, jalankan simulasi, dan uji pemahamanmu melalui kuis interaktif.
            Semua tersedia dalam satu platform tanpa instalasi.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/praktikum"
              className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Mulai Sekarang
            </Link>
            <Link
              href="/simulasi"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-900 transition-colors"
            >
              Coba Simulasi
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
