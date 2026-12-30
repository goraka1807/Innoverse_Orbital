import * as THREE from 'three';

// Simplified [longitude, latitude] polygons for an illustrative, asset-free Earth map.
const CONTINENTS = [
  // North America
  [
    [-168, 65], [-162, 70], [-140, 70], [-125, 71], [-110, 69], [-95, 69],
    [-82, 65], [-78, 53], [-64, 60], [-55, 52], [-66, 44], [-70, 42],
    [-75, 35], [-81, 25], [-84, 30], [-90, 29], [-97, 26], [-96, 19],
    [-88, 21], [-83, 10], [-78, 8], [-82, 9], [-88, 13], [-95, 16],
    [-105, 20], [-112, 29], [-117, 32], [-124, 40], [-125, 49], [-135, 58],
    [-150, 60], [-165, 55],
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-20, 70], [-18, 78], [-32, 83], [-56, 82],
    [-70, 76], [-56, 68],
  ],
  // South America
  [
    [-78, 9], [-68, 11], [-60, 8], [-50, 1], [-35, -6], [-38, -14],
    [-42, -23], [-53, -34], [-65, -43], [-68, -55], [-74, -52], [-73, -40],
    [-71, -18], [-81, -5], [-79, 2],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 58],
    [5, 61], [12, 66], [20, 70], [30, 70], [40, 67], [58, 69], [60, 55],
    [45, 47], [40, 42], [29, 41], [23, 37], [18, 40], [12, 44], [6, 43],
    [0, 38], [-5, 36],
  ],
  // UK & Ireland
  [
    [-6, 50], [2, 51], [1, 55], [-2, 58], [-6, 57], [-5, 54], [-9, 52],
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-10, 31], [-5, 35], [10, 37], [12, 33],
    [25, 32], [33, 31], [43, 12], [51, 12], [49, 4], [41, -4],
    [40, -15], [35, -24], [28, -33], [18, -34], [15, -24], [12, -12],
    [9, 4], [2, 6], [-8, 5], [-14, 10],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -13], [48, -13], [44, -20],
  ],
  // Asia
  [
    [26, 41], [38, 41], [45, 47], [60, 55], [58, 69], [72, 72],
    [102, 76], [130, 72], [158, 70], [178, 66], [164, 58], [142, 55],
    [136, 44], [129, 36], [124, 40], [120, 38], [122, 31], [116, 23],
    [108, 21], [109, 12], [104, 10], [100, 14], [102, 2], [104, 2],
    [98, 16], [90, 22], [85, 19], [77, 8], [72, 19], [68, 24],
    [57, 26], [51, 29], [48, 29], [59, 22], [52, 15], [43, 13],
    [35, 30], [36, 36], [28, 36],
  ],
  // Japan
  [
    [130, 31], [133, 34], [139, 35], [142, 39], [145, 44], [141, 44],
    [138, 38], [132, 34],
  ],
  // Indonesia (simplified)
  [
    [96, 5], [105, -6], [115, -8], [114, -7], [104, -4], [95, 5],
  ],
  [
    [109, 1], [118, 5], [118, -3], [110, -3],
  ],
  // Australia
  [
    [114, -22], [122, -18], [131, -12], [137, -12], [142, -11],
    [146, -18], [153, -27], [150, -37], [140, -38], [130, -32],
    [115, -34], [113, -26],
  ],
  // New Zealand
  [
    [167, -46], [172, -42], [178, -37], [175, -36], [170, -43],
  ],
  // Antarctica
  [
    [-180, -72], [-150, -74], [-120, -73], [-90, -72], [-60, -65],
    [-40, -72], [0, -70], [45, -69], [90, -67], [135, -67],
    [170, -72], [180, -72], [180, -90], [-180, -90],
  ],
];

function project(lon, lat, width, height) {
  return [((lon + 180) / 360) * width, ((90 - lat) / 180) * height];
}

export function createEarthTexture() {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Matte deep-slate ocean
  ctx.fillStyle = '#0c131d';
  ctx.fillRect(0, 0, width, height);

  // Subtle lat/lon graticule
  ctx.strokeStyle = 'rgba(130, 160, 195, 0.12)';
  ctx.lineWidth = 1;
  for (let lon = -150; lon <= 180; lon += 30) {
    const [x] = project(lon, 0, width, height);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const [, y] = project(0, lat, width, height);
    ctx.strokeStyle =
      lat === 0 ? 'rgba(130, 160, 195, 0.24)' : 'rgba(130, 160, 195, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Landmasses
  ctx.fillStyle = '#182433';
  ctx.strokeStyle = '#364d68';
  ctx.lineWidth = 1.25;
  ctx.lineJoin = 'round';

  for (const poly of CONTINENTS) {
    ctx.beginPath();
    poly.forEach(([lon, lat], i) => {
      const [x, y] = project(lon, lat, width, height);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
