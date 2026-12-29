// Shared by every page: the bar, things that rise in, game clips, the footer bird, and the brand page's toys.
const all = (s, el = document) => [...el.querySelectorAll(s)], one = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const bar = one(".bar"), top_ = one(".bhero"), birds = one(".birds");
let due = false;
function scrolled() {
  due = false;
  if (top_) bar.classList.toggle("solid", scrollY > top_.offsetHeight - 90);
  if (!calm.matches) {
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

// Footer: the bird in dots. Every square is ink or nothing, picked by an 8 by 8 Bayer screen. It hums rings, a scan band rolls down it,
// it flinches from the pointer, and a poke knocks it to pieces for a moment. 24 pictures a second, only while on screen.
const dots = one(".dots");
if (dots) (() => { // a function, not a bare block: Safari 16 loses variables that live in a block
  const show = dots.firstElementChild, pen = show.getContext("2d"), map = document.createElement("canvas"), draw = map.getContext("2d", { willReadFrequently: true }), say = one(".shoo");
  const body = new Path2D("M623.7 736.4H333.3V718.8C333.3 678.7 315.4 642.7 287.1 618.5C234.7 573.9 197.9 512 185.8 441.6C170.3 352.4 126.1 273.2 63 213.7C147 126.4 265.2 72 396 72C476.4 72 552 92.6 617.9 128.7C711.7 178.6 775.5 277.4 775.5 391C775.5 482.1 734.5 563.6 669.9 618.5C641.6 642.7 623.7 678.7 623.7 718.8Z");
  const up = new Path2D("M584 402.2C620 335.4 690.7 290 771.9 290S923.8 335.4 959.8 402.2Z"), low = new Path2D("M584 402.2C620 469 690.7 514.4 771.9 514.4S923.8 469 959.8 402.2Z");
  const screen = Array.from({ length: 64 }, (_, i) => { let v = 0; for (let b = 0; b < 3; b++) v += [0, 2, 3, 1][((i >> (3 + b)) & 1) * 2 + ((i >> b) & 1)] << (2 * (2 - b)); return (v + .5) / 64; });
  let W = 0, H = 0, cell = 4, image, last = 0, on = false, poke = -9, pokes = 0, mx = -999, my = -999, count = 0;
  function size() {
    cell = innerWidth < 820 ? 3 : 4;
    W = Math.ceil(dots.clientWidth / cell); H = Math.ceil(dots.clientHeight / cell);
    show.width = map.width = W; show.height = map.height = H;
    show.style.width = W * cell + "px"; show.style.height = H * cell + "px";
    image = pen.createImageData(W, H);
  }
  function frame(t) {
    const k = H * .84 / 880, since = t - poke, jolt = since < 1.8 ? 1 - since / 1.8 : 0, ox = W / 2 - 511 * k, oy = H * .1 - 72 * k + Math.sin(t * 1.1) * 1.6;
    const gape = Math.max(jolt > .25 ? Math.abs(Math.sin(since * 16)) * .42 * jolt : 0, Math.max(0, Math.sin(t * .9) - .93) * 3);
    draw.setTransform(1, 0, 0, 1, 0, 0); draw.clearRect(0, 0, W, H);
    const base = a => { draw.setTransform(k, 0, 0, k, ox, oy); draw.translate(479, 736); draw.rotate(a); draw.translate(-479, -736); };
    const tilt = Math.sin(t * .7) * .03 - jolt * .16;
    draw.fillStyle = "#0f0";
    for (const [p, turn] of [[low, gape], [up, -gape]]) { base(tilt); draw.translate(720, 402); draw.rotate(turn); draw.translate(-720, -402); draw.fill(p); }
    base(tilt); draw.fillStyle = "#f00"; draw.fill(body);
    draw.fillStyle = "#000"; const blink = Math.sin(t * 1.3) > .992 ? .12 : 1;
    draw.translate(571, 347); draw.scale(1, blink); draw.fillRect(-40, -113, 81, 226); draw.fillRect(-113, -41, 227, 82);
    const lx = mx < 0 ? 0 : Math.max(-1, Math.min(1, (mx - W / 2) / 60)) * 15, ly = mx < 0 ? 0 : Math.max(-1, Math.min(1, (my - H * .4) / 40)) * 15;
    draw.fillStyle = "#f00"; draw.beginPath(); draw.arc(lx, ly, 27, 0, 7); draw.fill();
    base(0); draw.fillStyle = "#00f"; draw.fillRect(334, 756, 290, 55); draw.fillRect(360, 831, 238, 55); draw.fillRect(413, 906, 132, 46);
    const m = draw.getImageData(0, 0, W, H).data, out = image.data;
    const cx = ox + 440 * k, cy = oy + 350 * k, r = 400 * k, tipx = ox + 940 * k, tipy = oy + 402 * k, band = (t * 26) % (H + 50) - 25, tear = (t * 41) % (H * 3), reach = W * .62;
    out.fill(0); count = 0;
    for (let y = 0; y < H; y++) {
      const slip = Math.abs(y - tear) < 3 ? 5 : 0, sweep = Math.max(0, 1 - Math.abs(y - band) / 11), line = y % 3 === 0 ? .2 : 0;
      for (let x = 0; x < W; x++) {
        let sx = x + slip, sy = y;
        const px = x - mx, py = y - my, near = px * px + py * py;
        if (near < 900) { const f = 7 * Math.exp(-near / 160) / (Math.sqrt(near) + .01); sx -= px * f; sy -= py * f; }
        if (jolt) { const h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, n = h - Math.floor(h), g = jolt * jolt * 46; sx += (n - .5) * g; sy += (((n * 97) % 1) - .5) * g; }
        sx |= 0; sy |= 0;
        const i = sx < 0 || sy < 0 || sx >= W || sy >= H ? -1 : (sy * W + sx) * 4, hit = i >= 0 && m[i + 3] > 127;
        let v = 0, beak = false;
        if (hit && m[i] > 127) {
          const nx = (sx - cx) / r, ny = (sy - cy) / r;                               // lit from the upper left, like a glass bulb
          v = .74 - .42 * (nx * .62 + ny * .78) - line + sweep * .5;
        } else if (hit && m[i + 1] > 127) { v = .95 - line; beak = true; }
        else if (hit && m[i + 2] > 127) v = 1 - (sx - ox) / (1100 * k) * .5 + sweep * .3 - line;
        else if (!hit) {
          const dx = x - tipx, dy = (y - tipy) * 1.05, d = Math.sqrt(dx * dx + dy * dy), wave = Math.sin(d * .3 - t * 3);
          v = Math.max(0, wave - .35) * .34 * Math.max(0, 1 - d / reach);
          if (jolt) v += Math.max(0, 1 - Math.abs(d - since * 150) / 9) * .7 * jolt;
        }
        if (v > screen[(y & 7) * 8 + (x & 7)]) {
          const o = (y * W + x) * 4;
          out[o] = 255; out[o + 1] = beak ? 202 : 255; out[o + 2] = beak ? 48 : 255; out[o + 3] = 255; count++;
        }
      }
    }
    pen.putImageData(image, 0, 0);
  }
  const loop = now => { if (!on) return; if (now - last > 40) { last = now; frame(now / 1000); } requestAnimationFrame(loop); };
  new ResizeObserver(() => { size(); if (calm.matches || !on) frame(1); }).observe(dots);
  if (!calm.matches) new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(loop); }).observe(dots);
  dots.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const b = dots.getBoundingClientRect(); mx = (e.clientX - b.left) / cell; my = (e.clientY - b.top) / cell; });
  dots.addEventListener("pointerleave", () => { mx = my = -999; });
  dots.addEventListener("click", () => {
    poke = performance.now() / 1000;
    dispatchEvent(new CustomEvent("peep"));
    say.textContent = ["Rude.", `That's ${count.toLocaleString("en-CA")} dots you just hurt.`, "There's a bigger one at the top. Bother that one.", "I'm telling the flock."][pokes++ % 4];
  });
})();

// Footer: can't decide? Spin the names and land on one.
const pick = one(".pick-go");
pick?.addEventListener("click", () => {
  const games = all(".foot-dir .play a"), link = one(".pick-link");
  let turns = calm.matches ? 1 : 12;
  pick.disabled = true;
  link.textContent = "";
  (function spin() {
    const game = games[Math.random() * games.length | 0];
    pick.textContent = game.textContent;
    if (--turns > 0) return setTimeout(spin, 70 + (12 - turns) * 9);
    link.href = game.href; link.textContent = `Play ${game.textContent} \u203a`;
    pick.textContent = "Pick again"; pick.disabled = false;
    dispatchEvent(new CustomEvent("peep"));
  })();
});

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
