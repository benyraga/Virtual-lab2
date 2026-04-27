import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const teamMembers = [
  {
    role: "Koordinator Mata Kuliah",
    name: "Dr. Ir. Ahmad Fauzi, M.T.",
    desc: "Dosen pengampu mata kuliah Elektronika Daya dan Sistem Konversi Energi.",
    icon: "👨‍🏫",
  },
  {
    role: "Pengembang E-Modul",
    name: "Tim Pengajar Teknik Elektro",
    desc: "Program Studi Teknik Elektro, Fakultas Teknik Industri, Universitas Pertamina.",
    icon: "👥",
  },
  {
    role: "Asisten Laboratorium",
    name: "Tim Asisten Praktikum",
    desc: "Mahasiswa senior yang membantu pelaksanaan praktikum dan pengembangan konten.",
    icon: "🎓",
  },
];

const timeline = [
  { year: "2022", event: "Penyusunan kurikulum praktikum Elektronika Daya berbasis KKNI" },
  { year: "2023", event: "Pengembangan modul ajar versi cetak oleh tim dosen" },
  { year: "2024", event: "Digitalisasi modul dan pengembangan simulasi berbasis web" },
  { year: "2025", event: "Uji coba E-Modul pada mahasiswa angkatan 2023" },
  { year: "2026", event: "Peluncuran resmi E-Modul Interaktif versi publik" },
];

const programInfo = [
  { label: "Program Studi", value: "Teknik Elektro (S1)" },
  { label: "Fakultas", value: "Teknik Industri" },
  { label: "Universitas", value: "Universitas Pertamina" },
  { label: "Mata Kuliah", value: "Praktikum Elektronika Daya" },
  { label: "SKS", value: "1 SKS Praktikum" },
  { label: "Semester", value: "V (Lima)" },
  { label: "Akreditasi", value: "Unggul – BAN-PT" },
  { label: "Website", value: "www.universitaspertamina.ac.id" },
];

export default function TentangPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-24 pb-10 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Beranda</Link>
            <span>›</span>
            <span className="text-white">Tentang</span>
          </div>
          <h1 className="text-4xl font-black mb-3">
            Tentang <span className="text-yellow-400">E-Modul</span> Ini
          </h1>
          <p className="text-blue-200 max-w-2xl">
            Informasi lengkap tentang E-Modul Interaktif Praktikum Elektronika Daya
            dan Program Studi Teknik Elektro, Universitas Pertamina.
          </p>
        </div>
      </section>

      <section className="flex-1 py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 space-y-12">

          {/* University Info */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900 font-black text-3xl shadow-lg flex-shrink-0">
                UP
              </div>
              <div>
                <h2 className="text-2xl font-black">Program Studi Teknik Elektro</h2>
                <p className="text-blue-200 text-lg">Fakultas Teknik Industri</p>
                <p className="text-yellow-400 font-semibold text-xl mt-1">Universitas Pertamina</p>
                <p className="text-blue-300 text-sm mt-2">
                  Jl. Teuku Nyak Arief, Simprug, Kebayoran Lama, Jakarta Selatan 12220
                </p>
              </div>
            </div>
            <div className="p-6 grid sm:grid-cols-2 gap-4">
              {programInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-3">
                  <span className="text-yellow-500 mt-0.5">›</span>
                  <div>
                    <span className="text-xs text-gray-400 uppercase font-semibold">{info.label}</span>
                    <p className="font-semibold text-blue-900 text-sm">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About E-Module */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-blue-900 mb-4">Tentang E-Modul Ini</h2>
            <div className="prose max-w-none text-gray-700 space-y-3 text-sm leading-relaxed">
              <p>
                <strong className="text-blue-900">E-Modul Interaktif Praktikum Elektronika Daya</strong> merupakan
                media pembelajaran digital yang dikembangkan oleh Program Studi Teknik Elektro,
                Fakultas Teknik Industri, Universitas Pertamina. E-Modul ini dirancang untuk
                mendukung kegiatan praktikum secara daring maupun sebagai referensi mandiri mahasiswa.
              </p>
              <p>
                Platform ini menyediakan delapan modul praktikum yang mencakup topik-topik utama
                Elektronika Daya, mulai dari penyearah (rectifier), pengatur tegangan AC (TRIAC),
                thyristor (SCR), konverter DC-DC (chopper), inverter, hingga aplikasi kontrol motor DC.
              </p>
              <p>
                Setiap modul dilengkapi dengan materi teori yang komprehensif, prosedur percobaan
                terstruktur, simulasi gelombang interaktif berbasis web, serta kuis evaluasi untuk
                mengukur pemahaman mahasiswa.
              </p>
              <p>
                E-Modul ini dikembangkan sebagai respons terhadap kebutuhan pembelajaran modern yang
                fleksibel, memungkinkan mahasiswa mengakses materi kapan saja dan di mana saja tanpa
                memerlukan instalasi perangkat lunak tambahan.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-blue-900 mb-6">Sejarah Pengembangan</h2>
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 text-center">
                    <div className="w-16 h-7 bg-blue-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {item.year}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-0.5 h-6 bg-blue-200 mx-auto mt-1" />
                    )}
                  </div>
                  <p className="text-gray-700 text-sm pt-1 leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div>
            <h2 className="text-2xl font-black text-blue-900 mb-6">Tim Pengembang</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {teamMembers.map((member) => (
                <div key={member.role} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center card-hover">
                  <div className="text-5xl mb-3">{member.icon}</div>
                  <div className="text-xs font-bold text-yellow-600 uppercase tracking-wider mb-1">{member.role}</div>
                  <div className="font-bold text-blue-900 mb-2">{member.name}</div>
                  <p className="text-gray-500 text-xs leading-relaxed">{member.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-black mb-6">Hubungi Kami</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                {[
                  { icon: "📍", label: "Alamat", val: "Jl. Teuku Nyak Arief, Simprug, Kebayoran Lama, Jakarta Selatan 12220" },
                  { icon: "📞", label: "Telepon", val: "(021) 7219 4934" },
                  { icon: "📧", label: "Email", val: "elektro@universitaspertamina.ac.id" },
                  { icon: "🌐", label: "Website", val: "www.universitaspertamina.ac.id" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{c.icon}</span>
                    <div>
                      <div className="text-xs text-blue-300 font-semibold uppercase">{c.label}</div>
                      <div className="text-sm text-white">{c.val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-blue-800 rounded-xl p-5">
                <h3 className="font-bold mb-3 text-yellow-400">Jam Layanan Laboratorium</h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Senin – Jumat", time: "08.00 – 17.00 WIB" },
                    { day: "Sabtu", time: "08.00 – 12.00 WIB" },
                    { day: "Minggu & Libur Nasional", time: "Tutup" },
                  ].map((s) => (
                    <div key={s.day} className="flex justify-between">
                      <span className="text-blue-200">{s.day}</span>
                      <span className="font-semibold">{s.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-blue-700 text-xs text-blue-300">
                  * Jadwal praktikum mengikuti kalender akademik yang ditetapkan Program Studi.
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-gray-500 pb-4">
            <p>
              E-Modul Interaktif Elektronika Daya Berbasis Web Simulation &copy; 2026
            </p>
            <p className="font-semibold text-blue-900 mt-1">
              Program Studi Teknik Elektro, Fakultas Teknik Industri, Universitas Pertamina
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
