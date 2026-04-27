import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">
      {/* Wave decoration */}
      <div className="overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" className="w-full text-gray-100 fill-current" preserveAspectRatio="none" style={{ height: 40 }}>
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Branding */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-blue-900 font-black text-xl shadow">
                UP
              </div>
              <div>
                <div className="font-bold text-white text-base">E-Modul Interaktif</div>
                <div className="text-blue-300 text-sm">Elektronika Daya</div>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed">
              E-Modul Interaktif Praktikum Elektronika Daya Berbasis Web Simulation.
              Dirancang untuk mendukung pembelajaran daring mahasiswa Teknik Elektro.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="px-2 py-1 bg-blue-800 text-blue-200 text-xs rounded">© 2026</span>
              <span className="px-2 py-1 bg-yellow-500 text-blue-900 text-xs rounded font-semibold">Universitas Pertamina</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-yellow-400 mb-4 text-sm uppercase tracking-wider">Navigasi</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Beranda" },
                { href: "/praktikum", label: "Praktikum" },
                { href: "/modul", label: "Modul Praktikum" },
                { href: "/simulasi", label: "Simulasi Interaktif" },
                { href: "/referensi", label: "Referensi" },
                { href: "/tentang", label: "Tentang Kami" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-blue-300 hover:text-yellow-400 text-sm transition-colors flex items-center gap-2">
                    <span className="text-yellow-500">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-yellow-400 mb-4 text-sm uppercase tracking-wider">Kontak</h3>
            <div className="space-y-3 text-sm text-blue-300">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Jl. Teuku Nyak Arief, Simprug, Kebayoran Lama, Jakarta Selatan 12220</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>(021) 7219 4934</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>elektro@universitaspertamina.ac.id</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-yellow-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span>www.universitaspertamina.ac.id</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-6 text-center text-blue-400 text-sm">
          <p>
            E-Modul Interaktif Elektronika Daya Berbasis Web Simulation &copy; 2026 &mdash;{" "}
            <span className="text-yellow-400 font-medium">
              Program Studi Teknik Elektro, Fakultas Teknik Industri, Universitas Pertamina
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
