// Hand-drawn pixel prints, shared by the room, gallery and completion card.
export const coachNames = ["Rufus", "Enzo", "Pascal"];
const letters = {
  A: "0e11111f111111",
  B: "1e11111e11111e",
  C: "0f10101010100f",
  D: "1e11111111111e",
  E: "1f10101e10101f",
  F: "1f10101e101010",
  G: "0f10101711110f",
  H: "1111111f111111",
  I: "1f04040404041f",
  J: "0702020212120c",
  K: "11121418141211",
  L: "1010101010101f",
  M: "111b1515111111",
  N: "11191515131111",
  O: "0e11111111110e",
  P: "1e11111e101010",
  Q: "0e11111115120d",
  R: "1e11111e141211",
  S: "0f10100e01011e",
  T: "1f040404040404",
  U: "1111111111110e",
  V: "11111111110a04",
  W: "1111111515150a",
  X: "11110a040a1111",
  Y: "11110a04040404",
  Z: "1f01020408101f",
  "!": "04040404040004",
};
function surface(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  return ctx;
}
const night = "#201b35",
  ivory = "#fff1d0",
  sun = "#ffcb4d",
  coral = "#fa6964",
  aqua = "#75efcc";
function drawRect(ctx) {
  return (c, x, y, w, h) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
}
function label(ctx, word, x, y, c, s = 1, sy = s) {
  const rect = drawRect(ctx);
  const left = Math.round(x - ((word.length * 6 - 1) * s) / 2);
  [...word].forEach((key, i) => {
    if (!letters[key]) return;
    letters[key].match(/../g).forEach((bits, j) => {
      for (let k = 0; k < 5; k++)
        if (parseInt(bits, 16) & (16 >> k))
          rect(c, left + (i * 6 + k) * s, y + j * sy, s, sy);
    });
  });
}
function sprite(ctx, x, y, unit, palette, rows) {
  const rect = drawRect(ctx);
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (palette[ch])
        rect(palette[ch], x + i * unit, y + j * unit, unit, unit);
    }),
  );
}
function star(r, x, y, c) {
  r(c, x - 2, y, 5, 1);
  r(c, x, y - 2, 1, 5);
}
export function makePrint(kind, pet = 0) {
  const ctx = surface(72, 88),
    r = drawRect(ctx);
  const palette = {
    k: night,
    w: ivory,
    y: sun,
    r: coral,
    m: aqua,
    l: "#bb9aff",
    p: "#ed90ad",
    o: "#ee873b",
    b: "#5f568b",
    s: "#ae5544",
    g: "#318571",
  };
  const title = (str, y, c = ivory, s = 1, sy = s) =>
    label(ctx, str, 36, y, c, s, sy);
  const bg = {
    pad: "#352261",
    portrait: ["#614052", "#285965", "#443278"][pet],
    dragon: "#172e48",
    hawk: "#e97446",
    pulp: "#24182d",
    past: "#29274e",
  }[kind];
  r(bg, 0, 0, 72, 88);
  if (kind === "pad") {
    for (let i = 0; i < 6; i++)
      r(
        ["#e75994", "#fc8965", "#ffcd63", "#72f3ca", "#529edf", "#918bea"][i],
        10 + i * 9,
        0,
        9,
        19,
      );
    r(night, 0, 7, 72, 16);
    title("GAME ON", 9, sun, 1, 2);
    for (let i = 0; i < 5; i++) r("#693885", 0, 63 + i * 5, 72, 1);
    for (let x = -3; x <= 3; x++)
      for (let i = 0; i < 25; i++)
        r("#693885", 36 + x * (4 + (i >> 1)), 63 + i, 1, 1);
    sprite(ctx, 3, 26, 3, palette, [
      ".......kkkkk..........",
      ".......k...k..........",
      "....kkkk...k..........",
      "..kkkkkkkkkkkkkkkkkk..",
      ".kwwwwwwwwwwwwwwwwwwk.",
      ".kwwwkwwwwwwwwwrwwwwk.",
      "kwwwwkwwwwwwwwrrrwwwwk",
      "kwwkkkkkwwwwwwwrwwywwk",
      "kwwwwkwwwbbbbwmmwyyywk",
      "kwwwwkwwwbbbbwmmwwywwk",
      "kwwwwwwkkkkkkkkwwwwwwk",
      "klllllk........klllllk",
      ".kkkkk..........kkkkk.",
    ]);
    star(r, 8, 30, ivory);
    star(r, 57, 33, aqua);
    star(r, 34, 73, sun);
  } else if (kind === "portrait") {
    title(coachNames[pet].toUpperCase(), 6, sun, 2);
    for (let y = -25; y <= 25; y++) {
      const w = Math.round(Math.sqrt(625 - y * y));
      r(["#ffad88", "#ffa786", "#86e6ce"][pet], 36 - w, 49 + y, w * 2, 1);
    }
    drawPet(pet, (c, x, y, w, h) => r(c, x * 2 + 4, y * 2 + 17, w * 2, h * 2));
    for (const [x, y] of [
      [6, 31],
      [65, 65],
      [10, 69],
      [62, 28],
    ])
      star(r, x, y, ivory);
    title(["TABBY", "FRENCHIE", "CHAMELEON"][pet], 77, ivory);
  } else if (kind === "dragon") {
    title("DRAGON PAGE", 5, sun, 1, 2);
    for (let i = 0; i < 3; i++)
      r("#254664", 5 + i * 6, 24 + i * 4, 62 - 12 * i, 46 - i * 8);
    sprite(ctx, 3, 20, 3, palette, [
      "....m.....y...y.......",
      "...mm....ym..ym.......",
      "..mgm...ymmmmmmm......",
      ".mggmm..mmmwkmmy......",
      "mgggmmm.mmmkkmmmmm....",
      "mgmgm..gmmmmmmmmmm....",
      "m..mm..gmmyyykk....r..",
      "...m...gmmyy....rryr..",
      "......ggmmmy....ryyyrr",
      ".....ggmmmmyy.....rr..",
      "m...ggmmmmmmyy........",
      "mmgggmmgmmmmyy........",
      ".mmmmmgmmggmm.........",
      "...gggmmm..mmm........",
      ".....www...www........",
      "..wwwwwwwwwwwwwwww....",
      "..yyyyyyyyyyyyyyyy....",
    ]);
    star(r, 9, 46, sun);
    star(r, 61, 27, ivory);
    title("INPOSITION", 76, aqua);
  } else if (kind === "hawk") {
    r(night, 0, 0, 72, 24);
    title("TONY", 3, ivory);
    title("SQUAWK", 13, sun);
    for (let i = 0; i < 7; i++)
      r(i % 2 ? "#fa9955" : "#ffb657", 0, 25 + i * 6, 72, 3);
    for (let i = 0; i < 6; i++) r(night, i * 4, 66 - i * 3, 3, 2);
    sprite(ctx, 3, 25, 3, palette, [
      ".........kkkk.........",
      "........krrrrk........",
      ".......krrrrrrk.......",
      ".......kwwwwwkkkk.....",
      "k......kwkkwwk........",
      "kskk...kwwwkyyy.......",
      "kssskkkkswwwky........",
      ".kkssssskswwk.........",
      "...kksssskwwk...kk....",
      ".....kkssskk..kkmmk...",
      "....kskkykykkkmmkk....",
      "...kk..kyymmmkk.w.....",
      "....kkkmmmkkk..kwk....",
      "..kkmmmkkk............",
      "..kmmkk...............",
      "...kk.w...............",
      ".....kwk..............",
    ]);
    r(night, 0, 77, 72, 11);
    title("PRO SKATER", 79, ivory);
  } else if (kind === "past") {
    title("BACK", 4, sun, 2);
    title("TO THE", 22, ivory);
    for (let i = 0; i < 7; i++) r("#534788", 0, 43 + i * 3, 72, 1);
    sprite(ctx, 0, 29, 3, palette, [
      ".................w......",
      "................w.......",
      "...............w........",
      "..............wwww......",
      "................w.......",
      ".......wwwwww..w........",
      "......wmmmmmkw..........",
      ".....wmmmmmmkkw.........",
      "....wwwwwwwwwwwwww..y...",
      "...wlllkkkkklllllrwyyrrr",
      "..wyllkkbbkklllkkllwyyyy",
      "..kkkkkkbbkkkkkbbkkkrrrr",
      ".....kkbbkk...kbbk......",
      "......kkkk....kkkk......",
    ]);
    star(r, 9, 33, sun);
    star(r, 62, 41, aqua);
    title("PAST", 72, "#ff9656", 2);
  } else if (kind === "pulp") {
    // An orange in sunglasses takes a break on a sheet of sandpaper.
    r("#c63139", 0, 0, 72, 30);
    title("PULP", 4, night, 2);
    title("PULP", 3, sun, 2);
    title("FRICTION", 20, sun);
    for (let i = 0; i < 9; i++) r("#49213a", i * 9, 30, 3, 38);
    r("#e9915a", 0, 65, 72, 15);
    for (let i = 0; i < 83; i++)
      r(
        i % 2 ? "#904338" : "#ffc16b",
        (i * 37) % 72,
        66 + ((i * 7) % 13),
        1,
        1,
      );
    sprite(ctx, 2, 31, 2, palette, [
      "..........ggg.....................",
      "...........mmgg...g...............",
      ".............ggggg................",
      "..........kkkkkkkk................",
      "........kkooooooookk..............",
      ".......koyyoooooooook.............",
      "......koyooooooooooook............",
      "......kkkkkkkkkkkkkkkk.......ww...",
      "......kwkkkkkkokkkkwkk......w.....",
      "......kkwkkkkookkkkkok......w.....",
      "......kokkkkoooookkook....wwwww...",
      "......kooooooooooooook....wyyyw...",
      ".......kooooookkkooookkkkkwyyyw...",
      "........koooooooooook.....wyyyw...",
      ".......kkkkooooookkk......wwwww...",
      "......kk...kkkkkk..kkkkkk.........",
      "....kkk....kk..kk.......k.........",
      "..kkkkkkkkkkkkkkkkkkkkkkkkkk......",
    ]);
    title("EXTRA PULP", 80, ivory);
  }
  return ctx.canvas;
}
export function drawPet(id, px) {
  const dark = "#292038",
    white = "#fff2d6",
    rose = "#ff8396",
    base = ["#ed803e", "#edb469", "#82ca61"][id];
  if (id === 2) {
    px(dark, 4, 12, 24, 12);
    px(dark, 7, 8, 18, 18);
    px(base, 5, 13, 22, 10);
    px(base, 8, 9, 16, 16);
    for (let i = 0; i < 3; i++) px("#479b61", 12 + i * 3, 7 - i, 2, 6);
    for (const x of [4, 19]) {
      px(dark, x, 10, 10, 10);
      px("#d4ec72", x + 1, 11, 8, 8);
      px(dark, x + 3, 13, 4, 5);
      px(white, x + 3, 13, 2, 2);
    }
    px("#306044", 12, 22, 8, 1);
    px(rose, 7, 20, 3, 1);
    px(rose, 22, 20, 3, 1);
  } else {
    for (const x of [6, 20]) {
      px(dark, x, 4, 6, 12);
      px(dark, x - 1, 6, 8, 8);
      px(base, x, 6, 6, 9);
      px(rose, x + 1, 7, 4, 6);
    }
    px(dark, 4, 13, 24, 10);
    px(dark, 6, 10, 20, 15);
    px(dark, 9, 23, 14, 4);
    px(base, 5, 14, 22, 8);
    px(base, 7, 11, 18, 13);
    px(white, 10, 21, 12, 5);
    if (id === 0) {
      for (const x of [11, 15, 19]) px("#b75630", x, 11, 2, 3);
      for (const x of [6, 23]) px("#b75630", x, 20, 3, 1);
    } else px(white, 15, 11, 2, 9);
    for (const x of [9, 20]) {
      px(dark, x, 16, 3, 4);
      px(white, x, 16, 1, 1);
    }
    px(white, 11, 20, 10, 4);
    px(id === 1 ? dark : rose, 14, 20, 4, 2);
    px(dark, 15, 22, 2, 1);
    px(dark, 13, 23, 6, 1);
    if (id === 1) px(rose, 16, 24, 3, 3);
  }
}
export const awards = ["Bench Builder", "Fault Finder", "System Defender"];
const metals = [
  ["#ffbf85", "#ce7247", "#8f4532"],
  ["#fffdf5", "#aac6dd", "#56789b"],
  ["#fff19e", "#ffc043", "#ce772a"],
];
export function cupImage(i) {
  const ctx = surface(24, 24);
  const [a, b, c] = metals[i];
  sprite(ctx, 0, 0, 1, { k: night, h: a, m: b, s: c, w: ivory, g: aqua }, [
    "........................",
    ".....kkkkkkkkkkkkkk.....",
    ".....khhhhhhhhhhhmk.....",
    "..kkkkmmmmmmmmmmmkkkkk..",
    ".khhhkhhmmmmmmmmmskhhhk.",
    ".kmkkkhhmmmhwmmmmskkkmk.",
    ".kmk.khhmmhhhmmmmsk.kmk.",
    ".ksk.khhmhhwhhmmmsk.ksk.",
    "..kmkkhmmmhhhmmmmskkmk..",
    "..ksmkhmmmmhmmmmmksmsk..",
    "...ksmkhmmmmmmmmskmsk...",
    "....kkkshmmmmmmsskkk....",
    ".......ksshmmmssk.......",
    "........kkshmskk........",
    "..........khmk..........",
    "..........khmk..........",
    ".........khhmmk.........",
    ".......kkhhhhmmkk.......",
    "......kkkkkkkkkkkk......",
    "......kssssssssssk......",
    ".....kksshhhhhhsskk.....",
    ".....kssssmmmmssssk.....",
    ".....kkkkkkkkkkkkkk.....",
    "........................",
  ]);
  return ctx.canvas;
}
export function makeCertificate(name, date, id, species, earnedTrophies = []) {
  const ctx = surface(1800, 1260),
    r = drawRect(ctx);
  const text = (
    str,
    y,
    size,
    c = night,
    font = "monospace",
    x = 900,
    width = 1510,
  ) => {
    ctx.textAlign = "center";
    ctx.fillStyle = c;
    ctx.font = "bold " + size + "px " + font;
    ctx.fillText(str, x, y, width);
  };
  const teal = "#136861";
  r(night, 0, 0, 1800, 1260);
  r(sun, 29, 29, 1742, 1202);
  r(night, 37, 37, 1726, 1186);
  r(ivory, 58, 58, 1684, 1144);
  for (const x of [96, 1704])
    for (const y of [96, 1164]) {
      const dx = x === 96 ? 1 : -1,
        dy = y === 96 ? 1 : -1;
      r(teal, x, y, dx * 163, dy * 7);
      r(teal, x, y, dx * 7, dy * 116);
      r(night, x + dx * 27, y + dy * 27, dx * 21, dy * 21);
      r("#e09627", x + dx * 27, y + dy * 58, dx * 21, dy * 21);
    }
  label(ctx, "BYTE BENCH", 900, 120, teal, 9);
  text("CERTIFICATE OF COMPLETION", 254, 45);
  r("#e9b44d", 330, 296, 1140, 5);
  for (const x of [298, 1502]) {
    r(teal, x - 6, 278, 12, 42);
    r(teal, x - 21, 293, 42, 12);
  }
  text(name || "Well done, builder!", 432, 82, night, "sans-serif");
  text("You completed Byte Bench!", 543, 65, teal, "sans-serif");
  text("All three training levels completed", 621, 37);
  // Display the actual trophies earned by the player
awards.forEach((title, i) => {
    const x = 454 + i * 446;

    // Match the earned achievement to its trophy color
    const trophyColors = {
        "Bronze Trophy": 0,
        "Silver Trophy": 1,
        "Gold Trophy": 2
    };

    const trophyIndex = trophyColors[earnedTrophies[i]];

    // Draw the earned trophy
    if (trophyIndex !== undefined) {
        ctx.drawImage(cupImage(trophyIndex), x - 96, 664, 192, 192);
    }

    // Preserve the original achievement title
    text(title, 904, 34, night, "monospace", x, 408);
});
  r("#d39d56", 200, 964, 1400, 4);
  drawPet(id, (c, x, y, w, h) => r(c, 216 + x * 5, 980 + y * 5, w * 5, h * 5));
  ctx.textAlign = "left";
  ctx.fillStyle = teal;
  ctx.font = "bold 30px monospace";
  ctx.fillText("COACHED BY", 400, 1043);
  ctx.fillText("COMPLETED ON", 1140, 1043);
  ctx.font = "bold 39px monospace";
  ctx.fillStyle = night;
  ctx.fillText(coachNames[id] + " the " + species, 400, 1101, 670);
  ctx.fillText(date, 1140, 1101, 440);
  return ctx.canvas;
}
