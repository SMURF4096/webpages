const fs = require('fs');
const readline = require('readline');

async function getStep169() {
  const fileStream = fs.createReadStream('C:\\Users\\CHUTIMAN.C\\.gemini\\antigravity-ide\\brain\\281fae9a-943e-4fd8-a527-625fb4bda433\\.system_generated\\logs\\transcript_full.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const obj = JSON.parse(line);
      if (obj.step_index === 169) {
        fs.writeFileSync('kage_prompt.txt', obj.content, 'utf8');
        console.log('Saved to kage_prompt.txt, length:', obj.content.length);
        return;
      }
    } catch (e) {}
  }
}

getStep169();
