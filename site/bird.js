// The bird's act. Every press of the eye runs the next gag, and each one costs it a bit more patience.
// Its eye is a D-pad, so up up down down left right left right works too, on the eye or on the arrow keys.
// A function, not a bare block: Safari 16 loses variables that live in a block.
(() => {
  const root = document.documentElement, hero = one(".hero"), props = one(".props"), bird = one(".bird"), eye = one(".eye"), hud = one(".hud");
  const part = Object.fromEntries(["all", "head", "up", "low", "pad", "dot"].map(n => [n, one(".big .b-" + n)]));
  const bubble = one(".bubble"), said = bubble.firstElementChild, over = one(".over"), lives = one(".lives"), heart = lives.innerHTML.split("</svg>")[0] + "</svg>";
  const JAY = one(".birds svg").outerHTML;
  const bars = { jay: "#1B5CFF", night: "#0B1533", lamp: "#FFCA30" };
  let at = 0, pokes = 0, cheat = 0, chicks = 0, coins = 0, dead = false, live = [], timers = [];

  // ---- moving. A press in the middle of a gag finishes that gag at once, so quick fingers never wait.
  function move(el, frames, ms = 600, more = {}) {
    const a = el.animate(frames, { duration: ms, easing: "ease-in-out", ...more, ...(calm.matches ? { duration: 0, delay: 0 } : {}) });
    live.push(a);
    return a;
  }
  function later(ms, fn) {
    const t = { fn, id: setTimeout(() => { timers = timers.filter(o => o !== t); fn(); }, calm.matches ? 0 : ms) };
    timers.push(t);
  }
  function skip() {
    for (let guard = 0; timers.length && guard < 60; guard++) { const t = timers.shift(); clearTimeout(t.id); t.fn(); }
    live.forEach(a => { try { a.finish(); } catch { a.cancel(); } });
    live = [];
  }
  function prop(cls, html, x, y) {
    const d = document.createElement("div");
    d.className = cls; d.innerHTML = html; d.style.left = x + "px"; d.style.top = y + "px";
    props.append(d);
    return d;
  }
  const spot = el => { const a = el.getBoundingClientRect(), h = hero.getBoundingClientRect(); return { x: a.left - h.left, y: a.top - h.top, w: a.width, h: a.height }; };
  function say(text, loud = false) {
    said.textContent = text;
    bubble.classList.toggle("loud", loud);
    move(said, [{ transform: "scale(0) rotate(8deg)" }, { transform: "scale(1.08) rotate(-2deg)", offset: .7 }, { transform: "none" }], 320, { easing: "ease-out" });
  }
  function light(name) {
    root.dataset.light = name;
    one("meta[name=theme-color]").content = bars[name];
  }

  // ---- noises, all made here
  let ctx, out, quiet = false;
  function audio() {
    if (quiet) return null;
    try {
      ctx ??= new AudioContext();
      if (!out) { out = ctx.createGain(); out.gain.value = .16; out.connect(ctx.destination); }
      if (ctx.state === "suspended") ctx.resume();
    } catch { return null; }
    return ctx;
  }
  function note(from, to, at_, len, type = "sine", vol = 1, wobble = 0) {
    if (!audio()) return;
    const t = ctx.currentTime + at_, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len);
    if (wobble) {
      const w = ctx.createOscillator(), d = ctx.createGain();
      w.frequency.value = wobble; d.gain.value = from * .25; w.connect(d).connect(o.frequency); w.start(t); w.stop(t + len);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .008);
    g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + len + .02);
  }
  const peep = (t = 0, f = 2300) => note(f, f * 1.45, t, .09);
  const squawk = (t = 0, len = .32) => note(980, 520, t, len, "sawtooth", .8, 58);
  addEventListener("peep", () => peep());

  function beak(t = 0, wide = 15, ms = 260) {
    const o = { delay: t };
    move(part.up, [{ transform: "none" }, { transform: `rotate(${-wide}deg)`, offset: .3 }, { transform: "none" }], ms, o);
    move(part.low, [{ transform: "none" }, { transform: `rotate(${wide}deg)`, offset: .3 }, { transform: "none" }], ms, o);
  }
  const talk = n => { for (let i = 0; i < n; i++) beak(i * 170, 9, 170); };

  // ---- the act
  const gags = [
    function ow() {
      say("Ow."); beak(0, 14, 300); squawk(0, .14);
      move(part.head, [{ transform: "none" }, { transform: "rotate(-9deg)", offset: .25 }, { transform: "rotate(3deg)", offset: .6 }, { transform: "none" }], 420);
    },
    function lit() {
      note(1800, 900, 0, .04, "square", .5); note(420, 840, .06, .3, "triangle");
      light("night"); say("Great, you found the switch."); talk(3);
      move(part.head, [{ transform: "none" }, { transform: "scale(1.06)", offset: .3 }, { transform: "none" }], 380);
    },
    function dizzy() {
      say("Whoa. Whoa. Whoa.");
      note(300, 1100, 0, .5, "triangle"); note(1100, 260, .5, .6, "triangle");
      move(part.pad, [{ transform: "none" }, { transform: "rotate(1440deg)" }], 1300, { easing: "cubic-bezier(.2,.6,.2,1)" });
      move(part.all, [0, 7, -6, 5, -3, 0].map(d => ({ transform: `rotate(${d}deg)` })), 1300);
    },
    function hide() {
      say("Nobody home."); note(700, 180, 0, .3);
      move(part.all, [{ transform: "none" }, { transform: "translateY(-6%)", offset: .1 }, { transform: "translateY(120%)", offset: .28 }, { transform: "translateY(120%)", offset: .55 },
        { transform: "translateY(72%)", offset: .64 }, { transform: "translateY(72%)", offset: .82 }, { transform: "translateY(-4%)", offset: .94 }, { transform: "none" }], 2400);
      later(1500, () => { say("Are they gone?"); peep(); });
    },
    function loud() {
      light("jay"); say("SCOLD!", true); squawk(0, .5); squawk(.52, .4); beak(0, 26, 520); beak(520, 26, 420);
      const shake = [0, 9, -8, 7, -6, 4, 0].map(x => ({ transform: `translate(${x}px,${-x / 2}px)` }));
      move(one(".stage"), shake, 480); move(one(".front"), shake, 480);
      move(part.head, [{ transform: "none" }, { transform: "scale(1.12) rotate(4deg)", offset: .2 }, { transform: "scale(1.08)", offset: .8 }, { transform: "none" }], 950);
    },
    function splat() {
      say("Wait for it.");
      const b = one(".hero-go"), r = spot(b), wide = hero.clientWidth, y = Math.max(76, spot(one(".mark")).y - 40), ms = 1900, size = 84;
      const fly = prop("fly", JAY, 0, y); fly.style.width = size + "px";
      const x = r.x + r.w + 10, when = (x + size + 20) / (wide + size * 2 + 40);
      move(fly, [{ transform: `translate(${-size - 20}px,0)` }, { transform: `translate(${wide + size + 20}px,-20px)` }], ms, { easing: "linear" });
      later(ms, () => fly.remove());
      later(ms * when, () => {
        const d = prop("drop", "", x - 8, y + size * .7), fall = Math.max(40, r.y - y - size * .7);
        note(1500, 300, 0, .38, "sine", .5);
        move(d, [{ transform: "none" }, { transform: `translateY(${fall}px)` }], 420, { easing: "ease-in" });
        later(420, () => {
          d.remove();
          note(190, 60, 0, .16, "square", .7);
          b.querySelector(".splat")?.remove();
          b.insertAdjacentHTML("beforeend", '<svg class="splat" viewBox="0 0 100 90" aria-hidden="true"><path d="M50 8C62 8 63 22 74 20C88 18 96 30 88 40C82 48 92 54 84 62C78 68 74 62 71 66C69 70 72 86 65 86S62 70 57 67C52 65 52 78 46 78S42 66 36 64C28 62 26 72 18 66C10 60 20 52 13 45C5 37 12 24 25 27C36 29 38 8 50 8Z"/><circle cx="8" cy="16" r="5"/><circle cx="93" cy="12" r="4"/></svg>');
          move(b.querySelector(".splat"), [{ transform: "scale(0)" }, { transform: "scale(1.25,.8)", offset: .5 }, { transform: "none" }], 260);
          say("That wasn't me."); talk(2);
        });
      });
    },
    function egg() {
      say("Now look what you did.");
      const b = spot(bird), high = hero.clientHeight, size = innerWidth < 820 ? 36 : 48, slot = chicks++ % 7;
      const x = Math.max(12, b.x + b.w * .24 - slot * (size + 14)), y = high - size * 1.35 - 74, from = b.x + b.w * .46;
      const e = prop("egg", '<svg viewBox="0 0 60 76"><path fill="#FFCA30" d="M30 2C46 2 58 28 58 46S46 74 30 74S2 64 2 46S14 2 30 2Z"/><g fill="#0B1533"><circle cx="22" cy="30" r="4"/><circle cx="40" cy="42" r="5"/><circle cx="24" cy="56" r="4"/></g></svg>', x, y);
      e.style.width = size * .8 + "px";
      note(900, 400, 0, .12);
      move(e, [{ transform: `translate(${from - x}px,-60px) scale(.2)` }, { transform: `translate(${from - x}px,0) scale(1)`, offset: .3 }, { transform: "rotate(-720deg)" }], 1000);
      move(e.firstChild, [0, -12, 12, -14, 14, 0].map(d => ({ transform: `rotate(${d}deg)` })), 600, { delay: 1050 });
      later(1650, () => {
        e.remove();
        const c = prop("chick", JAY, x, y);
        c.style.top = high - size * .98 - 70 + "px";
        if (slot % 2) c.firstChild.style.scale = "-1 1";
        c.firstChild.style.animationDelay = slot * .31 + "s";
        move(c, [{ transform: "scale(0)" }, { transform: "scale(1.3)", offset: .6 }, { transform: "none" }], 320);
        peep(0); peep(.13, 2700); peep(.26, 2500);
        say(chicks === 1 ? "It has my eyes." : "That's " + chicks + " now.");
      });
    },
    function unscrew() {
      say("No. Not the neck."); talk(2);
      for (let i = 0; i < 5; i++) note(500 + i * 90, 700 + i * 90, i * .2, .08, "square", .35);
      const turn = [1, -1, 1, -1, 1, 1].map((s, i) => ({ transform: `translateY(${-i * 5}%) scaleX(${s})`, offset: i * .1 }));
      move(part.head, [...turn, { transform: "translateY(-25%)", offset: .74 }, { transform: "none", offset: .86 }, { transform: "scaleY(.93)", offset: .92 }, { transform: "none" }], 2000);
      bird.classList.add("dark");
      later(1050, () => say("Lefty loosey. Very funny."));
      later(1700, () => { bird.classList.remove("dark"); note(130, 60, 0, .16, "square", .8); });
    },
    function coin() {
      say("Fine. One coin. Go away."); beak(0, 24, 500);
      coins++;
      const b = spot(bird), c = prop("coin", "", b.x + b.w * .86, b.y + b.h * .33), high = Math.min(170, b.h * .4);
      note(880, 881, .08, .08, "square", .4); note(1175, 1176, .16, .32, "square", .4);
      move(c, [{ transform: "translateX(-60px) scale(.2)" }, { transform: `translate(10px,${-high}px) scaleX(1)`, offset: .35, easing: "ease-in" }, { transform: `translate(24px,${b.h * .62}px) scaleX(.2)`, offset: .75 }, { transform: `translate(34px,${b.h * .5}px) scaleX(1)`, offset: .87 }, { transform: `translate(40px,${b.h * .62}px) scaleX(0)` }], 1300, { easing: "ease-out" });
      later(1300, () => c.remove());
    },
    function flock() {
      light("lamp"); say("I'm telling everyone.");
      const wide = hero.clientWidth, high = hero.clientHeight;
      for (let i = 0; i < 16; i++) {
        const size = 44 + (i * 37) % 62, y = high * (.1 + ((i * 53) % 60) / 100), wait = (i * 131) % 900, ms = 1300 + (i * 89) % 600;
        const f = prop("fly", JAY, -size - 20, y);
        f.style.width = size + "px";
        const steps = 6;
        move(f, Array.from({ length: steps + 1 }, (_, k) => ({ transform: `translate(${(wide + size * 2 + 60) * k / steps}px,${k % 2 ? -26 : 14}px) rotate(${k % 2 ? -8 : 6}deg)` })), ms, { delay: wait, easing: "linear" });
        later(wait + ms, () => f.remove());
        if (i % 2) peep(wait / 1000 + .2, 1900 + (i * 97) % 900); else squawk(wait / 1000 + .2, .14);
      }
      later(1500, () => say("One more and I'm done."));
    },
  ];

  function end() {
    dead = true;
    light("night"); bird.classList.add("dark");
    say("Goodbye, cruel eye."); squawk(0, .5);
    [523, 440, 349, 262].forEach((f, i) => note(f, f * .97, .5 + i * .2, .22, "square", .4));
    eye.hidden = true;
    move(part.all, [{ transform: "none" }, { transform: "rotate(-8deg)", offset: .2 }, { transform: "translateY(4%) rotate(18deg)", offset: .5 }, { transform: "translateY(190%) rotate(80deg)" }], 1300, { easing: "ease-in", fill: "forwards" });
    later(1350, () => {
      bubble.hidden = true; over.hidden = false;
      one(".over-n").textContent = `You poked a bird ${pokes} times.` + (chicks ? ` It leaves behind ${chicks === 1 ? "one child" : chicks + " children"}.` : "");
      one(".again").focus({ preventScroll: true });
    });
  }
  one(".again").addEventListener("click", () => {
    skip();
    part.all.getAnimations().forEach(a => a.cancel());
    dead = false; at = 0; cheat = 0; pokes = 0;
    over.hidden = true; bubble.hidden = false; eye.hidden = false;
    bird.classList.remove("dark"); one(".splat")?.remove();
    light("jay"); hearts();
    move(part.all, [{ transform: "translateY(120%)" }, { transform: "translateY(-5%)", offset: .7 }, { transform: "none" }], 700);
    say("Oh. You again."); peep();
    eye.focus({ preventScroll: true });
  });

  function hearts() {
    const left = cheat || 4 - [3, 6, 9, 11].filter(n => at >= n).length;
    lives.innerHTML = cheat ? heart + "<span>x " + cheat + "</span>" : Array.from({ length: 4 }, (_, i) => i < left ? heart : heart.replace("<svg", '<svg class="gone"')).join("");
    lives.setAttribute("aria-label", left + (left === 1 ? " life left" : " lives left"));
  }

  // ---- presses
  const code = "uuddlrlr";
  let typed = "";
  function press(way) {
    typed = (typed + way).slice(-code.length);
    if (typed !== code) return false;
    typed = ""; skip();
    if (dead) one(".again").click();
    cheat = 30; hud.hidden = false; hearts();
    say("Cheater. Thirty lives.");
    [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, f, i * .09, .16, "square", .4));
    const wide = hero.clientWidth;
    for (let i = 0; i < 30; i++) {
      const h = prop("lives", heart, (i * .618 % 1) * wide, -50), wait = (i * 71) % 900;
      move(h, [{ transform: "none" }, { transform: `translateY(${hero.clientHeight + 90}px) rotate(${(i % 2 ? 1 : -1) * 200}deg)` }], 1500, { delay: wait, easing: "ease-in", fill: "backwards" });
      later(wait + 1500, () => h.remove());
    }
    return true;
  }
  function next() {
    skip();
    pokes++; hud.hidden = false;
    if (cheat) { if (!--cheat) { at = 11; hearts(); return end(); } }
    if (at >= gags.length) { if (cheat) at = 0; else { at = 11; hearts(); return end(); } }
    const gag = gags[at++];
    hearts();
    gag();
  }
  eye.addEventListener("click", e => {
    if (dead) return;
    if (e.detail) {
      const r = eye.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      if (Math.hypot(x, y) > .14 && press(Math.abs(x) > Math.abs(y) ? (x < 0 ? "l" : "r") : (y < 0 ? "u" : "d"))) return;
    }
    next();
  });
  addEventListener("keydown", e => {
    const way = { ArrowUp: "u", ArrowDown: "d", ArrowLeft: "l", ArrowRight: "r" }[e.key];
    if (!way || e.target.closest?.("input")) return;
    if (document.activeElement === eye) e.preventDefault();
    if (!press(way) && document.activeElement === eye) {
      const [x, y] = { u: [0, -14], d: [0, 14], l: [-14, 0], r: [14, 0] }[way];
      move(part.pad, [{ transform: "none" }, { transform: `translate(${x}px,${y}px)`, offset: .4 }, { transform: "none" }], 180);
      note(660, 660, 0, .05, "square", .25);
    }
  });
  one(".mute").addEventListener("click", e => {
    quiet = !quiet;
    e.target.textContent = quiet ? "Sound off" : "Sound on";
    e.target.setAttribute("aria-pressed", quiet);
    if (out) out.gain.value = quiet ? 0 : .16;
  });

  // ---- it watches you, and the hills shift as you look around
  if (!calm.matches && matchMedia("(hover: hover)").matches) {
    let tx = 0, ty = 0, x = 0, y = 0, ex = 0, ey = 0, going = false;
    const step = () => {
      x += (tx - x) * .12; y += (ty - y) * .12;
      hero.style.setProperty("--mx", x.toFixed(3)); hero.style.setProperty("--my", y.toFixed(3));
      part.dot.style.translate = `${ex}px ${ey}px`;
      going = Math.abs(tx - x) + Math.abs(ty - y) > .002;
      if (going) requestAnimationFrame(step);
    };
    hero.addEventListener("pointermove", e => {
      tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1;
      const r = eye.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, far = Math.hypot(dx, dy) || 1, reach = Math.min(1, far / 160) * 13;
      ex = dx / far * reach; ey = dy / far * reach;
      if (!going) { going = true; requestAnimationFrame(step); }
    }, { passive: true });
  }
})();
