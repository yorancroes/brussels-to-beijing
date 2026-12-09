# From Brussels to Beijing

An interactive website that prepares Belgian employees to work in China, built for the Intercultural Communication course.

**Flow:** Home → Culture Map (Erin Meyer's 8 scales, guess then reveal) → 5 video scenarios (intro video → choose A/B → outcome video → feedback) → 8-question quiz → results and tips. There is also a video archive page.

## Editing text

**All text is in `content.js`.** Open it, change a sentence, save, refresh. No other file needs touching.

- `site`: title, tagline, intro, team names
- `facts`, `keyConcepts`: home page blocks
- `scales`: the 8 Culture Map scales (`belgium` / `china` = position from 0 to 100)
- `scenarios`: situation, both choices, outcomes, feedback. `correct` says which choice is right.
- `quiz`: questions. `answer` is the index of the right option (0, 1 or 2). Every option has its own feedback line `f`.
- `tips`: shown on the results page

## Replacing the videos

The videos in `videos/` are **draft cuts of the raw takes** (they still show the clapperboard and use camera audio). When the final edits are ready:

1. Export from Premiere as H.264 MP4, 1280×720 (or 1920×1080), aim for under 10 MB per clip.
2. Give them the same names (`s1-intro.mp4`, `s1-a.mp4`, `s1-b.mp4`, … `s5-b.mp4`) and drop them in `videos/`.
   Choice `a` is the first option in `content.js` (the wrong one in our script) and `b` is the second.
3. Scenario 5's outcomes are `null` right now, so the site shows the text instead. Add `s5-a.mp4` / `s5-b.mp4` and set
   `video: "videos/s5-a.mp4"` in `content.js`.

To compress a video yourself (optional):

```bash
ffmpeg -i input.mp4 -vf scale=-2:720 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 128k -movflags +faststart s1-intro.mp4
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Hosting

Live at https://yorancroes.github.io/brussels-to-beijing/ (free GitHub Pages hosting): every push to `main` updates the live site within a minute.
