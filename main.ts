// Lock the Character, Lock the Look
// make.fun entry: one reusable AI video formula, 1,000 characters
// or fewer, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Revised twice for the gate: the first draft ran 1,474
// characters, the second 1,216. What survives is defaults and
// checkable rules only — reference sheet and identity anchors,
// the shot template, continuity, voice, finish, and fixes —
// all six parts the brief asks for, inside 1,000 characters.
const formula = [
  "LOCK-LOOK per shot; edit [slots] only.",
  "1 REF SHEET: front/side/back+6 expr+4 poses=CHAR_ref.png. Anchors: face[round,freckles,gap tooth] hair[teal bob,clip L] outfit[mustard hoodie,red sneakers] palette[#F2B705/#0E7C7B] body[3.5 heads]. Pose/scene new, identity never.",
  "2 SHOT '[CHAR][action] in [place]; camera[35mm,eye-level,slow push] light[soft window L] style[flat 2D,thick outline] 16:9,5s. Negative: extra fingers,new outfit,morphing face.'",
  "3 CONTINUITY same seed+CHAR_ref always; LoRA/adapter 0.8 if avail; next first frame=prev last frame; wardrobe/props/bg fixed; retry 1 variable.",
  "4 VOICE one profile[warm alto,150wpm,smile], fixed TTS/clone settings; dialogue first, animate to audio; verify M/B/P closures; ambience-24dB,music-18dB ducked,SFX on action.",
  "5 FINISH 720p>upscale2x>interpolate24fps>deflicker; inpaint hands/face; export H.264 CRF16,AAC192k,-14LUFS.",
  "FIX drift:ref up,motion down. Outfit swap:restate anchors. Flicker:same seed,shorter shots. Lips:re-time,fewer words.",
].join("\n");

function main(): void {
  if (formula.length < 1 || formula.length > 999) {
    throw new Error(`formula is ${formula.length} characters; the gate is 1-1000 with newline`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, formula + "\n", "utf8");
  console.log(formula);
  console.log(`(${formula.length} characters)`);
}

main();
