# SpeakReady

**Learn English for interviews and the workplace — one confident sentence at a time.**

SpeakReady is a lightweight, mobile-first English learning web app built for Tamil speakers who want to prepare for interviews and everyday conversation. It runs entirely in the browser with plain HTML, CSS and JavaScript — no frameworks, no backend, no accounts, no paid APIs.

## Features

- **Premium dashboard** with XP, daily streak, daily goal, levels and achievements
- **Five-stage lesson cycle** — Learn → Understand → Practice → Voice → Review
  - explanations after every answer, unlimited retries, gradual hints
  - Tamil support for explanations and corrections
- **30-day interview + conversation plan**
  - 4 weeks: foundation, interview core, behavioural/STAR, real calls and mock interviews
  - 4 daily tasks per day, +20 XP per completed day
  - Tamil tips, model answers, example audio and vocabulary
- **Voice practice** with browser SpeechSynthesis + SpeechRecognition
  - typed fallback when speech input is unavailable
  - checks structure, words, missing information and grammar only — never claims pronunciation or fluency scoring
- **Practice gym** — a real 5-question daily drill (+10 XP once per day)
- **Mistake notebook** — open/learned filters, resolve and reopen
- **Progress dashboard**, editable profile, estimated score (clearly labelled as an estimate)
- **LocalStorage persistence** — progress stays in the browser, no sign-up

## Tech

- HTML5, CSS3, vanilla JavaScript
- Browser Speech APIs
- LocalStorage (`speakready.v1`)
- No build step, no dependencies

## Run locally

```powershell
cd SpeakReady
python -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>.

You can also open `index.html` directly in Edge/Chrome, but serving over localhost gives the most reliable microphone permission behaviour.

## Project structure

```
index.html   app shell
style.css    design system and responsive layout
script.js    state, router, lesson engine, 30-day plan, speech, UI
```

## Current scope

Sprint 1 includes one fully playable lesson (Module 1, Lesson 1 — *How to build simple English sentences*) and the complete 30-day plan. The remaining modules, interview simulator and corporate simulator are mapped in the learning path and planned for later sprints.

## Deploy

The app is a static site. On Vercel, import the repository and keep the default settings (Framework preset: **Other**, no build command, output directory: root).

---

Built with care for Manoharan. Vanakkam and keep speaking. 🙌
