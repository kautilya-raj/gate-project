---
title: Online Learning Platform
emoji: 📈
colorFrom: blue
colorTo: yellow
sdk: gradio
sdk_version: 6.9.0
app_file: app.py
pinned: false
---

# GATE Studio

Open `index.html` in a modern browser or run the existing Space app with `python app.py` and visit `http://localhost:7860`. Keep the `assets` directory beside the HTML and JavaScript files.

- On Home, select a subject with the cards or arrow keys. Scroll to move through the background film or drag the timeline to pause on a frame. Sound effects are off by default.
- Choose **Interactive demo** for a self-contained, silent 32-second binary lesson. The video pauses at 0:11 and 0:29. Choose an answer and press **Continue video**. Select a timestamp in Notes to seek.
- Use **Ctrl+K** or **Cmd+K** to find lectures by name, chapter or abbreviation. Open **Files** in the player for the original class notes and practice materials.
- Direct streams and local video files support synchronized notes, resume positions and a subject review at 75% of playback. The review question is shared across each subject. Drive embeds keep their own playback controls, so timestamps must be entered manually and quizzes are available in the Quiz tab. If a Drive link fails, **Local video** plays a copy you select without uploading it.
- Completion, personal notes and playback positions live in browser storage for the current site. Local previews and deployed sites have separate storage. Existing completion data uses the same `parakram_progress` key.
