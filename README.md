# Best AI Video Formula for Animation

[![u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/P0hyujs/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard)

[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/P0hyujs/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard)

The best AI video formula for animation — prompt template, workflow, tool
chain, settings, character/sound/quality locks — applied to Milo the Orange
Cat, 3 scenes. Built for the
[make.fun Best AI Video Formula bounty](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804).

> FORMULA: AI ANIMATION VIDEO
> TEMPLATE: [CHAR] in [SETTING], [ACTION], [MOOD], Pixar-style 3D, 9:16, 24fps, slow push-in, seed 4242, ref milo.png.
> CHAR LOCK: Milo — small orange tabby, big green eyes, blue knitted scarf. Same sheet + seed 4242 + ref image (weight 0.8) in every scene.
> WORKFLOW: 1 sheet+ref 2 scene prompt 3 gen 5s clip 4 check vs ref (scarf, eyes) 5 regen if drift 6 upscale 1080p 7 edit.
> TOOLS: Midjourney v6.1 (stills); Runway Gen-4 img2video, motion 5; ElevenLabs voice clone v1; CapCut.
> SOUND: rain loop -18dB; piano 60bpm; Milo's warm meow = ElevenLabs clone v1, same voice every scene.
> S1: Milo walks alone in gentle rain, lantern unlit, grey light.
> S2: lantern glows warm gold, rain turns to sparkles.
> S3: Milo shares light with friends under one big umbrella.
> CARRY: last frame of scene n = first frame of n+1; same seed, ref, voice, style in every scene.

## Run

```
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default: ./out)
```

## License

MIT — see [LICENSE](LICENSE).
