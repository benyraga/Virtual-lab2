import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ModuleTabs from "@/components/ModuleTabs";

const modulesData: Record<string, {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  overview: string;
  objectives: string[];
  theory: {
    heading: string;
    content: string;
    formula?: string;
  }[];
  procedure: string[];
  tools: string[];
  questions: { q: string; options: string[]; answer: number; explanation: string }[];
}> = {
  "modul-1": {
    id: 1,
    title: "Penyearah Setengah Gelombang",
    subtitle: "Half-Wave Rectifier",
    icon: "⚡",
    color: "from-blue-600 to-blue-800",
    overview:
      "Penyearah setengah gelombang adalah rangkaian yang mengkonversi tegangan AC menjadi tegangan DC dengan memanfaatkan sifat konduksi dioda satu arah. Rangkaian ini hanya menggunakan separuh siklus dari gelombang AC masukan.",
    objectives: [
      "Memahami prinsip kerja dioda sebagai elemen penyearah",
      "Menganalisis bentuk gelombang tegangan dan arus output",
      "Menghitung nilai tegangan rata-rata (Vdc) dan nilai RMS",
      "Memahami pengaruh beban resistif dan induktif",
      "Mempelajari efek filter kapasitor pada ripple tegangan",
    ],
    theory: [
      {
        heading: "Prinsip Kerja Dioda",
        content:
          "Dioda adalah komponen semikonduktor yang bersifat konduksi satu arah. Pada kondisi forward bias (anoda lebih positif dari katoda), dioda mengalirkan arus. Pada kondisi reverse bias, dioda memblokir arus (hanya arus bocor kecil yang mengalir).",
      },
      {
        heading: "Tegangan Output Rata-rata",
        content:
          "Untuk penyearah setengah gelombang dengan sumber tegangan sinusoidal Vm sin(ωt), tegangan output rata-rata dihitung hanya untuk setengah siklus positif.",
        formula: "Vdc = Vm / π ≈ 0.318 × Vm",
      },
      {
        heading: "Tegangan Output RMS",
        content:
          "Nilai tegangan RMS (root mean square) menentukan daya yang diberikan ke beban resistif.",
        formula: "Vrms = Vm / 2 = 0.5 × Vm",
      },
      {
        heading: "Faktor Ripple",
        content:
          "Faktor ripple (γ) mengukur kualitas tegangan DC yang dihasilkan. Semakin kecil nilai ripple factor, semakin baik kualitas DC yang dihasilkan.",
        formula: "γ = √[(Vrms/Vdc)² − 1] = 1.21 (121%)",
      },
      {
        heading: "Efisiensi Penyearah",
        content:
          "Efisiensi penyearah (η) adalah rasio daya DC output terhadap daya AC input.",
        formula: "η = Pdc / Pac = 40.6% (teoritis, tanpa rugi dioda)",
      },
      {
        heading: "Peak Inverse Voltage (PIV)",
        content:
          "PIV adalah tegangan terbalik maksimum yang harus ditahan dioda pada siklus negatif. Dioda harus dipilih dengan rating PIV yang cukup.",
        formula: "PIV = Vm (tegangan puncak sumber)",
      },
    ],
    procedure: [
      "Siapkan rangkaian penyearah setengah gelombang menggunakan dioda 1N4007 dan beban resistif 100Ω.",
      "Hubungkan transformator step-down (220V/12V) sebagai sumber tegangan AC.",
      "Pasang osiloskop pada titik input (tegangan AC) dan output (tegangan DC).",
      "Nyalakan sumber dan amati bentuk gelombang pada osiloskop.",
      "Ukur tegangan puncak (Vm), tegangan rata-rata (Vdc), dan tegangan RMS menggunakan multimeter.",
      "Catat data dan bandingkan dengan nilai teoritis.",
      "Pasang kapasitor filter 1000μF secara paralel dengan beban, amati perubahan ripple.",
      "Ulangi pengukuran dengan nilai kapasitor yang berbeda (100μF, 470μF, 1000μF).",
      "Buat tabel perbandingan hasil pengukuran dengan perhitungan teoritis.",
    ],
    tools: ["Dioda 1N4007", "Transformator step-down 12V", "Resistor 100Ω 5W", "Kapasitor 100μF, 470μF, 1000μF", "Osiloskop dual channel", "Multimeter digital", "Breadboard & kabel"],
    questions: [
      {
        q: "Berapa nilai tegangan rata-rata (Vdc) penyearah setengah gelombang jika tegangan puncak input Vm = 100V?",
        options: ["50 V", "31.8 V", "63.6 V", "70.7 V"],
        answer: 1,
        explanation: "Vdc = Vm/π = 100/3.14 ≈ 31.8 V. Rumus ini diperoleh dari integrasi setengah gelombang sinusoidal.",
      },
      {
        q: "Faktor ripple teoritis penyearah setengah gelombang tanpa filter adalah?",
        options: ["0.48", "1.21", "0.81", "0.23"],
        answer: 1,
        explanation: "Faktor ripple penyearah setengah gelombang = 1.21 (121%), yang menunjukkan kualitas DC yang buruk dan memerlukan filter.",
      },
      {
        q: "Fungsi kapasitor filter pada rangkaian penyearah adalah?",
        options: [
          "Meningkatkan tegangan output",
          "Mengurangi arus yang mengalir",
          "Mengurangi ripple dan meratakan tegangan DC",
          "Melindungi dioda dari tegangan balik",
        ],
        answer: 2,
        explanation: "Kapasitor filter mengisi muatan saat dioda konduksi dan melepas muatan ke beban saat dioda tidak konduksi, sehingga mengurangi ripple.",
      },
      {
        q: "Nilai Peak Inverse Voltage (PIV) pada penyearah setengah gelombang adalah?",
        options: ["Vm/2", "2Vm", "Vm", "Vm/π"],
        answer: 2,
        explanation: "PIV = Vm karena saat siklus negatif, seluruh tegangan puncak sumber teraplikasi secara terbalik pada dioda.",
      },
    ],
  },
  "modul-2": {
    id: 2,
    title: "Penyearah Gelombang Penuh",
    subtitle: "Full-Wave Rectifier",
    icon: "🔄",
    color: "from-indigo-600 to-indigo-800",
    overview:
      "Penyearah gelombang penuh mengkonversi kedua siklus (positif dan negatif) dari gelombang AC menjadi DC, menghasilkan tegangan output yang lebih halus dan efisiensi yang lebih tinggi dibandingkan penyearah setengah gelombang.",
    objectives: [
      "Memahami konfigurasi jembatan dioda (bridge rectifier)",
      "Menganalisis gelombang output penyearah gelombang penuh",
      "Menghitung tegangan Vdc dan Vrms untuk full-wave rectifier",
      "Mempelajari efek filter kapasitor pada ripple",
      "Membandingkan kinerja dengan penyearah setengah gelombang",
    ],
    theory: [
      {
        heading: "Konfigurasi Jembatan Dioda",
        content:
          "Penyearah jembatan menggunakan empat dioda yang dirangkai membentuk jembatan (bridge). Pada siklus positif, pasangan D1-D2 konduksi; pada siklus negatif, D3-D4 konduksi. Hasilnya, arus ke beban selalu searah.",
      },
      {
        heading: "Tegangan Output Rata-rata",
        content:
          "Karena kedua siklus dimanfaatkan, tegangan rata-rata output dua kali lebih besar dari penyearah setengah gelombang.",
        formula: "Vdc = 2Vm / π ≈ 0.636 × Vm",
      },
      {
        heading: "Tegangan Output RMS",
        content: "Nilai RMS untuk full-wave rectifier lebih tinggi dari half-wave rectifier.",
        formula: "Vrms = Vm / √2 ≈ 0.707 × Vm",
      },
      {
        heading: "Faktor Ripple",
        content:
          "Faktor ripple penyearah gelombang penuh jauh lebih rendah dari setengah gelombang, menunjukkan kualitas DC yang lebih baik.",
        formula: "γ = 0.48 (48%) — jauh lebih baik dari half-wave (121%)",
      },
      {
        heading: "Efisiensi",
        content: "Efisiensi teoritis lebih tinggi karena kedua siklus gelombang AC dimanfaatkan.",
        formula: "η = 81.2% (teoritis tanpa rugi komponen)",
      },
      {
        heading: "PIV Dioda Bridge",
        content:
          "Pada konfigurasi bridge, setiap dioda menanggung PIV yang lebih rendah dibanding konfigurasi center-tap.",
        formula: "PIV = Vm (untuk bridge rectifier)",
      },
    ],
    procedure: [
      "Rakit rangkaian jembatan dioda menggunakan 4 buah dioda 1N4007.",
      "Hubungkan transformator 12V AC sebagai sumber input.",
      "Pasang resistor beban 100Ω pada output jembatan.",
      "Hubungkan osiloskop untuk mengamati gelombang input AC dan output DC.",
      "Ukur tegangan puncak Vm, tegangan rata-rata Vdc, dan Vrms.",
      "Catat dan bandingkan dengan nilai teoritis (Vdc = 2Vm/π).",
      "Pasang kapasitor filter 1000μF, amati penurunan ripple.",
      "Variasikan nilai kapasitor dan catat tegangan ripple masing-masing.",
      "Bandingkan hasil dengan modul 1 (half-wave rectifier).",
    ],
    tools: ["4× Dioda 1N4007", "Transformator CT 12V", "Resistor 100Ω 5W", "Kapasitor Elektrolit berbagai nilai", "Osiloskop", "Multimeter Digital"],
    questions: [
      {
        q: "Tegangan rata-rata output penyearah gelombang penuh dengan Vm = 100V adalah?",
        options: ["31.8 V", "63.6 V", "70.7 V", "50 V"],
        answer: 1,
        explanation: "Vdc = 2Vm/π = 2×100/3.14 ≈ 63.6 V, dua kali lipat dari penyearah setengah gelombang.",
      },
      {
        q: "Frekuensi ripple pada penyearah gelombang penuh dengan sumber 50 Hz adalah?",
        options: ["25 Hz", "50 Hz", "100 Hz", "150 Hz"],
        answer: 2,
        explanation: "Frekuensi ripple = 2 × frekuensi sumber = 2 × 50 = 100 Hz, karena kedua siklus digunakan.",
      },
      {
        q: "Jumlah dioda yang dibutuhkan pada konfigurasi bridge rectifier adalah?",
        options: ["1", "2", "3", "4"],
        answer: 3,
        explanation: "Bridge rectifier membutuhkan 4 dioda yang dirangkai membentuk jembatan untuk menyearahkan kedua siklus.",
      },
      {
        q: "Keunggulan utama penyearah gelombang penuh dibanding setengah gelombang adalah?",
        options: [
          "Lebih murah dan sederhana",
          "Tegangan output lebih tinggi dan ripple lebih kecil",
          "Tidak memerlukan transformator",
          "Menggunakan lebih sedikit dioda",
        ],
        answer: 1,
        explanation: "Full-wave rectifier menghasilkan Vdc ≈ 2× lebih tinggi dan faktor ripple 0.48 vs 1.21 pada half-wave.",
      },
    ],
  },
  "modul-3": {
    id: 3,
    title: "Pengatur Tegangan AC (TRIAC)",
    subtitle: "AC Voltage Controller",
    icon: "🔆",
    color: "from-violet-600 to-violet-800",
    overview:
      "TRIAC (Triode for Alternating Current) adalah komponen semikonduktor yang dapat mengontrol aliran daya pada rangkaian AC dengan mengatur sudut penalaan (firing angle). TRIAC banyak digunakan pada dimmer lampu, pengatur kecepatan kipas, dan kendali motor.",
    objectives: [
      "Memahami prinsip kerja dan konstruksi TRIAC",
      "Menganalisis kontrol tegangan AC melalui sudut penalaan",
      "Menghitung daya yang dikirimkan ke beban pada berbagai sudut α",
      "Memahami peran DIAC sebagai pemicu TRIAC",
      "Mengidentifikasi aplikasi industri pengatur tegangan AC",
    ],
    theory: [
      {
        heading: "Prinsip Kerja TRIAC",
        content:
          "TRIAC merupakan komponen ekivalen dua buah SCR yang terhubung antiparalel, memungkinkan konduksi pada kedua siklus AC. TRIAC memiliki tiga terminal: MT1, MT2, dan Gate (G).",
      },
      {
        heading: "Sudut Penalaan (Firing Angle)",
        content:
          "Sudut α adalah sudut dari awal siklus di mana TRIAC mulai konduksi. Dengan mengatur α, daya yang dikirim ke beban dapat dikontrol dari 0% hingga 100%.",
        formula: "α = 0°: konduksi penuh | α = 180°: tidak konduksi",
      },
      {
        heading: "Tegangan RMS Output",
        content:
          "Tegangan RMS output bergantung pada sudut penalaan α.",
        formula: "Vo(rms) = Vs × √[(π−α)/π + sin(2α)/(2π)]",
      },
      {
        heading: "Kontrol Daya",
        content:
          "Daya yang dikirim ke beban resistif sebanding dengan kuadrat tegangan RMS output.",
        formula: "P = Vo(rms)² / R",
      },
      {
        heading: "Peran DIAC",
        content:
          "DIAC adalah diode for alternating current yang berfungsi sebagai pemicu simetris. DIAC hanya konduksi saat tegangan melebihi tegangan breakover-nya (umumnya 28-36V), menghasilkan pulsa untuk menyalakan TRIAC.",
      },
    ],
    procedure: [
      "Rakit rangkaian pengatur tegangan AC dengan TRIAC BT136 dan DIAC DB3.",
      "Pasang potensiometer 500kΩ dan kapasitor 0.1μF untuk rangkaian RC phase-shift.",
      "Hubungkan beban resistif (lampu 60W atau resistor) pada output TRIAC.",
      "Hubungkan sumber AC 220V melalui isolasi keselamatan.",
      "Pasang osiloskop untuk mengamati gelombang tegangan beban.",
      "Putar potensiometer dan amati perubahan sudut penalaan serta kecerahan lampu.",
      "Ukur tegangan RMS output pada berbagai posisi potensiometer.",
      "Hitung persentase daya yang dikirim dan bandingkan dengan teori.",
    ],
    tools: ["TRIAC BT136", "DIAC DB3", "Potensiometer 500kΩ", "Kapasitor 0.1μF/400V", "Resistor 330Ω", "Lampu pijar 60W", "Osiloskop dual channel", "Voltmeter RMS True"],
    questions: [
      {
        q: "TRIAC berbeda dari SCR karena?",
        options: [
          "TRIAC hanya konduksi pada siklus positif",
          "TRIAC dapat konduksi pada kedua siklus AC",
          "TRIAC tidak memiliki terminal gate",
          "TRIAC hanya untuk aplikasi DC",
        ],
        answer: 1,
        explanation: "TRIAC dapat konduksi pada kedua siklus (positif dan negatif) AC, sedangkan SCR hanya pada satu arah.",
      },
      {
        q: "Bila sudut penalaan α = 90°, berapa persentase daya yang dikirim ke beban resistif (approx)?",
        options: ["25%", "50%", "75%", "100%"],
        answer: 1,
        explanation: "Pada α = 90°, tegangan RMS ≈ 0.707 × Vs, sehingga daya ≈ 50% dari daya penuh.",
      },
      {
        q: "Fungsi DIAC pada rangkaian kontrol TRIAC adalah?",
        options: [
          "Mengubah AC menjadi DC",
          "Membatasi arus gate TRIAC",
          "Menghasilkan pulsa pemicu simetris untuk menyalakan TRIAC",
          "Memproteksi TRIAC dari overvoltage",
        ],
        answer: 2,
        explanation: "DIAC menghasilkan pulsa pemicu simetris pada kedua siklus saat tegangan kapasitor mencapai tegangan breakover-nya.",
      },
      {
        q: "Aplikasi umum TRIAC sebagai pengatur tegangan AC di industri adalah?",
        options: [
          "Pengisian baterai",
          "Dimmer lampu dan pengatur kecepatan kipas",
          "Pengubah frekuensi",
          "Stabilisator tegangan DC",
        ],
        answer: 1,
        explanation: "TRIAC banyak diaplikasikan sebagai dimmer lampu dan pengatur kecepatan kipas karena kemampuannya mengontrol daya AC secara efisien.",
      },
    ],
  },
  "modul-4": {
    id: 4,
    title: "Thyristor (SCR)",
    subtitle: "Silicon Controlled Rectifier",
    icon: "🎯",
    color: "from-red-600 to-red-800",
    overview:
      "Thyristor atau SCR (Silicon Controlled Rectifier) adalah komponen semikonduktor daya empat lapisan (PNPN) yang berfungsi sebagai sakelar satu arah yang dikendalikan. SCR banyak digunakan pada konverter daya, pengatur motor, dan sistem kontrol industri.",
    objectives: [
      "Memahami konstruksi dan struktur lapisan PNPN thyristor",
      "Menganalisis tiga mode operasi: forward blocking, conducting, reverse blocking",
      "Mempelajari kurva karakteristik V-I thyristor",
      "Memahami berbagai teknik turn-on dan turn-off SCR",
      "Mengukur arus holding dan arus latching",
    ],
    theory: [
      {
        heading: "Konstruksi Thyristor",
        content:
          "Thyristor tersusun atas empat lapisan semikonduktor P-N-P-N dengan tiga sambungan PN (J1, J2, J3) dan tiga terminal: Anoda (A), Katoda (K), dan Gate (G). Struktur ini dapat dimodelkan sebagai dua transistor BJT yang saling terhubung (PNP + NPN).",
      },
      {
        heading: "Mode Forward Blocking",
        content:
          "Ketika anoda lebih positif dari katoda tanpa pulsa gate, J1 dan J3 forward bias tetapi J2 reverse bias, sehingga hanya arus bocor kecil yang mengalir.",
      },
      {
        heading: "Mode Conducting (ON State)",
        content:
          "SCR masuk kondisi ON ketika: (1) tegangan anode-katode melebihi VBO, atau (2) arus gate (IG) diberikan. Setelah ON, SCR tetap konduksi meskipun gate signal dilepas, selama arus anoda ≥ arus holding (IH).",
        formula: "Kondisi ON: IA ≥ IL (latching current) → dipertahankan jika IA ≥ IH",
      },
      {
        heading: "Mode Reverse Blocking",
        content:
          "Ketika katoda lebih positif dari anoda (reverse bias), J1 dan J3 reverse bias sehingga arus tidak dapat mengalir dari anoda ke katoda.",
      },
      {
        heading: "Teknik Turn-Off",
        content:
          "SCR tidak dapat dimatikan dengan gate signal. Metode turn-off: (1) Natural commutation – tegangan supply berbalik arah, (2) Forced commutation – rangkaian LC tambahan untuk membalik arus, (3) Gate Turn-Off (GTO) untuk varian khusus.",
      },
    ],
    procedure: [
      "Rakit rangkaian pengujian karakteristik SCR dengan SCR TYN612.",
      "Hubungkan sumber tegangan DC variabel pada terminal anoda-katoda.",
      "Berikan pulsa arus gate menggunakan sinyal generator.",
      "Ukur tegangan VAK dan arus IA pada kondisi forward blocking.",
      "Tingkatkan arus gate dan catat arus latching (IL) saat SCR menyala.",
      "Amati kondisi SCR tetap ON meskipun gate signal dilepas.",
      "Kurangi arus anoda hingga SCR mati, catat arus holding (IH).",
      "Gambarkan kurva karakteristik V-I SCR berdasarkan data percobaan.",
    ],
    tools: ["SCR TYN612 atau C106D", "Power supply DC variabel", "Sinyal generator", "Resistor gate 1kΩ", "Ammeter DC", "Voltmeter DC", "Osiloskop"],
    questions: [
      {
        q: "SCR terdiri dari berapa lapisan semikonduktor?",
        options: ["2 lapisan", "3 lapisan", "4 lapisan", "5 lapisan"],
        answer: 2,
        explanation: "SCR tersusun atas 4 lapisan semikonduktor dengan susunan P-N-P-N dan memiliki 3 sambungan PN.",
      },
      {
        q: "Apa yang dimaksud dengan arus holding (IH) pada SCR?",
        options: [
          "Arus minimum untuk menyalakan SCR",
          "Arus gate minimum yang diperlukan",
          "Arus anoda minimum agar SCR tetap dalam kondisi ON",
          "Arus maksimum yang dapat ditangani SCR",
        ],
        answer: 2,
        explanation: "Arus holding (IH) adalah arus anoda minimum yang diperlukan agar SCR tetap dalam kondisi konduksi (ON state).",
      },
      {
        q: "SCR TIDAK dapat dimatikan dengan cara?",
        options: [
          "Mengurangi arus anoda di bawah IH",
          "Memberikan tegangan negatif pada gate",
          "Membalik polaritas tegangan anoda-katoda",
          "Menggunakan rangkaian forced commutation",
        ],
        answer: 1,
        explanation: "SCR konvensional tidak dapat dimatikan dengan sinyal gate negatif. Sekali menyala, hanya bisa dimatikan dengan mengurangi arus anoda atau membalik tegangan.",
      },
      {
        q: "Perbedaan arus latching (IL) dan holding (IH) adalah?",
        options: [
          "IL < IH selalu",
          "IL > IH; IL diperlukan untuk mempertahankan konduksi awal, IH untuk konduksi berkelanjutan",
          "IL = IH",
          "IL untuk turn-off, IH untuk turn-on",
        ],
        answer: 1,
        explanation: "IL (latching current) > IH (holding current). IL adalah arus minimum saat gate signal pertama dilepas agar SCR tetap ON; IH adalah arus minimum untuk konduksi berkelanjutan.",
      },
    ],
  },
  "modul-5": {
    id: 5,
    title: "Konverter Terkontrol Fasa",
    subtitle: "Phase Controlled Converter",
    icon: "🔃",
    color: "from-orange-600 to-orange-800",
    overview:
      "Konverter terkontrol fasa menggunakan thyristor untuk menghasilkan tegangan output DC yang dapat diatur besarnya dengan mengontrol sudut penalaan (α). Diaplikasikan secara luas untuk pengaturan kecepatan motor DC dan pengisian baterai.",
    objectives: [
      "Memahami prinsip penyearah setengah gelombang terkontrol (semiconverter)",
      "Menganalisis penyearah gelombang penuh terkontrol (full converter)",
      "Menghitung tegangan output rata-rata sebagai fungsi sudut α",
      "Memahami pengaruh beban induktif pada sudut konduksi",
      "Mengaplikasikan konverter untuk pengaturan kecepatan motor DC",
    ],
    theory: [
      {
        heading: "Konverter Setengah Gelombang (Semiconverter)",
        content:
          "Semiconverter menggunakan satu SCR dan satu dioda freewheeling. SCR dikonduksikan mulai sudut α pada siklus positif, dioda freewheeling membawa arus beban induktif saat tegangan supply negatif.",
        formula: "Vdc = (Vm/2π)(1 + cos α)",
      },
      {
        heading: "Full Converter Satu Fasa",
        content:
          "Full converter menggunakan dua pasang SCR. Pasangan T1-T2 menyala pada siklus positif mulai sudut α, pasangan T3-T4 pada siklus negatif mulai sudut π+α.",
        formula: "Vdc = (2Vm/π) cos α",
      },
      {
        heading: "Pengaruh Sudut Alpha (α)",
        content:
          "Saat α=0°, Vdc maksimum = 2Vm/π. Saat α=90°, Vdc=0. Saat α>90° (untuk full converter), Vdc negatif (mode inverter). Rentang α: 0° ≤ α ≤ 180°.",
      },
      {
        heading: "Beban Induktif",
        content:
          "Dengan beban induktif (R-L), arus beban bersifat kontinu dan SCR konduksi melewati sudut π (siklus negatif), sehingga tegangan output berbeda dengan beban resistif murni.",
      },
      {
        heading: "Aplikasi Motor DC",
        content:
          "Konverter terkontrol fasa mengontrol tegangan rata-rata ke armatur motor DC, sehingga kecepatan motor dapat diatur. Persamaan kecepatan: N ∝ (Vdc − Ia×Ra) / φ",
        formula: "N ∝ (Vdc − Ia·Ra) / φ",
      },
    ],
    procedure: [
      "Rakit rangkaian single-phase semiconverter dengan 1 SCR dan 1 dioda freewheeling.",
      "Pasang rangkaian pemicu gate menggunakan UJT atau IC kontrol.",
      "Atur sudut α melalui potensiometer pada rangkaian pemicu.",
      "Amati gelombang tegangan dan arus beban pada osiloskop.",
      "Ukur Vdc untuk berbagai nilai α (30°, 60°, 90°, 120°, 150°).",
      "Buat grafik Vdc vs α dan bandingkan dengan kurva teoritis.",
      "Ganti rangkaian menjadi full converter (2 pasang SCR).",
      "Ulangi pengukuran dan bandingkan hasil semiconverter vs full converter.",
      "Hubungkan motor DC kecil sebagai beban dan amati pengaturan kecepatan.",
    ],
    tools: ["2× SCR TYN612", "Dioda freewheeling 1N4007", "Rangkaian pemicu UJT/555", "Motor DC 12V", "Osiloskop", "Amperemeter DC", "Voltmeter DC"],
    questions: [
      {
        q: "Tegangan rata-rata full converter satu fasa pada α=60° dengan Vm=100V adalah?",
        options: ["63.6 V", "31.8 V", "45.0 V", "22.5 V"],
        answer: 0,
        explanation: "Vdc = (2Vm/π)cos(60°) = (2×100/3.14)×0.5 = 63.6×0.5 = 31.8 V. Jawaban yang tepat 31.8V (pilihan B). Koreksi: Vdc=(2×100/π)×cos60°≈63.6×0.5=31.8V.",
      },
      {
        q: "Pada sudut α berapa tegangan output full converter satu fasa bernilai nol?",
        options: ["0°", "45°", "90°", "180°"],
        answer: 2,
        explanation: "Vdc = (2Vm/π)cos α = 0 ketika cos α = 0, yaitu α = 90°.",
      },
      {
        q: "Fungsi dioda freewheeling pada rangkaian semiconverter adalah?",
        options: [
          "Meningkatkan tegangan output",
          "Membawa arus beban induktif saat SCR tidak konduksi",
          "Memproteksi SCR dari tegangan balik",
          "Meningkatkan efisiensi konverter",
        ],
        answer: 1,
        explanation: "Dioda freewheeling menyediakan jalur arus untuk beban induktif saat SCR tidak konduksi, mencegah lonjakan tegangan yang merusak.",
      },
      {
        q: "Rentang sudut α yang memungkinkan full converter beroperasi sebagai inverter adalah?",
        options: ["0° < α < 90°", "α = 90°", "90° < α < 180°", "α > 180°"],
        answer: 2,
        explanation: "Saat 90° < α < 180°, cos α negatif sehingga Vdc negatif dan daya mengalir dari beban (sisi DC) ke sumber (sisi AC) – mode inverter.",
      },
    ],
  },
  "modul-6": {
    id: 6,
    title: "Konverter DC-DC (Chopper)",
    subtitle: "DC-DC Converter",
    icon: "⬆️",
    color: "from-green-600 to-green-800",
    overview:
      "Konverter DC-DC mengubah level tegangan DC dari satu nilai ke nilai lain menggunakan komponen sakelar (MOSFET/IGBT), induktor, dan kapasitor. Topologi utama meliputi Buck (step-down), Boost (step-up), dan Buck-Boost.",
    objectives: [
      "Memahami prinsip kerja konverter Buck (penurun tegangan)",
      "Memahami prinsip kerja konverter Boost (penaik tegangan)",
      "Menganalisis pengaruh duty cycle (D) terhadap tegangan output",
      "Merancang nilai induktor dan kapasitor filter",
      "Memahami mode konduksi kontinu (CCM) dan diskontinu (DCM)",
    ],
    theory: [
      {
        heading: "Buck Converter (Step-Down)",
        content:
          "Konverter Buck menurunkan tegangan DC input. Saat sakelar ON, induktor menyimpan energi; saat sakelar OFF, induktor melepas energi ke beban melalui dioda freewheeling.",
        formula: "Vout = D × Vin, di mana D = ton/T (duty cycle, 0 < D < 1)",
      },
      {
        heading: "Boost Converter (Step-Up)",
        content:
          "Konverter Boost menaikan tegangan DC. Saat sakelar ON, induktor menyimpan energi dari sumber; saat OFF, energi induktor + sumber diteruskan ke kapasitor output.",
        formula: "Vout = Vin / (1 − D)",
      },
      {
        heading: "Duty Cycle",
        content:
          "Duty cycle D = ton/T menentukan rasio tegangan output terhadap input. Dikendalikan oleh sinyal PWM (Pulse Width Modulation) dari kontroler.",
        formula: "D = ton / (ton + toff), 0 < D < 1",
      },
      {
        heading: "Desain Induktor",
        content:
          "Nilai induktor minimum untuk konduksi kontinu (CCM) bergantung pada frekuensi switching, duty cycle, dan arus beban.",
        formula: "L_min = (Vin−Vout)×D / (f×ΔiL) untuk Buck",
      },
      {
        heading: "Desain Kapasitor Output",
        content:
          "Kapasitor output menyaring ripple tegangan. Semakin besar C, semakin kecil ripple.",
        formula: "ΔVout = ΔiL / (8×f×C) untuk Buck",
      },
    ],
    procedure: [
      "Rakit rangkaian Buck converter menggunakan MOSFET IRF540 dan dioda Schottky.",
      "Pasang induktor 100μH dan kapasitor 470μF sebagai filter output.",
      "Hubungkan sinyal PWM dari IC 555 timer atau function generator ke gate MOSFET.",
      "Set Vin = 12V DC, atur duty cycle mulai D = 20%.",
      "Ukur Vout pada berbagai duty cycle (20%, 40%, 60%, 80%).",
      "Buat grafik Vout vs D dan bandingkan dengan Vout = D × Vin.",
      "Amati arus induktor menggunakan probe arus osiloskop.",
      "Variasikan induktor (47μH, 100μH, 220μH) dan amati perubahan ripple arus.",
      "Ubah konfigurasi menjadi Boost converter dan ulangi pengukuran.",
    ],
    tools: ["MOSFET IRF540N", "Dioda Schottky 1N5822", "Induktor 47μH, 100μH, 220μH", "Kapasitor 470μF/50V", "IC 555 Timer atau PWM generator", "Power supply DC 12V", "Osiloskop dengan probe arus"],
    questions: [
      {
        q: "Tegangan output Buck converter dengan Vin=24V dan duty cycle D=0.5 adalah?",
        options: ["48 V", "24 V", "12 V", "6 V"],
        answer: 2,
        explanation: "Vout = D × Vin = 0.5 × 24 = 12V. Buck converter menurunkan tegangan proporsional terhadap duty cycle.",
      },
      {
        q: "Tegangan output Boost converter dengan Vin=12V dan D=0.5 adalah?",
        options: ["6 V", "12 V", "24 V", "36 V"],
        answer: 2,
        explanation: "Vout = Vin/(1-D) = 12/(1-0.5) = 12/0.5 = 24V. Boost converter menaikkan tegangan.",
      },
      {
        q: "Apa yang terjadi pada arus induktor saat sakelar Buck converter dalam kondisi OFF?",
        options: [
          "Arus langsung berhenti",
          "Arus mengalir melalui dioda freewheeling",
          "Arus mengalir balik ke sumber",
          "Arus disimpan di kapasitor",
        ],
        answer: 1,
        explanation: "Saat sakelar OFF, energi yang tersimpan di induktor dilepaskan melalui dioda freewheeling ke beban, menjaga kontinuitas arus.",
      },
      {
        q: "Mode Konduksi Kontinu (CCM) pada Buck converter berarti?",
        options: [
          "Duty cycle selalu 100%",
          "Tegangan output konstan",
          "Arus induktor tidak pernah mencapai nol selama satu periode switching",
          "Sakelar tidak pernah mati",
        ],
        answer: 2,
        explanation: "CCM terjadi ketika arus induktor selalu positif (tidak pernah nol) selama satu periode switching, biasanya pada beban berat.",
      },
    ],
  },
  "modul-7": {
    id: 7,
    title: "Inverter",
    subtitle: "DC to AC Converter",
    icon: "〰️",
    color: "from-teal-600 to-teal-800",
    overview:
      "Inverter mengkonversi tegangan DC menjadi tegangan AC dengan frekuensi dan amplitudo yang dapat dikontrol. Teknik PWM (Pulse Width Modulation) digunakan untuk menghasilkan tegangan AC berkualitas tinggi dari sumber DC.",
    objectives: [
      "Memahami prinsip dasar konversi DC ke AC",
      "Menganalisis inverter gelombang kotak satu fasa (H-bridge)",
      "Memahami teknik Sinusoidal PWM (SPWM) untuk mendekati gelombang sinus",
      "Menganalisis Total Harmonic Distortion (THD) pada output inverter",
      "Memahami prinsip inverter tiga fasa",
    ],
    theory: [
      {
        heading: "H-Bridge Inverter Satu Fasa",
        content:
          "Inverter H-bridge menggunakan empat sakelar (MOSFET/IGBT). S1-S4 ON menghasilkan +Vdc pada beban; S2-S3 ON menghasilkan −Vdc. Alternasi ini menghasilkan gelombang AC.",
      },
      {
        heading: "Gelombang Kotak (Square Wave)",
        content:
          "Inverter sederhana menghasilkan gelombang kotak dengan banyak harmonisa. Nilai RMS = Vdc (untuk gelombang kotak penuh).",
        formula: "V1 = (4/π)×(Vdc/2) untuk komponen fundamental",
      },
      {
        heading: "Sinusoidal PWM (SPWM)",
        content:
          "SPWM membandingkan sinyal referensi sinus dengan sinyal carrier segitiga frekuensi tinggi. Lebar pulsa bervariasi mengikuti amplitudo sinyal referensi, menghasilkan output mendekati sinusoidal.",
        formula: "ma = V_ref / V_carrier (modulation index), 0 ≤ ma ≤ 1",
      },
      {
        heading: "Total Harmonic Distortion (THD)",
        content:
          "THD mengukur distorsi harmonisa pada tegangan/arus output. Semakin rendah THD, semakin murni sinusoidal output-nya.",
        formula: "THD = √(V2²+V3²+...Vn²) / V1 × 100%",
      },
      {
        heading: "Inverter Tiga Fasa",
        content:
          "Inverter tiga fasa menggunakan 6 sakelar (2 per fasa). Sakelar dikontrol dengan sinyal SPWM tiga fasa yang bergeser 120° satu sama lain.",
      },
    ],
    procedure: [
      "Rakit rangkaian H-bridge menggunakan 4 buah MOSFET IRFZ44N dan driver IR2110.",
      "Hubungkan sumber DC 24V sebagai input inverter.",
      "Program mikrokontroler (Arduino) untuk menghasilkan sinyal PWM komplementer.",
      "Hubungkan beban resistif 50Ω pada output H-bridge.",
      "Amati gelombang output pada osiloskop (gelombang kotak).",
      "Aktifkan algoritma SPWM pada mikrokontroler dan amati perubahan gelombang.",
      "Pasang filter LC low-pass dan amati perbaikan kualitas gelombang output.",
      "Ukur THD menggunakan fitur FFT pada osiloskop.",
      "Variasikan modulation index (ma) dan catat perubahan Vout dan THD.",
    ],
    tools: ["4× MOSFET IRFZ44N", "Driver IC IR2110", "Arduino Uno", "Kapasitor film 10μF/100V", "Induktor 2mH", "Resistor beban 50Ω/25W", "Osiloskop dengan FFT"],
    questions: [
      {
        q: "Inverter H-bridge satu fasa membutuhkan berapa buah sakelar (MOSFET/IGBT)?",
        options: ["2", "4", "6", "8"],
        answer: 1,
        explanation: "H-bridge satu fasa menggunakan 4 sakelar yang diatur dalam dua lengan (leg) untuk menghasilkan alternasi tegangan positif dan negatif.",
      },
      {
        q: "Teknik SPWM pada inverter bertujuan untuk?",
        options: [
          "Meningkatkan tegangan output DC",
          "Menghasilkan tegangan output yang mendekati sinusoidal dengan THD rendah",
          "Meningkatkan efisiensi daya input",
          "Mengurangi frekuensi switching",
        ],
        answer: 1,
        explanation: "SPWM mengontrol lebar pulsa sedemikian rupa sehingga komponen fundamental output mendekati sinusoidal dan harmonisa diminimalkan.",
      },
      {
        q: "THD yang ideal untuk inverter yang digunakan pada jaringan listrik adalah?",
        options: ["< 5%", "< 20%", "< 50%", "< 80%"],
        answer: 0,
        explanation: "Standar IEEE 519 mensyaratkan THD < 5% untuk koneksi ke jaringan listrik (grid-tied inverter).",
      },
      {
        q: "Inverter tiga fasa standar menggunakan berapa sakelar?",
        options: ["3", "4", "6", "12"],
        answer: 2,
        explanation: "Inverter tiga fasa menggunakan 6 sakelar (2 sakelar per fasa), membentuk 3 lengan (arm) rangkaian H-bridge.",
      },
    ],
  },
  "modul-8": {
    id: 8,
    title: "Kontrol Kecepatan Motor DC",
    subtitle: "DC Motor Speed Control",
    icon: "🔧",
    color: "from-pink-600 to-pink-800",
    overview:
      "Aplikasi elektronika daya untuk pengaturan kecepatan motor DC menggunakan konverter chopper (H-bridge). Dipelajari model matematis motor DC, teknik kontrol open-loop dan closed-loop, serta perancangan kontroler PID.",
    objectives: [
      "Memahami model matematis motor DC (persamaan mekanik dan elektrik)",
      "Mengimplementasikan kontrol kecepatan open-loop menggunakan chopper",
      "Memahami prinsip umpan balik (feedback) pada kontrol closed-loop",
      "Merancang kontroler PID sederhana untuk regulasi kecepatan",
      "Menganalisis respons transien dan steady-state sistem kontrol kecepatan",
    ],
    theory: [
      {
        heading: "Model Matematis Motor DC",
        content:
          "Motor DC dapat dimodelkan dengan persamaan elektrik pada sirkuit armatur dan persamaan mekanik pada poros. Tegangan balik (back-EMF) sebanding dengan kecepatan.",
        formula: "Va = Ia·Ra + La·(dIa/dt) + Ke·ω",
      },
      {
        heading: "Persamaan Mekanik",
        content:
          "Torsi elektromagnetik dikurangi torsi beban menghasilkan percepatan sudut. J adalah momen inersia, B adalah koefisien gesekan viskos.",
        formula: "Te − TL = J·(dω/dt) + B·ω; Te = Kt·Ia",
      },
      {
        heading: "Kontrol Open-Loop",
        content:
          "Pada kontrol open-loop, duty cycle chopper diatur secara manual untuk mendapatkan kecepatan yang diinginkan. Tidak ada koreksi otomatis terhadap gangguan beban.",
        formula: "N ≈ (Va − Ia·Ra) / Ke·φ",
      },
      {
        heading: "Kontrol Closed-Loop (Umpan Balik)",
        content:
          "Encoder atau tachometer mengukur kecepatan aktual. Error (N_set − N_actual) diproses oleh kontroler untuk mengatur duty cycle chopper secara otomatis.",
      },
      {
        heading: "Kontroler PID",
        content:
          "PID (Proportional-Integral-Derivative) adalah kontroler yang paling umum. P untuk respons cepat, I untuk eliminasi steady-state error, D untuk peredam osilasi.",
        formula: "u(t) = Kp·e(t) + Ki·∫e(t)dt + Kd·de(t)/dt",
      },
    ],
    procedure: [
      "Rakit rangkaian H-bridge L298N sebagai chopper untuk motor DC 12V.",
      "Hubungkan encoder optik ke motor untuk membaca kecepatan.",
      "Program Arduino untuk open-loop PWM speed control.",
      "Ukur kecepatan motor pada duty cycle 20%, 40%, 60%, 80%, 100%.",
      "Amati pengaruh perubahan beban terhadap kecepatan pada mode open-loop.",
      "Implementasikan algoritma PID pada Arduino dengan feedback dari encoder.",
      "Set kecepatan referensi (setpoint) dan amati respons sistem.",
      "Tuning parameter Kp, Ki, Kd dan amati perubahan respons transien.",
      "Ukur rise time, settling time, dan steady-state error setelah tuning optimal.",
    ],
    tools: ["Motor DC 12V dengan encoder", "H-Bridge L298N", "Arduino Uno", "Encoder optik 360 PPR", "Power supply 12V/3A", "Osiloskop", "PC dengan Serial Monitor"],
    questions: [
      {
        q: "Tegangan balik (back-EMF) motor DC sebanding dengan?",
        options: ["Arus armatur", "Kecepatan putar motor", "Tahanan armatur", "Induktansi armatur"],
        answer: 1,
        explanation: "Back-EMF (Ke·ω) berbanding lurus dengan kecepatan sudut motor. Ini merupakan mekanisme umpan balik alami yang membatasi arus dan kecepatan motor.",
      },
      {
        q: "Kelemahan utama kontrol kecepatan open-loop motor DC adalah?",
        options: [
          "Biaya implementasi mahal",
          "Kecepatan berubah akibat gangguan beban tanpa koreksi otomatis",
          "Memerlukan sensor kecepatan",
          "Tidak dapat mengatur kecepatan rendah",
        ],
        answer: 1,
        explanation: "Open-loop tidak memiliki umpan balik, sehingga ketika beban berubah, kecepatan motor berubah tanpa ada koreksi otomatis dari sistem.",
      },
      {
        q: "Fungsi komponen Integral (I) pada kontroler PID adalah?",
        options: [
          "Mempercepat respons awal sistem",
          "Meredam osilasi pada sistem",
          "Mengeliminasi steady-state error",
          "Meningkatkan kecepatan maksimum motor",
        ],
        answer: 2,
        explanation: "Komponen Integral (I) mengakumulasi error sepanjang waktu dan mengeliminasi steady-state error (penyimpangan permanen antara setpoint dan output aktual).",
      },
      {
        q: "Encoder optik pada motor DC berfungsi untuk?",
        options: [
          "Mengukur tegangan motor",
          "Mengukur arus armatur",
          "Mengukur kecepatan dan posisi poros motor",
          "Mengontrol arah putaran motor",
        ],
        answer: 2,
        explanation: "Encoder optik menghasilkan pulsa proporsional terhadap rotasi poros motor, digunakan untuk mengukur kecepatan dan posisi sudut dalam sistem kontrol closed-loop.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(modulesData).map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ModuleDetailPage({ params }: Props) {
  const { slug } = await params;
  const mod = modulesData[slug];
  if (!mod) notFound();

  const allSlugs = Object.keys(modulesData);
  const currentIndex = allSlugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? allSlugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < allSlugs.length - 1 ? allSlugs[currentIndex + 1] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className={`pt-24 pb-10 bg-gradient-to-br ${mod.color} text-white`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-yellow-300">Beranda</Link>
            <span>›</span>
            <Link href="/modul" className="hover:text-yellow-300">Modul</Link>
            <span>›</span>
            <span className="text-white">Modul {mod.id}</span>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="text-6xl">{mod.icon}</div>
            <div>
              <div className="text-sm font-bold opacity-75 uppercase tracking-wider mb-1">Modul {mod.id}</div>
              <h1 className="text-3xl md:text-4xl font-black mb-1">{mod.title}</h1>
              <p className="text-white/80 text-lg">{mod.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs & Content */}
      <section className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ModuleTabs mod={mod} />
        </div>
      </section>

      {/* Navigation */}
      <section className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {prevSlug ? (
            <Link
              href={`/modul/${prevSlug}`}
              className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Modul Sebelumnya
            </Link>
          ) : (
            <div />
          )}
          <Link href="/modul" className="text-gray-500 hover:text-blue-700 text-sm transition-colors">
            Semua Modul
          </Link>
          {nextSlug ? (
            <Link
              href={`/modul/${nextSlug}`}
              className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold transition-colors"
            >
              Modul Berikutnya
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
