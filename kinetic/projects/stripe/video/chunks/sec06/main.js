// Section 6 (3:04–3:54): The Collison Installation & Stripe's Startup Distribution Advantage
import { wordStart } from "/shared/ease.js";
import { drawPaperCanvas } from "/shared/ui.js";
import { renderScene1, renderScene2, renderScene3, renderScene4 } from "./scenes.js";

function computeTiming(env) {
  return {
    tPatrick: wordStart(env, "b07", "Patrick", 4.42),
    tPromised: wordStart(env, "b07", "promised", 7.00),
    tLaptop: wordStart(env, "b07", "laptop", 10.32),
    tTerminal: wordStart(env, "b07", "opened", 11.49),
    tInstalled: wordStart(env, "b07", "installed", 12.94),
    tHandBack: wordStart(env, "b07", "handing", 14.95),
    tPaulGraham: wordStart(env, "b07", "Paul", 17.41) - 1.25, // 16.16s ("Y Combinator co-founder Paul Graham")
    tCollisonTerm: wordStart(env, "b07", "Collison", 19.28),
    tManual: wordStart(env, "b07", "manual", 21.14) - 0.35,
    tFixBugs: wordStart(env, "b07", "fix", 23.13),
    tLockIn: wordStart(env, "b07", "lock", 25.13),
    tFocusing: wordStart(env, "b08", "Focusing", 29.11),
    tLegacy: wordStart(env, "b08", "Legacy", 33.67),
    tRetail: wordStart(env, "b08", "retail", 36.36),
    tIgnored: wordStart(env, "b08", "ignored", 37.38),
    tOpposite: wordStart(env, "b08", "Stripe", 41.09, 25),
    tTutorials: wordStart(env, "b08", "coding", 44.81),
    tHackathons: wordStart(env, "b08", "hackathons", 45.92),
    tAccelerators: wordStart(env, "b08", "accelerators", 46.91),
    tNewCompanies: wordStart(env, "b08", "new", 48.01),
  };
}

const assets = {
  pgArticle: null,
};

export default {
  async setup(env) {
    assets.pgArticle = await env.loadImage("/assets/article-paulgraham-com-eac3af.png");
  },

  render(ctx, t, env) {
    const w = env.width;
    const h = env.height;
    const timing = computeTiming(env);

    // Continuous subtle parallax drift on the alabaster paper dot grid
    drawPaperCanvas(ctx, w, h, {
      ox: -t * 7,
      oy: -t * 3.5,
      spacing: 48,
      showCrosshairs: true,
    });

    // Scene 1: Top-down aluminum laptop & Collison Installation (0.00s – 21.3s overlap for smooth handoff)
    if (t < timing.tManual + 0.6) {
      renderScene1(ctx, t, env, w, h, timing);
    }

    // Scene 2: Paul Graham real essay highlight -> Debug console -> 36+ YC startups lock-in
    if (t >= timing.tPaulGraham - 0.2 && t < timing.tFocusing + 0.5) {
      renderScene2(ctx, t, env, w, h, timing, assets);
    }

    // Scene 3: Legacy processors chasing giant retail chains vs. Stripe tiny startups
    if (t >= timing.tFocusing - 0.2 && t < timing.tOpposite + 0.85) {
      renderScene3(ctx, t, env, w, h, timing);
    }

    // Scene 4: Stripe seeds tutorials, hackathons, accelerators -> bottom-edge glowing startup nodes for sec07
    if (t >= timing.tOpposite - 0.15) {
      renderScene4(ctx, t, env, w, h, timing);
    }
  },

  sounds(env) {
    const tm = computeTiming(env);
    return [
      { at: 0.15, sound: "whoosh-soft", volume: 0.42, duration: 0.54 },
      { at: tm.tPatrick, sound: "pop-soft", volume: 0.48 },
      { at: tm.tPromised, sound: "notification", volume: 0.42 },
      { at: tm.tLaptop - 0.45, sound: "swipe-ui", volume: 0.55, duration: 0.35 },
      { at: tm.tTerminal, sound: "typing", volume: 0.45, duration: Math.max(0.8, tm.tInstalled - tm.tTerminal + 0.2) },
      { at: tm.tInstalled + 0.45, sound: "beep-confirm", volume: 0.54 },
      { at: tm.tHandBack, sound: "whoosh-air", volume: 0.45, duration: 0.46 },
      { at: tm.tPaulGraham, sound: "paper", volume: 0.52, duration: 0.55 },
      { at: tm.tCollisonTerm - 0.04, sound: "shimmer", volume: 0.50, duration: 0.82 },
      { at: tm.tManual, sound: "whoosh-soft", volume: 0.44, duration: 0.54 },
      { at: tm.tFixBugs + 0.15, sound: "tick", volume: 0.50 },
      { at: tm.tFixBugs + 0.60, sound: "tick", volume: 0.52 },
      { at: tm.tFixBugs + 1.08, sound: "success", volume: 0.55 },
      { at: tm.tLockIn + 0.15, sound: "marimba-pop", volume: 0.48 },
      { at: tm.tFocusing, sound: "whoosh-soft", volume: 0.45, duration: 0.54 },
      { at: tm.tLegacy + 0.45, sound: "thud", volume: 0.48 },
      { at: tm.tIgnored + 0.18, sound: "blip-down", volume: 0.48 },
      { at: tm.tOpposite, sound: "whoosh-synth", volume: 0.52, duration: 0.72 },
      { at: tm.tTutorials, sound: "pop", volume: 0.50 },
      { at: tm.tHackathons, sound: "pop-soft", volume: 0.55 },
      { at: tm.tAccelerators, sound: "pop", volume: 0.52 },
      { at: tm.tNewCompanies + 0.15, sound: "rise-short", volume: 0.44, duration: 1.25 },
    ];
  },
};
