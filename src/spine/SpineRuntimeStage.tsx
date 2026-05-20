import { useEffect, useRef, useState } from "react";
import { Application, Assets } from "pixi.js";
import { Spine } from "@esotericsoftware/spine-pixi-v8";
import { getRuntimeExamplePath, SPINE_RUNTIME_EXAMPLES } from "./animationConfig";

const _registered = new Set<string>();

type LoadState = "idle" | "loading" | "ready" | "error";

type Props = {
  exampleId: string;
  animation?: string;
  scale?: number;
  instanceCount?: number;
  /** Called when the skeleton finishes loading, with elapsed ms */
  onLoaded?: (ms: number) => void;
  onError?: (err: unknown) => void;
};

/**
 * Renders an official Spine Runtime example skeleton.
 * Reports load time via onLoaded callback.
 */
export function SpineRuntimeStage({
  exampleId,
  animation,
  scale = 0.85,
  instanceCount = 1,
  onLoaded,
  onError,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [loadState, setLoadState] = useState<LoadState>("idle");

  useEffect(() => {
    let app: Application | null = null;
    let destroyed = false;
    let resizeObserver: ResizeObserver | null = null;

    setLoadState("loading");
    const t0 = performance.now();

    (async () => {
      const host = hostRef.current;
      if (!host) return;

      app = new Application();
      await app.init({
        resizeTo: host,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: window.devicePixelRatio || 1,
      });

      if (destroyed) {
        app.destroy(true);
        return;
      }

      host.appendChild(app.canvas);

      const { json, atlas } = getRuntimeExamplePath(exampleId);
      const jsonAlias  = `rt-${exampleId}-json`;
      const atlasAlias = `rt-${exampleId}-atlas`;

      try {
        if (!_registered.has(jsonAlias)) {
          _registered.add(jsonAlias);
          _registered.add(atlasAlias);
          Assets.add({ alias: jsonAlias,  src: json  });
          Assets.add({ alias: atlasAlias, src: atlas });
        }
        await Assets.load([jsonAlias, atlasAlias]);

        if (destroyed) return;

        const spines: Spine[] = [];
        
        for (let i = 0; i < instanceCount; i++) {
          const spine = Spine.from({ skeleton: jsonAlias, atlas: atlasAlias });

          // Pick animation
          const available = spine.skeleton.data.animations.map((a) => a.name);
          const exCfg = SPINE_RUNTIME_EXAMPLES[exampleId];
          const anim = animation && available.includes(animation)
            ? animation
            : available.includes(exCfg?.defaultAnimation)
              ? exCfg.defaultAnimation
              : available[0];

          if (anim) spine.state.setAnimation(0, anim, true);

          app.stage.addChild(spine);
          spines.push(spine);
        }

        const updateLayout = () => {
          if (!app || destroyed) return;
          const cols = instanceCount > 1 ? 2 : 1;
          const rows = Math.ceil(instanceCount / 2);
          const cellW = app.screen.width / cols;
          const cellH = app.screen.height / rows;

          spines.forEach((spine, i) => {
            const bounds = spine.getLocalBounds();
            spine.pivot.set(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
            
            const col = i % cols;
            const row = Math.floor(i / cols);
            
            spine.x = col * cellW + cellW / 2;
            spine.y = row * cellH + cellH / 2;
            
            const scaleX = cellW / (bounds.width || 1);
            const scaleY = cellH / (bounds.height || 1);
            const fitScale = Math.min(scaleX, scaleY) * scale * 0.9;
            spine.scale.set(fitScale);
          });
        };

        updateLayout();
        resizeObserver = new ResizeObserver(updateLayout);
        resizeObserver.observe(host);

        const elapsed = performance.now() - t0;
        setLoadState("ready");
        onLoaded?.(elapsed);

      } catch (err) {
        console.error("SpineRuntimeStage error:", exampleId, err);
        setLoadState("error");
        onError?.(err);
      }
    })();

    return () => {
      destroyed = true;
      resizeObserver?.disconnect();
      if (app?.renderer) app.destroy(true, { children: true, texture: false });
    };
  }, [exampleId, animation, scale, instanceCount]);

  return (
    <div ref={hostRef} className="spine-stage" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      {loadState === "loading" && (
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          color: "#aaa", fontSize: "11px", pointerEvents: "none",
        }}>
          Loading…
        </div>
      )}
      {loadState === "error" && (
        <div style={{
          position: "absolute", inset: 0, display: "flex",
          alignItems: "center", justifyContent: "center",
          color: "#f66", fontSize: "11px", pointerEvents: "none",
        }}>
          ✗ Error
        </div>
      )}
    </div>
  );
}
