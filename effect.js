document.body.style.background = "#f2f2f2";
function gradient(x, y, X, Y, ...colors) {
  const g = c.createLinearGradient(x, y, X, Y);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function glow(x, y, r, light, dark) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, light);
  g.addColorStop(1, dark);
  return g;
}
function shadow(blur = 0, y = 0, color = "#0004") {
  c.shadowColor = blur ? color : "transparent";
  c.shadowBlur = blur;
  c.shadowOffsetY = y;
}
function stroke(points, color, width = 1) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineJoin = c.lineCap = "round";
  c.stroke();
}
function cable(x, y, dx, dy, swing) {
  const path = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    return [
      x + dx * t + swing * sin(t * Math.PI),
      y + dy * t - 30 * sin(t * Math.PI),
    ];
  });
  stroke(path, "#161619", 6);
  stroke(
    path.map(([x, y]) => [x, y - 1]),
    "#555",
    1.5,
  );
}
function metal(y, h) {
  return gradient(0, y, 0, y + h, "#fff", "#b5b5b7", "#f4f4f5", "#88898b");
}
document.body.style.background = "#fff";
const links = [
  ["Scrut", "scrut.io", "https://www.scrut.io", "#0ca89d"],
  ["GitHub", "github.com", "https://github.com/nihal-nihal", "#212326"],
  ["Next.js", "nextjs.org", "https://nextjs.org", "#704de2"],
];
let active = -1,
  last = 0,
  size = 0,
  X = 190,
  Y = 190,
  angle = 0,
  pressed = -1;
const lines = [
  "I spend my days figuring out how to make",
  "complicated things feel a little easier.",
  "I design security tools at",
  "In the evenings I try out small ideas.",
  "Some find a home on",
  "I prototype interactions in",
  "I like interfaces that invite you to play,",
  "even if it’s only for a moment.",
];
const positions = [
  [272, 150],
  [274, 198],
  [292, 222],
];
canvas.addEventListener("pointerleave", () => (active = -1));
run(
  380,
  380,
  (dt, t) => {
    lines.forEach((line, i) => {
      const j = positions.findIndex(([, y]) => y === 102 + i * 24);
      c.font = "400 15px system-ui";
      const w = c.measureText(line).width,
        extra = j < 0 ? 0 : [52, 68, 70][j];
      text(line, 190 - extra / 2, 102 + i * 24, 15, "#777", 400);
      if (j >= 0) positions[j][0] = 194 + w / 2;
    });
    positions.forEach(([x, y], i) => {
      const w = [44, 60, 62][i];
      box(x - w / 2 - 3, y - 10, w + 6, 21, 0, "white");
      text(links[i][0], x, y, 16, "#222", "italic 500");
      stroke(
        [
          [x - w / 2, y + 9],
          [x + w / 2, y + 9],
        ],
        "#777",
      );
    });
    box(
      0,
      70,
      380,
      250,
      0,
      gradient(
        0,
        75,
        0,
        296,
        "white",
        "#ffffff00",
        "#ffffff00",
        "#ffffff00",
        "white",
      ),
    );
    size = mix(size, active < 0 ? 0 : 1, 1 - exp(-dt * 19));
    if (size < 0.005) return;
    const [name, url, , ink] = links[last];
    angle = mix(angle, (pointer.x - X) * 0.009, 1 - exp(-dt * 12));
    X = mix(X, clamp(pointer.x, 82, 292), 1 - exp(-dt * 23));
    Y = mix(Y, pointer.y, 1 - exp(-dt * 23));
    c.translate(X, Y);
    c.scale(size, size);
    c.save();
    c.rotate(-0.76 + angle);
    shadow(9, 5);
    box(
      -7,
      68,
      14,
      44,
      5,
      gradient(-7, 0, 7, 0, "#935a21", "#fff6a8", "#976023"),
    );
    box(
      -10,
      99,
      20,
      93,
      8,
      gradient(-10, 0, 10, 0, "#401108", "#d95c35", "#923224", "#391005"),
    );
    shadow();
    box(-11, 97, 22, 8, 3, metal(97, 8));
    c.restore();
    shadow(14, 7);
    dot(
      0,
      0,
      81,
      gradient(
        -75,
        -50,
        65,
        48,
        "#794619",
        "#fff5a8",
        "#af7429",
        "#ffefa9",
        "#81461a",
      ),
    );
    shadow();
    dot(0, 0, 74, "#49331a");
    c.save();
    dot(0, 0, 71, "#fff");
    c.clip();
    c.translate((positions[last][0] - pointer.x) * 0.65, 0);
    box(-110, -74, 220, 41, 0, ink);
    text(name, -8, -48, 15, "#fff");
    if (last === 1) {
      text("nihal-nihal", 0, -13, 17);
      for (let i = 0; i < 112; i++)
        box(
          -70 + (i % 16) * 9,
          6 + floor(i / 16) * 9,
          7,
          7,
          1,
          ["#ddd", "#98dc96", "#398a41"][floor(abs(sin(i * 73)) * 2.5)],
        );
    } else {
      text(last ? "Next.js" : "Security & trust", 0, -8, 20);
      for (let i = 0; i < 3; i++) {
        box(-68 + i * 47, 14, 42, 50, 6, ink + "22");
        dot(-46 + i * 47, 36, 10, ink);
      }
    }
    dot(
      0,
      0,
      72,
      gradient(-48, -52, 50, 50, "#fff8", "#ffffff00", "#ffffff00", "#bbb5"),
    );
    c.restore();
    box(-58, 89, 116, 30, 16, "#191919");
    text(url, 0, 103, 13, "white", 500);
  },
  (t, x, y) => {
    active = positions.findIndex(
      ([a, b], i) => abs(x - a) < [27, 36, 36][i] && abs(y - b) < 12,
    );
    if (active >= 0) {
      last = active;
      if (size < 0.01) {
        X = x;
        Y = y;
      }
    }
    if (t === "start") pressed = {active,x,y};
    if (pressed && hypot(x-pressed.x,y-pressed.y)>6) pressed=null;
    if (
      t === "end" &&
      pressed?.active === active &&
      active >= 0 &&
      typeof window.open === "function"
    )
      window.open(links[active][2], "_blank", "noopener,noreferrer");
  },
);
