---
name: kinetic-video
description: Make a narrated motion-graphics video (YouTube long form or a vertical short) with the Kinetic studio kit - research, script, voice, storyboard, section-by-section Canvas motion design with sound effects, seamless joins and export. Use when the user asks to make, script, narrate, design, revise or export a video, or mentions Kinetic.
---

# Making a Kinetic video in Antigravity

This runs Kinetic's video pipeline on this computer. Everything happens through one command on Windows:

```powershell
.\kinetic-skill\bin\kinetic.cmd <command> ...     # help lists them
```

A project lives in `kinetic/projects/<id>/` under the workspace root (ids: lowercase letters and digits).

**First time in a session:** run `.\kinetic-skill\bin\kinetic.cmd setup`. It checks Node, FFmpeg and Chromium, downloads Chromium once if needed, and says whether an ElevenLabs key is set. Never ask for the ElevenLabs key in chat: tell the user to put `ELEVENLABS_API_KEY=...` in `~/.kinetic/.env` (or workspace `.env`) themselves, or use `{ "fake": true }` for a free silent test run / `{ "upload": "voiceover.m4a" }` for their own recording.

You play Kinetic's **producer**: you research, write and direct. Each section's motion design is done by a **section-designer** subagent (defined via `define_subagent` with `EnableWriteTools: true` using the instructions from `kinetic-skill/agents/section-designer.md`, substituting `.\kinetic-skill\bin\kinetic.cmd` for `kinetic`), so a long video never fills your context.

## 1. Start
`.\kinetic-skill\bin\kinetic.cmd new <id> --title "…" [--format vertical]`. Horizontal is 16:9 long form for YouTube; vertical is a 30–90 s short. Ask only if the user didn't say.

## 2. Research and plan
Read the rules first: `.\kinetic-skill\bin\kinetic.cmd rules script <id>`. Follow them exactly (research, the first reply, shaping the plan, length). Record every source in `sources.json`. Report findings and a proposed structure and length, then wait for the go-ahead. Feedback on the plan is not a go-ahead.

## 3. Script
Write `script.md` following the same rules (especially "How the narration sounds" and "The creator's own preferences"; check the draft against them before saving). Then stop for review: the user reads `script.md`. Revise until they approve. Never narrate in the same turn as writing the script.

## 4. Voice and style
Set in `project.json` (ask the user, offering defaults):
- `"voice"`: `{ "id": "…", "name": "…" }` from `kinetic voices` (needs their ElevenLabs key; their own cloned voices show as [yours]); or `{ "upload": "voiceover.m4a" }` for a recording in the project folder (the recording wins: script.md is rewritten to what was said); or `{ "fake": true }` for a free, silent test run.
- `"style"`: `{ "colors": { "background": "#0b0b0f", "text": "#f4f4f5", "accent": "#d4ff3a", "secondary"?: "…" }, "font": "<Google Font>", "vibe": "dramatic|energetic|neutral|chill", "notes"?: "…", "sound"?: "off|subtle|punchy", "music"?: "music-calm|music-corporate|music-dark|music-inspiring|music-lofi|music-news|music-tense|music-upbeat" }` (sound defaults to subtle; music is a bed under the whole video, none when left out).
Lasting creative directions go in `directions.md` (`- …`, or `- [sec03] …` for one section).

## 5. Narrate
`.\kinetic-skill\bin\kinetic.cmd narrate <id>`. This calls ElevenLabs (paid, about the script's length in credits), so say so the first time. Unchanged paragraphs are reused on later runs. It plans the sections (a ~20 s opening, then ~30–60 s each) and prints them. A vertical short is always one section (`sec01`), made in one go.

If it prints a "Check bNN" line for a vocal chop, silence that scrap with ffmpeg keeping its length (e.g. `-af "volume=0:enable='gte(t,20.6)'"`, written back to the same file), then run `narrate` again (free: every clip is reused) and re-render the affected section.

## 6. Storyboard (long form only)
Run `.\kinetic-skill\bin\kinetic.cmd rules storyboard <id>` and follow it: write the outline for every section and save it with the `storyboard` command. Keep it to yourself unless asked.

## 7. Sections
Define `section-designer` once per conversation using `kinetic-skill/agents/section-designer.md` as the system prompt (with `EnableWriteTools: true`), then invoke it with:
`Project <id>, section sec01, mode create. Notes: <anything you learned from the user>.`
(mode revise: add `Feedback: <the user's words>` and paragraph ids; mode transition: add `Edges: opening` or `Edges: both`; parallel: add `Parallel: yes`.)

- **Section 1 alone first**, so the user sees the look early. Show them the render with 2–4 sentences on the visual idea, and wait.
- **Continue**: when the user says continue, start the next sections (up to 4 subagents at once, each with `Parallel: yes`). Afterwards run `status`: every section under "Broken joins" gets a transition pass (`mode transition, Edges: opening`).
- **Feedback** on a section -> `mode revise` with the user's words. Lasting preferences also go in `directions.md`.
- Never start the next section without the user's go-ahead.

## 8. Script changes after narration
1. **Edit and stop.** Edit `script.md`, quote the changed paragraphs, and wait for explicit approval before narrating or rendering.
2. **Then update the video.** Re-run `narrate`, then `status`, and re-render or revise stale sections.

## 9. Export
When `status` says every section is rendered and joins are clean:
`.\kinetic-skill\bin\kinetic.cmd export <id>`. The final MP4 lands in the project folder.

## Mandatory Channel Media Rules (Real Material First — Never Generic Motion Graphics)
Follow `kinetic/brand.json` (`mediaRules`) on EVERY video:
1. **Real Logos Only (Zero Fake Logos):** Whenever any company or product is named, fetch its real official logo (via `prepare-image` from Wikimedia Commons, Simple Icons/CDNs, or official press pages) BEFORE designing sections. Never draw substitute/from-scratch logos in Canvas code.
2. **Frequent Real Pictures & Video Clips:** Gather real portraits, product photos, and **5–8+ short B-roll/interview/demo video clips** (extracted to 30fps JPEG sequences in `video/assets/clips/`) spread across the entire video—not just 1–2 clips.
3. **More Real Article Screenshots & Browser Shots:** Use `kinetic capture` (with `--highlight` on the exact stat/quote) on multiple cited articles, press releases, tweets, and live product/browser pages across the documentary so every act feels grounded in real journalism.
4. **Per-Section Standard:** Every section designer prompt must explicitly name the real logos, real photos, real article/browser captures, and/or real video clips to weave into that section alongside Theme A light-mode motion graphics.

## Script style
Default style preferences live in `kinetic-skill/preferences/script-style.md`. Custom channel preferences go in `kinetic/script-style.md` (this workspace) or `~/.kinetic/script-style.md` (global), overriding the default.
