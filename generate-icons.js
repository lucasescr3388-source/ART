// Run: node generate-icons.js
// Generates placeholder icon PNGs for the PWA manifest
// Replace with your real icon before deploying!

const fs = require('fs');
const path = require('path');

// Simple SVG icon - paintbrush palette
const svg = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="#0f0f13"/>
  <circle cx="${size*0.5}" cy="${size*0.5}" r="${size*0.35}" fill="#6C63FF"/>
  <text x="${size*0.5}" y="${size*0.62}" font-size="${size*0.38}" text-anchor="middle" fill="white" font-family="sans-serif">🎨</text>
</svg>`;

fs.writeFileSync(path.join(__dirname, 'public', 'icon.svg'), svg(512));
console.log('✓ SVG icon written to public/icon.svg');
console.log('→ Convert to PNG using: https://cloudconvert.com/svg-to-png');
console.log('  or install: npm install -g sharp-cli');
console.log('  then: sharp -i public/icon.svg -o public/icon-192.png --resize 192');
console.log('        sharp -i public/icon.svg -o public/icon-512.png --resize 512');
