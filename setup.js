// Downloads the small English Vosk model (~40 MB, packed as tar.gz for vosk-browser).
const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');

const URL_ = 'https://ccoreilly.github.io/vosk-browser/models/vosk-model-small-en-us-0.15.tar.gz';
const OUT = path.join(__dirname, 'public', 'model.tar.gz');

(async () => {
  if (fs.existsSync(OUT)) return console.log('model.tar.gz already present.');
  console.log('Downloading speech model...');
  const res = await fetch(URL_);
  if (!res.ok) {
    console.error(`Download failed (${res.status}). See README for the manual steps.`);
    process.exit(1);
  }
  await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(OUT));
  console.log('Saved public/model.tar.gz');
})();
