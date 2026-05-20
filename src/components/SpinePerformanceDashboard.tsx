import { useEffect, useRef, useState, useCallback } from "react";
import { SpineRuntimeStage } from "../spine/SpineRuntimeStage";
import { SPINE_RUNTIME_EXAMPLES } from "../spine/animationConfig";

// ── Types ──────────────────────────────────────────────────────────────────
type ExampleStats = {
  loadMs: number | null;
  status: "pending" | "loading" | "ready" | "error";
  activeAnimation: string;
  instanceCount: number;
};

type FpsHistory = number[];

const EXAMPLE_IDS = Object.keys(SPINE_RUNTIME_EXAMPLES);
const COMPLEXITY_COLOR: Record<number, string> = {
  1: "#4caf50",
  2: "#ff9800",
  3: "#f44336",
};

// ── Component ──────────────────────────────────────────────────────────────
export function SpinePerformanceDashboard() {
  // Per-example stats
  const [stats, setStats] = useState<Record<string, ExampleStats>>(() =>
    Object.fromEntries(
      EXAMPLE_IDS.map((id) => [
        id,
        {
          loadMs: null,
          status: "pending" as const,
          activeAnimation: SPINE_RUNTIME_EXAMPLES[id].defaultAnimation,
          instanceCount: 1,
        },
      ])
    )
  );

  // Live FPS
  const [fps, setFps] = useState(0);
  const [avgFps, setAvgFps] = useState(0);
  const [minFps, setMinFps] = useState(Infinity);
  const fpsHistory = useRef<FpsHistory>([]);
  const frameRef   = useRef<number>(0);
  const lastTs     = useRef<number>(0);
  const frameCount = useRef<number>(0);
  const elapsed    = useRef<number>(0);

  // Stress test multiplier
  const [stressLevel, setStressLevel] = useState(1);

  // Overall load start time
  const dashboardStart = useRef(performance.now());
  const [totalLoadMs, setTotalLoadMs] = useState<number | null>(null);
  const loadedCount = useRef(0);

  // ── FPS loop ──────────────────────────────────────────────────────────
  useEffect(() => {
    let running = true;

    const tick = (ts: number) => {
      if (!running) return;
      if (lastTs.current) {
        const delta = ts - lastTs.current;
        elapsed.current += delta;
        frameCount.current++;

        if (elapsed.current >= 500) {
          const currentFps = Math.round((frameCount.current * 1000) / elapsed.current);
          setFps(currentFps);

          fpsHistory.current.push(currentFps);
          if (fpsHistory.current.length > 60) fpsHistory.current.shift();

          const arr = fpsHistory.current;
          const avg = Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
          const min = Math.min(...arr);
          setAvgFps(avg);
          setMinFps(min);

          frameCount.current = 0;
          elapsed.current = 0;
        }
      }
      lastTs.current = ts;
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  // ── Handlers ──────────────────────────────────────────────────────────
  const handleLoaded = useCallback((id: string, ms: number) => {
    setStats((prev) => ({
      ...prev,
      [id]: { ...prev[id], loadMs: ms, status: "ready" },
    }));
    loadedCount.current++;
    if (loadedCount.current === EXAMPLE_IDS.length) {
      setTotalLoadMs(performance.now() - dashboardStart.current);
    }
  }, []);

  const handleError = useCallback((id: string) => {
    setStats((prev) => ({
      ...prev,
      [id]: { ...prev[id], status: "error" },
    }));
    loadedCount.current++;
    if (loadedCount.current === EXAMPLE_IDS.length) {
      setTotalLoadMs(performance.now() - dashboardStart.current);
    }
  }, []);

  const setAnimation = (id: string, anim: string) => {
    setStats((prev) => ({
      ...prev,
      [id]: { ...prev[id], activeAnimation: anim },
    }));
  };

  const setInstances = (id: string, n: number) => {
    setStats((prev) => ({
      ...prev,
      [id]: { ...prev[id], instanceCount: Math.max(1, Math.min(4, n)) },
    }));
  };

  // ── Render ────────────────────────────────────────────────────────────
  const readyCount  = Object.values(stats).filter((s) => s.status === "ready").length;
  const errorCount  = Object.values(stats).filter((s) => s.status === "error").length;
  const loadedMs    = Object.values(stats).filter((s) => s.loadMs !== null).map((s) => s.loadMs!);
  const avgLoadMs   = loadedMs.length ? Math.round(loadedMs.reduce((a, b) => a + b, 0) / loadedMs.length) : null;
  const maxLoadMs   = loadedMs.length ? Math.round(Math.max(...loadedMs)) : null;

  const fpsColor = fps >= 55 ? "#4caf50" : fps >= 30 ? "#ff9800" : "#f44336";

  return (
    <div style={{
      minHeight: "100vh", background: "#0a0e1a", color: "#e0e6ff",
      fontFamily: "'Inter', 'Segoe UI', sans-serif", padding: "0 0 40px 0",
    }}>

      {/* ── Header ── */}
      <div className="perf-header" style={{
        background: "linear-gradient(135deg, #1a1f3c 0%, #0d1226 100%)",
        borderBottom: "1px solid #2a3060",
        display: "flex", alignItems: "center", gap: "16px",
        flexWrap: "wrap",
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "#7c9bff" }}>
            ⚡ Spine Runtime — Render Performance Dashboard
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#6b7ab8" }}>
            6 official Spine 4.3 examples · pixi.js v8 · @esotericsoftware/spine-pixi-v8
          </p>
        </div>

        {/* Live FPS block */}
        <div style={{
          marginLeft: "auto", display: "flex", gap: "16px", flexWrap: "wrap",
        }}>
          <Metric label="Live FPS" value={fps} color={fpsColor} unit="" big />
          <Metric label="Avg FPS"  value={avgFps ?? "—"} color="#aaa" unit="" />
          <Metric label="Min FPS"  value={minFps === Infinity ? "—" : minFps} color="#aaa" unit="" />
          <Metric label="Loaded"   value={`${readyCount}/${EXAMPLE_IDS.length}`} color="#4caf50" unit="" />
          {totalLoadMs && (
            <Metric label="All loaded in" value={totalLoadMs.toFixed(0)} color="#ff9800" unit="ms" />
          )}
          {avgLoadMs && (
            <Metric label="Avg load"  value={avgLoadMs} color="#7c9bff" unit="ms" />
          )}
          {maxLoadMs && (
            <Metric label="Slowest"   value={maxLoadMs} color="#f44336" unit="ms" />
          )}
          {errorCount > 0 && (
            <Metric label="Errors" value={errorCount} color="#f44336" unit="" />
          )}
        </div>
      </div>

      {/* ── FPS Sparkline ── */}
      <FpsSparkline history={fpsHistory.current} />

      {/* ── Stress control ── */}
      <div className="perf-stress-bar" style={{
        display: "flex", alignItems: "center", gap: "12px",
        background: "#0d1226", flexWrap: "wrap",
        borderBottom: "1px solid #1e2545",
      }}>
        <span style={{ fontSize: "12px", color: "#6b7ab8" }}>Stress instances per example:</span>
        <div style={{ display: "flex", gap: "8px" }}>
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => {
                setStressLevel(n);
                EXAMPLE_IDS.forEach((id) => setInstances(id, n));
              }}
              style={{
                padding: "4px 12px",
                background: stressLevel === n ? "#3a4bcc" : "#1a2040",
                color: stressLevel === n ? "#fff" : "#7c9bff",
                border: "1px solid #2a3060",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: stressLevel === n ? 700 : 400,
              }}
            >
              ×{n}
            </button>
          ))}
        </div>
        <span style={{ fontSize: "11px", color: "#4a5480", marginLeft: "8px" }}>
          Total canvases: {EXAMPLE_IDS.length /* because we now use 1 canvas per example */}
        </span>
      </div>

      {/* ── Example Grid ── */}
      <div className="perf-grid" style={{
        display: "grid",
        gap: "20px",
      }}>
        {EXAMPLE_IDS.map((id) => {
          const cfg  = SPINE_RUNTIME_EXAMPLES[id];
          const stat = stats[id];
          return (
            <ExampleCard
              key={id}
              id={id}
              cfg={cfg}
              stat={stat}
              instanceCount={stat.instanceCount}
              onLoaded={(ms) => handleLoaded(id, ms)}
              onError={() => handleError(id)}
              onAnimChange={(anim) => setAnimation(id, anim)}
              onInstanceChange={(n) => setInstances(id, n)}
            />
          );
        })}
      </div>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────

function Metric({
  label, value, color, unit, big,
}: {
  label: string; value: number | string; color: string; unit: string; big?: boolean;
}) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        fontSize: big ? "28px" : "18px", fontWeight: 700,
        color, lineHeight: 1,
        fontVariantNumeric: "tabular-nums",
      }}>
        {value}{unit}
      </div>
      <div style={{ fontSize: "10px", color: "#5a6890", marginTop: "2px" }}>{label}</div>
    </div>
  );
}

function FpsSparkline({ history }: { history: number[] }) {
  const w = 300, h = 32, max = 70;
  if (history.length < 2) return null;

  const pts = history.map((v, i) => {
    const x = (i / (history.length - 1)) * w;
    const y = h - (v / max) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <div style={{ padding: "8px 28px", background: "#0d1226", borderBottom: "1px solid #1e2545" }}>
      <div style={{ fontSize: "10px", color: "#4a5480", marginBottom: "4px" }}>FPS history (last 30s)</div>
      <svg width={w} height={h} style={{ display: "block" }}>
        <polyline points={pts} fill="none" stroke="#3a4bcc" strokeWidth="1.5" />
        {/* 60fps guide */}
        <line x1={0} y1={h - (60 / max) * h} x2={w} y2={h - (60 / max) * h}
          stroke="#4caf5044" strokeWidth="1" strokeDasharray="4,4" />
        <line x1={0} y1={h - (30 / max) * h} x2={w} y2={h - (30 / max) * h}
          stroke="#f4433644" strokeWidth="1" strokeDasharray="4,4" />
      </svg>
    </div>
  );
}

function ExampleCard({
  id, cfg, stat, instanceCount,
  onLoaded, onError, onAnimChange, onInstanceChange,
}: {
  id: string;
  cfg: (typeof SPINE_RUNTIME_EXAMPLES)[string];
  stat: ExampleStats;
  instanceCount: number;
  onLoaded: (ms: number) => void;
  onError: () => void;
  onAnimChange: (anim: string) => void;
  onInstanceChange: (n: number) => void;
}) {
  const complexityLabel = ["", "Light", "Medium", "Heavy"][cfg.complexity];
  const badgeColor = COMPLEXITY_COLOR[cfg.complexity];

  return (
    <div style={{
      background: "linear-gradient(160deg, #131929 0%, #0e1522 100%)",
      border: "1px solid #1e2a50",
      borderRadius: "12px",
      overflow: "hidden",
    }}>
      {/* Card header */}
      <div style={{
        padding: "12px 16px",
        background: "#0d1630",
        borderBottom: "1px solid #1e2a50",
        display: "flex", alignItems: "center", gap: "10px",
      }}>
        <span style={{ fontWeight: 700, fontSize: "15px" }}>{cfg.name}</span>
        <span style={{
          background: badgeColor + "22",
          color: badgeColor,
          border: `1px solid ${badgeColor}55`,
          borderRadius: "4px",
          fontSize: "10px",
          padding: "1px 7px",
          fontWeight: 600,
        }}>
          {complexityLabel}
        </span>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          {stat.loadMs !== null ? (
            <span style={{ fontSize: "13px", color: "#4caf50", fontWeight: 700 }}>
              ✓ {stat.loadMs.toFixed(0)}ms
            </span>
          ) : stat.status === "error" ? (
            <span style={{ fontSize: "12px", color: "#f44336" }}>✗ Error</span>
          ) : (
            <span style={{ fontSize: "12px", color: "#7c9bff" }}>⏳ Loading…</span>
          )}
        </div>
      </div>

      {/* Spine canvas instances */}
      <div style={{
        position: "relative",
        height: instanceCount > 2 ? "284px" : "200px",
        padding: "4px",
        background: "#0a0e18",
      }}>
        <SpineRuntimeStage
          exampleId={id}
          animation={stat.activeAnimation}
          scale={0.8}
          instanceCount={instanceCount}
          onLoaded={onLoaded}
          onError={onError}
        />
        
        {/* Instance label overlays */}
        {instanceCount > 1 && Array.from({ length: instanceCount }).map((_, i) => {
          const cols = instanceCount > 1 ? 2 : 1;
          const rows = Math.ceil(instanceCount / 2);
          const col = i % cols;
          const row = Math.floor(i / cols);
          return (
            <div key={i} style={{
              position: "absolute", 
              top: `calc(${row * (100 / rows)}% + 8px)`, 
              left: `calc(${col * (100 / cols)}% + 10px)`,
              fontSize: "9px", color: "#4a5480",
              pointerEvents: "none"
            }}>
              #{i + 1}
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div style={{ padding: "10px 14px", borderTop: "1px solid #1e2a50" }}>
        <div style={{ fontSize: "10px", color: "#5a6890", marginBottom: "6px" }}>
          {cfg.description}
        </div>

        {/* Animation picker */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "8px" }}>
          {cfg.animations.map((anim) => (
            <button
              key={anim}
              onClick={() => onAnimChange(anim)}
              style={{
                padding: "2px 8px",
                background: stat.activeAnimation === anim ? "#3a4bcc" : "#1a2040",
                color: stat.activeAnimation === anim ? "#fff" : "#7c9bff",
                border: "1px solid #2a3060",
                borderRadius: "3px",
                cursor: "pointer",
                fontSize: "10px",
              }}
            >
              {anim}
            </button>
          ))}
        </div>

        {/* Instance adjuster */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "10px", color: "#5a6890" }}>Instances:</span>
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => onInstanceChange(n)}
              style={{
                width: "22px", height: "22px",
                background: instanceCount === n ? "#3a4bcc" : "#1a2040",
                color: instanceCount === n ? "#fff" : "#7c9bff",
                border: "1px solid #2a3060",
                borderRadius: "3px",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: 700,
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
