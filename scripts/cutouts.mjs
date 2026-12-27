// Builds the website's food cutouts from the Panino standee photo.
// Outlines are in 3x crop coordinates (see grid.mjs).
// Run: node scripts/cutouts.mjs
import sharp from 'sharp'

const SRC = 'WhatsApp Image 2026-12-09 at 8.35.15 AM (1).jpeg'

const items = {
  panini: {
    crop: [430, 650, 490, 250],
    outline:
      '178,268 174,215 182,170 205,135 245,118 330,98 450,82 600,68 760,56 900,45 1040,35 1120,34 1185,42 1240,62 1260,95 1263,150 1255,210 1258,250 1243,262 1238,292 1262,330 1290,385 1302,410 1280,412 1258,392 1236,388 1232,440 1300,420 1350,428 1385,455 1420,500 1434,528 1428,558 1405,580 1340,600 1100,640 800,690 500,722 300,737 215,738 172,726 135,692 90,600 45,450 24,350 24,325 45,300 90,278 140,268',
  },
  sandwich: {
    crop: [540, 915, 420, 340],
    outline:
      '108,170 112,152 200,132 300,112 400,86 480,66 560,48 625,32 662,30 700,52 760,88 830,150 900,215 960,268 992,305 996,345 980,385 962,420 955,470 962,540 960,560 978,585 975,610 965,660 975,668 990,675 970,700 965,720 945,780 925,828 975,800 962,535 1000,545 1130,595 1200,632 1222,655 1220,685 1195,712 1060,830 945,950 915,982 885,992 840,985 700,925 450,800 200,690 60,625 20,590 10,565 22,545 60,515 118,475 130,470 92,462 88,410 95,395 135,382 95,375 92,345 112,320 120,290 118,205',
  },
  shake: {
    crop: [390, 925, 180, 290],
    outline:
      '30,105 36,80 70,55 140,36 230,28 330,32 410,50 462,78 487,108 488,140 478,175 465,240 440,360 415,480 395,590 375,690 368,712 405,728 440,765 445,800 425,832 370,858 290,870 160,868 80,852 30,825 14,790 24,740 55,700 98,680 92,640 75,520 55,360 40,200 32,140',
  },
  cake: {
    crop: [580, 1230, 240, 220],
    outline:
      '108,130 140,110 142,95 185,75 190,58 240,45 255,33 280,50 330,58 360,80 410,92 412,105 470,98 480,112 532,115 540,130 520,150 582,175 584,245 575,300 575,340 600,350 640,390 665,450 698,510 706,540 698,575 665,600 600,625 520,636 450,625 330,590 200,525 90,470 30,425 12,390 15,360 35,320 70,290 108,268',
  },
}

for (const [name, { crop, outline }] of Object.entries(items)) {
  const [left, top, width, height] = crop
  const w = width * 3
  const h = height * 3
  const base = await sharp(SRC).extract({ left, top, width, height }).resize(w, h, { kernel: 'lanczos3' }).sharpen({ sigma: 0.8 }).toBuffer()
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><mask id="m"><polygon points="${outline}" fill="#fff" stroke="#000" stroke-width="8" stroke-linejoin="round"/></mask><rect width="100%" height="100%" fill="#fff" mask="url(#m)"/></svg>`,
  )
  const cut = await sharp(base).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
  await sharp(cut).trim().webp({ quality: 90, alphaQuality: 95 }).toFile(`public/images/${name}.webp`)
}

// Official logo: only the surplus green margin is trimmed; the artwork is untouched.
await sharp('public/images/logo-source.png').extract({ left: 25, top: 97, width: 397, height: 254 }).toFile('public/images/logo.png')

// Contact sheet on brand green, for checking edges.
const names = Object.keys(items)
const tiles = await Promise.all(
  names.map(async (n, i) => ({
    input: await sharp(`public/images/${n}.webp`).resize(700, 600, { fit: 'inside' }).toBuffer(),
    left: (i % 2) * 720,
    top: Math.floor(i / 2) * 620,
  })),
)
if (process.argv[2]) await sharp({ create: { width: 1440, height: 1240, channels: 3, background: '#006542' } }).composite(tiles).jpeg().toFile(process.argv[2])
