const fs = require('fs');
const readline = require('readline');
const path = 'C:\\Users\\USER\\.gemini\\antigravity-ide\\brain\\6309e8c7-a490-43dc-95be-fcfbdb5d2007\\.system_generated\\logs\\transcript_full.jsonl';
const outPath = 'C:\\Users\\USER\\.gemini\\antigravity-ide\\scratch\\studio-harmony\\flickering-footer-raw.txt';

async function processLineByLine() {
  const fileStream = fs.createReadStream(path);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let lastUserInput = '';
  for await (const line of rl) {
    if (line.includes('"type":"USER_INPUT"')) {
      lastUserInput = line;
    }
  }
  
  if (lastUserInput) {
    const data = JSON.parse(lastUserInput);
    fs.writeFileSync(outPath, data.content);
    console.log('Successfully wrote the last user input to ' + outPath);
  } else {
    console.log('No user input found');
  }
}

processLineByLine();
