import { SpineStage } from "../spine/SpineStage";

/**
 * Grid showcase of all v4 spine animations
 * This showcases the remaining 5 premium animations
 */
export function PremiumAnimationsGrid() {
  const premiumAnimations = [
    { skeleton: "coin_electric", version: 4, title: "COIN ELECTRIC V4", emoji: "💎" },
    { skeleton: "jackpot_flash", version: 4, title: "JACKPOT FLASH V4", emoji: "💥" },
    { skeleton: "thunder_bolt", version: 4, title: "THUNDER BOLT V4", emoji: "⚡" },
    { skeleton: "thunder_ring", version: 4, title: "THUNDER RING V4", emoji: "🌪️" },
    { skeleton: "wild_storm", version: 4, title: "WILD STORM V4", emoji: "🌪️" },
  ];

  return (
    <div className="premium-animations-grid">
      <h2 className="grid-title">PREMIUM ANIMATIONS V4</h2>
      <div className="grid-container">
        {premiumAnimations.map((anim) => (
          <div key={anim.title} className="premium-card">
            <div className="premium-backdrop">
              <SpineStage skeleton={anim.skeleton} version={anim.version} scale={0.28} />
            </div>
            <div className="premium-info">
              <span className="premium-emoji">{anim.emoji}</span>
              <h3 className="premium-title">{anim.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
