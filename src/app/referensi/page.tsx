import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const references = [
  {
    category: "Buku Teks Utama",
    icon: "📗",
    items: [
      {
        authors: "Mohan, N., Undeland, T. M., & Robbins, W. P.",
        title: "Power Electronics: Converters, Applications, and Design",
        publisher: "John Wiley & Sons",
        year: "2002",
        edition: "3rd Edition",
        type: "book",
      },
      {
        authors: "Rashid, M. H.",
        title: "Power Electronics Handbook: Devices, Circuits and Applications",
        publisher: "Elsevier/Academic Press",
        year: "2011",
        edition: "3rd Edition",
        type: "book",
      },
      {
        authors: "Hart, D. W.",
        title: "Power Electronics",
        publisher: "McGraw-Hill Education",
        year: "2011",
        edition: "1st Edition",
        type: "book",
      },
      {
        authors: "Erickson, R. W., & Maksimovic, D.",
        title: "Fundamentals of Power Electronics",
        publisher: "Springer",
        year: "2020",
        edition: "3rd Edition",
        type: "book",
      },
    ],
  },
  {
    category: "Buku Referensi Pendukung",
    icon: "📘",
    items: [
      {
        authors: "Skvarenina, T. L.",
        title: "The Power Electronics Handbook",
        publisher: "CRC Press",
        year: "2002",
        edition: "1st Edition",
        type: "book",
      },
      {
        authors: "Bose, B. K.",
        title: "Modern Power Electronics and AC Drives",
        publisher: "Prentice Hall",
        year: "2002",
        edition: "1st Edition",
        type: "book",
      },
      {
        authors: "Kassakian, J. G., Schlecht, M. F., & Verghese, G. C.",
        title: "Principles of Power Electronics",
        publisher: "Addison-Wesley",
        year: "1991",
        edition: "1st Edition",
        type: "book",
      },
    ],
  },
  {
    category: "Standar & Jurnal",
    icon: "📄",
    items: [
      {
        authors: "IEEE Std 519-2014",
        title: "IEEE Recommended Practice and Requirements for Harmonic Control in Electric Power Systems",
        publisher: "IEEE",
        year: "2014",
        type: "standard",
      },
      {
        authors: "IEEE Transactions on Power Electronics",
        title: "Various Papers on Converter Topologies and Control Methods",
        publisher: "IEEE",
        year: "2020–2026",
        type: "journal",
      },
      {
        authors: "IEC 61000-3-2",
        title: "Electromagnetic Compatibility – Limits for Harmonic Current Emissions",
        publisher: "International Electrotechnical Commission",
        year: "2018",
        type: "standard",
      },
    ],
  },
  {
    category: "Sumber Online",
    icon: "🌐",
    items: [
      {
        authors: "MIT OpenCourseWare",
        title: "Power Electronics (6.334) – Lecture Notes and Problem Sets",
        publisher: "Massachusetts Institute of Technology",
        year: "2023",
        type: "online",
        url: "https://ocw.mit.edu",
      },
      {
        authors: "All About Circuits",
        title: "Power Electronics Textbook – Online Reference",
        publisher: "Kirt Blattenberger",
        year: "2024",
        type: "online",
        url: "https://www.allaboutcircuits.com",
      },
      {
        authors: "Electronics Tutorials",
        title: "Power Electronics – Rectifiers, Inverters, and Converters",
        publisher: "Electronics-Tutorials.ws",
        year: "2024",
        type: "online",
        url: "https://www.electronics-tutorials.ws",
      },
    ],
  },
];

const glossary = [
  { term: "SCR", def: "Silicon Controlled Rectifier – thyristor empat lapisan PNPN sebagai sakelar daya terkontrol." },
  { term: "TRIAC", def: "Triode for Alternating Current – ekivalen dua SCR antiparalel, konduksi dua arah AC." },
  { term: "MOSFET", def: "Metal-Oxide-Semiconductor Field-Effect Transistor – sakelar daya tegangan tinggi frekuensi tinggi." },
  { term: "IGBT", def: "Insulated Gate Bipolar Transistor – kombinasi MOSFET dan BJT untuk daya tinggi." },
  { term: "PWM", def: "Pulse Width Modulation – teknik modulasi lebar pulsa untuk kontrol daya rata-rata." },
  { term: "THD", def: "Total Harmonic Distortion – ukuran persentase distorsi harmonisa terhadap komponen fundamental." },
  { term: "CCM", def: "Continuous Conduction Mode – mode operasi konverter DC-DC saat arus induktor tidak pernah nol." },
  { term: "DCM", def: "Discontinuous Conduction Mode – mode saat arus induktor mencapai nol setiap periode switching." },
  { term: "Duty Cycle", def: "Rasio waktu ON terhadap periode total sinyal PWM (D = ton/T)." },
  { term: "Back-EMF", def: "Gaya Gerak Listrik (GGL) balik pada motor – tegangan yang dibangkitkan poros motor yang berputar." },
  { term: "Ripple", def: "Fluktuasi tegangan/arus AC residual pada output rangkaian penyearah DC." },
  { term: "PIV", def: "Peak Inverse Voltage – tegangan balik puncak maksimum yang harus ditahan dioda." },
  { term: "Firing Angle (α)", def: "Sudut fasa di mana thyristor mulai dikonduksikan pada setiap siklus AC." },
  { term: "Freewheeling Diode", def: "Dioda yang menyediakan jalur arus beban induktif saat sakelar utama tidak konduksi." },
  { term: "PID", def: "Proportional-Integral-Derivative – jenis kontroler umpan balik paling umum pada sistem kendali." },
];

export default function ReferensiPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-24 pb-10 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Beranda</Link>
            <span>›</span>
            <span className="text-white">Referensi</span>
          </div>
          <h1 className="text-4xl font-black mb-3">
            Daftar <span className="text-yellow-400">Referensi</span>
          </h1>
          <p className="text-blue-200 max-w-2xl">
            Pustaka acuan, standar internasional, dan glosarium istilah teknik yang digunakan
            dalam E-Modul Praktikum Elektronika Daya.
          </p>
        </div>
      </section>

      <section className="flex-1 py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          {references.map((cat) => (
            <div key={cat.category}>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h2 className="text-xl font-black text-blue-900">{cat.category}</h2>
              </div>
              <div className="space-y-3">
                {cat.items.map((ref, i) => (
                  <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold flex items-center justify-center">
                      {["book", "standard"].includes(ref.type) ? "📖" : ref.type === "journal" ? "📄" : "🌐"}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500 mb-0.5">{ref.authors}</p>
                      <p className="font-semibold text-blue-900 text-sm leading-snug">{ref.title}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {ref.publisher} · {ref.year}
                        {"edition" in ref && ref.edition ? ` · ${ref.edition}` : ""}
                      </p>
                      {"url" in ref && ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline mt-0.5 block"
                        >
                          {ref.url}
                        </a>
                      )}
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        ref.type === "book" ? "bg-blue-50 text-blue-700" :
                        ref.type === "standard" ? "bg-yellow-50 text-yellow-700" :
                        ref.type === "journal" ? "bg-green-50 text-green-700" :
                        "bg-purple-50 text-purple-700"
                      }`}>
                        {ref.type === "book" ? "Buku" :
                         ref.type === "standard" ? "Standar" :
                         ref.type === "journal" ? "Jurnal" : "Online"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Glossary */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="text-2xl">📖</span>
              <h2 className="text-xl font-black text-blue-900">Glosarium Istilah</h2>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="px-5 py-3 text-left w-32">Istilah</th>
                    <th className="px-5 py-3 text-left">Definisi</th>
                  </tr>
                </thead>
                <tbody>
                  {glossary.map((g, i) => (
                    <tr key={g.term} className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-blue-50 transition-colors`}>
                      <td className="px-5 py-3 font-bold text-blue-800 whitespace-nowrap">{g.term}</td>
                      <td className="px-5 py-3 text-gray-600">{g.def}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Citation format note */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-sm text-blue-900">
            <h3 className="font-bold mb-2">📝 Format Sitasi (IEEE Style)</h3>
            <p className="text-blue-700 mb-2">Gunakan format IEEE untuk penulisan daftar pustaka laporan praktikum:</p>
            <div className="formula text-xs">
              [1] N. Mohan, T. M. Undeland, and W. P. Robbins, <em>Power Electronics: Converters, Applications, and Design</em>, 3rd ed. New York: John Wiley & Sons, 2002.
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
