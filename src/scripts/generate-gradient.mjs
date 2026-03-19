/**
 * Generate a gradient image for FlutedGlass hero background.
 * Run: node src/scripts/generate-gradient.mjs
 * Outputs: public/hero-gradient.png
 */
import { createCanvas } from 'canvas';
import { writeFileSync, mkdirSync } from 'fs';

// Not available in browser — use a browser-based approach instead.
// This script is a fallback for Node.js environments with `canvas` package.
console.log('Use the browser-based gradient generator instead.');
