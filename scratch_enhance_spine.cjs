const fs = require('fs');
const path = require('path');

const spineDir = 'c:\\Users\\Alpha\\Downloads\\ding-ding-casino-lobby_latest\\casino-lobby\\public\\assets\\spine';
const folders = fs.readdirSync(spineDir).filter(f => fs.statSync(path.join(spineDir, f)).isDirectory());

folders.forEach(folder => {
  const dirPath = path.join(spineDir, folder);
  const jsonFiles = fs.readdirSync(dirPath).filter(f => f.endsWith('.json'));

  jsonFiles.forEach(fileName => {
    const filePath = path.join(dirPath, fileName);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    if (data.animations) {
      console.log(`Processing ${folder}/${fileName}...`);
      
      for (const animName in data.animations) {
        const anim = data.animations[animName];

        // 1. Enhance BONES Animations (scale, rotate, translate)
        if (anim.bones) {
          for (const boneName in anim.bones) {
            const bone = anim.bones[boneName];

            // Increase Scale bounce, overshoot & follow-through
            if (bone.scale) {
              bone.scale.forEach(kf => {
                if (kf.x !== undefined && kf.y !== undefined) {
                  // If scale is away from 1.0, amplify the squash/stretch to be highly satisfying
                  const diffX = kf.x - 1.0;
                  const diffY = kf.y - 1.0;
                  kf.x = 1.0 + diffX * 2.2; // 2.2x overshoot amplification
                  kf.y = 1.0 + diffY * 2.2;
                }
              });
            }

            // Increase Rotation speed and spin ranges
            if (bone.rotate) {
              bone.rotate.forEach(kf => {
                if (kf.angle !== undefined) {
                  kf.angle = kf.angle * 2.5; // Make spins and twists much wider/faster
                }
              });
            }

            // Add dynamic floating / pop motion to bone translations
            if (bone.translate) {
              bone.translate.forEach(kf => {
                if (kf.x !== undefined) kf.x = kf.x * 2.0;
                if (kf.y !== undefined) kf.y = kf.y * 2.0;
              });
            }
          }
        }

        // 2. Enhance SLOTS Animations (color, alpha, pulsing)
        if (anim.slots) {
          for (const slotName in anim.slots) {
            const slot = anim.slots[slotName];

            // Make colors blink, cycle, and pulse much brighter & faster
            if (slot.rgba) {
              slot.rgba.forEach(kf => {
                if (kf.color) {
                  // Enhance colors to be bright neon casino values
                  if (kf.color.startsWith('ffd700')) kf.color = 'ffea00ff'; // Gold to bright electric yellow
                  if (kf.color.startsWith('ff0000')) kf.color = 'ff3366ff'; // Red to punchy hot pink/red
                  if (kf.color.startsWith('0000ff')) kf.color = '00ffffff'; // Blue to electric cyan
                }
              });
            }
          }
        }
      }
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  });
});

console.log("All Spine animations processed and enhanced successfully!");
