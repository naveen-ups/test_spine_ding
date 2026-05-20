const fs = require('fs');
const path = require('path');

const spineDir = 'c:\\Users\\Alpha\\Downloads\\ding-ding-casino-lobby_latest\\casino-lobby\\public\\assets\\spine';

const folders = fs.readdirSync(spineDir).filter(f => fs.statSync(path.join(spineDir, f)).isDirectory());

folders.forEach(folder => {
  const dirPath = path.join(spineDir, folder);
  const files = fs.readdirSync(dirPath);
  
  const hasJson = files.some(f => f.endsWith('.json'));
  const hasAtlas = files.some(f => f.endsWith('.atlas'));
  const hasPng = files.some(f => f.endsWith('.png'));
  
  console.log(`${folder} -> json:${hasJson ? 'YES' : 'NO'}, atlas:${hasAtlas ? 'YES' : 'NO'}, png:${hasPng ? 'YES' : 'NO'}`);
});
