import { useState, useEffect } from "react";
import Calculator from "./Calculator";

function QuestionOverlay({
  question,
  measurement,
  streak,
  onAnswer,
  onRemeasure,
}) {
  const [userAnswer, setUserAnswer] = useState("");
  const [hint, setHint] = useState(false);

  useEffect(() => {
    setUserAnswer("");
    setHint(false);
  }, [question]);

  const lambdaMeasured =
    measurement?.waves > 0
      ? (measurement.distM / measurement.waves).toFixed(2)
      : "—";

  function checkAnswer() {
    if (!userAnswer || !question) return;
    const parsed = parseFloat(userAnswer);
    const isCorrect =
      Math.abs(parsed - question.answer) / question.answer < 0.02;
    onAnswer(isCorrect ? "correct" : "wrong", question.worked);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") checkAnswer();
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(8,12,20,0.96)",
        display: "flex",
        flexDirection: "column",
        padding: "12px 14px",
        backdropFilter: "blur(4px)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* 📏 Measurement strip */}
      <div
        style={{
          background: "rgba(253,230,138,0.08)",
          border: "1px solid rgba(253,230,138,0.3)",
          borderRadius: 8,
          padding: "7px 12px",
          marginBottom: 10,
          flexShrink: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontSize: 12,
            color: "rgba(253,230,138,0.8)",
            fontFamily: "monospace",
          }}
        >
          📏 {measurement.distM}m · {measurement.waves} waves
        </span>
        <span
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontSize: 12,
            fontWeight: 700,
            color: "#fde68a",
          }}
        >
          λ ≈ {lambdaMeasured} m
        </span>
      </div>

      {/* 🔥 Streak */}
      {streak >= 3 && (
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: "#fb923c",
            marginBottom: 8,
            flexShrink: 0,
          }}
        >
          🔥 {streak} streak! +20 XP bonus!
        </div>
      )}

      {/* ❓ Question */}
      {/* ❓ Question */}
      <div
        style={{
          fontSize: 16,
          color: "#fff",
          lineHeight: 1.6,
          fontWeight: 700,
          flexShrink: 0,
          marginBottom: 12,
          background: "rgba(56,189,248,0.06)",
          border: "1px solid rgba(56,189,248,0.15)",
          borderRadius: 10,
          padding: "10px 12px",
        }}
      >
        {question.emoji} {question.question}
      </div>

      {/* 🧮 Calculator — fills remaining space, pushes result into answer */}
      <Calculator onResult={setUserAnswer} />

      {/* Spacer */}
      <div style={{ height: 10, flexShrink: 0 }} />

      {/* 📝 Answer input */}
      <div
        style={{
          display: "flex",
          gap: 6,
          alignItems: "center",
          marginBottom: 8,
          flexShrink: 0,
        }}
      >
        <input
          type="number"
          inputMode="decimal"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Answer in ${question.unit}...`}
          style={{
            flex: 1,
            padding: "11px 14px",
            fontSize: 16,
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.06)",
            color: "#fff",
            outline: "none",
            fontFamily: "Inter, sans-serif",
          }}
        />
        <span
          style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", minWidth: 30 }}
        >
          {question.unit}
        </span>
        <button
          onClick={checkAnswer}
          disabled={!userAnswer}
          style={{
            padding: "11px 14px",
            background: userAnswer
              ? "linear-gradient(135deg, #0ea5e9, #38bdf8)"
              : "rgba(255,255,255,0.08)",
            color: "#fff",
            border: "none",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 700,
            cursor: userAnswer ? "pointer" : "not-allowed",
            fontFamily: "Inter, sans-serif",
            whiteSpace: "nowrap",
            boxShadow: userAnswer ? "0 0 14px rgba(56,189,248,0.35)" : "none",
            transition: "all 0.2s",
          }}
        >
          Check ✓
        </button>
      </div>

      {/* 💡 Hint + remeasure */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        {!hint ? (
          <button
            onClick={() => setHint(true)}
            style={{
              background: "none",
              border: "none",
              color: "rgba(255,255,255,0.25)",
              fontSize: 12,
              cursor: "pointer",
              padding: 0,
            }}
          >
            💡 Show hint
          </button>
        ) : (
          <div
            style={{
              fontSize: 12,
              color: "#fde68a",
              background: "rgba(253,230,138,0.08)",
              border: "1px solid rgba(253,230,138,0.2)",
              borderRadius: 6,
              padding: "4px 8px",
            }}
          >
            💡 Rearrange <strong>v = f × λ</strong> then substitute!
          </div>
        )}
        <button
          onClick={onRemeasure}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.25)",
            fontSize: 12,
            cursor: "pointer",
            padding: 0,
          }}
        >
          ↩ Re-measure
        </button>
      </div>
    </div>
  );
}

export default QuestionOverlay;
