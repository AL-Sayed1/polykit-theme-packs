// Pixel Town: the street and the roof outside Kip's window. Drawn with claude-pxl (github.com/crsolver/claude-pxl, MIT).
// Build: node pictures.js puts them in pixel-town/images.
pal({
  k: "#2b1712", K: "#4a2e22",                                             // ink
  a: "#5a2010", b: "#8f3820", c: "#c04f2e", d: "#e0693f", e: "#f59a70",   // Kip, and brick
  q: "#a66a1c", r: "#e5a23c", y: "#ffc45c", Y: "#fff0c0",                 // brass and lamp light
  o: "#523427", w: "#76503a", j: "#a8754f", J: "#c99a6c",                 // wood
  z: "#1d5058", Z: "#2f8790", X: "#58b2ba", x: "#a9e6e2",                 // teal and glass
  g: "#2a5a44", G: "#4f9a63", H: "#97d47c",                               // leaves
  W: "#fffaf0", C: "#f3e2c4", D: "#d8bd96", E: "#b08f6c",                 // cream plaster
  p: "#ff9d8a", P: "#d9604a",                                             // awning
  s: "#e9cfae", S: "#cfae8b", T: "#a98a70", U: "#7d6456",                 // paving and road
  0: "#f7b489", 1: "#fbcb9c", 2: "#fddcb2", 3: "#ffecca",                 // morning sky
  4: "#eeb08e", 5: "#dc9a83",                                             // far roofs by day
  A: "#0f1130", B: "#171a42", M: "#232658", N: "#343473", L: "#4e4590", V: "#7a5aa0", // night sky
  R: "#1b1c46", Q: "#121433", O: "#2a2c62", I: "#3b3f7f", F: "#5a5fa6",   // night walls
  l: "#8f95d6",
})
ramps("kabcde", "kqryY", "kowjJ", "kzZXx", "kgGH", "KEDCW", "UTSs", "QROIFl")

// ---- the two who live here -------------------------------------------------------------------------------------------
sprite("_kip", `
  ...y......y....
  ...k......k....
  ....k....k.....
  .kkkkkkkkkkkkk.
  kedddddddddddek
  kdkkkkkkkkkddck
  kdkkkkkkkkkdyck
  kdkkykkkykkddck
  kdkkykkkykkdack
  kdkkkkkkkkkddck
  kdkkkyyykkkdack
  kddkkkkkkkdddck
  kcccccccccccccb
  .kkkkkkkkkkkkk.
  ..kk.......kk..`)
sprite("_kip_z", { base: "_kip" }, (c) => { c.rect(3, 7, 7, 2, "k"); c.hline(3, 8, 3, "y"); c.hline(7, 8, 3, "y") })
sprite("_kit", `
  kk.....kk....
  kdk...kdk....
  kddkkkddk....
  kdddddddk..kk
  kdkddkddk.kWk
  kWWdddWWkkWdk
  .kWWkWWk.kddk
  ..kdddkkkddck
  ..kdWWddkddk.
  ..kdWWdddck..
  ..kdkdkddk...
  ..kk.kk.kk...`)
// He looks up through the telescope.
sprite("_kit_up", { base: "_kit" })

// ---- street parts ----------------------------------------------------------------------------------------------------
sprite("_awning", `
  PPPPDDDD
  ppppWWWW
  ppppWWWW
  ppppWWWW
  ppppCCCC
  .pp..CC.`)
sprite("_brick", `
  cccccccb
  cccccccb
  bbbbbbbb
  cccbcccc
  cccbcccc
  bbbbbbbb`)
sprite("_cup", `
  WWWW.
  WWWCW
  WWWCW
  .CC..`)
sprite("_loaf", ".rr.\nryrq\nrrqq")
sprite("_cake", ".pp.\npWpP\nqrqr")
sprite("_book1", "ZX\nZX\nZX\nZX\nzZ")
sprite("_book2", "Pp\nPp\nPp\nPp")
sprite("_book3", "yr\nyr\nyr\nyr\nyr\nqq")
group("goods", ["_loaf", "_cake", "_loaf"])
group("books", ["_book1", "_book2", "_book3"])
sprite("_pot", `
  .H.H.
  HGHGH
  .GHG.
  .GgG.
  ddddd
  cdddc
  .ccc.`)
sprite("_leaf", "GH\n.G")
sprite("_leafd", "gG\n.g")
sprite("_tree", { w: 26, h: 44 },
  rect(12, 24, 3, 20, "w"), vline(12, 24, 20, "o"),
  circ(13, 13, 11, "G"), circ(8, 17, 7, "G"), circ(19, 17, 6, "G"),
  scatter("_leafd", 1, 14, 24, 12, 22, { on: "G", clip: true }),
  scatter("_leaf", 2, 1, 20, 14, 18, { on: "G", clip: true, rflip: "x" }))
sprite("_lamp", `
  .kkk.
  kKKKk
  kyYyk
  kyYyk
  .kkk.
  ..k..`)
sprite("_bird", "k...k\n.k.k.\n..k..")
sprite("_cloud", { w: 26, h: 9 }, rect(3, 5, 20, 3, "3"), rect(6, 3, 9, 2, "3"), rect(8, 1, 5, 2, "3"), rect(15, 4, 5, 1, "3"), hline(1, 7, 24, "3"), hline(4, 8, 18, "2"))
anim("_steam", { w: 5, h: 9, fps: 4 }, frame(grid(0, 0, "..W..\n.W...\n.W...\n..W..\n..W..")), frame(grid(0, 0, ".W...\n.W...\n..W..\n..W..\n.W...")), frame(grid(0, 0, ".W...\n..W..\n..W..\n.W...\n.W...")), frame(grid(0, 0, "..W..\n..W..\n.W...\n.W...\n..W..")))

// The cafe on the corner, 54 x 62. Its front stands on y = 62.
sprite("_cafe", { w: 58, h: 66 },
  // walls: brick above, plaster below
  rect(3, 10, 50, 56, "k"), pattern("_brick", 4, 11, 48, 27, {}), rect(4, 38, 48, 28, "C"), vline(51, 11, 55, "b"), rect(50, 38, 2, 28, "D"),
  // chimney
  rect(40, 0, 7, 6, "k"), rect(41, 1, 5, 5, "c"), vline(45, 1, 5, "b"),
  // cornice
  rect(1, 5, 54, 6, "k"), rect(2, 6, 52, 3, "W"), rect(2, 8, 52, 2, "D"),
  // flower boxes and upstairs windows, one open
  ...[9, 23, 37].flatMap((x) => [rect(x, 15, 10, 13, "k"), rect(x + 1, 16, 8, 11, "W"), rect(x + 2, 17, 6, 9, "X"), line(x + 2, 24, x + 6, 17, "x"), vline(x + 5, 17, 9, "W"), hline(x + 2, 21, 6, "W")]),
  ...[9, 37].map((x) => rect(x, 28, 10, 3, "o")), scatter("_leaf", 9, 26, 10, 3, 7), scatter("_leaf", 37, 26, 10, 3, 7), px(11, 26, "p"), px(15, 27, "y"), px(39, 27, "y"), px(43, 26, "p"), px(45, 27, "p"),
  // sign
  rect(9, 31, 38, 9, "k"), rect(10, 32, 36, 7, "Z"), hline(10, 32, 36, "X"), text(28, 33, "CAFE", "W", { align: "c", gap: 2 }), stamp("_cup", 12, 33), 
  // awning
  rect(4, 40, 48, 1, "K"), pattern("_awning", 4, 40, 48, 6),
  // shop window
  rect(6, 48, 28, 14, "K"), rect(7, 49, 26, 12, "z"), rect(8, 50, 24, 10, "Z"), rect(8, 56, 24, 4, "z"), hline(8, 59, 24, "J"), tile("goods", 9, 56, 5, 1, { seed: 4 }), vline(20, 49, 11, "K"), line(10, 54, 13, 50, "x"), line(23, 54, 26, 50, "x"), circ(15, 52, 1, "Y"), circ(27, 52, 1, "Y"),
  // door
  rect(37, 47, 12, 19, "K"), rect(38, 48, 10, 18, "c"), vline(47, 48, 18, "b"), rect(40, 50, 6, 7, "K"), rect(41, 51, 4, 5, "X"), px(42, 52, "x"), px(45, 59, "y"),
  // base course
  rect(4, 63, 33, 3, "E"), hline(4, 63, 33, "D"))

// The bookshop behind it, taller and partly hidden.
sprite("_books", { w: 40, h: 96 },
  rect(0, 6, 40, 90, "K"), rect(1, 7, 38, 89, "X"), rect(1, 7, 38, 89, "Z"), ...Array.from({ length: 22 }, (_, i) => hline(1, 11 + i * 4, 38, "z")),
  rect(0, 0, 40, 7, "K"), rect(1, 1, 38, 3, "x"), rect(1, 4, 38, 2, "X"),
  ...[14, 32, 50].flatMap((y) => [3, 16, 28].flatMap((x) => [rect(x, y, 9, 11, "K"), rect(x + 1, y + 1, 7, 9, "Y"), rect(x + 1, y + 6, 7, 4, "y"), vline(x + 4, y + 1, 9, "W"), hline(x - 1, y + 11, 11, "x")])))

scene("street", { w: 120, h: 190, crop: false },
  layer("sky", rect(0, 0, 120, 190, "0"), grad(0, 0, 120, 124, "0123", "v", 0.5)),
  layer("sun", circ(92, 74, 12, "3"), circ(92, 74, 9, "Y")),
  layer("clouds", stamp("_cloud", 8, 30), stamp("_cloud", 78, 44), stamp("_bird", 38, 68), stamp("_bird", 46, 64)),
  layer("far", ...[[0, 92, 15], [14, 84, 11], [70, 90, 12], [81, 98, 14], [94, 88, 13], [106, 95, 14]].map(([x, y, w]) => rect(x, y, w, 60, "4")), rect(75, 85, 3, 6, "4"),
    ...[[17, 90], [20, 90], [17, 96], [73, 97], [77, 97], [97, 94], [101, 94], [101, 100], [109, 101], [113, 101], [4, 98], [8, 104]].map(([x, y]) => rect(x, y, 2, 3, "5"))),
  layer("shops", stamp("_books", -2, 72), stamp("_cafe", 26, 80)),
  layer("tree", stamp("_tree", 84, 102)),
  layer("ground", rect(0, 146, 120, 10, "s"), hline(0, 146, 120, "S"), ...Array.from({ length: 11 }, (_, i) => line(i * 12 + 4, 147, i * 12, 155, "S")), rect(0, 156, 120, 3, "T"), hline(0, 156, 120, "S"), rect(0, 159, 120, 31, "U"), hline(0, 159, 120, "K"), ...Array.from({ length: 8 }, (_, i) => rect(i * 17 + 3, 173, 9, 2, "s"))),
  layer("cast", { shade: true }, poly([30, 146, 82, 146, 88, 150, 34, 150], "k"), hline(90, 146, 14, "k"), hline(88, 147, 18, "k"), hline(44, 153, 15, "k"), hline(63, 152, 11, "k")),
  layer("props", stamp("_pot", 75, 140), rect(83, 118, 2, 28, "k"), stamp("_lamp", 81, 112), wire(80, 88, 119, 96, 6, "K", { hang: "_flag*", every: 6, start: 4 }), stamp("_steam", 67, 70)),
  layer("us", stamp("_kip", 38, 139), stamp("_kit", 57, 142)))
sprite("_flag1", "ppp\n.p.")
sprite("_flag2", "XXX\n.X.")
sprite("_flag3", "yyy\n.y.")

// ---- the roof at night -----------------------------------------------------------------------------------------------
sprite("_star", ".l.\nlYl\n.l.")
sprite("_nbrick", `
  RRRRRRRQ
  RRRRRRRQ
  QQQQQQQQ
  RRRQRRRR
  RRRQRRRR
  QQQQQQQQ`)
sprite("_tank", { w: 28, h: 46 },
  // legs and braces
  rect(4, 28, 2, 18, "Q"), rect(22, 28, 2, 18, "Q"), rect(13, 28, 2, 18, "Q"), line(5, 30, 22, 44, "Q"), line(22, 30, 5, 44, "Q"),
  // barrel of boards, hooped
  rect(2, 9, 24, 19, "k"), rect(3, 10, 22, 17, "w"), ...[6, 9, 13, 17, 21].map((x) => vline(x, 10, 17, "o")), rect(20, 10, 5, 17, "o"), rect(3, 10, 3, 17, "j"), hline(3, 14, 22, "k"), hline(3, 22, 22, "k"), rect(1, 27, 26, 2, "k"),
  // roof
  poly([1, 10, 14, 1, 27, 10], "k"), poly([4, 9, 14, 2, 24, 9], "I"), poly([4, 9, 14, 2, 14, 9], "l"))
sprite("_bulb", "y\nY")
sprite("_scope", { w: 20, h: 24 },
  line(9, 11, 3, 23, "l"), line(9, 11, 15, 23, "l"), line(9, 11, 9, 23, "F"),
  line(3, 13, 16, 4, "k", 5), line(4, 12, 15, 4, "C", 3), line(5, 13, 16, 5, "D"), rect(15, 1, 3, 5, "r"), rect(1, 12, 3, 3, "r"))
sprite("_crate", `
  kkkkkkkkkkkkkkk
  kJJJJJJJJJJJJjk
  kkkkkkkkkkkkkkk
  kjjjjjjjjjjjjwk
  kkkkkkkkkkkkkkk
  kjjjjjjjjjjjjwk
  kkkkkkkkkkkkkkk`)
sprite("_hut", { w: 26, h: 34 },
  rect(1, 4, 24, 30, "Q"), pattern("_nbrick", 2, 6, 22, 28), rect(0, 2, 26, 4, "Q"), rect(1, 3, 24, 1, "F"), hline(1, 4, 24, "O"),
  rect(7, 13, 12, 21, "Q"), rect(8, 14, 10, 20, "Z"), vline(17, 14, 20, "z"), rect(10, 17, 6, 6, "Q"), rect(11, 18, 4, 4, "y"), px(11, 18, "Y"), px(16, 26, "y"), rect(11, 9, 4, 2, "Y"), rect(10, 8, 6, 1, "k"))
const tower = (x, y, w, c, win, seed) => (cv) => { cv.rect(x, y, w, 140, c); const r = cv.rng(seed); for (let j = y + 4; j < y + 70; j += 6) for (let i = x + 2; i < x + w - 2; i += 4) if (r() < 0.42) cv.rect(i, j, 2, 3, r() < 0.8 ? win : "X") }

scene("roof", { w: 120, h: 190 },
  layer("sky", rect(0, 0, 120, 190, "A"), grad(0, 0, 120, 132, "ABMNL", "v", 0.5)),
  layer("moon", circ(80, 74, 11, "N"), circ(80, 74, 9, "Y"), circ(77, 71, 2, "C"), circ(83, 77, 2, "C"), px(83, 70, "C"), px(78, 79, "C")),
  layer("stars", ...[[14, 16], [93, 40], [22, 54], [108, 12], [90, 26]].map(([x, y]) => stamp("_star", x, y)), ...[[6, 40], [24, 32], [40, 10], [91, 51], [30, 72], [104, 62], [112, 34], [76, 8], [20, 66], [88, 60]].map(([x, y]) => px(x, y, "l"))),
  layer("far", tower(0, 100, 14, "N", "V", 3), tower(12, 88, 13, "N", "V", 5), tower(48, 94, 12, "N", "V", 7), tower(76, 90, 12, "N", "V", 9), tower(100, 92, 20, "N", "V", 11), vline(17, 80, 8, "N")),
  layer("near", tower(24, 104, 16, "O", "r", 21), tower(58, 100, 15, "O", "r", 23), tower(88, 106, 14, "O", "r", 27), tower(110, 100, 10, "O", "r", 29), rect(30, 99, 5, 5, "O"), vline(65, 92, 8, "O"), px(65, 91, "P")),
  layer("back", stamp("_tank", 13, 92), stamp("_hut", 82, 104)),
  layer("lights", wire(39, 103, 84, 106, 10, "k", { hang: "_bulb", every: 6, start: 3 })),
  layer("deck", rect(0, 138, 120, 12, "I"), hline(0, 138, 120, "F"), ...Array.from({ length: 11 }, (_, i) => line(i * 12 + 4, 139, i * 12, 149, "O")), rect(0, 150, 120, 5, "Q"), rect(0, 151, 120, 2, "F"), rect(0, 153, 120, 1, "I"), rect(0, 155, 120, 35, "R"), pattern("_nbrick", 0, 155, 120, 35)),
  layer("cast", { shade: true }, hline(15, 138, 26, "k"), hline(17, 139, 26, "k"), hline(39, 148, 17, "k"), hline(57, 148, 13, "k"), hline(82, 138, 28, "k")),
  layer("props", stamp("_crate", 39, 141), stamp("_scope", 65, 123), stamp("_pot", 24, 142), stamp("_pot", 90, 142)),
  layer("us", stamp("_kip_z", 39, 127), stamp("_kit_up", 56, 136)),
  glow("yY", { r: 9, strength: 0.35, bands: 3, where: [0, 76, 120, 80] }), glow("Y", { r: 16, strength: 0.22, bands: 3, where: [64, 58, 32, 32] }))

// ---- up next ---------------------------------------------------------------------------------------------------------
sprite("_bus", { w: 58, h: 27 },
  rect(2, 0, 54, 23, "k"), rect(0, 4, 58, 17, "k"), rect(3, 1, 52, 4, "W"), rect(1, 5, 56, 15, "d"), rect(3, 5, 52, 1, "e"), rect(1, 17, 56, 3, "c"), rect(1, 14, 56, 2, "Y"),
  ...[5, 15, 25].map((x) => [rect(x, 4, 9, 9, "k"), rect(x + 1, 5, 7, 7, "X"), line(x + 2, 10, x + 6, 5, "x")]).flat(), rect(36, 4, 8, 18, "k"), rect(37, 5, 3, 16, "X"), rect(41, 5, 2, 16, "X"), rect(46, 4, 11, 9, "k"), rect(47, 5, 10, 7, "x"), line(49, 11, 54, 5, "W"), rect(55, 16, 3, 2, "Y"),
  px(9, 9, "d"), rect(8, 10, 4, 2, "z"), rect(8, 8, 3, 2, "j"), rect(28, 10, 4, 2, "P"), rect(28, 8, 3, 2, "J"),
  circ(12, 22, 4, "k"), circ(12, 22, 2, "D"), circ(48, 22, 4, "k"), circ(48, 22, 2, "D"))
sprite("_stop", { w: 9, h: 31 }, rect(4, 8, 2, 23, "k"), rect(0, 0, 9, 10, "k"), rect(1, 1, 7, 8, "Z"), rect(2, 3, 5, 3, "W"), px(2, 6, "W"), px(6, 6, "W"), px(3, 4, "Z"), px(5, 4, "Z"))
scene("next_day", { w: 104, h: 42 },
  layer("far", ...[[4, 14, 13], [17, 8, 11], [50, 12, 13], [70, 6, 12], [84, 15, 16]].map(([x, y, w]) => rect(x, y, w, 40, "1"))),
  layer("things", stamp("_stop", 32, 11), stamp("_kip", 0, 27), stamp("_kit", 16, 30), stamp("_bus", 45, 14)))
sprite("_train", { w: 74, h: 18 },
  rect(1, 1, 72, 15, "Q"), rect(0, 4, 74, 10, "Q"), rect(2, 2, 70, 2, "l"), rect(1, 4, 72, 9, "Z"), rect(1, 11, 72, 2, "z"), hline(1, 9, 72, "y"),
  ...[4, 13, 22, 40, 49, 58].map((x) => [rect(x, 4, 7, 5, "Q"), rect(x + 1, 5, 5, 3, "Y")]).flat(), rect(35, 1, 2, 15, "Q"), rect(68, 5, 4, 4, "y"), ...[6, 14, 24, 42, 52, 62].map((x) => rect(x, 15, 5, 2, "k")))
scene("next_night", { w: 104, h: 42 },
  layer("city", tower(2, 14, 12, "O", "r", 31), tower(16, 6, 12, "O", "r", 32), tower(38, 12, 12, "O", "V", 33), tower(56, 4, 13, "O", "r", 35), tower(78, 10, 11, "O", "V", 37), tower(91, 16, 11, "O", "r", 39), vline(22, 0, 6, "O"), px(22, 0, "P")),
  layer("line", rect(0, 27, 104, 3, "Q"), hline(0, 27, 104, "F"), ...[10, 38, 66, 94].map((x) => [rect(x, 30, 4, 12, "Q"), poly([x - 4, 30, x + 8, 30, x + 4, 35, x, 35], "Q")]).flat()),
  layer("train", stamp("_train", 14, 11)), glow("yY", { r: 6, strength: 0.4, bands: 2 }))
// ground under them, repeating
sprite("ground_day", { w: 24, h: 8 }, rect(0, 0, 24, 4, "s"), hline(0, 0, 24, "S"), line(8, 1, 6, 3, "S"), line(20, 1, 18, 3, "S"), rect(0, 4, 24, 4, "U"), hline(0, 4, 24, "T"), rect(4, 6, 8, 1, "s"))
sprite("ground_night", { w: 24, h: 8 }, rect(0, 0, 24, 8, "R"), hline(0, 0, 24, "O"), rect(3, 3, 3, 3, "r"), rect(10, 3, 3, 3, "O"), rect(17, 3, 3, 3, "V"))
// ---- the sky behind the page's title ---------------------------------------------------------------------------------
sprite("title_day", { w: 150, h: 34 }, (c) => { const cloud = (x, y, w) => { c.rect(x, y + 4, w, 3, "2"); c.rect(x + 4, y + 2, w - 11, 2, "2"); c.rect(x + 7, y, Math.round(w / 3), 2, "2"); c.hline(x - 2, y + 6, w + 4, "2") }; cloud(12, 14, 30); cloud(62, 4, 24); cloud(104, 17, 36) }, grid(48, 8, "4...4\n.4.4.\n..4.."), grid(94, 12, "4...4\n.4.4.\n..4.."))
sprite("title_night", { w: 150, h: 34 }, ...[[14, 10], [74, 5], [128, 14]].map(([x, y]) => stamp("_star", x, y, { swap: { l: "F", Y: "l" } })), ...[[30, 22], [46, 6], [58, 18], [92, 22], [108, 8], [140, 26], [4, 28]].map(([x, y]) => px(x, y, "F")), line(94, 14, 100, 8, "F"), px(101, 7, "l"))
// ---- small pictures the page uses as they are, or as masks ------------------------------------------------------------
sprite("icon_today", "wwww.ww\nwwww.ww\nwwww...\nwwww.ww\n.....ww\nwwww.ww\nwwww.ww")
sprite("icon_tasks", "wwwww..\nw....ww\nw...ww.\nww.ww.w\nwwww..w\nw.w...w\nwwwwwww")
sprite("icon_calendar", ".w...w.\nwwwwwww\nwwwwwww\nw.....w\nw.w.w.w\nw.....w\nwwwwwww")
sprite("icon_study", "ww...ww\nw.www.w\nw..w..w\nw..w..w\nw..w..w\nwwwwwww\n...w...")
sprite("icon_ai", "...w...\n...w...\n..www..\nwwwwwww\n..www..\n...w...\n...w...")
sprite("icon_settings", "..w.w..\n.wwwww.\nww...ww\n.w...w.\nww...ww\n.wwwww.\n..w.w..")
sprite("icon_addons", ".www...\n.www...\nwwwww..\nwwwwwww\n.wwwwww\nwwwww..\nww.ww..")
sprite("icon_help", ".wwwww.\nww...ww\n.....ww\n...www.\n...w...\n.......\n...w...")
sprite("icon_search", ".www...\nw...w..\nw...w..\nw...w..\n.www...\n....ww.\n.....ww")
sprite("icon_timer", "..www..\n.w...w.\nw..w..w\nw..w..w\nw..ww.w\n.w...w.\n..www..")
sprite("icon_sync", "..www.w\n.w...ww\nw...www\nw......\nw.....w\n.w...w.\n..www..")
sprite("icon_sidebar", "wwwwwww\nw.w...w\nw.w.w.w\nw.ww..w\nw.w.w.w\nw.w...w\nwwwwwww")
sprite("icon_edit", ".....w.\n....www\n...www.\n..www..\n.www...\nwww....\nww.....")
sprite("tick", ".....w\n....ww\nw..ww.\nwwww..\n.ww...")
// ---- logo ------------------------------------------------------------------------------------------------------------
scene("logo", { w: 32, h: 32 }, grad(0, 0, 32, 26, "0123", "v", 0.5), circ(26, 7, 4, "Y"), rect(0, 26, 32, 6, "s"), hline(0, 26, 32, "S"), rect(0, 30, 32, 2, "U"),
  // the shop behind him
  rect(1, 4, 21, 22, "k"), rect(2, 5, 19, 21, "Z"), rect(0, 3, 23, 2, "k"), rect(1, 3, 21, 1, "W"), rect(4, 7, 5, 5, "k"), rect(5, 8, 3, 3, "Y"), rect(13, 7, 5, 5, "k"), rect(14, 8, 3, 3, "Y"),
  stamp("_kip", 12, 14))
