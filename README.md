# Callout display

Listens to your microphone and shows callouts big and clear, so you don't have to type them into game chat.

Live: https://pyledriver.github.io/callout/

## How to use

Click **Start listening** and allow the microphone. The button changes to **Stop listening**, which releases the mic.

Say "callout" followed by one of: one, two, three, four, five, six, boss, wall, spawn.

- "Callout one four" shows `1 4`
- "Callout boss" shows `Boss`
- "Callout clear" clears the display and history (the Clear button does the same)

If you pause after "callout", the next phrase within a few seconds still counts.
The "Heard:" line under the display shows what was recognised, which helps with tuning.

## How it works

Speech recognition runs entirely in your browser using Vosk (WebAssembly) with a restricted vocabulary,
which keeps it accurate and fast. Audio never leaves your machine. "Callout" is recognised as the two
words "call out" by the small English model.

## Run locally

Requires Node 18 or newer. There are no dependencies to install.

    npm run setup     # downloads the speech model once into public/model.tar.gz
    npm start         # then open http://localhost:3000

In VS Code, press F5 to run it and open Chrome (see .vscode/launch.json).

If `npm run setup` fails, download vosk-model-small-en-us-0.15.zip from
https://alphacephei.com/vosk/models, then:

    tar -xf vosk-model-small-en-us-0.15.zip
    tar -czf public/model.tar.gz vosk-model-small-en-us-0.15

(`tar` is built into Windows 10/11.)

## Deploy to GitHub Pages

1. Commit everything, including `public/model.tar.gz` (~40 MB) and `public/vendor/vosk.js`.
2. In the repo, go to Settings > Pages and set **Source to GitHub Actions**.
   If it is left on "Deploy from a branch", the site will show this README instead of the app.
3. Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the `public/` folder.

Pages serves over HTTPS, which browsers require for microphone access. The model file is too large
for Cloudflare Pages (25 MiB per file limit),