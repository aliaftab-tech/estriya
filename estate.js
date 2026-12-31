import gsap from "gsap";
const root = document.querySelector("#area"),
  canvas = root.querySelector("canvas"),
  ctx = canvas.getContext("2d"),
  detail = root.querySelector("aside");
const places = [
  [
    0,
    0,
    "Residences",
    "exterior",
    "Curved terraces open towards the lake, with broad overhangs shading the living rooms.",
  ],
  [
    -190,
    -70,
    "Olive court",
    "court",
    "A sheltered walk beneath mature olive trees leads to the entrance lobby.",
  ],
  [
    165,
    60,
    "Infinity pool",
    "image1",
    "A stone sun deck frames the water along the eastern edge of the garden.",
  ],
  [
    -70,
    194,
    "Lake terrace",
    "image2",
    "A quiet stretch of timber decking extends beyond the garden to the water.",
  ],
];
const start = { angle: -0.43, zoom: 1, x: 0, y: 20 },
  camera = { ...start };
const pins = places.map(([x, y, name], i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => choose(i);
  root.querySelector("#pins").append(b);
  return b;
});
let seed = 234,
  width,
  height,
  selected = -1;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const blocks = [];
for (let x = -840; x <= 840; x += 120)
  for (let y = -760; y < 120; y += 104) {
    if (Math.abs(x) < 265 && y > -210) continue;
    for (const offset of [-24, 23])
      blocks.push([
        x + offset,
        y,
        32 + random() * 10,
        36 + random() * 38,
        14 + random() * 38,
      ]);
  }
const trees = Array.from({ length: 570 }, () => [
  random() * 1650 - 825,
  random() * 890 - 760,
  5 + random() * 8,
]).filter(
  ([x, y]) =>
    Math.abs(x) > 240 || y < -110 || x < -125 || Math.abs(y - 100) < 12,
);
function render() {
  const { angle, zoom, x, y } = camera,
    c = Math.cos(angle),
    s = Math.sin(angle),
    k = Math.min(width / 710, height / 420) * zoom;
  const depth = (a, b) => a * s + b * c;
  const project = (a, b, z = 0) => [
    width * (selected >= 0 && width > 760 ? 0.32 : 0.5) +
      ((a - x) * c - (b - y) * s) * k,
    height * (selected >= 0 && width <= 760 ? 0.35 : 0.56) +
      (depth(a - x, b - y) * 0.62 - z * 0.8) * k,
  ];
  const poly = (fill, ...p) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (const v of p) ctx.lineTo(...v);
    ctx.closePath();
    ctx.fill();
  };
  function rect(a, b, w, d, h = 0) {
    return [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([u, v]) => project(a + (u * w) / 2, b + (v * d) / 2, h));
  }
  ctx.fillStyle = "#acc5c3";
  ctx.fillRect(0, 0, width, height);
  for (let i = 0; i < 45; i++)
    poly("#bed1cc", ...rect(0, 150 + i * 17, 4000, 0.85));
  poly("#e3dfd2", ...rect(0, -1840, 4000, 3960));
  for (let i = -9; i <= 9; i++) {
    poly("#faf8ef", ...rect(i * 120 + 60, -600, 12, 1450));
    if (i < 2) poly("#faf8ef", ...rect(0, i * 104 - 8, 2600, 11));
  }
  poly("#cdd0b5", ...rect(0, 8, 535, 244));
  poly("#f3eedf", ...rect(0, 88, 540, 14));
  poly("#f6f0e2", ...rect(-70, 154, 12, 128));
  poly("#bc9f80", ...rect(-70, 199, 95, 28));
  poly("#fffaf2", ...rect(165, 48, 121, 65));
  poly("#7fa8a9", ...rect(165, 48, 109, 54));
  function box(a, b, w, d, h, base = 0, hero = false) {
    const top = rect(a, b, w, d, h),
      low = rect(a, b, w, d, base);
    if (!base)
      poly(
        "#54493121",
        ...rect(a + h * 0.42, b + h * 0.28, w + h * 0.65, d + h * 0.45),
      );
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      if (top[j][0] >= top[i][0]) continue;
      poly(
        hero ? (i % 2 ? "#605448" : "#897764") : i % 2 ? "#bcb7a9" : "#d0cbbc",
        low[i],
        low[j],
        top[j],
        top[i],
      );
    }
    poly(hero ? "#faf1d8" : "#f9f7ef", ...top);
  }
  const items = [...blocks, ...trees, [0, 0, 170, 79, 85]].sort(
    (a, b) => depth(a[0], a[1]) - depth(b[0], b[1]),
  );
  for (const item of items) {
    const [a, b, w] = item;
    if (item.length === 3) {
      const [u, v] = project(a, b, w);
      ctx.fillStyle = a % 3 > 1 ? "#909970" : "#abb18a";
      ctx.beginPath();
      ctx.ellipse(u, v, w * k * 0.7, w * k, 0, 0, 7);
      ctx.fill();
    } else if (w === 170) {
      for (let i = 0; i < 5; i++) {
        box(a, b, 155, 68, i * 16 + 14, i * 16, true);
        box(a, b, 170, 79, i * 16 + 16, i * 16 + 14);
      }
    } else box(...item);
  }
  pins.forEach((pin, i) => {
    const [u, v] = project(places[i][0], places[i][1], i === 0 ? 90 : 0);
    pin.style.left = u + "px";
    pin.style.top = v + "px";
    pin.hidden = selected !== -1 && selected !== i;
  });
}
new ResizeObserver(() => {
  width = root.clientWidth;
  height = root.clientHeight;
  const d = Math.min(devicePixelRatio, 2);
  canvas.width = width * d;
  canvas.height = height * d;
  ctx.scale(d, d);
  render();
}).observe(root);
function fly(values) {
  gsap.to(camera, {
    ...values,
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1.1,
    onUpdate: render,
    overwrite: true,
    ease: "power3.inOut",
  });
}
function choose(i) {
  selected = i;
  const [x, y, title, img, copy] = places[i];
  detail.hidden = false;
  detail.querySelector("h3").textContent = title;
  detail.querySelector("p").textContent = copy;
  detail.querySelector(".label").textContent = "Estriya / 0" + (i + 1);
  const url = "/" + img + ".webp";
  detail.querySelector("img").src = window.estriyaAssets?.[url] || url;
  detail.querySelector("button").focus({ preventScroll: true });
  fly({ angle: i % 2 ? 0.45 : -0.28, x, y, zoom: 1.5 });
}
function reset() {
  const old = selected;
  selected = -1;
  detail.hidden = true;
  fly(start);
  render();
  pins[old]?.focus({ preventScroll: true });
}
detail.querySelector("button").onclick = reset;
root.onkeydown = (e) => {
  if (e.key === "Escape" && selected >= 0) reset();
};
root.querySelectorAll(".tools button").forEach(
  (button, i) =>
    (button.onclick = () => {
      if (i === 4) return reset();
      if (i < 2) fly({ angle: camera.angle + (i ? 1 : -1) * 0.5 });
      else
        fly({
          zoom: Math.min(
            2.4,
            Math.max(0.78, camera.zoom + (i === 2 ? 0.25 : -0.25)),
          ),
        });
    }),
);
canvas.onpointerdown = (e) => {
  gsap.killTweensOf(camera);
  canvas.setPointerCapture(e.pointerId);
  let last = e.clientX;
  canvas.onpointermove = (event) => {
    camera.angle += (event.clientX - last) * 0.006;
    last = event.clientX;
    render();
  };
};
canvas.onlostpointercapture = () => (canvas.onpointermove = null);
