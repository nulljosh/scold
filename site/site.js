// Shared by every page: the bar, things that rise in, game clips, the jays on the footer, and the brand page's toys.
const all = (s, el = document) => [...el.querySelectorAll(s)], one = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const bar = one(".bar"), top_ = one(".hero, .bhero"), birds = one(".birds");
let due = false;
function scrolled() {
  due = false;
  if (top_) bar.classList.toggle("solid", scrollY > (one(".hero") ? 110 : top_.offsetHeight - 90));
  if (!calm.matches) {
    if (scrollY < innerHeight * 1.2) one(".hero")?.style.setProperty("--p", scrollY);
    // The yellow flock climbs up as you reach it.
    if (birds) {
      const r = birds.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) birds.style.setProperty("--in", Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height * 1.25))).toFixed(3));
    }
  }
}
addEventListener("scroll", () => { if (!due) { due = true; requestAnimationFrame(scrolled); } }, { passive: true });
scrolled();

const seen = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
all(".rise").forEach(el => seen.observe(el));

// Clips load when they are close and play only while you can see them.
const clips = new IntersectionObserver(list => list.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) return v.pause();
  if (!v.src) { v.src = v.dataset.src; v.addEventListener("playing", () => v.classList.add("on"), { once: true }); }
  v.play().catch(() => {});
}), { rootMargin: "80px" });
if (!calm.matches && !navigator.connection?.saveData) all("video[data-src]").forEach(v => clips.observe(v));

// Footer: shoo them off. They come back.
const perches = all(".perch"), shoo = one(".shoo");
const gone = new Set();
perches.forEach((b, i) => b.addEventListener("click", () => {
  if (gone.has(b)) return;
  gone.add(b);
  const way = i % 2 ? -1 : 1, svg = b.firstElementChild;
  svg.animate([{ transform: "none" }, { transform: "translateY(12%) scaleY(.8)", offset: .15 }, { transform: `translate(${way * 420}%,-520%) rotate(${way * 50}deg)` }],
    { duration: calm.matches ? 0 : 900, easing: "ease-in", fill: "forwards" });
  dispatchEvent(new CustomEvent("peep"));
  shoo.textContent = ["Rude.", "And another.", "They live here, you know.", "One left.", "Lovely. Now it's just a word."][gone.size - 1];
  if (gone.size < perches.length) return;
  setTimeout(() => {
    shoo.textContent = "They always come back.";
    perches.forEach((p, k) => {
      const s = p.firstElementChild;
      s.getAnimations().forEach(a => a.cancel());
      s.animate([{ transform: "translateY(-600%)" }, { transform: "translateY(0)", offset: .7 }, { transform: "scaleY(.8)", offset: .8 }, { transform: "none" }], { duration: calm.matches ? 0 : 700, delay: calm.matches ? 0 : k * 110, fill: "backwards", easing: "ease-in" });
    });
    gone.clear();
  }, 2600);
}));

// Brand page
const word = one(".try"), weights = all(".weights button");
weights.forEach(b => b.addEventListener("click", () => {
  word.style.fontWeight = b.dataset.w;
  weights.forEach(o => o.setAttribute("aria-pressed", o === b));
}));
all(".sw").forEach(b => b.addEventListener("click", async () => {
  const hex = b.dataset.hex, em = b.querySelector("em");
  let ok = true;
  try { await navigator.clipboard.writeText(hex); } catch { ok = false; }
  em.textContent = ok ? "Copied" : "Couldn't copy " + hex;
  one("#copied").textContent = ok ? hex + " copied" : "Couldn't copy " + hex;
  setTimeout(() => { em.textContent = hex; }, 1400);
}));
