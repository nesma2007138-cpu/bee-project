import React, { useState } from "react";
import { PLACEMENT_STAGES, getRecommendedTrack } from "../data/placementTestData";

const BRAND = {
  slate: "#596683",
  gold: "#f5bd35",
  goldSoft: "#fff8e6",
  bgSoft: "#f8fafc",
};

function ShapeIcon({ type, color, size = 26 }) {
  if (type === "circle") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="inline-block shrink-0">
        <circle cx="16" cy="16" r="12" fill={color} />
      </svg>
    );
  }
  if (type === "square") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="inline-block shrink-0">
        <rect x="5" y="5" width="22" height="22" rx="3" fill={color} />
      </svg>
    );
  }
  if (type === "triangle") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="inline-block shrink-0">
        <polygon points="16,4 29,27 3,27" fill={color} />
      </svg>
    );
  }
  return null;
}

function QuestionVisual({ visualType }) {
  if (visualType === "pattern_q1") {
    return (
      <div className="my-3 flex flex-wrap items-center gap-2 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 w-fit">
        <ShapeIcon type="circle" color="#f5bd35" />
        <ShapeIcon type="square" color="#3b82f6" />
        <ShapeIcon type="circle" color="#f5bd35" />
        <ShapeIcon type="square" color="#3b82f6" />
        <span className="grid h-8 w-8 place-items-center rounded-lg border-2 border-dashed border-[#596683] font-black text-[#596683]">
          ؟
        </span>
      </div>
    );
  }

  if (visualType === "pattern_q2") {
    return (
      <div className="my-3 flex flex-wrap items-center gap-2 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 w-fit">
        <ShapeIcon type="triangle" color="#ef4444" />
        <ShapeIcon type="circle" color="#22c55e" />
        <ShapeIcon type="square" color="#3b82f6" />
        <ShapeIcon type="triangle" color="#ef4444" />
        <ShapeIcon type="circle" color="#22c55e" />
        <span className="grid h-8 w-8 place-items-center rounded-lg border-2 border-dashed border-[#596683] font-black text-[#596683]">
          ؟
        </span>
      </div>
    );
  }

  if (visualType === "bee_grid_q4") {
    const cells = [
      { id: "أ1", label: "أ1", icon: "🐝", bg: "bg-white" },
      { id: "ب1", label: "ب1", icon: "🪨", bg: "bg-slate-200" },
      { id: "ج1", label: "ج1", icon: "", bg: "bg-white" },
      { id: "أ2", label: "أ2", icon: "", bg: "bg-white" },
      { id: "ب2", label: "ب2", icon: "", bg: "bg-white" },
      { id: "ج2", label: "ج2", icon: "🌸", bg: "bg-[#fff8e6]" },
    ];
    return (
      <div className="my-3 rounded-2xl border-2 border-[#596683]/25 bg-[#f8fafc] p-3 w-fit">
        <div className="grid grid-cols-3 gap-2 w-56 sm:w-64">
          {cells.map((c) => (
            <div
              key={c.id}
              className={`h-16 rounded-xl border border-[#596683]/20 flex flex-col items-center justify-center text-xs font-bold ${c.bg}`}
            >
              <span className="text-[10px] opacity-70">{c.label}</span>
              <span className="text-lg">{c.icon}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visualType === "robot_q5") {
    return (
      <div className="my-3 flex flex-wrap items-center gap-2 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 w-fit text-xs font-extrabold">
        <span className="rounded-lg bg-[#596683] text-white px-3 py-1.5">🤖 الروبوت</span>
        <span className="text-[#596683]">→</span>
        <span className="text-[#596683]">→</span>
        <span className="text-[#596683]">→</span>
        <span className="rounded-lg bg-[#f5bd35] text-[#596683] px-3 py-1.5">🔋 البطارية</span>
      </div>
    );
  }

  if (visualType === "window_q10") {
    return (
      <div className="my-3 flex flex-wrap items-center gap-2 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 w-fit text-xs font-bold">
        <span className="rounded bg-white border border-[#596683]/25 px-2.5 py-1 text-[#596683]">Open</span>
        <span className="rounded bg-[#f5bd35] px-2.5 py-1 text-[#596683] font-extrabold">✕ Close</span>
        <span className="rounded bg-white border border-[#596683]/25 px-2.5 py-1 text-[#596683]">Next</span>
      </div>
    );
  }

  if (visualType === "green_btn_q11") {
    return (
      <div className="my-3 flex items-center gap-3 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 w-fit text-xs font-bold">
        <span className="h-5 w-5 rounded-full bg-red-500 inline-block" />
        <span className="h-5 w-5 rounded-full bg-emerald-500 inline-block" />
        <span className="h-5 w-5 rounded-full bg-blue-500 inline-block" />
      </div>
    );
  }

  if (visualType === "word_q20") {
    return (
      <div className="my-3 flex items-center gap-2.5 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 w-fit text-sm font-extrabold text-[#596683]">
        <span className="rounded bg-white border px-2.5 py-1">B</span>
        <span className="rounded bg-white border px-2.5 py-1 text-red-600 underline">A</span>
        <span className="rounded bg-white border px-2.5 py-1 italic">I</span>
        <span className="rounded bg-white border px-2.5 py-1 underline">U</span>
      </div>
    );
  }

  if (visualType === "scratch_q24") {
    return (
      <div dir="ltr" className="my-3 rounded-xl border-2 border-[#596683] bg-[#f8fafc] p-3 w-fit text-left text-xs font-bold text-[#596683]">
        <div className="rounded bg-[#596683] text-[#f5bd35] px-2.5 py-1 mb-1.5">🚩 When green flag clicked</div>
        <div className="pl-3 space-y-1">
          <div className="rounded bg-white border px-2.5 py-1">Move 10 steps</div>
          <div className="rounded bg-white border px-2.5 py-1">Say &quot;Hello!&quot; for 2 secs</div>
        </div>
      </div>
    );
  }

  if (visualType === "scratch_q25") {
    return (
      <div dir="ltr" className="my-3 rounded-xl border-2 border-[#596683] bg-[#f8fafc] p-3 w-fit text-left text-xs font-bold text-[#596683]">
        <div className="rounded bg-[#596683] text-[#f5bd35] px-2.5 py-1 mb-1.5">🔁 Repeat (4)</div>
        <div className="pl-3 space-y-1">
          <div className="rounded bg-white border px-2.5 py-1">Move 50 steps</div>
          <div className="rounded bg-white border px-2.5 py-1">Turn right 90 degrees</div>
        </div>
      </div>
    );
  }

  if (visualType === "scratch_q26") {
    return (
      <div dir="ltr" className="my-3 rounded-xl border-2 border-[#596683] bg-[#f8fafc] p-3 w-fit text-left text-xs font-bold text-[#596683]">
        <div className="rounded bg-[#596683] text-[#f5bd35] px-2.5 py-1 mb-1.5">❓ If touching color RED?</div>
        <div className="pl-3">
          <div className="rounded bg-white border px-2.5 py-1">then → go to x: 0 y: 0</div>
        </div>
      </div>
    );
  }

  if (visualType === "scratch_q27") {
    return (
      <div dir="ltr" className="my-3 rounded-xl border-2 border-[#596683] bg-[#f8fafc] p-3 w-fit text-left text-xs font-bold text-[#596683]">
        <div className="rounded bg-[#596683] text-white px-2.5 py-1 mb-1.5">⌨️ When [right arrow] key pressed</div>
        <div className="pl-3">
          <div className="rounded bg-[#fff8e6] border border-[#f5bd35] px-2.5 py-1">Change x by (-10)</div>
        </div>
      </div>
    );
  }

  return null;
}

export default function PlacementTestModal({
  isOpen,
  onClose,
  onEnrollRecommended,
}) {
  const [step, setStep] = useState("info");
  const [error, setError] = useState("");

  const [student, setStudent] = useState({
    name: "",
    age: "",
    whatsapp: "",
    studiedScratch: "no",
  });

  const [answers, setAnswers] = useState({});
  const [orderAnswers, setOrderAnswers] = useState({
    q3: ["seed", "water", "dig", "grow"],
  });
  const [multiAnswers, setMultiAnswers] = useState({
    q8: [],
  });
  const [matchAnswers, setMatchAnswers] = useState({
    q9: { Save: "", Delete: "", Search: "", Play: "" },
  });
  const [office21Answers, setOffice21Answers] = useState({
    col: "",
    row: "",
    slideBtn: "",
  });
  const [interestChoice, setInterestChoice] = useState("a");

  if (!isOpen) return null;

  const stages = Array.isArray(PLACEMENT_STAGES) ? PLACEMENT_STAGES : [];

  const isQuestionCorrect = (q) => {
    if (!q) return false;
    if (q.type === "interest") return true;
    if (q.type === "mcq" || q.type === "oral") {
      return answers[q.id] === q.correct;
    }
    if (q.type === "multi") {
      const chosen = multiAnswers[q.id] || [];
      const targetList = q.correctMulti || [];
      return (
        chosen.length === targetList.length &&
        targetList.every((item) => chosen.includes(item))
      );
    }
    if (q.type === "order") {
      const currentOrder = orderAnswers[q.id] || [];
      const sortedCorrect = [...(q.items || [])]
        .sort((a, b) => a.correctOrder - b.correctOrder)
        .map((item) => item.id);
      return (
        currentOrder.length === sortedCorrect.length &&
        currentOrder.every((id, i) => id === sortedCorrect[i])
      );
    }
    if (q.type === "match") {
      const map = matchAnswers[q.id] || {};
      return (q.pairs || []).every((p) => map[p.key] === p.correct);
    }
    if (q.type === "office21") {
      return (
        (office21Answers.col || "").trim().toUpperCase() === q.correctCol &&
        (office21Answers.row || "").trim() === q.correctRow &&
        office21Answers.slideBtn === q.correctSlideBtn
      );
    }
    return false;
  };

  const getStageSummary = (stageId) => {
    const stage = stages.find((s) => s.id === stageId);
    if (!stage) return null;

    const qs = Array.isArray(stage.questions) ? stage.questions : [];
    const scoredQuestions = qs.filter((q) => q.type !== "interest");
    const maxScore = scoredQuestions.reduce((sum, q) => sum + (q.points || 0), 0);
    const earnedScore = scoredQuestions.reduce(
      (sum, q) => (isQuestionCorrect(q) ? sum + (q.points || 0) : sum),
      0
    );
    const percent = maxScore > 0 ? Math.round((earnedScore / maxScore) * 100) : 100;
    const passed = percent >= (stage.passPercent || 60);

    return {
      ...stage,
      earnedScore,
      maxScore,
      percent,
      passed,
    };
  };

  const buildFinalEvaluation = () => {
    const axisTotals = {
      axis1: { earned: 0, max: 35, label: "المحور الأول: التفكير الحاسوبي والمنطق" },
      axis2: { earned: 0, max: 25, label: "المحور الثاني: الجاهزية اللغوية التقنية" },
      axis3: { earned: 0, max: 50, label: "المحور الثالث: أساسيات الكمبيوتر والـ ICT" },
      axis4: { earned: 0, max: 50, label: "المحور الرابع: بوابة البرمجة وسكراتش" },
    };

    stages.forEach((stage) => {
      (stage.questions || []).forEach((q) => {
        if (q.type !== "interest" && isQuestionCorrect(q) && axisTotals[q.axis]) {
          axisTotals[q.axis].earned += q.points || 0;
        }
      });
    });

    const totalEarned = Object.values(axisTotals).reduce((sum, a) => sum + a.earned, 0);
    const totalMax = 160;

    let recommendation = {
      trackName: "المسار التأسيسي (Foundation Track)",
      reason: "تم تقييم إجابات الطالب وترشيح المسار المناسب.",
    };

    if (typeof getRecommendedTrack === "function") {
      recommendation = getRecommendedTrack({
        axisTotals,
        studentAge: student.age,
        studiedScratch: student.studiedScratch,
        interestChoice,
      });
    }

    const stageSummaries = ["easy", "medium", "hard"]
      .map((id) => getStageSummary(id))
      .filter(Boolean);

    return {
      axisTotals,
      totalEarned,
      totalMax,
      recommendation,
      stageSummaries,
    };
  };

  const handleStartEasy = (e) => {
    e.preventDefault();
    if (!student.name.trim() || !student.age.trim() || !student.whatsapp.trim()) {
      setError("من فضلك املأ الاسم والعمر ورقم الواتساب أولاً.");
      return;
    }
    setError("");
    setStep("easy");
  };

  const handleFinishStage = (nextStep) => {
    setError("");
    setStep(nextStep);
  };

  const handleResetAll = () => {
    setStep("info");
    setError("");
    setAnswers({});
    setOrderAnswers({ q3: ["seed", "water", "dig", "grow"] });
    setMultiAnswers({ q8: [] });
    setMatchAnswers({ q9: { Save: "", Delete: "", Search: "", Play: "" } });
    setOffice21Answers({ col: "", row: "", slideBtn: "" });
    setInterestChoice("a");
  };

  const moveOrderItem = (qId, idx, dir) => {
    setOrderAnswers((prev) => {
      const list = [...(prev[qId] || [])];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, [qId]: list };
    });
  };

  const toggleMultiOption = (qId, val) => {
    setMultiAnswers((prev) => {
      const curr = prev[qId] || [];
      const next = curr.includes(val) ? curr.filter((x) => x !== val) : [...curr, val];
      return { ...prev, [qId]: next };
    });
  };

  const currentStageObj = stages.find((s) => s.id === step);
  const currentStageSummary = currentStageObj ? getStageSummary(currentStageObj.id) : null;
  const finalEvaluation = step === "result" ? buildFinalEvaluation() : null;

  const stepOrder = [
    { key: "info", label: "1. البيانات" },
    { key: "easy", label: "2. سهل" },
    { key: "medium", label: "3. متوسط" },
    { key: "hard", label: "4. صعب" },
    { key: "result", label: "5. النتيجة" },
  ];

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-black/65 overflow-y-auto p-3 sm:p-6 flex items-start justify-center"
      style={{ color: BRAND.slate }}
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#f8fafc] p-4 sm:p-7 shadow-2xl border-2 border-[#f5bd35] my-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {stepOrder.map((st) => {
              const active = step === st.key;
              return (
                <span
                  key={st.key}
                  className="rounded-full px-3 py-1 text-xs font-extrabold border"
                  style={{
                    backgroundColor: active ? BRAND.gold : "#ffffff",
                    borderColor: BRAND.slate,
                    color: BRAND.slate,
                  }}
                >
                  {st.label}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-3.5 py-2 text-xs sm:text-sm font-black cursor-pointer shrink-0"
            style={{
              backgroundColor: BRAND.slate,
              color: BRAND.gold,
              border: `2px solid ${BRAND.gold}`,
            }}
          >
            ✕ إغلاق
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-2xl border-2 border-red-400 bg-red-50 p-3.5 text-xs sm:text-sm font-bold text-red-700">
            {error}
          </div>
        )}

        {step === "info" && (
          <form onSubmit={handleStartEasy} className="space-y-6">
            <div
              className="rounded-3xl p-6 sm:p-8 border-2 shadow-md"
              style={{
                backgroundColor: BRAND.slate,
                borderColor: BRAND.gold,
                color: "#ffffff",
              }}
            >
              <span
                className="inline-block rounded-full px-3.5 py-1 text-xs font-extrabold mb-3"
                style={{ backgroundColor: BRAND.gold, color: BRAND.slate }}
              >
                Bee Academy • اختبار تحديد المستوى
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                أهلاً بك في اختبار تحديد المستوى
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                سجل بياناتك أولاً، ثم انتقل خطوة بخطوة عبر المستويات الثلاثة: <strong>السهل ← المتوسط ← الصعب</strong> لتحديد المسار الأنسب لك.
              </p>
            </div>

            <div
              className="rounded-3xl bg-white p-6 sm:p-7 border-2 shadow-sm space-y-4"
              style={{ borderColor: BRAND.gold }}
            >
              <h3 className="text-lg sm:text-xl font-extrabold">بيانات الطالب</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-1.5">الاسم الكامل *</label>
                  <input
                    type="text"
                    required
                    placeholder="اكتب اسم الطالب"
                    value={student.name}
                    onChange={(e) => setStudent({ ...student, name: e.target.value })}
                    className="w-full rounded-xl border-2 border-[#596683]/25 px-4 py-2.5 text-sm focus:outline-none focus:border-[#f5bd35]"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-1.5">العمر (بالسنوات) *</label>
                  <input
                    type="number"
                    min="4"
                    max="18"
                    required
                    placeholder="مثال: 8"
                    value={student.age}
                    onChange={(e) => setStudent({ ...student, age: e.target.value })}
                    className="w-full rounded-xl border-2 border-[#596683]/25 px-4 py-2.5 text-sm focus:outline-none focus:border-[#f5bd35]"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-1.5">رقم الواتساب *</label>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    placeholder="01xxxxxxxxx"
                    value={student.whatsapp}
                    onChange={(e) => setStudent({ ...student, whatsapp: e.target.value })}
                    className="w-full rounded-xl border-2 border-[#596683]/25 px-4 py-2.5 text-sm text-right focus:outline-none focus:border-[#f5bd35]"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-1.5">هل درس Scratch سابقاً؟</label>
                  <div className="flex gap-3">
                    {[
                      { val: "no", label: "لا" },
                      { val: "yes", label: "نعم" },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setStudent({ ...student, studiedScratch: opt.val })}
                        className="flex-1 rounded-xl py-2.5 text-sm font-extrabold border-2 cursor-pointer"
                        style={
                          student.studiedScratch === opt.val
                            ? {
                                backgroundColor: BRAND.slate,
                                borderColor: BRAND.slate,
                                color: BRAND.gold,
                              }
                            : {
                                backgroundColor: "#ffffff",
                                borderColor: "#59668330",
                                color: BRAND.slate,
                              }
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="rounded-2xl px-8 py-3.5 text-sm sm:text-base font-extrabold shadow-md transition hover:scale-[1.02] cursor-pointer"
                style={{
                  backgroundColor: BRAND.gold,
                  color: BRAND.slate,
                  border: `2px solid ${BRAND.slate}`,
                }}
              >
                ابدأ المستوى السهل ←
              </button>
            </div>
          </form>
        )}

        {currentStageObj && (
          <div className="space-y-6">
            <div
              className="rounded-3xl p-5 sm:p-6 border-2 flex flex-wrap items-center justify-between gap-3"
              style={{
                backgroundColor: step === "hard" ? BRAND.slate : BRAND.goldSoft,
                borderColor: step === "hard" ? BRAND.gold : BRAND.slate,
                color: step === "hard" ? "#ffffff" : BRAND.slate,
              }}
            >
              <div>
                <span
                  className="inline-block rounded-full px-3 py-0.5 text-xs font-extrabold mb-1.5"
                  style={{
                    backgroundColor: step === "hard" ? BRAND.gold : BRAND.slate,
                    color: step === "hard" ? BRAND.slate : BRAND.gold,
                  }}
                >
                  {currentStageObj.difficultyLabel} ({(currentStageObj.questions || []).length} أسئلة)
                </span>
                <h3 className="text-lg sm:text-2xl font-extrabold">{currentStageObj.title}</h3>
                <p className="text-xs sm:text-sm opacity-85 mt-1">{currentStageObj.subtitle}</p>
              </div>
            </div>

            {(currentStageObj.questions || []).map((q, idx) => (
              <div
                key={q.id}
                className="rounded-2xl bg-white p-5 border-2 shadow-sm"
                style={{ borderColor: "#59668329" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-lg px-2.5 py-1 text-xs font-extrabold"
                      style={{ backgroundColor: BRAND.slate, color: BRAND.gold }}
                    >
                      {q.pdfNum} (سؤال {idx + 1})
                    </span>
                    <span className="rounded-lg bg-[#f8fafc] border border-[#596683]/20 px-2.5 py-1 text-xs font-bold">
                      {q.axisLabel}
                    </span>
                  </div>
                  <span
                    className="rounded-full px-3 py-0.5 text-xs font-extrabold"
                    style={{ backgroundColor: BRAND.goldSoft, color: BRAND.slate }}
                  >
                    {q.points > 0 ? `${q.points} درجات` : "بدون درجات"}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold leading-relaxed">{q.prompt}</p>
                <QuestionVisual visualType={q.visualType} />

                {(q.type === "mcq" || q.type === "oral" || q.type === "interest") && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(q.options || []).map((opt) => {
                      const isSelected =
                        q.type === "interest"
                          ? interestChoice === opt.value
                          : answers[q.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            if (q.type === "interest") setInterestChoice(opt.value);
                            else setAnswers((prev) => ({ ...prev, [q.id]: opt.value }));
                          }}
                          className="rounded-xl px-4 py-3 text-right text-xs sm:text-sm font-bold border-2 transition cursor-pointer"
                          style={
                            isSelected
                              ? {
                                  backgroundColor: BRAND.gold,
                                  borderColor: BRAND.slate,
                                  color: BRAND.slate,
                                }
                              : {
                                  backgroundColor: "#ffffff",
                                  borderColor: "#59668329",
                                  color: BRAND.slate,
                                }
                          }
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === "multi" && (
                  <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {(q.options || []).map((opt) => {
                      const active = (multiAnswers[q.id] || []).includes(opt.value);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => toggleMultiOption(q.id, opt.value)}
                          className="rounded-xl py-2.5 text-center text-sm font-extrabold border-2 cursor-pointer"
                          style={
                            active
                              ? {
                                  backgroundColor: BRAND.slate,
                                  borderColor: BRAND.gold,
                                  color: BRAND.gold,
                                }
                              : {
                                  backgroundColor: "#f8fafc",
                                  borderColor: "#59668329",
                                  color: BRAND.slate,
                                }
                          }
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === "order" && (
                  <div className="mt-3 space-y-2">
                    {(orderAnswers[q.id] || []).map((itemId, i) => {
                      const itemObj = (q.items || []).find((x) => x.id === itemId);
                      return (
                        <div
                          key={itemId}
                          className="flex items-center justify-between gap-2 rounded-xl bg-[#f8fafc] border border-[#596683]/20 px-3.5 py-2"
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="grid h-6 w-6 place-items-center rounded-full text-xs font-extrabold"
                              style={{ backgroundColor: BRAND.gold, color: BRAND.slate }}
                            >
                              {i + 1}
                            </span>
                            <span className="text-xs sm:text-sm font-bold">{itemObj?.label}</span>
                          </div>
                          <div className="flex gap-1">
                            <button
                              type="button"
                              disabled={i === 0}
                              onClick={() => moveOrderItem(q.id, i, -1)}
                              className="rounded-lg border bg-white px-2 py-1 text-xs font-bold disabled:opacity-35 cursor-pointer"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              disabled={i === (orderAnswers[q.id] || []).length - 1}
                              onClick={() => moveOrderItem(q.id, i, 1)}
                              className="rounded-lg border bg-white px-2 py-1 text-xs font-bold disabled:opacity-35 cursor-pointer"
                            >
                              ↓
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {q.type === "match" && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(q.pairs || []).map((pair) => (
                      <div
                        key={pair.key}
                        className="rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-3 flex items-center justify-between gap-2"
                      >
                        <span className="font-extrabold text-sm" dir="ltr">
                          {pair.label}
                        </span>
                        <select
                          value={matchAnswers[q.id]?.[pair.key] || ""}
                          onChange={(e) =>
                            setMatchAnswers((prev) => ({
                              ...prev,
                              [q.id]: {
                                ...(prev[q.id] || {}),
                                [pair.key]: e.target.value,
                              },
                            }))
                          }
                          className="rounded-lg border-2 border-[#596683]/25 bg-white px-2.5 py-1.5 text-xs font-bold"
                        >
                          <option value="">اختر المعنى...</option>
                          {(q.meanings || []).map((m) => (
                            <option key={m.code} value={m.code}>
                              ({m.code}) {m.text}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}

                {q.type === "office21" && (
                  <div className="mt-3 space-y-3 rounded-xl bg-[#f8fafc] border border-[#596683]/20 p-4 text-xs sm:text-sm font-bold">
                    <div className="flex flex-wrap items-center gap-2">
                      <span>1. في Excel، الخلية B2 هي تقاطع العمود</span>
                      <input
                        type="text"
                        placeholder="B"
                        value={office21Answers.col}
                        onChange={(e) =>
                          setOffice21Answers({ ...office21Answers, col: e.target.value })
                        }
                        className="w-20 rounded-lg border-2 border-[#596683]/25 bg-white px-2 py-1 text-center font-extrabold"
                      />
                      <span>مع الصف رقم</span>
                      <input
                        type="text"
                        placeholder="2"
                        value={office21Answers.row}
                        onChange={(e) =>
                          setOffice21Answers({ ...office21Answers, row: e.target.value })
                        }
                        className="w-20 rounded-lg border-2 border-[#596683]/25 bg-white px-2 py-1 text-center font-extrabold"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span>2. في PowerPoint، أي زر يضيف شريحة جديدة؟</span>
                      {["New Slide", "Zoom", "Delete"].map((btn) => (
                        <button
                          key={btn}
                          type="button"
                          onClick={() =>
                            setOffice21Answers({ ...office21Answers, slideBtn: btn })
                          }
                          className="rounded-lg px-3 py-1 text-xs font-extrabold border-2 cursor-pointer"
                          style={
                            office21Answers.slideBtn === btn
                              ? {
                                  backgroundColor: BRAND.gold,
                                  borderColor: BRAND.slate,
                                  color: BRAND.slate,
                                }
                              : {
                                  backgroundColor: "#ffffff",
                                  borderColor: "#59668330",
                                  color: BRAND.slate,
                                }
                          }
                        >
                          {btn}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {currentStageSummary && (
              <div
                className="rounded-2xl bg-white p-5 border-2 flex flex-wrap items-center justify-between gap-4 shadow-sm"
                style={{ borderColor: BRAND.gold }}
              >
                <div>
                  <div className="text-xs font-extrabold text-[#596683]/75">
                    درجة {currentStageObj.difficultyLabel} الحالية
                  </div>
                  <div className="text-lg font-black">
                    {currentStageSummary.earnedScore} / {currentStageSummary.maxScore} (
                    {currentStageSummary.percent}%)
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {step === "easy" && (
                    <button
                      type="button"
                      onClick={() => handleFinishStage("medium")}
                      className="rounded-xl px-6 py-3 text-sm font-extrabold shadow cursor-pointer"
                      style={{
                        backgroundColor: BRAND.gold,
                        color: BRAND.slate,
                        border: `2px solid ${BRAND.slate}`,
                      }}
                    >
                      الانتقال للمستوى المتوسط ←
                    </button>
                  )}

                  {step === "medium" && (
                    <button
                      type="button"
                      onClick={() => handleFinishStage("hard")}
                      className="rounded-xl px-6 py-3 text-sm font-extrabold shadow cursor-pointer"
                      style={{
                        backgroundColor: BRAND.gold,
                        color: BRAND.slate,
                        border: `2px solid ${BRAND.slate}`,
                      }}
                    >
                      الانتقال للمستوى الصعب ←
                    </button>
                  )}

                  {step === "hard" && (
                    <button
                      type="button"
                      onClick={() => handleFinishStage("result")}
                      className="rounded-xl px-6 py-3 text-sm font-extrabold shadow cursor-pointer"
                      style={{
                        backgroundColor: BRAND.gold,
                        color: BRAND.slate,
                        border: `2px solid ${BRAND.slate}`,
                      }}
                    >
                      إنهاء الاختبار وعرض المسار المرشح
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {step === "result" && finalEvaluation && (
          <div className="space-y-6">
            <div
              className="rounded-3xl p-6 sm:p-8 border-2 shadow-xl"
              style={{
                backgroundColor: BRAND.slate,
                borderColor: BRAND.gold,
                color: "#ffffff",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 mb-5">
                <div>
                  <div className="text-xs font-extrabold text-[#f5bd35] mb-1">
                    النتيجة النهائية وترشيح المسار
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold">
                    الطالب: {student.name} ({student.age} سنوات)
                  </h3>
                  <p className="text-xs text-white/80 mt-1" dir="ltr">
                    WhatsApp: {student.whatsapp}
                  </p>
                </div>
                <div
                  className="rounded-2xl px-4 py-2.5 text-center"
                  style={{ backgroundColor: BRAND.gold, color: BRAND.slate }}
                >
                  <div className="text-xs font-extrabold">الدرجة الكلية</div>
                  <div className="text-xl font-black">
                    {finalEvaluation.totalEarned} / {finalEvaluation.totalMax}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {finalEvaluation.stageSummaries.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-2xl bg-white/10 border border-white/15 p-3.5"
                  >
                    <div className="text-xs font-bold mb-1">{st.difficultyLabel}</div>
                    <div className="text-lg font-black text-[#f5bd35]">
                      {st.earnedScore} / {st.maxScore} ({st.percent}%)
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {Object.values(finalEvaluation.axisTotals).map((ax) => (
                  <div
                    key={ax.label}
                    className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex items-center justify-between"
                  >
                    <span className="text-xs font-bold">{ax.label}</span>
                    <span
                      className="rounded-lg px-2.5 py-1 text-xs font-black"
                      style={{ backgroundColor: BRAND.gold, color: BRAND.slate }}
                    >
                      {ax.earned} / {ax.max}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="rounded-2xl p-5 border-2"
                style={{
                  backgroundColor: BRAND.goldSoft,
                  borderColor: BRAND.gold,
                  color: BRAND.slate,
                }}
              >
                <div className="text-xs font-extrabold mb-1">المسار المرشح للطالب</div>
                <div className="text-xl sm:text-2xl font-black mb-1.5">
                  {finalEvaluation.recommendation.trackName}
                </div>
                <p className="text-sm font-semibold leading-relaxed mb-4">
                  {finalEvaluation.recommendation.reason}
                </p>

                <div className="flex flex-wrap gap-3">
                  {onEnrollRecommended && (
                    <button
                      type="button"
                      onClick={() => {
                        onEnrollRecommended(finalEvaluation.recommendation.trackName);
                        onClose?.();
                      }}
                      className="rounded-xl px-5 py-2.5 text-sm font-extrabold shadow cursor-pointer"
                      style={{ backgroundColor: BRAND.slate, color: BRAND.gold }}
                    >
                      الاشتراك في المسار المرشح
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="rounded-xl px-5 py-2.5 text-sm font-extrabold border-2 bg-white cursor-pointer"
                    style={{ borderColor: BRAND.slate, color: BRAND.slate }}
                  >
                    إعادة الاختبار من البداية
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}