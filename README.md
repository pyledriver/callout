# Callout display

Listens to your mic (offline, in the browser) and shows callouts big and clear.

    npm install
    npm run setup     # downloads the speech model once
    npm start         # then open http://localhost:3000 and click Start listening

Say "callout one four", "callout boss", "callout wall", "callout spawn",
or "callout clear". Words: one to six, boss, wall, spawn, clear.

## If `npm run setup` fails
Get vosk-model-small-en-us-0.15.zip from https://alphacephei.com/vosk/models, then:

    tar -xf vosk-model-small-en-us-0.15.zip
    tar -czf public/model.tar.gz vosk-model-small-en-us-0.15

(`tar` is built into Windows 10/11.)

## Notes
- Keep the browser tab visible (a second monitor or snapped window); background tabs can throttle audio.
- The mic permission prompt appears once; localhost counts as secure, so no HTTPS needed.
- Add words: edit the WORDS map in public/index.html. Words must exist in the Vosk model vocabulary.
