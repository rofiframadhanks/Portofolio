// Render the code-native pixel identity as PNG using only Node standard libraries.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";
const width = 1200,
  height = 630;
const pixels = Buffer.alloc(width * height * 3);
const color = (hex) =>
  hex.match(/[a-f0-9]{2}/gi).map((value) => parseInt(value, 16));
function rect(x, y, w, h, hex) {
  const rgb = color(hex);
  for (let yy = Math.max(0, y); yy < Math.min(height, y + h); yy++)
    for (let xx = Math.max(0, x); xx < Math.min(width, x + w); xx++) {
      const at = (yy * width + xx) * 3;
      pixels[at] = rgb[0];
      pixels[at + 1] = rgb[1];
      pixels[at + 2] = rgb[2];
    }
}
for (let y = 0; y < height; y++)
  for (let x = 0; x < width; x++) {
    const falloff = Math.max(0, (y - 410) / 220),
      glow = Math.max(0, 1 - Math.hypot((x - 600) / 850, (y - 220) / 500));
    const checker = (Math.floor(x / 48) + Math.floor(y / 48)) % 2 === 0 ? 5 : 0;
    const base = [
      110 + glow * 22 + checker,
      53 + glow * 28 + checker,
      192 + glow * 35 + checker,
    ];
    const at = (y * width + x) * 3;
    for (let c = 0; c < 3; c++)
      pixels[at + c] = Math.round(base[c] * (1 - falloff) + 9 * falloff);
  }
const glyphs = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01111", "10000", "10000", "10111", "10001", "10001", "01111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  J: ["00111", "00010", "00010", "00010", "10010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  "/": ["00001", "00001", "00010", "00100", "01000", "10000", "10000"],
  ".": ["00000", "00000", "00000", "00000", "00000", "00110", "00110"],
  " ": Array(7).fill("00000"),
};
function text(label, y, scale, hex, offsetX = 0, offsetY = 0) {
  const start =
    Math.round((width - (label.length * 6 - 1) * scale) / 2) + offsetX;
  [...label].forEach((letter, index) =>
    (glyphs[letter] || glyphs[" "]).forEach((row, yy) =>
      [...row].forEach((bit, xx) => {
        if (bit === "1")
          rect(
            start + index * 6 * scale + xx * scale,
            y + yy * scale + offsetY,
            scale,
            scale,
            hex,
          );
      }),
    ),
  );
}
text("ROFIF RAMADHAN", 63, 4, "efe2ff");
for (const [label, y] of [
  ["PORT", 139],
  ["FOLIO", 302],
]) {
  text(label, y, 20, "2d145f", 12, 12);
  for (const [dx, dy] of [
    [-4, 0],
    [4, 0],
    [0, -4],
    [0, 4],
  ])
    text(label, y, 20, "2d145f", dx, dy);
  text(label, y, 20, "fff6eb");
}
text("WEB DEVELOPMENT / INFORMATION SYSTEMS", 524, 2, "e2d2ff");
text("BANDAR LAMPUNG / INDONESIA", 565, 2, "b596ff");
rect(126, 194, 8, 40, "d7bcff");
rect(110, 210, 40, 8, "d7bcff");
rect(1058, 370, 8, 40, "d7bcff");
rect(1042, 386, 40, 8, "d7bcff");
const crcTable = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
function chunk(type, data) {
  const label = Buffer.from(type),
    body = Buffer.concat([label, data]),
    length = Buffer.alloc(4),
    crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  let value = 0xffffffff;
  for (const byte of body)
    value = crcTable[(value ^ byte) & 255] ^ (value >>> 8);
  crc.writeUInt32BE((value ^ 0xffffffff) >>> 0);
  return Buffer.concat([length, body, crc]);
}
const header = Buffer.alloc(13);
header.writeUInt32BE(width);
header.writeUInt32BE(height, 4);
header[8] = 8;
header[9] = 2;
const rows = Buffer.alloc(height * (1 + width * 3));
for (let y = 0; y < height; y++)
  pixels.copy(
    rows,
    y * (1 + width * 3) + 1,
    y * width * 3,
    (y + 1) * width * 3,
  );
writeFileSync(
  new URL("../public/og-image.png", import.meta.url),
  Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]),
);
console.log("Generated public/og-image.png (1200 x 630)");
