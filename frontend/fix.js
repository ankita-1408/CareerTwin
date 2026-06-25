const fs = require('fs');
const path = require('path');
const dir = 'src/components/mentor';

fs.readdirSync(dir).filter(f => f.endsWith('.tsx')).forEach(f => {
  const p = path.join(dir, f);
  const content = fs.readFileSync(p, 'utf8');
  if (!content.startsWith('"use client"')) {
    fs.writeFileSync(p, '"use client";\n' + content);
  }
});
