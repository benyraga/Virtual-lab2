import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Modul Praktikum Elektronika Daya – Universitas Pertamina",
  description:
    "E-Modul Interaktif Praktikum Elektronika Daya Berbasis Web Simulation – Program Studi Teknik Elektro, Fakultas Teknik Industri, Universitas Pertamina",
  keywords: "elektronika daya, praktikum, e-modul, simulasi, Universitas Pertamina",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
