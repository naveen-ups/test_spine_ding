/**
 * Configuration of available Spine skeletons and their properties.
 * Includes both casino-specific assets and official Spine Runtime examples.
 */

// ── Casino-specific skeletons ──────────────────────────────────────────────
export const SPINE_ASSETS = {
  spineboy: {
    name: "Spineboy",
    versions: ["pma", "pro"],
    description: "Demo character",
    defaultAnimation: "portal",
    alternateAnimations: ["run", "walk", "jump"],
  },
  coin_electric: {
    name: "Electric Coin",
    versions: [1, 2, 3, 4],
    description: "Animated electric coin effect",
    defaultAnimation: undefined,
  },
  jackpot_flash: {
    name: "Jackpot Flash",
    versions: [1, 2, 3, 4],
    description: "Jackpot celebration animation",
    defaultAnimation: undefined,
  },
  thunder_bolt: {
    name: "Thunder Bolt",
    versions: [1, 2, 3, 4],
    description: "Lightning strike effect",
    defaultAnimation: undefined,
  },
  thunder_ring: {
    name: "Thunder Ring",
    versions: [1, 2, 3, 4],
    description: "Electrical ring animation",
    defaultAnimation: undefined,
  },
  wild_storm: {
    name: "Wild Storm",
    versions: [1, 2, 3, 4],
    description: "Storm animation effect",
    defaultAnimation: undefined,
  },
} as const;

// ── Official Spine Runtime Examples (v4.3) ─────────────────────────────────
export type SpineRuntimeExample = {
  name: string;
  jsonFile: string;
  atlasFile: string;
  defaultAnimation: string;
  animations: string[];
  description: string;
  complexity: 1 | 2 | 3;
};

export const SPINE_RUNTIME_EXAMPLES: Record<string, SpineRuntimeExample> = {
  spineboy: {
    name: "Spineboy",
    jsonFile: "spineboy-pro.json",
    atlasFile: "spineboy.atlas",
    defaultAnimation: "run",
    animations: ["aim", "death", "hoverboard", "idle", "idle-turn", "jump", "portal", "run"],
    description: "Classic Spine mascot — humanoid rigged character with IK",
    complexity: 2,
  },
  alien: {
    name: "Alien",
    jsonFile: "alien-ess.json",
    atlasFile: "alien.atlas",
    defaultAnimation: "run",
    animations: ["death", "hit", "jump", "run"],
    description: "Fast alien creature — mesh deformation & physics tails",
    complexity: 2,
  },
  dragon: {
    name: "Dragon",
    jsonFile: "dragon-ess.json",
    atlasFile: "dragon.atlas",
    defaultAnimation: "flying",
    animations: ["flying"],
    description: "Large multi-atlas dragon — 6 texture pages, heavy mesh",
    complexity: 3,
  },
  hero: {
    name: "Hero",
    jsonFile: "hero-ess.json",
    atlasFile: "hero.atlas",
    defaultAnimation: "idle",
    animations: ["attack", "crouch", "fall", "idle", "jump", "run", "walk"],
    description: "Full hero character — slots, skins & action animations",
    complexity: 2,
  },
  owl: {
    name: "Owl",
    jsonFile: "owl-pro.json",
    atlasFile: "owl.atlas",
    defaultAnimation: "idle",
    animations: ["blink", "down", "idle", "left", "right", "up"],
    description: "Procedural owl — look-at IK + path constraints",
    complexity: 1,
  },
  raptor: {
    name: "Raptor",
    jsonFile: "raptor-pro.json",
    atlasFile: "raptor.atlas",
    defaultAnimation: "walk",
    animations: ["gun-grab", "gun-holster", "jump", "roar", "walk"],
    description: "Raptor with weapon — IK chains & equipment slots",
    complexity: 2,
  },
};

// ── Path helpers ───────────────────────────────────────────────────────────
export function getSpinePath(
  skeleton: keyof typeof SPINE_ASSETS,
  version: string | number = "pma"
): { json: string; atlas: string } {
  if (skeleton === "spineboy") {
    const versionStr = version === "pma" || version === "pro" ? version : "pma";
    return {
      json: `/assets/spine/spineboy-${versionStr}.json`,
      atlas: `/assets/spine/spineboy-${versionStr}.atlas`,
    };
  } else {
    const vNum = version === "pma" ? 1 : Number(version) || 1;
    if (vNum === 1) {
      return {
        json: `/assets/spine/${skeleton}/${skeleton}.json`,
        atlas: `/assets/spine/${skeleton}/${skeleton}.atlas`,
      };
    } else {
      return {
        json: `/assets/spine/${skeleton}_v${vNum}/${skeleton}_v${vNum}.json`,
        atlas: `/assets/spine/${skeleton}_v${vNum}/${skeleton}_v${vNum}.atlas`,
      };
    }
  }
}

export function getRuntimeExamplePath(exampleId: string): { json: string; atlas: string } {
  const ex = SPINE_RUNTIME_EXAMPLES[exampleId];
  const base = `/assets/spine/examples/${exampleId}`;
  return {
    json: `${base}/${ex.jsonFile}`,
    atlas: `${base}/${ex.atlasFile}`,
  };
}
