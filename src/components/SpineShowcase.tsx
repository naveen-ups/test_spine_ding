import { SpineStage } from "../spine/SpineStage";

/**
 * Showcase component demonstrating all available Spine animations.
 * Use as a reference for integrating animations throughout the app.
 */
export function SpineShowcase() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", padding: "20px" }}>
      {/* Spineboy variations */}
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Spineboy (PMA)</h3>
        <SpineStage skeleton="spineboy" version="pma" animation="portal" scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Spineboy (Pro)</h3>
        <SpineStage skeleton="spineboy" version="pro" scale={0.3} />
      </div>

      {/* Coin Electric */}
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Coin Electric V1</h3>
        <SpineStage skeleton="coin_electric" version={1} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Coin Electric V2</h3>
        <SpineStage skeleton="coin_electric" version={2} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Coin Electric V3</h3>
        <SpineStage skeleton="coin_electric" version={3} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Coin Electric V4</h3>
        <SpineStage skeleton="coin_electric" version={4} scale={0.3} />
      </div>

      {/* Jackpot Flash */}
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Jackpot Flash V1</h3>
        <SpineStage skeleton="jackpot_flash" version={1} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Jackpot Flash V2</h3>
        <SpineStage skeleton="jackpot_flash" version={2} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Jackpot Flash V3</h3>
        <SpineStage skeleton="jackpot_flash" version={3} scale={0.3} />
      </div>

      {/* Thunder Bolt */}
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Thunder Bolt V1</h3>
        <SpineStage skeleton="thunder_bolt" version={1} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Thunder Bolt V2</h3>
        <SpineStage skeleton="thunder_bolt" version={2} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Thunder Bolt V3</h3>
        <SpineStage skeleton="thunder_bolt" version={3} scale={0.3} />
      </div>

      {/* Thunder Ring */}
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Thunder Ring V1</h3>
        <SpineStage skeleton="thunder_ring" version={1} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Thunder Ring V2</h3>
        <SpineStage skeleton="thunder_ring" version={2} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Thunder Ring V3</h3>
        <SpineStage skeleton="thunder_ring" version={3} scale={0.3} />
      </div>

      {/* Wild Storm */}
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Wild Storm V1</h3>
        <SpineStage skeleton="wild_storm" version={1} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Wild Storm V2</h3>
        <SpineStage skeleton="wild_storm" version={2} scale={0.3} />
      </div>
      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <h3>Wild Storm V3</h3>
        <SpineStage skeleton="wild_storm" version={3} scale={0.3} />
      </div>
    </div>
  );
}
