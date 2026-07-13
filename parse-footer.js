const fs = require('fs');
const content = fs.readFileSync('flickering-footer-raw.txt', 'utf8');
const lines = content.split('\n');

let startIndex = -1;
let endIndex = -1;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('"use client";') && startIndex === -1) {
    startIndex = i;
  }
  if (startIndex !== -1 && i > startIndex && lines[i].trim().startsWith('```')) {
    endIndex = i;
    break;
  }
}

if (endIndex === -1) endIndex = lines.length;

if (startIndex !== -1) {
  const componentContent = lines.slice(startIndex, endIndex).join('\n');
  fs.writeFileSync('src/components/ui/flickering-footer.tsx', componentContent);
  console.log('Successfully wrote flickering-footer.tsx, length: ' + componentContent.length);
} else {
  console.log('Could not find start of component');
}
