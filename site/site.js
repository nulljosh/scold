// The bird's eye is a D-pad. Left and right change the light, up and down make it peck.
const root = document.documentElement, bird = document.querySelector(".bird"), eye = document.querySelector(".eye");
const lights = ["jay", "night", "lamp"], bars = { jay: "#1B5CFF", night: "#0B1533", lamp: "#FFCA30" };
let at = 0;
function light(step) {
  at = (at + step + lights.length) % lights.length;
  root.dataset.light = lights[at];
  document.querySelector("meta[name=theme-color]").content = bars[lights[at]];
}
function peck() {
  bird.classList.remove("peck");
  void bird.offsetWidth;
  bird.classList.add("peck");
}
eye.addEventListener("click", e => {
  const r = eye.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
  peck();
  if (e.detail === 0 || Math.abs(x) >= Math.abs(y)) light(e.detail !== 0 && x < 0 ? -1 : 1);
});
eye.addEventListener("keydown", e => {
  const go = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 0, ArrowDown: 0 }[e.key];
  if (go === undefined) return;
  e.preventDefault();
  peck();
  if (go) light(go);
});

const word = document.querySelector(".try");
for (const b of document.querySelectorAll(".weights button")) b.addEventListener("click", () => {
  word.style.fontWeight = b.dataset.w;
  for (const o of document.querySelectorAll(".weights button")) o.setAttribute("aria-pressed", o === b);
});
