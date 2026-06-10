const fs = require('fs');
const files = fs.readdirSync('./data').filter(f => f.endsWith('.json'));
for (const f of files) {
  try {
    const content = fs.readFileSync(`./data/${f}`, 'utf-8');
    JSON.parse(content);
  } catch (e) {
    console.error(`Error in ${f}:`, e.message);
  }
}
console.log('Checked all JSON files');
