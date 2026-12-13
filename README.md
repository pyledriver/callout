# Callout display

Listens to your mic (offline, in the browser) and shows callouts big and clear.

## Run locally (no npm install needed)

    npm run setup     # downloads the speech model once into public/model.tar.gz
    npm start         # then open http://localhost:3000 and click Start listening

In VS Code, F5 runs it and opens Chrome (see .vscode/launch.json).

Say "callout one four", "callout boss", "callout wall", "callout spawn",
or "callout clear". Words: one to six, boss, wall, spawn, clear.

## Deploy to GitHub Pages
1. Commit everything, including public/model.tar.gz (~40 MB) and public/vendor/vosk.js.
2. Repo Settings > Pages > Source: GitHub Actions.
3. Push to main. The workflow publishes the public/ folder.
The site is served over HTTPS, which browsers require for microphone access.

## If `npm run setup` fails
Get vosk-model-small-en-us-0.15.zip from https://alphacephei.com/vosk/models, then:

    tar -xf vosk-model-small-en-us-0.15.zip
    tar -czf public/model.tar.gz vosk-model-small-en-us-0.15

(`tar` is built into Windows 10/11.)

## Notes
- Keep the browser tab visible; background tabs can throttle audio.
- Add words: edit the WORDS map in public/index.html. Words must exist in the Vosk model vocabulary.
