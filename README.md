# ASHA Saathi

A voice-first companion for ASHA workers (India's community health volunteers) that cuts the repeated paperwork around pregnancy and newborn home visits. Built with Next.js for the Build for Bharat hackathon.

This is a prototype. All names and records are fictional, and nothing is sent to any government system.

## What it does

- **Speak with Saathi:** registers a mother or a baby by conversation. Saathi asks one question at a time, repeats the answer and asks "Is that right?". The ASHA says yes to save or no to say it again, and can go back, pause, start again or skip.
- **Guided home visit and readings:** the same conversation for a visit. For a mother: blood pressure, weight, haemoglobin, blood sugar, then the checklist and danger signs. For a baby: weight, temperature, feeding, cord, eyes and cry. The latest readings show on each profile.
- **Reminders read aloud:** today's and overdue tasks are spoken in Hindi, Kannada or English, with the card being read highlighted.
- **Counselling suggestions:** each profile lists short videos or audio clips to play for the family, matched to the record, with the reason shown (placeholder titles; no media included).
- **Learn:** short lessons for the ASHA herself (placeholder titles).
- **Medicine kit:** stock of ORS, iron tablets and other kit items. "Gave 30 iron tablets to Kamla Devi" lowers the count and records who received it.
- **Timelines:** pregnancy progress with the four check-up windows, and the newborn home-visit days (3, 7, 14, 21, 28, 42, plus day 1 for home births).

## Run it

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # writes a static site to ./out
npm run preview    # serves ./out locally
```

## Deploy

- **Vercel:** import the repository; no settings needed.
- **GitHub Pages:** the workflow in `.github/workflows/pages.yml` builds and publishes on every push to `main`. In the repository, open Settings, then Pages, and set Source to "GitHub Actions". The site appears at `https://<user>.github.io/<repo>/`.

## Project structure

```
app/
  layout.jsx          Page metadata, fonts, global styles
  page.jsx            The single route
  globals.css         Design system: colours, type, components
components/
  SaathiApp.jsx       The phone-shaped shell; loads the app in the browser
lib/saathi/
  index.js            Entry point; loads every module in order
  strings.js          Interface text in English, Hindi and Kannada
  config.js           Visit fields, checklists and sample notes, tagged by source
  state.js            Shared state, action registry, text helpers
  dom.js              References to the page shell
  dates.js            Date helpers, estimated delivery date, visit-day arithmetic
  values.js           Values of the visit being recorded
  data.js             Fictional registry, schedules, reminders
  icons.js            Icons and illustrations
  shell.js            Navigation and the render loop
  home.js             Login, home and list screens
  forms.js            Registration forms
  profile.js          Profile and saved-visit screens
  reminders.js        Reminders screen
  visit.js            Recording a visit: speak, read back, fill gaps, review, save
  actions.js          Tap handlers for the core screens
  questions.js        The questions Saathi asks aloud
  voice.js            Speech in and out
  answers.js          Understanding spoken numbers, dates, blood pressure, yes and no
  conversation.js     Question, answer, confirm
  tasks.js            Today's tasks read aloud
  counselling.js      Counselling suggestions
  learning.js         Lessons for the ASHA
  stock.js            Medicine kit
  parser.js           Built-in rule-based reader for visit notes (demo mode)
  extract.js          Visit note to structured fields
  boot.js             Wires events and starts the app
```

### How the pieces fit

React renders the shell once (`components/SaathiApp.jsx`). The screens inside it are drawn by the modules in `lib/saathi`, which build each screen as HTML and respond to taps through one action registry. They are loaded in the browser only, because they use the microphone, speech synthesis and the page itself. Every value that reaches the page is escaped first.

## Browser support and voices

Voice input and spoken output use the browser's Web Speech API, so the accent depends on the voices the browser offers. The app picks a native voice for each language (hi-IN, kn-IN, en-IN) and shows which one it found on the first screen, with a "Test the voice" button.

- **Microsoft Edge (recommended for demos):** has natural Hindi, Kannada and Indian English voices built in.
- **Chrome on Android:** uses the phone's Google voices, which usually include all three.
- **Chrome on a laptop:** has a Hindi voice, but often no Kannada or Indian English voice unless the operating system provides one.
- Serve over HTTPS (or localhost) so the microphone permission is remembered.
- Without a microphone, every voice step has a typed fallback and sample notes.

## Demo mode

Free-form visit notes are read by a built-in rule-based parser tuned to the sample notes, and the app shows a "Demo mode" label. No API key is stored in the code. Connecting a live model needs a small server-side route.

## Safety boundaries

- No diagnosis, risk score, treatment advice or referral decision.
- Readings are recorded, never judged against thresholds.
- If a danger sign is reported, the app shows one fixed reminder to inform the ANM.
- The ASHA supplies items from her kit; the app records what was given and does not prescribe.
- Text only is kept, in memory, for the session. No audio, location or supervisor view.
- The checklist must be verified with an ANM before any field use.

## Sources for the checklist and schedules

MoHFW Mother and Child Protection card (2018), MoHFW ASHA job aid for home visits, NHM ASHA incentive schedule (2025), NHM Guidelines for Community Processes (drug kit), and the MoHFW antenatal check-up schedule.
