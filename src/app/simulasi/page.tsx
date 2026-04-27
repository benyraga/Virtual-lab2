import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulasiClient from "@/components/SimulasiClient";

export default function SimulasiPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-24 pb-10 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-blue-300 text-sm mb-4">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Beranda</Link>
            <span>›</span>
            <span className="text-white">Simulasi</span>
          </div>
          <h1 className="text-4xl font-black mb-3">
            Simulasi <span className="text-yellow-400">Interaktif</span>
          </h1>
          <p className="text-blue-200 max-w-2xl">
            Jalankan simulasi rangkaian Elektronika Daya langsung di browser.
            Ubah parameter dan amati perubahan gelombang secara real-time.
          </p>
        </div>
      </section>

      <section className="flex-1 py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SimulasiClient />
        </div>
      </section>

      <Footer />
    </div>
  );
}
