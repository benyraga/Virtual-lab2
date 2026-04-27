"use client";

import { useState } from "react";
import WaveformSim from "@/components/WaveformSim";

const simModules = [
  { id: 1, label: "Half-Wave Rectifier", icon: "⚡", color: "from-blue-600 to-blue-800" },
  { id: 2, label: "Full-Wave Rectifier", icon: "🔄", color: "from-indigo-600 to-indigo-800" },
  { id: 3, label: "TRIAC Controller", icon: "🔆", color: "from-violet-600 to-violet-800" },
  { id: 4, label: "SCR Thyristor", icon: "🎯", color: "from-red-600 to-red-800" },
  { id: 5, label: "Phase Converter", icon: "🔃", color: "from-orange-600 to-orange-800" },
  { id: 6, label: "DC-DC Chopper", icon: "⬆️", color: "from-green-600 to-green-800" },
  { id: 7, label: "Inverter PWM", icon: "〰️", color: "from-teal-600 to-teal-800" },
  { id: 8, label: "Motor DC Control", icon: "🔧", color: "from-pink-600 to-pink-800" },
];

export default function SimulasiClient() {
  const [activeId, setActiveId] = useState(1);
  const active = simModules.find((m) => m.id === activeId)!;

  return (
    <div className="grid md:grid-cols-4 gap-6">
      {/* Sidebar */}
      <div className="md:col-span-1 space-y-2">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="font-bold text-blue-900 mb-3 text-sm uppercase tracking-wider">Pilih Simulasi</h3>
          <div className="space-y-1.5">
            {simModules.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveId(m.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  activeId === m.id
                    ? "bg-blue-900 text-white shadow"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span>{m.icon}</span>
                <span className="leading-tight">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
          <h4 className="font-bold mb-1">ℹ️ Petunjuk</h4>
          <ul className="space-y-1 text-xs text-blue-700">
            <li>• Pilih jenis simulasi di panel kiri</li>
            <li>• Geser slider untuk mengubah parameter</li>
            <li>• Amati perubahan bentuk gelombang</li>
            <li>• Baca nilai metrik di bawah grafik</li>
          </ul>
        </div>
      </div>

      {/* Main simulation area */}
      <div className="md:col-span-3">
        <div className={`bg-gradient-to-r ${active.color} text-white rounded-xl px-5 py-3 mb-5 flex items-center gap-3`}>
          <span className="text-2xl">{active.icon}</span>
          <div>
            <div className="font-black text-base">{active.label}</div>
            <div className="text-xs opacity-75">Simulasi Interaktif – Elektronika Daya</div>
          </div>
        </div>
        <WaveformSim moduleId={activeId} moduleTitle={active.label} />
      </div>
    </div>
  );
}
