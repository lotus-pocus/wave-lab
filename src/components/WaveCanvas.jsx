import { useEffect, useRef, useState } from "react";
import MeasurementOverlay from "./overlays/MeasurementOverlay";
import QuestionOverlay from "./overlays/QuestionOverlay";
import ResultOverlay from "./overlays/ResultOverlay";

const W = 680;
const H = 300;
const SCALE = 0.05;

const LEVEL_SETTINGS = {
  1: { freq: 2, speed: 6 },
  2: { freq: 3, speed: 9 },
  3: { freq: 2, speed: 8 },
  4: { freq: 4, speed: 10 },
};

function WaveCanvas({
  sourceMode,
  currentLevel,
  feedback,
  measurement,
  workedSolution,
  question,
  streak,
  onMeasure,
  onNext,
  onAnswer,
}) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const tRef = useRef(0);
  const wrapRef = useRef(null);
  const pausedAtRef = useRef(null);

  const [paused, setPaused] = useState(false);
  const [measuring, setMeasuring] = useState(false);
  const [dragStart, setDragStart] = useState(null);
  const [dragEnd, setDragEnd] = useState(null);
  const [history, setHistory] = useState([]);

  const { freq, speed } = LEVEL_SETTINGS[currentLevel] || LEVEL_SETTINGS[1];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    tRef.current = 0;
    pausedAtRef.current = null;
    setPaused(false);
    setDragStart(null);
    setDragEnd(null);
    setHistory([]);
    onMeasure(null);

    function animate() {
      if (!pausedAtRef.current) tRef.current += 1 / 120;
      draw(ctx, tRef.current, sourceMode, freq, speed);
      animRef.current = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(animRef.current);
  }, [sourceMode, currentLevel]);

  function handlePauseClick(e) {
    e.stopPropagation();
    pausedAtRef.current = tRef.current;
    setPaused(true);
  }

  function handleResume() {
    pausedAtRef.current = null;
    setPaused(false);
    setDragStart(null);
    setDragEnd(null);
    setHistory([]);
    onMeasure(null);
  }

  function handleRemeasure() {
    setDragStart(null);
    setDragEnd(null);
    setHistory([]);
    onMeasure(null);
  }

  function undo(e) {
    e.stopPropagation();
    const newHistory = history.slice(0, -1);
    setHistory(newHistory);
    if (newHistory.length > 0) {
      const prev = newHistory[newHistory.length - 1];
      setDragStart(prev.start);
      setDragEnd(prev.end);
      onMeasure(calcMeasurement(prev.start, prev.end));
    } else {
      setDragStart(null);
      setDragEnd(null);
      onMeasure(null);
    }
  }

  function calcMeasurement(start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const distPx = Math.sqrt(dx * dx + dy * dy);
    const distM = parseFloat((distPx * SCALE).toFixed(2));
    const lambda = speed / freq;
    const waves = parseFloat((distM / lambda).toFixed(1));
    return { distM, waves, lambda };
  }

  function getCanvasPos(e) {
    const rect = wrapRef.current.getBoundingClientRect();
    const scaleX = W / rect.width;
    const scaleY = H / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }

  function handleMouseDown(e) {
    if (!paused || feedback || measurement) return;
    setDragStart(getCanvasPos(e));
    setDragEnd(null);
    setMeasuring(true);
  }

  function handleMouseMove(e) {
    if (!measuring || !paused) return;
    setDragEnd(getCanvasPos(e));
  }

  function handleMouseUp(e) {
    if (!measuring || !paused) return;
    const end = getCanvasPos(e);
    setDragEnd(end);
    setMeasuring(false);
    if (dragStart) {
      const m = calcMeasurement(dragStart, end);
      setHistory((prev) => [
        ...prev,
        { start: dragStart, end, measurement: m },
      ]);
      onMeasure(m);
    }
  }

  const rulerInfo =
    dragStart && dragEnd ? calcMeasurement(dragStart, dragEnd) : null;

  const borderColor =
    feedback === "correct"
      ? "rgba(74,222,128,0.6)"
      : feedback === "wrong"
        ? "rgba(248,113,113,0.6)"
        : paused
          ? "rgba(255,255,255,0.5)"
          : "rgba(56,189,248,0.2)";

  // Which overlay to show — only one at a time
  const showQuestion = paused && measurement && !feedback && question;
  const showMeasurement = paused && !measurement && !feedback;
  const showResult = !!feedback;

  return (
    <div
      ref={wrapRef}
      style={{
        position: "relative",
        borderRadius: 12,
        overflow: "hidden",
        border: `1.5px solid ${borderColor}`,
        boxShadow: paused
          ? "0 0 20px rgba(255,255,255,0.1), inset 0 0 20px rgba(255,255,255,0.02)"
          : feedback === "correct"
            ? "0 0 20px rgba(74,222,128,0.3)"
            : feedback === "wrong"
              ? "0 0 20px rgba(248,113,113,0.3)"
              : "none",
        transition: "border-color 0.3s, box-shadow 0.3s",
        background: "#071520",
        cursor: paused && !feedback && !measurement ? "crosshair" : "default",
        flex: 1,
        minHeight: 0,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    >
      {/* 🎨 Canvas */}
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* 📐 Ruler SVG */}
      <svg
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
      >
        {dragStart && dragEnd && (
          <g>
            <line
              x1={dragStart.x}
              y1={dragStart.y}
              x2={dragEnd.x}
              y2={dragEnd.y}
              stroke="#FFD700"
              strokeWidth="2.5"
            />
            <line
              x1={dragStart.x - 10}
              y1={dragStart.y}
              x2={dragStart.x + 10}
              y2={dragStart.y}
              stroke="#FFD700"
              strokeWidth="2.5"
            />
            <line
              x1={dragEnd.x - 10}
              y1={dragEnd.y}
              x2={dragEnd.x + 10}
              y2={dragEnd.y}
              stroke="#FFD700"
              strokeWidth="2.5"
            />
            <rect
              x={(dragStart.x + dragEnd.x) / 2 - 75}
              y={(dragStart.y + dragEnd.y) / 2 - 30}
              width="150"
              height="26"
              rx="5"
              fill="rgba(0,0,0,0.8)"
            />
            <text
              x={(dragStart.x + dragEnd.x) / 2}
              y={(dragStart.y + dragEnd.y) / 2 - 13}
              textAnchor="middle"
              fill="#FFD700"
              fontSize="14"
              fontWeight="700"
              fontFamily="monospace"
            >
              {rulerInfo?.distM}m · {rulerInfo?.waves} waves
            </text>
          </g>
        )}
      </svg>

      {/* ⏸ Central pause button */}
      {!paused && !feedback && (
        <button
          onClick={handlePauseClick}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.45)",
            border: "2.5px solid rgba(255,255,255,0.3)",
            color: "#fff",
            fontSize: 26,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
            zIndex: 10,
          }}
        >
          ⏸
        </button>
      )}

      {/* ↩ Undo button */}
      {paused && history.length > 0 && !feedback && !measurement && (
        <button
          onClick={undo}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.5)",
            border: "1.5px solid rgba(255,255,255,0.25)",
            color: "#fff",
            fontSize: 15,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          ↩
        </button>
      )}

      {/* ⏸ Paused badge */}
      {showMeasurement && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "rgba(245,159,0,0.9)",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 20,
            pointerEvents: "none",
            letterSpacing: "0.06em",
          }}
        >
          ⏸ PAUSED — drag to measure
        </div>
      )}

      {/* ▶ Resume button */}
      {showMeasurement && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleResume();
          }}
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            background: "rgba(0,0,0,0.5)",
            border: "1.5px solid rgba(255,255,255,0.25)",
            borderRadius: 20,
            color: "#fff",
            fontSize: 12,
            fontWeight: 600,
            padding: "5px 12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontFamily: "sans-serif",
          }}
        >
          ▶ Resume
        </button>
      )}

      {/* ─── Overlays ─── */}

      {showQuestion && (
        <QuestionOverlay
          question={question}
          measurement={measurement}
          streak={streak}
          onAnswer={onAnswer}
          onRemeasure={handleRemeasure}
        />
      )}

      {showResult && (
        <ResultOverlay
          correct={feedback === "correct"}
          workedSolution={workedSolution}
          onNext={() => {
            handleResume();
            onNext();
          }}
        />
      )}
    </div>
  );
}

// =============================================
// 🖌️ Drawing functions
// =============================================

function draw(ctx, t, sourceMode, freq, speed) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#071520";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(255,255,255,0.03)";
  ctx.lineWidth = 0.5;
  for (let x = 0; x < W; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  if (sourceMode === "plane") drawPlane(ctx, t, freq, speed);
  if (sourceMode === "point") drawPoint(ctx, t, freq, speed, W / 2, H / 2);
  if (sourceMode === "two") {
    drawPoint(ctx, t, freq, speed, W / 2 - 80, H / 2);
    drawPoint(ctx, t, freq, speed, W / 2 + 80, H / 2);
  }
  drawSource(ctx, sourceMode);
  const vignette = ctx.createRadialGradient(
    W / 2,
    H / 2,
    H * 0.3,
    W / 2,
    H / 2,
    H * 0.95,
  );
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}

function drawPlane(ctx, t, freq, speed) {
  const lambda = speed / freq;
  const lambdaPx = lambda / SCALE;
  const phase = ((t * speed) % lambda) / lambda;
  const offX = -(phase * lambdaPx);
  for (let x = offX - lambdaPx; x < W + lambdaPx; x += lambdaPx) {
    const grd = ctx.createLinearGradient(x, 0, x + lambdaPx, 0);
    grd.addColorStop(0, "rgba(30,120,200,0)");
    grd.addColorStop(0.35, "rgba(40,140,220,0.08)");
    grd.addColorStop(0.48, "rgba(100,200,255,0.28)");
    grd.addColorStop(0.52, "rgba(100,200,255,0.28)");
    grd.addColorStop(0.65, "rgba(20,90,180,0.06)");
    grd.addColorStop(1, "rgba(10,60,160,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(x, 0, lambdaPx, H);
    ctx.beginPath();
    ctx.moveTo(x + lambdaPx * 0.5, 0);
    ctx.lineTo(x + lambdaPx * 0.5, H);
    ctx.strokeStyle = "rgba(140,210,255,0.35)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}

function drawPoint(ctx, t, freq, speed, cx, cy) {
  const lambda = speed / freq;
  const lambdaPx = lambda / SCALE;
  const maxR = Math.sqrt(W * W + H * H);
  const phase = (((t * speed) % lambda) / lambda) * lambdaPx;
  for (let r = lambdaPx * 0.5; r < maxR; r += lambdaPx) {
    const rr = r + phase;
    if (rr < 2) continue;
    const alpha = Math.max(0, 0.55 - (rr / maxR) * 0.6);
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(60,160,240,${alpha * 0.3})`;
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, rr, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(140,210,255,${alpha})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}

function drawSource(ctx, mode) {
  ctx.fillStyle = "rgba(255,215,60,0.85)";
  if (mode === "plane") {
    ctx.beginPath();
    ctx.roundRect(3, 20, 7, H - 40, 3);
    ctx.fill();
  } else if (mode === "point") {
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(W / 2 - 80, H / 2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(W / 2 + 80, H / 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default WaveCanvas;
