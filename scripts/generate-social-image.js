import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const WIDTH = 1200;
const HEIGHT = 630;

// Character glyph definitions on an 8x10 grid
const CHARS = {
  'T': [
    "11111111",
    "11111111",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000"
  ],
  'a': [
    "00000000",
    "00000000",
    "00111110",
    "01100011",
    "00000011",
    "00111111",
    "01100011",
    "01100011",
    "00111111",
    "00000000"
  ],
  'p': [
    "00000000",
    "00000000",
    "01111100",
    "01100011",
    "01100011",
    "01111100",
    "01100000",
    "01100000",
    "01100000",
    "01100000"
  ],
  'L': [
    "01100000",
    "01100000",
    "01100000",
    "01100000",
    "01100000",
    "01100000",
    "01100000",
    "01100000",
    "01111111",
    "01111111"
  ],
  'i': [
    "00011000",
    "00011000",
    "00000000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00000000"
  ],
  'n': [
    "00000000",
    "00000000",
    "01101110",
    "01110011",
    "01100011",
    "01100011",
    "01100011",
    "01100011",
    "01100011",
    "00000000"
  ],
  'e': [
    "00000000",
    "00000000",
    "00111100",
    "01100011",
    "01111111",
    "01100000",
    "01100000",
    "01100011",
    "00111100",
    "00000000"
  ],
  '2': [
    "00111100",
    "01100011",
    "00000011",
    "00000110",
    "00001100",
    "00011000",
    "00110000",
    "01100000",
    "01111111",
    "01111111"
  ],
  '4': [
    "00001100",
    "00011100",
    "00110100",
    "01100100",
    "01111111",
    "01111111",
    "00000100",
    "00000100",
    "00000100",
    "00000000"
  ],
  '/': [
    "00000011",
    "00000110",
    "00000110",
    "00001100",
    "00001100",
    "00011000",
    "00011000",
    "00110000",
    "00110000",
    "01100000"
  ],
  '7': [
    "01111111",
    "01111111",
    "00000011",
    "00000110",
    "00000110",
    "00001100",
    "00001100",
    "00011000",
    "00011000",
    "00000000"
  ],
  'A': [
    "00011000",
    "00011000",
    "00100100",
    "00100100",
    "01111110",
    "01111110",
    "01100010",
    "01100010",
    "01100010",
    "00000000"
  ],
  'I': [
    "01111111",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "00011000",
    "01111111",
    "00000000"
  ],
  'R': [
    "01111100",
    "01100011",
    "01100011",
    "01111100",
    "01111000",
    "01100110",
    "01100011",
    "01100011",
    "01100011",
    "00000000"
  ],
  'c': [
    "00000000",
    "00000000",
    "00111100",
    "01100011",
    "01100000",
    "01100000",
    "01100000",
    "01100011",
    "00111100",
    "00000000"
  ],
  't': [
    "00010000",
    "00010000",
    "01111110",
    "00010000",
    "00010000",
    "00010000",
    "00010000",
    "00010011",
    "00001100",
    "00000000"
  ],
  'o': [
    "00000000",
    "00000000",
    "00111100",
    "01100011",
    "01100011",
    "01100011",
    "01100011",
    "01100011",
    "00111100",
    "00000000"
  ],
  's': [
    "00000000",
    "00000000",
    "00111110",
    "01100000",
    "01111100",
    "00000110",
    "00000110",
    "01100011",
    "00111100",
    "00000000"
  ],
  ' ': [
    "00000000",
    "00000000",
    "00000000",
    "00000000",
    "00000000",
    "00000000",
    "00000000",
    "00000000",
    "00000000",
    "00000000"
  ]
};

// CRC32 table & function
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let j = 0; j < 8; j++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  const crcVal = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crcVal, 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

export function generatePNG() {
  const buffer = Buffer.alloc(WIDTH * HEIGHT * 4);

  // Fill navy background with radial glow
  const centerX = WIDTH / 2;
  const centerY = HEIGHT / 2;
  const maxRadius = Math.sqrt(centerX * centerX + centerY * centerY);

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const idx = (y * WIDTH + x) * 4;
      const dx = x - centerX;
      const dy = y - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const ratio = dist / maxRadius;

      // Deep Navy background (#080E1E -> #0D1B36)
      const r = Math.round(13 - ratio * 5);
      const g = Math.round(27 - ratio * 14);
      const b = Math.round(54 - ratio * 24);

      buffer[idx] = Math.max(0, r);
      buffer[idx + 1] = Math.max(0, g);
      buffer[idx + 2] = Math.max(0, b);
      buffer[idx + 3] = 255;
    }
  }

  // Draw pixel helper with alpha blending
  function setPixel(x, y, r, g, b, a = 255) {
    if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) return;
    const idx = Math.floor(y * WIDTH + x) * 4;
    const alpha = a / 255;
    const invAlpha = 1 - alpha;
    buffer[idx] = Math.round(r * alpha + buffer[idx] * invAlpha);
    buffer[idx + 1] = Math.round(g * alpha + buffer[idx + 1] * invAlpha);
    buffer[idx + 2] = Math.round(b * alpha + buffer[idx + 2] * invAlpha);
    buffer[idx + 3] = 255;
  }

  // Draw text function
  function drawText(text, startX, startY, scale, color) {
    let curX = startX;
    const charSpacing = Math.round(2 * scale);
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const glyph = CHARS[ch] || CHARS[' '];
      for (let row = 0; row < 10; row++) {
        const line = glyph[row];
        for (let col = 0; col < 8; col++) {
          if (line[col] === '1') {
            const intScale = Math.max(1, Math.floor(scale));
            for (let sy = 0; sy < intScale; sy++) {
              for (let sx = 0; sx < intScale; sx++) {
                setPixel(Math.floor(curX + col * scale + sx), Math.floor(startY + row * scale + sy), color[0], color[1], color[2], color[3] ?? 255);
              }
            }
          }
        }
      }
      curX += 8 * scale + charSpacing;
    }
  }

  function getTextWidth(text, scale) {
    return text.length * (8 * scale + Math.round(2 * scale));
  }

  // 1. Draw Teal Waveform
  const waveBars = [
    24, 38, 55, 95, 140, 85, 120, 185, 230, 165, 110, 195, 260, 195, 140, 85, 150, 115, 60, 35, 20
  ];
  const barWidth = 14;
  const barGap = 12;
  const totalWaveWidth = waveBars.length * barWidth + (waveBars.length - 1) * barGap;
  const waveStartX = Math.round((WIDTH - totalWaveWidth) / 2);
  const waveCenterY = 220;

  for (let i = 0; i < waveBars.length; i++) {
    const h = waveBars[i];
    const bx = waveStartX + i * (barWidth + barGap);
    const by = Math.round(waveCenterY - h / 2);

    for (let y = by; y < by + h; y++) {
      for (let x = bx; x < bx + barWidth; x++) {
        // Teal gradient: #06B6D4 -> #14B8A6 -> #2DD4BF
        const progress = y / HEIGHT;
        const r = Math.round(20 + progress * 20);
        const g = Math.round(180 + progress * 30);
        const b = Math.round(180 + progress * 20);
        setPixel(x, y, r, g, b, 255);
      }
    }
  }

  // 2. Draw "TapLine" Title
  const titleText = "TapLine";
  const titleScale = 12;
  const titleWidth = getTextWidth(titleText, titleScale);
  const titleX = Math.round((WIDTH - titleWidth) / 2);
  const titleY = 360;
  drawText(titleText, titleX, titleY, titleScale, [255, 255, 255, 255]);

  // 3. Draw "24/7 AI Receptionist" Subtitle
  const subText = "24/7 AI Receptionist";
  const subScale = 4.5;
  const subWidth = getTextWidth(subText, subScale);
  const subX = Math.round((WIDTH - subWidth) / 2);
  const subY = 510;
  drawText(subText, subX, subY, subScale, [45, 212, 191, 255]); // Teal accent text (#2DD4BF)

  // Encode PNG Chunks
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(WIDTH, 0);
  ihdr.writeUInt32BE(HEIGHT, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // Color type 6 (RGBA)
  ihdr[10] = 0; // Compression
  ihdr[11] = 0; // Filter
  ihdr[12] = 0; // Interlace
  const ihdrChunk = makeChunk('IHDR', ihdr);

  // Raw image data with 0x00 filter byte before each row
  const rawData = Buffer.alloc(HEIGHT * (1 + WIDTH * 4));
  for (let y = 0; y < HEIGHT; y++) {
    const rawOffset = y * (1 + WIDTH * 4);
    rawData[rawOffset] = 0; // Filter type None
    const bufOffset = y * WIDTH * 4;
    buffer.copy(rawData, rawOffset + 1, bufOffset, bufOffset + WIDTH * 4);
  }

  const compressedData = zlib.deflateSync(rawData, { level: 9 });
  const idatChunk = makeChunk('IDAT', compressedData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

// Execute when run directly as node script
const publicDir = path.resolve(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, 'tapline-social.png');
const pngData = generatePNG();
fs.writeFileSync(outputPath, pngData);
console.log(`Generated social preview PNG at: ${outputPath} (${pngData.length} bytes, ${WIDTH}x${HEIGHT})`);
