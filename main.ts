import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = `FORMULA: AI ANIMATION VIDEO
TEMPLATE: [CHAR] in [SETTING], [ACTION], [MOOD], Pixar-style 3D, 9:16, 24fps, slow push-in, seed 4242, ref milo.png.
CHAR LOCK: Milo — small orange tabby, big green eyes, blue knitted scarf. Same sheet + seed 4242 + ref image (weight 0.8) in every scene.
WORKFLOW: 1 sheet+ref 2 scene prompt 3 gen 5s clip 4 check vs ref (scarf, eyes) 5 regen if drift 6 upscale 1080p 7 edit.
TOOLS: Midjourney v6.1 (stills); Runway Gen-4 img2video, motion 5; ElevenLabs voice clone v1; CapCut.
SOUND: rain loop -18dB; piano 60bpm; Milo's warm meow = ElevenLabs clone v1, same voice every scene.
S1: Milo walks alone in gentle rain, lantern unlit, grey light.
S2: lantern glows warm gold, rain turns to sparkles.
S3: Milo shares light with friends under one big umbrella.
CARRY: last frame of scene n = first frame of n+1; same seed, ref, voice, style in every scene.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
fs.mkdirSync(outDir, { recursive: true });
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 1000) {
  throw new Error(`gate check failed: entry is ${trimmed.length} chars`);
}
const text = trimmed + "\n";
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${trimmed.length} chars) to ${outDir}`);
