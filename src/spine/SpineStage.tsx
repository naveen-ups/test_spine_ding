import { useEffect, useRef } from "react";
import { Application, Assets } from "pixi.js";
import { Spine } from "@esotericsoftware/spine-pixi-v8";

// Track which aliases have already been registered to avoid duplicate-key warnings
const _registered = new Set<string>();

type Props = {
  /** Which skeleton to load: 'spineboy', 'coin_electric', 'jackpot_flash', 'thunder_bolt', 'thunder_ring', 'wild_storm' */
  skeleton?: string;
  /** Which version to load (default 1). For versions, use numbers 1-4. */
  version?: string | number;
  /** Which spine animation to play (must exist in the skeleton). */
  animation?: string;
  /** Scale factor inside the canvas. */
  scale?: number;
  /** Whether to apply additive blending for a glowing neon effect. */
  glow?: boolean;
};

/**
 * Renders a Spine skeleton inside a Pixi canvas.
 * Automatically centers and scales the animation to fit the container perfectly without clipping.
 */
export function SpineStage({
  skeleton = "spineboy",
  version = "pma",
  animation = "",
  scale = 0.9,
  glow = true,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let app: Application | null = null;
    let destroyed = false;
    let resizeObserver: ResizeObserver | null = null;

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
        if (app.renderer) {
          app.destroy(true);
        }
        return;
      }
      host.appendChild(app.canvas);

      // Build asset paths based on skeleton and version
      let jsonFile = "";
      let atlasFile = "";

      if (skeleton === "spineboy") {
        const versionStr = version === "pma" ? "pma" : "pro";
        jsonFile = `/assets/spine/spineboy-${versionStr}.json`;
        atlasFile = `/assets/spine/spineboy-${versionStr}.atlas`;
      } else {
        const vNum = version === "pma" ? 1 : Number(version) || 1;
        if (vNum === 1) {
          jsonFile = `/assets/spine/${skeleton}/${skeleton}.json`;
          atlasFile = `/assets/spine/${skeleton}/${skeleton}.atlas`;
        } else {
          jsonFile = `/assets/spine/${skeleton}_v${vNum}/${skeleton}_v${vNum}.json`;
          atlasFile = `/assets/spine/${skeleton}_v${vNum}/${skeleton}_v${vNum}.atlas`;
        }
      }

      const jsonAlias = `${skeleton}-${version}-data`;
      const atlasAlias = `${skeleton}-${version}-atlas`;

      try {
        // Register & load spine assets — guard against duplicate alias registration
        if (!_registered.has(jsonAlias)) {
          _registered.add(jsonAlias);
          _registered.add(atlasAlias);
          Assets.add({ alias: jsonAlias, src: jsonFile });
          Assets.add({ alias: atlasAlias, src: atlasFile });
        }
        await Assets.load([jsonAlias, atlasAlias]);

        if (destroyed) return;

        const spine = Spine.from({
          skeleton: jsonAlias,
          atlas: atlasAlias,
        });

        // Try requested animation, fall back to first available.
        const available = spine.skeleton.data.animations.map((a) => a.name);
        const anim = available.includes(animation) ? animation : available[0];
        if (anim) spine.state.setAnimation(0, anim, true);

        // Enhance rendering: apply additive blend mode for beautiful neon glow
        if (glow && skeleton !== "spineboy") {
          spine.blendMode = "add";
        }

        app.stage.addChild(spine);

        // Perfect Centering & Auto-Scaling based on local bounds to prevent clipping!
        const updateLayout = () => {
          if (!app || destroyed) return;

          // Obtain local bounds to find actual dimensions
          const bounds = spine.getLocalBounds();

          // Center the pivot to the middle of the animation bounds
          spine.pivot.set(
            bounds.x + bounds.width / 2,
            bounds.y + bounds.height / 2
          );

          // Position in the center of the viewport
          spine.x = app.screen.width / 2;
          spine.y = app.screen.height / 2;

          // Dynamic scale: scale to fit either width or height, then apply scale multiplier
          const scaleX = app.screen.width / (bounds.width || 1);
          const scaleY = app.screen.height / (bounds.height || 1);
          const fitScale = Math.min(scaleX, scaleY) * scale;
          spine.scale.set(fitScale);
        };

        // Run immediately
        updateLayout();

        // Listen for container resizes
        resizeObserver = new ResizeObserver(updateLayout);
        resizeObserver.observe(host);

      } catch (err) {
        console.error("SpineStage failed to load skeleton:", skeleton, "version:", version, err);
      }
    })();

    return () => {
      destroyed = true;
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (app) {
        if (app.renderer) {
          app.destroy(true, { children: true, texture: false });
        }
      }
    };
  }, [animation, scale, skeleton, version, glow]);

  return <div ref={hostRef} className="spine-stage" />;
}
