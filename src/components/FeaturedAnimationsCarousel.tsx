import { useState, useEffect } from "react";
import { SpineStage } from "../spine/SpineStage";

/**
 * Showcase for the latest v4 spine animations with carousel rotation
 */
export function FeaturedAnimationsCarousel() {
  const [current, setCurrent] = useState(0);

  const animations = [
    { skeleton: "jackpot_flash", version: 4, title: "JACKPOT FLASH V4", description: "Ultimate Flash Effect" },
    { skeleton: "thunder_bolt", version: 4, title: "THUNDER BOLT V4", description: "Extreme Lightning" },
    { skeleton: "thunder_ring", version: 4, title: "THUNDER RING V4", description: "Electrical Power" },
    { skeleton: "wild_storm", version: 4, title: "WILD STORM V4", description: "Storm Fury" },
    { skeleton: "coin_electric", version: 4, title: "COIN ELECTRIC V4", description: "Ultimate Coin" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % animations.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [animations.length]);

  const anim = animations[current];

  return (
    <div className="featured-animations-carousel">
      <div className="carousel-display">
        <SpineStage skeleton={anim.skeleton} version={anim.version} scale={0.35} />
        <div className="carousel-info">
          <h2 className="carousel-title">{anim.title}</h2>
          <p className="carousel-desc">{anim.description}</p>
        </div>
      </div>

      <div className="carousel-controls">
        {animations.map((_, idx) => (
          <button
            key={idx}
            className={`carousel-dot ${idx === current ? "active" : ""}`}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to animation ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
