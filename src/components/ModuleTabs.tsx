"use client";

import { useState } from "react";
import WaveformSim from "@/components/WaveformSim";

interface TheorySection {
  heading: string;
  content: string;
  formula?: string;
}

interface Question {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface ModData {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  overview: string;
  objectives: string[];
  theory: TheorySection[];
  procedure: string[];
  tools: string[];
  questions: Question[];
}

interface Props {
  mod: ModData;
}

const TABS = [
  { id: "overview", label: "📋 Ikhtisar" },
  { id: "theory", label: "📚 Teori" },
  { id: "procedure", label: "🔬 Prosedur" },
  { id: "simulation", label: "🖥️ Simulasi" },
  { id: "quiz", label: "✏️ Kuis" },
];

export default function ModuleTabs({ mod }: Props) {
  const [activeTab, setActiveTab] = useState("overview");
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleAnswerSelect = (qi: number, ai: number) => {
    if (!quizSubmitted) {
      setQuizAnswers((prev) => ({ ...prev, [qi]: ai }));
    }
  };

  const handleSubmitQuiz = () => {
    if (Object.keys(quizAnswers).length === mod.questions.length) {
      setQuizSubmitted(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const score = quizSubmitted
    ? mod.questions.filter((q, i) => quizAnswers[i] === q.answer).length
    : 0;

  return (
    <div>
      {/* Tab Bar */}
      <div className="flex overflow-x-auto gap-1 mb-6 bg-white rounded-xl p-1.5 shadow-sm border border-gray-100">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "bg-blue-900 text-white shadow"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-blue-900 mb-3">Gambaran Umum</h2>
              <p className="text-gray-700 leading-relaxed">{mod.overview}</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-blue-900 mb-4">Tujuan Pembelajaran</h2>
              <ol className="space-y-3">
                {mod.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{obj}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-blue-900 mb-4">Alat & Komponen</h2>
              <div className="flex flex-wrap gap-2">
                {mod.tools.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 bg-blue-50 text-blue-800 text-sm rounded-full border border-blue-100 font-medium"
                  >
                    🔩 {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* THEORY */}
        {activeTab === "theory" && (
          <div className="space-y-5">
            {mod.theory.map((section, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  {section.heading}
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">{section.content}</p>
                {section.formula && (
                  <div className="formula text-sm">
                    <span className="text-gray-400 text-xs block mb-1">Persamaan:</span>
                    {section.formula}
                  </div>
                )}
              </div>
            ))}

            {/* Info box */}
            <div className="info-box rounded-xl p-5">
              <h4 className="font-bold text-blue-900 mb-2">💡 Catatan Penting</h4>
              <p className="text-blue-800 text-sm">
                Pahami setiap persamaan dan hubungannya dengan kondisi fisik rangkaian sebelum melakukan percobaan.
                Analisis teoritis dan data eksperimen wajib dibandingkan dalam laporan.
              </p>
            </div>
          </div>
        )}

        {/* PROCEDURE */}
        {activeTab === "procedure" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-blue-900 mb-5">Langkah Percobaan</h2>
              <ol className="space-y-4">
                {mod.procedure.map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-700 to-blue-900 text-white text-sm font-bold flex items-center justify-center shadow">
                      {i + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-gray-700 leading-relaxed">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="warning-box rounded-xl p-5">
              <h4 className="font-bold text-yellow-800 mb-2">⚠️ Peringatan Keselamatan</h4>
              <ul className="space-y-1 text-sm text-yellow-900">
                <li>• Pastikan sumber tegangan dimatikan sebelum merakit atau mengubah rangkaian.</li>
                <li>• Periksa polaritas komponen sebelum menghubungkan ke sumber daya.</li>
                <li>• Gunakan alat ukur dengan rating tegangan yang sesuai.</li>
                <li>• Jangan menyentuh komponen saat rangkaian bertegangan tinggi aktif.</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-blue-900 mb-3">📊 Tabel Data Percobaan</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm data-table border-collapse">
                  <thead>
                    <tr>
                      <th className="px-4 py-2 text-left rounded-tl-lg">No.</th>
                      <th className="px-4 py-2 text-left">Parameter</th>
                      <th className="px-4 py-2 text-left">Teoritis</th>
                      <th className="px-4 py-2 text-left rounded-tr-lg">Pengukuran</th>
                    </tr>
                  </thead>
                  <tbody>
                    {["Tegangan Puncak (Vm)", "Tegangan Rata-rata (Vdc)", "Tegangan RMS (Vrms)", "Ripple Factor (γ)", "Efisiensi (η)"].map((p, i) => (
                      <tr key={i} className="border-b border-gray-100">
                        <td className="px-4 py-2 text-gray-500">{i + 1}</td>
                        <td className="px-4 py-2 font-medium text-gray-800">{p}</td>
                        <td className="px-4 py-2 text-blue-700">_______</td>
                        <td className="px-4 py-2 text-green-700">_______</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SIMULATION */}
        {activeTab === "simulation" && (
          <div>
            <WaveformSim moduleId={mod.id} moduleTitle={mod.title} />
          </div>
        )}

        {/* QUIZ */}
        {activeTab === "quiz" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-blue-900">Kuis Evaluasi</h2>
                <p className="text-gray-500 text-sm mt-1">
                  {mod.questions.length} soal pilihan ganda – Pilih jawaban yang paling tepat.
                </p>
              </div>
              {quizSubmitted && (
                <div className={`text-center px-5 py-3 rounded-xl font-bold ${score >= 3 ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
                  <div className="text-2xl">{score}/{mod.questions.length}</div>
                  <div className="text-xs">{score >= 3 ? "Sangat Baik! 🎉" : "Perlu Belajar Lagi 📖"}</div>
                </div>
              )}
            </div>

            {mod.questions.map((q, qi) => (
              <div
                key={qi}
                className={`bg-white rounded-xl p-6 shadow-sm border transition-all ${
                  quizSubmitted
                    ? quizAnswers[qi] === q.answer
                      ? "border-green-300"
                      : "border-red-300"
                    : "border-gray-100"
                }`}
              >
                <p className="font-semibold text-gray-800 mb-4">
                  <span className="text-blue-900 font-bold">{qi + 1}.</span> {q.q}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const isSelected = quizAnswers[qi] === oi;
                    const isCorrect = q.answer === oi;
                    let cls = "border border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-400 hover:bg-blue-50";
                    if (quizSubmitted) {
                      if (isCorrect) cls = "border-green-400 bg-green-50 text-green-800";
                      else if (isSelected && !isCorrect) cls = "border-red-400 bg-red-50 text-red-800";
                      else cls = "border-gray-200 bg-gray-50 text-gray-500";
                    } else if (isSelected) {
                      cls = "border-blue-500 bg-blue-50 text-blue-800";
                    }
                    return (
                      <button
                        key={oi}
                        onClick={() => handleAnswerSelect(qi, oi)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${cls}`}
                        disabled={quizSubmitted}
                      >
                        <span className="font-bold text-xs w-5 h-5 rounded-full bg-white border flex items-center justify-center flex-shrink-0">
                          {["A", "B", "C", "D"][oi]}
                        </span>
                        {opt}
                        {quizSubmitted && isCorrect && <span className="ml-auto text-green-600">✓</span>}
                        {quizSubmitted && isSelected && !isCorrect && <span className="ml-auto text-red-600">✗</span>}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-100 text-sm text-blue-800">
                    <span className="font-bold">Penjelasan: </span>{q.explanation}
                  </div>
                )}
              </div>
            ))}

            <div className="flex gap-3">
              {!quizSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(quizAnswers).length < mod.questions.length}
                  className="flex-1 py-3 rounded-xl font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-blue-900 text-white hover:bg-blue-800"
                >
                  {Object.keys(quizAnswers).length < mod.questions.length
                    ? `Jawab semua soal (${Object.keys(quizAnswers).length}/${mod.questions.length})`
                    : "Kumpulkan Jawaban"}
                </button>
              ) : (
                <button
                  onClick={handleResetQuiz}
                  className="flex-1 py-3 rounded-xl font-bold bg-gray-700 text-white hover:bg-gray-600 transition-all"
                >
                  Ulangi Kuis
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
