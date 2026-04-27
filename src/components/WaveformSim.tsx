"use client";

import { useState, useEffect, useRef } from "react";

interface Props {
  moduleId: number;
  moduleTitle: string;
}

function drawWaveform(
  canvas: HTMLCanvasElement,
  moduleId: number,
  alpha: number,
  dutyCycle: number,
  frequency: number
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const W = canvas.width;
  const H = canvas.height;
  const cx = H / 2;

  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = "#0a0a1a";
  ctx.fillRect(0, 0, W, H);

  // Grid
  ctx.strokeStyle = "#1a2a1a";
  ctx.lineWidth = 0.5;
  for (let x = 0; x < W; x += W / 10) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += H / 6) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Center line
  ctx.strokeStyle = "#2a3a2a";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(0, cx); ctx.lineTo(W, cx); ctx.stroke();
  ctx.setLineDash([]);

  const amp = H * 0.35;
  const cycles = 2;
  const points = W;

  const drawLine = (color: string, lineWidth: number, fn: (t: number) => number) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    for (let px = 0; px < points; px++) {
      const t = (px / points) * cycles * 2 * Math.PI;
      const y = cx - fn(t) * amp;
      if (px === 0) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
  };

  const alphaRad = (alpha * Math.PI) / 180;

  switch (moduleId) {
    case 1: {
      // Input sine wave
      drawLine("#fbbf24", 1.5, (t) => Math.sin(t));
      // Half-wave rectified output
      drawLine("#34d399", 2, (t) => {
        const v = Math.sin(t);
        return v > 0 ? v : 0;
      });
      break;
    }
    case 2: {
      // Input sine wave
      drawLine("#fbbf24", 1.5, (t) => Math.sin(t));
      // Full-wave rectified
      drawLine("#34d399", 2, (t) => Math.abs(Math.sin(t)));
      break;
    }
    case 3: {
      // Input sine wave
      drawLine("#fbbf24", 1.5, (t) => Math.sin(t));
      // TRIAC output (both halves, firing angle controlled)
      drawLine("#a78bfa", 2, (t) => {
        const tMod = t % (2 * Math.PI);
        const v = Math.sin(t);
        if (tMod >= alphaRad && tMod < Math.PI) return v;
        if (tMod >= Math.PI + alphaRad && tMod < 2 * Math.PI) return v;
        return 0;
      });
      break;
    }
    case 4: {
      // Input sine wave
      drawLine("#fbbf24", 1.5, (t) => Math.sin(t));
      // SCR output (positive half, firing angle)
      drawLine("#f87171", 2, (t) => {
        const tMod = t % (2 * Math.PI);
        const v = Math.sin(t);
        if (tMod >= alphaRad && tMod < Math.PI) return v;
        return 0;
      });
      break;
    }
    case 5: {
      // Input sine wave
      drawLine("#fbbf24", 1.5, (t) => Math.sin(t));
      // Phase controlled full converter
      drawLine("#fb923c", 2, (t) => {
        const tMod = t % (2 * Math.PI);
        const v = Math.sin(t);
        if (tMod >= alphaRad && tMod < Math.PI + alphaRad) return Math.abs(Math.sin(t - alphaRad));
        return Math.abs(Math.sin(t));
      });
      break;
    }
    case 6: {
      // Buck converter - PWM and output
      drawLine("#fbbf24", 1.5, (t) => {
        // PWM signal (square wave)
        const period = (2 * Math.PI) / (frequency * 2);
        const tMod = t % period;
        return tMod < period * dutyCycle ? 0.9 : -0.9;
      });
      // Smooth DC output
      const Vout = dutyCycle;
      drawLine("#34d399", 2, (_t) => Vout * 0.8 + Math.sin(_t * 8) * 0.03);
      break;
    }
    case 7: {
      // Inverter - PWM output approximating sine
      drawLine("#fbbf24", 1.5, (t) => Math.sin(t));
      // SPWM approximation
      drawLine("#2dd4bf", 2, (t) => {
        const carrier = Math.sin(t * frequency * 0.5);
        const ref = Math.sin(t);
        // Simple approximation: quantized sine
        const steps = 8;
        return Math.round(ref * steps) / steps;
      });
      break;
    }
    case 8: {
      // Motor speed response (step response)
      drawLine("#fbbf24", 1.5, (_t) => 0.8); // setpoint
      drawLine("#f472b6", 2, (t) => {
        // First order step response approximation
        const tau = 1.5;
        const normalized = t / (2 * Math.PI * cycles);
        return 0.8 * (1 - Math.exp(-normalized * 5 / tau));
      });
      break;
    }
    default:
      drawLine("#34d399", 2, (t) => Math.sin(t));
  }

  // Legend
  ctx.font = "10px monospace";
  const legends = getLegend(moduleId);
  legends.forEach((leg, i) => {
    ctx.fillStyle = leg.color;
    ctx.fillRect(10, 10 + i * 16, 20, 2);
    ctx.fillStyle = "#9ca3af";
    ctx.fillText(leg.label, 36, 18 + i * 16);
  });
}

function getLegend(moduleId: number) {
  const maps: Record<number, { color: string; label: string }[]> = {
    1: [{ color: "#fbbf24", label: "Vin (AC Sinus)" }, { color: "#34d399", label: "Vout (Half-wave DC)" }],
    2: [{ color: "#fbbf24", label: "Vin (AC Sinus)" }, { color: "#34d399", label: "Vout (Full-wave DC)" }],
    3: [{ color: "#fbbf24", label: "Vin (AC Sinus)" }, { color: "#a78bfa", label: "Vout (TRIAC)" }],
    4: [{ color: "#fbbf24", label: "Vin (AC Sinus)" }, { color: "#f87171", label: "Vout (SCR)" }],
    5: [{ color: "#fbbf24", label: "Vin (AC Sinus)" }, { color: "#fb923c", label: "Vout (Phase-ctrl)" }],
    6: [{ color: "#fbbf24", label: "PWM Signal" }, { color: "#34d399", label: "Vout (DC Smooth)" }],
    7: [{ color: "#fbbf24", label: "Referensi Sinus" }, { color: "#2dd4bf", label: "Output SPWM" }],
    8: [{ color: "#fbbf24", label: "Setpoint" }, { color: "#f472b6", label: "Kecepatan Motor" }],
  };
  return maps[moduleId] ?? [];
}

function getParams(moduleId: number) {
  if (moduleId === 1 || moduleId === 2) return { showAlpha: false, showDuty: false, showFreq: false };
  if (moduleId === 3 || moduleId === 4 || moduleId === 5) return { showAlpha: true, showDuty: false, showFreq: false };
  if (moduleId === 6) return { showAlpha: false, showDuty: true, showFreq: true };
  if (moduleId === 7) return { showAlpha: false, showDuty: false, showFreq: true };
  return { showAlpha: false, showDuty: false, showFreq: false };
}

function getMetrics(moduleId: number, alpha: number, dutyCycle: number) {
  const Vm = 311;
  switch (moduleId) {
    case 1: return [
      { label: "Vdc", value: `${(Vm / Math.PI).toFixed(1)} V` },
      { label: "Vrms", value: `${(Vm / 2).toFixed(1)} V` },
      { label: "Ripple γ", value: "1.21" },
      { label: "Efisiensi", value: "40.6%" },
    ];
    case 2: return [
      { label: "Vdc", value: `${(2 * Vm / Math.PI).toFixed(1)} V` },
      { label: "Vrms", value: `${(Vm / Math.SQRT2).toFixed(1)} V` },
      { label: "Ripple γ", value: "0.48" },
      { label: "Efisiensi", value: "81.2%" },
    ];
    case 3: {
      const a = (alpha * Math.PI) / 180;
      const Vrms = 220 * Math.sqrt((Math.PI - a) / Math.PI + Math.sin(2 * a) / (2 * Math.PI));
      const P = (Vrms * Vrms) / 100;
      return [
        { label: "α (Firing)", value: `${alpha}°` },
        { label: "Vrms Out", value: `${Vrms.toFixed(1)} V` },
        { label: "Daya (100Ω)", value: `${P.toFixed(1)} W` },
        { label: "% Daya", value: `${((P / (220 * 220 / 100)) * 100).toFixed(1)}%` },
      ];
    }
    case 4: {
      const a = (alpha * Math.PI) / 180;
      const Vdc = (Vm / (2 * Math.PI)) * (1 + Math.cos(a));
      return [
        { label: "α", value: `${alpha}°` },
        { label: "Vdc SCR", value: `${Vdc.toFixed(1)} V` },
        { label: "PIV", value: `${Vm.toFixed(0)} V` },
        { label: "Mode", value: alpha < 90 ? "Rectifier" : "Inverter" },
      ];
    }
    case 5: {
      const a = (alpha * Math.PI) / 180;
      const Vdc = (2 * Vm / Math.PI) * Math.cos(a);
      return [
        { label: "α", value: `${alpha}°` },
        { label: "Vdc", value: `${Vdc.toFixed(1)} V` },
        { label: "Vdc Max", value: `${(2 * Vm / Math.PI).toFixed(1)} V` },
        { label: "Rasio", value: `${(Math.cos(a) * 100).toFixed(1)}%` },
      ];
    }
    case 6: {
      const Vin = 24;
      const Vout = dutyCycle * Vin;
      return [
        { label: "D (Duty)", value: `${(dutyCycle * 100).toFixed(0)}%` },
        { label: "Vin", value: `${Vin} V` },
        { label: "Vout", value: `${Vout.toFixed(1)} V` },
        { label: "Rasio", value: `${dutyCycle.toFixed(2)}` },
      ];
    }
    case 7: return [
      { label: "THD", value: "< 5%" },
      { label: "Vout Fund.", value: "220 V" },
      { label: "Freq", value: "50 Hz" },
      { label: "ma", value: "1.0" },
    ];
    case 8: return [
      { label: "Setpoint", value: "1500 rpm" },
      { label: "Aktual", value: "1487 rpm" },
      { label: "Error SS", value: "0.87%" },
      { label: "Rise Time", value: "0.3 s" },
    ];
    default: return [];
  }
}

export default function WaveformSim({ moduleId, moduleTitle }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [alpha, setAlpha] = useState(30);
  const [dutyCycle, setDutyCycle] = useState(0.5);
  const [frequency, setFrequency] = useState(5);
  const [running, setRunning] = useState(true);

  const params = getParams(moduleId);
  const metrics = getMetrics(moduleId, alpha, dutyCycle);

  useEffect(() => {
    if (!running) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawWaveform(canvas, moduleId, alpha, dutyCycle, frequency);
  }, [moduleId, alpha, dutyCycle, frequency, running]);

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-blue-900">🖥️ Simulasi: {moduleTitle}</h2>
          <button
            onClick={() => setRunning((r) => !r)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              running ? "bg-red-100 text-red-700 hover:bg-red-200" : "bg-green-100 text-green-700 hover:bg-green-200"
            }`}
          >
            {running ? "⏸ Pause" : "▶ Resume"}
          </button>
        </div>

        {/* Canvas */}
        <div className="rounded-lg overflow-hidden border border-gray-800">
          <canvas
            ref={canvasRef}
            width={800}
            height={250}
            className="w-full sim-canvas"
          />
        </div>

        {/* Controls */}
        {(params.showAlpha || params.showDuty || params.showFreq) && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {params.showAlpha && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Sudut Penalaan α = {alpha}°
                </label>
                <input
                  type="range"
                  min={0}
                  max={175}
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                  <span>0°</span><span>175°</span>
                </div>
              </div>
            )}
            {params.showDuty && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Duty Cycle D = {(dutyCycle * 100).toFixed(0)}%
                </label>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={dutyCycle * 100}
                  onChange={(e) => setDutyCycle(Number(e.target.value) / 100)}
                  className="w-full accent-green-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                  <span>5%</span><span>95%</span>
                </div>
              </div>
            )}
            {params.showFreq && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Frekuensi Switching = {frequency} kHz
                </label>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full accent-teal-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                  <span>1 kHz</span><span>20 kHz</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <div className="text-xl font-black text-blue-900">{m.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="info-box rounded-xl p-4 text-sm text-blue-800">
        <strong>ℹ️ Catatan Simulasi:</strong> Simulasi ini merupakan visualisasi ilustratif untuk membantu pemahaman konsep.
        Nilai-nilai yang ditampilkan dihitung berdasarkan persamaan teoritis ideal.
        Bandingkan dengan data percobaan nyata di laboratorium.
      </div>
    </div>
  );
}
