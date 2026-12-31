import { installMotion } from "./motion.js";
import { finder } from "./finder.js";
import "./estate.js";
import { initJourney } from "./journey.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const $ = (selector) => document.querySelector(selector);
const asset = (path) => window.estriyaAssets?.[path] || path;
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const photos = [
  ["exterior", "Travertine terraces above Lake Como"],
  ["image0", "Lake-facing living room"],
  ["image1", "Pool shaded by an olive tree"],
  ["image2", "Private terrace at sunset"],
];
const scene = $(".scene");
let slide = 0,
  revision = 0;
async function change(step) {
  slide = (slide + step + photos.length) % photos.length;
  const ticket = ++revision;
  const img = new Image();
  const [src, description] = photos[slide];
  img.src = asset("/" + src + ".webp");
  img.alt = description;
  try {
    await img.decode();
  } catch {
    if (ticket === revision) $("#caption").textContent = "Photo unavailable";
    return;
  }
  if (ticket !== revision) return;
  const previous = scene.lastElementChild;
  gsap.killTweensOf(scene.children);
  scene.replaceChildren(previous, img);
  $("#num").textContent = "0" + (slide + 1);
  $("#caption").textContent = description;
  $(".track").style.setProperty("--progress", (slide + 1) * 25 + "%");
  if (!motion.matches) {
    previous.remove();
    return;
  }
  gsap.set(previous, { clipPath: "none" });
  gsap.fromTo(
    img,
    {
      clipPath: step > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
      scale: 1.12,
    },
    {
      clipPath: "inset(0 0 0 0)",
      scale: 1,
      duration: 1.1,
      ease: "power3.inOut",
      onComplete: () => previous.remove(),
    },
  );
}
$(".prev").onclick = () => change(-1);
$(".next").onclick = () => change(1);
$("#home").onkeydown = (e) => {
  if (e.key === "ArrowLeft") change(-1);
  if (e.key === "ArrowRight") change(1);
};
let touch;
$("#home").ontouchstart = (e) => (touch = e.touches[0]);
$("#home").ontouchend = (e) => {
  const end = e.changedTouches[0],
    dx = end.clientX - touch.clientX;
  if (
    Math.abs(dx) > 55 &&
    Math.abs(dx) > Math.abs(end.clientY - touch.clientY) * 1.5
  )
    change(dx < 0 ? 1 : -1);
};
initJourney();
installMotion();
function openPanel(panel) {
  document.querySelector("dialog[open]")?.close();
  panel.showModal();
  if (motion.matches)
    gsap.fromTo(
      panel,
      {
        opacity: 0,
        x: panel.id === "drawer" ? -90 : 0,
        y: panel.id === "drawer" ? 0 : 25,
      },
      { opacity: 1, x: 0, y: 0, duration: 0.45, ease: "power3.out" },
    );
}
document.querySelectorAll("dialog").forEach((panel) => {
  panel.querySelector(".close").onclick = () => panel.close();
  panel.onclick = (e) => {
    if (e.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      panel.close();
  };
});
$("#menu").onclick = () => openPanel($("#drawer"));
document
  .querySelectorAll("nav a")
  .forEach((a) => (a.onclick = () => $("#drawer").close()));
const residences = [
  ["Garden Suite", 1, 88, 24, 0],
  ["Lake Residence", 2, 146, 38, 1],
  ["The Penthouse", 3, 231, 82, 2],
];
let selected = 0;
function select(i) {
  selected = i;
  const [, beds, area, terrace, pic] = residences[i];
  const img = $(".collection img");
  img.src = asset("/image" + pic + ".webp");
  img.alt = photos[pic + 1][1];
  if (motion.matches)
    gsap.fromTo(img, { opacity: 0 }, { opacity: 1, duration: 0.6 });
  $("#specs").textContent =
    beds +
    " bedroom" +
    (beds > 1 ? "s" : "") +
    " · " +
    area +
    " m² interior · " +
    terrace +
    " m² terrace";
  Array.from($("#options").children).forEach((el, j) =>
    el.setAttribute("aria-pressed", i === j),
  );
}
residences.forEach(([name], i) => {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => select(i);
  $("#options").append(button);
  $("select").add(new Option(name));
});
select(0);
let apartment = "";
finder(residences, openPanel, (type, id) => {
  select(type);
  apartment = id;
  $("#plan").click();
});
$("#layout").addEventListener("close", () => {
  apartment = "";
});
$("#plan").onclick = () => {
  const [name, n] = residences[selected];
  $("#planTitle").textContent = name + (apartment ? " · " + apartment : "");
  const w = 450 / n;
  const beds = Array.from(
    { length: n },
    (_, i) =>
      `<g transform="translate(${15 + i * w} 15)"><path d="M0 109V0H${w}V109h-12m-24 0H0"/><rect x="${w / 2 - 26}" y="5" width="52" height="64"/><path d="M${w / 2 - 26} 20h52"/><text x="${w / 2}" y="91">Bedroom ${i + 1}</text></g>`,
  ).join("");
  $("#drawing").innerHTML =
    `<svg viewBox="0 0 480 365" role="img" aria-label="${n} bedrooms, bathroom, living and dining space, kitchen and lake-facing terrace" fill="none" stroke="#564f40" stroke-width="2" text-anchor="middle"><style>#drawing text{font:14px Manrope;fill:#38382f;stroke:none}</style>
 ${beds}<path d="M15 124v150h450V124M15 155h92v15m0 24v80M365 274v-81h100M18 276v56h444v-56" />
 <path stroke-width="1" d="M122 263v-58h16v42h83v16zM253 192h76v45h-76zM373 202h82v64h-12v-52h-70z"/><text x="60" y="220">Bath</text><text x="183" y="191">Living</text><text x="291" y="220">Dining</text><text x="405" y="247">Kitchen</text><text x="240" y="309">Terrace · Lake view</text></svg>`;
  openPanel($("#layout"));
};
const form = $("form"),
  draft = $("#draft"),
  copy = $("#draft .pill");
function edit() {
  form.hidden = false;
  draft.hidden = true;
}
document.querySelectorAll(".enquire").forEach(
  (button) =>
    (button.onclick = () => {
      edit();
      while ($("select").length > 4) $("select").remove(4);
      $("select").selectedIndex = $("#layout").open ? selected + 1 : 0;
      if (apartment && $("#layout").open) {
        const option = new Option(residences[selected][0] + " · " + apartment);
        $("select").add(option);
        option.selected = true;
      }
      openPanel($("#contact"));
    }),
);
form.onsubmit = (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  $("#draft textarea").value =
    `Estriya — ${data.interest}\n\n${data.message || "Please contact me with more details."}\n\n${data.name}\n${data.email}`;
  form.hidden = true;
  draft.hidden = false;
  copy.textContent = "Copy draft";
  copy.focus();
};
$("#draft .line").onclick = edit;
copy.onclick = async () => {
  const field = $("#draft textarea");
  try {
    await navigator.clipboard.writeText(field.value);
    copy.textContent = "Copied";
  } catch {
    field.select();
    copy.textContent = "Select and copy";
  }
};

// Public sales channels only. Leave blank until the project owner confirms them.
const salesEmail = import.meta.env.VITE_SALES_EMAIL?.trim();
const whatsapp = import.meta.env.VITE_WHATSAPP?.replace(/\D/g, "");
if (salesEmail || whatsapp) {
  const channels = document.createElement("div");
  $("#contact h3").after(channels);
  function link(label, url) {
    const el = document.createElement("a");
    el.className = "line";
    el.textContent = label;
    el.href = url;
    channels.append(el, document.createElement("br"));
  }
  if (salesEmail) link(salesEmail, "mailto:" + salesEmail);
  if (whatsapp) link("WhatsApp +" + whatsapp, "https://wa.me/" + whatsapp);
  $("#note").textContent =
    "Contact us directly above or create a draft to copy.";
}
