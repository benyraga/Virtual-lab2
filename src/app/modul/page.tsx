import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const modules = [
  {
    id: 1, slug: "modul-1", icon: "⚡",
    title: "Penyearah Setengah Gelombang", subtitle: "Half-Wave Rectifier",
    description: "Mempelajari penyearah setengah gelombang menggunakan dioda, analisis gelombang output, dan perhitungan tegangan rata-rata serta RMS.",
    topics: ["Prinsip Dioda", "Gelombang Output", "Ripple Factor", "Efisiensi Penyearah", "Filter Kapasitor"],
    color: "from-blue-600 to-blue-800", badge: "Modul 1",
  },
  {
    id: 2, slug: "modul-2", icon: "🔄",
    title: "Penyearah Gelombang Penuh", subtitle: "Full-Wave Rectifier",
    description: "Konfigurasi jembatan dioda untuk penyearahan gelombang penuh dan efek filter kapasitor terhadap ripple tegangan.",
    topics: ["Bridge Rectifier", "Filter Kapasitor", "Regulasi Tegangan", "PIV Dioda", "Perbandingan Kinerja"],
    color: "from-indigo-600 to-indigo-800", badge: "Modul 2",
  },
  {
    id: 3, slug: "modul-3", icon: "🔆",
    title: "Pengatur Tegangan AC (TRIAC)", subtitle: "AC Voltage Controller",
    description: "Cara kerja TRIAC sebagai pengontrol tegangan AC dan analisis sudut penalaan (firing angle) untuk kontrol daya.",
    topics: ["Prinsip TRIAC", "DIAC Trigger", "Sudut Penalaan", "Kontrol Daya", "Aplikasi Industri"],
    color: "from-violet-600 to-violet-800", badge: "Modul 3",
  },
  {
    id: 4, slug: "modul-4", icon: "🎯",
    title: "Thyristor (SCR)", subtitle: "Silicon Controlled Rectifier",
    description: "Prinsip dan cara kerja thyristor, konstruksi, mode operasi, kurva karakteristik, serta teknik turn-on dan turn-off.",
    topics: ["Konstruksi SCR", "Mode Operasi", "Kurva Karakteristik", "Turn-On Techniques", "Gate Firing"],
    color: "from-red-600 to-red-800", badge: "Modul 4",
  },
  {
    id: 5, slug: "modul-5", icon: "🔃",
    title: "Konverter Terkontrol Fasa", subtitle: "Phase Controlled Converter",
    description: "Konverter satu fasa semiconverter dan full converter menggunakan thyristor dengan analisis sudut alpha.",
    topics: ["Single Phase Semiconverter", "Full Converter", "Sudut Alpha", "Dual Converter", "Aplikasi Motor"],
    color: "from-orange-600 to-orange-800", badge: "Modul 5",
  },
  {
    id: 6, slug: "modul-6", icon: "⬆️",
    title: "Konverter DC-DC (Chopper)", subtitle: "DC-DC Converter",
    description: "Analisis konverter Buck dan Boost untuk aplikasi regulasi tegangan DC dengan pengaruh duty cycle.",
    topics: ["Buck Converter", "Boost Converter", "Buck-Boost", "Duty Cycle", "Desain Filter L-C"],
    color: "from-green-600 to-green-800", badge: "Modul 6",
  },
  {
    id: 7, slug: "modul-7", icon: "〰️",
    title: "Inverter", subtitle: "DC to AC Converter",
    description: "Prinsip inverter satu fasa dan tiga fasa, teknik PWM untuk menghasilkan tegangan AC berkualitas.",
    topics: ["Single Phase Inverter", "Three Phase Inverter", "PWM Technique", "THD Analysis", "SPWM"],
    color: "from-teal-600 to-teal-800", badge: "Modul 7",
  },
  {
    id: 8, slug: "modul-8", icon: "🔧",
    title: "Kontrol Kecepatan Motor DC", subtitle: "DC Motor Speed Control",
    description: "Aplikasi elektronika daya untuk pengaturan kecepatan motor DC menggunakan konverter dan kontroler PID.",
    topics: ["Model Motor DC", "Speed Control", "Torque Control", "PID Controller", "Closed Loop"],
    color: "from-pink-600 to-pink-800", badge: "Modul 8",
  },
];

export default function ModulPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-24 pb-12 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Beranda</Link>
            <span>›</span>
            <span className="text-white">Modul</span>
          </div>
          <h1 className="text-4xl font-black mb-3">
            Daftar <span className="text-yellow-400">Modul</span> Praktikum
          </h1>
          <p className="text-blue-200 max-w-2xl">
            Delapan modul terstruktur yang mencakup topik-topik utama Elektronika Daya.
            Setiap modul dilengkapi teori, simulasi interaktif, dan kuis evaluasi.
          </p>
        </div>
      </section>

      <section className="py-14 bg-gray-50 flex-1">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modules.map((mod) => (
              <Link
                key={mod.id}
                href={`/modul/${mod.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover flex flex-col"
              >
                <div className={`bg-gradient-to-br ${mod.color} p-6 text-white`}>
                  <div className="text-4xl mb-2">{mod.icon}</div>
                  <div className="text-xs font-bold opacity-75 mb-1 uppercase tracking-wider">{mod.badge}</div>
                  <h3 className="font-bold text-base leading-tight">{mod.title}</h3>
                  <p className="text-xs opacity-75 mt-1">{mod.subtitle}</p>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1">{mod.description}</p>
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase mb-2">Topik Bahasan</div>
                    <div className="flex flex-wrap gap-1">
                      {mod.topics.map((t) => (
                        <span key={t} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-400">3 × 50 menit</span>
                    <span className="text-blue-600 text-xs font-bold group-hover:text-yellow-600 transition-colors">
                      Buka →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
