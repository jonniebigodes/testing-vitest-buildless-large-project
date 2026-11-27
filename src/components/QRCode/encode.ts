// QR Model 2 level L codeword counts for versions 1–9, in version order.
const versions = [
  { data: 19, parity: 7, blocks: 1, alignment: [] },
  { data: 34, parity: 10, blocks: 1, alignment: [6, 18] },
  { data: 55, parity: 15, blocks: 1, alignment: [6, 22] },
  { data: 80, parity: 20, blocks: 1, alignment: [6, 26] },
  { data: 108, parity: 26, blocks: 1, alignment: [6, 30] },
  { data: 136, parity: 18, blocks: 2, alignment: [6, 34] },
  { data: 156, parity: 20, blocks: 2, alignment: [6, 22, 38] },
  { data: 194, parity: 24, blocks: 2, alignment: [6, 24, 42] },
  { data: 232, parity: 30, blocks: 2, alignment: [6, 26, 46] },
];

function multiply(a: number, b: number) {
  let product = 0;
  while (b) {
    if (b & 1) product ^= a;
    a = (a << 1) ^ (a & 0x80 ? 0x11d : 0);
    b >>>= 1;
  }
  return product;
}

function parityBlock(block: number[], degree: number) {
  let divisor = [1];
  let root = 1;
  for (let index = 0; index < degree; index++) {
    const next = Array<number>(divisor.length + 1).fill(0);
    divisor.forEach((coefficient, position) => {
      next[position] ^= coefficient;
      next[position + 1] ^= multiply(coefficient, root);
    });
    divisor = next;
    root = multiply(root, 2);
  }
  const work = [...block, ...Array<number>(degree).fill(0)];
  for (let index = 0; index < block.length; index++) {
    const factor = work[index];
    for (let term = 1; term < divisor.length; term++) {
      work[index + term] ^= multiply(factor, divisor[term]);
    }
  }
  return work.slice(block.length);
}

function codewords(bytes: Uint8Array, version: (typeof versions)[number], utf8: boolean) {
  const bits: number[] = [];
  function append(number: number, count: number) {
    for (let shift = count - 1; shift >= 0; shift--) bits.push((number >>> shift) & 1);
  }
  if (utf8) {
    append(0b0111, 4); // Extended Channel Interpretation
    append(26, 8); // UTF-8
  }
  append(0b0100, 4); // Byte mode
  append(bytes.length, 8);
  for (const byte of bytes) append(byte, 8);
  append(0, Math.min(4, version.data * 8 - bits.length));
  append(0, (8 - bits.length % 8) % 8);
  const data = Array.from({ length: bits.length / 8 }, (_, index) =>
    bits.slice(index * 8, index * 8 + 8).reduce((byte, bit) => (byte << 1) | bit, 0),
  );
  for (let pad = 0; data.length < version.data; pad++) data.push(pad % 2 ? 0x11 : 0xec);

  const blockSize = version.data / version.blocks;
  const blocks = Array.from({ length: version.blocks }, (_, index) =>
    data.slice(index * blockSize, (index + 1) * blockSize),
  );
  const parity = blocks.map(block => parityBlock(block, version.parity));
  const interleave = (rows: number[][]) => rows[0].flatMap((_, index) => rows.map(row => row[index]));
  return [...interleave(blocks), ...interleave(parity)];
}

type Matrix = Int8Array[];
const bit = (word: number, position: number) => (word >>> position) & 1;

function formatInformation(matrix: Matrix, mask: number) {
  const size = matrix.length;
  const word = 0b01000 | mask; // Level L in the top two format bits.
  let check = word;
  for (let index = 0; index < 10; index++) check = (check << 1) ^ (bit(check, 9) * 0x537);
  const format = ((word << 10) | check) ^ 0x5412;
  for (let index = 0; index < 6; index++) matrix[index][8] = bit(format, index);
  matrix[7][8] = bit(format, 6);
  matrix[8][8] = bit(format, 7);
  matrix[8][7] = bit(format, 8);
  for (let index = 9; index < 15; index++) matrix[8][14 - index] = bit(format, index);
  for (let index = 0; index < 8; index++) matrix[8][size - 1 - index] = bit(format, index);
  for (let index = 8; index < 15; index++) matrix[size - 15 + index][8] = bit(format, index);
  matrix[size - 8][8] = 1;
}

function reservedMatrix(version: number, alignment: number[]) {
  const size = 17 + 4 * version;
  const matrix = Array.from({ length: size }, () => new Int8Array(size).fill(-1));

  for (let index = 0; index < size; index++) {
    matrix[6][index] = matrix[index][6] = (index + 1) % 2;
  }
  for (const [x, y] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        if (x + dx < 0 || x + dx >= size || y + dy < 0 || y + dy >= size) continue;
        const distance = Math.max(Math.abs(dx), Math.abs(dy));
        matrix[y + dy][x + dx] = Number(distance !== 2 && distance !== 4);
      }
    }
  }
  const last = alignment.length - 1;
  for (const [row, y] of alignment.entries()) {
    for (const [column, x] of alignment.entries()) {
      if ((row === 0 && (column === 0 || column === last)) || (row === last && column === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          matrix[y + dy][x + dx] = Number(Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }
  }
  if (version >= 7) {
    let check = version;
    for (let index = 0; index < 12; index++) check = (check << 1) ^ (bit(check, 11) * 0x1f25);
    const word = (version << 12) | check;
    for (let index = 0; index < 18; index++) {
      const x = size - 11 + index % 3;
      const y = Math.floor(index / 3);
      matrix[y][x] = matrix[x][y] = bit(word, index);
    }
  }
  formatInformation(matrix, 0);
  return matrix;
}

const masks = [
  (x: number, y: number) => (x + y) % 2 === 0,
  (_x: number, y: number) => y % 2 === 0,
  (x: number) => x % 3 === 0,
  (x: number, y: number) => (x + y) % 3 === 0,
  (x: number, y: number) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
  (x: number, y: number) => (x * y) % 2 + (x * y) % 3 === 0,
  (x: number, y: number) => ((x * y) % 2 + (x * y) % 3) % 2 === 0,
  (x: number, y: number) => ((x + y) % 2 + (x * y) % 3) % 2 === 0,
];

function linePenalty(line: number[]) {
  let total = 0;
  let run = 1;
  for (let index = 1; index < line.length; index++) {
    if (line[index] === line[index - 1]) run++;
    else run = 1;
    if (run >= 5) total += run === 5 ? 3 : 1;
  }
  const bits = line.join('');
  for (let index = 0; index <= bits.length - 11; index++) {
    if (bits.startsWith('00001011101', index) || bits.startsWith('10111010000', index)) total += 40;
  }
  return total;
}

function penalty(matrix: Matrix) {
  let total = 0;
  let dark = 0;
  for (const [y, row] of matrix.entries()) {
    total += linePenalty([...row]) + linePenalty(matrix.map(other => other[y]));
    for (const [x, color] of row.entries()) {
      dark += color;
      if (row[x + 1] === color && matrix[y + 1]?.[x] === color && matrix[y + 1][x + 1] === color) total += 3;
    }
  }
  return total + Math.floor(Math.abs(dark * 100 / (matrix.length ** 2) - 50) / 5) * 10;
}

export function encodeQRCode(value: string) {
  const bytes = new TextEncoder().encode(value);
  if (!bytes.length) return null;
  const utf8 = bytes.some(byte => byte >= 128);
  const overhead = utf8 ? 24 : 12;
  const variant = versions.findIndex(profile => bytes.length * 8 + overhead <= profile.data * 8);
  if (variant < 0) return null;
  const { alignment } = versions[variant];
  const reserved = reservedMatrix(variant + 1, alignment);
  const size = reserved.length;
  const words = codewords(bytes, versions[variant], utf8);
  const data: { x: number; y: number; color: number }[] = [];
  let upward = true;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    for (let row = 0; row < size; row++) {
      const y = upward ? size - 1 - row : row;
      for (const x of [right, right - 1]) {
        if (reserved[y][x] !== -1) continue;
        const color = bit(words[Math.floor(data.length / 8)] ?? 0, 7 - data.length % 8);
        data.push({ x, y, color });
      }
    }
    upward = !upward;
  }

  let best = reserved;
  let bestPenalty = Infinity;
  masks.forEach((mask, index) => {
    const candidate = reserved.map(row => row.slice());
    for (const { x, y, color } of data) candidate[y][x] = color ^ Number(mask(x, y));
    formatInformation(candidate, index);
    const score = penalty(candidate);
    if (score < bestPenalty) {
      best = candidate;
      bestPenalty = score;
    }
  });
  return best;
}
