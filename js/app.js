/* QAZAQSTAN quiz — app logic: home → 15 O/X questions → bonus map game → score */
(() => {
  const TOTAL = 15;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WIDE = matchMedia("(min-width: 900px)");
  const NS = "http://www.w3.org/2000/svg";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const pad = n => String(n).padStart(2, "0");
  const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));

  const ALT = {
    "assets/almaty.jpg": "설산과 푸른 언덕 앞에 펼쳐진 알마티 시내와 TV 타워",
    "assets/astana.jpg": "노을 진 아스타나의 고층 빌딩과 거대한 구 모양 건물",
    "assets/beshbarmak.jpg": "나무 그릇에 담긴 삶은 고기와 넓적한 면 요리"
  };

  /* ---------- Drawing helpers ---------- */
  // One curl of the ram's-horn ornament (қошқар мүйіз)
  function curl(sx, sy, R, turns = 1.4, b = .34) {
    let d = "";
    const T = turns * Math.PI * 2;
    for (let i = 0; i <= 48; i++) {
      const t = i / 48 * T, a = Math.PI + t, r = R * Math.exp(-b * t);
      d += (i ? "L" : "M") + (sx * (R + r * Math.cos(a))).toFixed(2) + "," + (sy * r * Math.sin(a)).toFixed(2);
    }
    return d;
  }
  // Four curls around a short stem, centred on (x, y)
  function horn(x, y, R, stem) {
    const top = `translate(${x} ${y - stem})`, bot = `translate(${x} ${y + stem})`;
    return `<path d="M${x},${y - stem}V${y + stem}"/>` +
      `<path transform="${top}" d="${curl(1, 1, R)}"/><path transform="${top}" d="${curl(-1, 1, R)}"/>` +
      `<path transform="${bot}" d="${curl(1, -1, R)}"/><path transform="${bot}" d="${curl(-1, -1, R)}"/>`;
  }

  function flagKZ(cls = "") {
    let rays = "";
    for (let k = 0; k < 32; k++) {
      const a = k / 32 * Math.PI * 2, w = .055;
      const p = (r, ang) => `${(110 + r * Math.cos(ang)).toFixed(2)},${(42 + r * Math.sin(ang)).toFixed(2)}`;
      rays += `M${p(18.5, a - w)}L${p(27, a)}L${p(18.5, a + w)}Z`;
    }
    let orn = "";
    for (let k = 0; k < 5; k++) orn += horn(15, 10 + k * 20, 3.3, 3.2);
    return `<svg class="${cls}" viewBox="0 0 200 100" role="img" aria-label="카자흐스탄 국기">
      <rect width="200" height="100" fill="#00AFCA"/>
      <g fill="#F5C542"><circle cx="110" cy="42" r="15"/><path d="${rays}"/>
      <path d="M62,66C80,57 96,58 110,68C124,58 140,57 158,66C142,64 128,66 118,74L110,81L102,74C92,66 78,64 62,66Z"/></g>
      <g fill="none" stroke="#F5C542" stroke-width="1.5" stroke-linecap="round">${orn}</g></svg>`;
  }
  const flagCH = (cls = "") => `<svg class="${cls}" viewBox="0 0 32 32" role="img" aria-label="스위스 국기">
    <rect width="32" height="32" fill="#DA291C"/><path fill="#fff" d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z"/></svg>`;

  const ICON_OK = `<svg class="mark-i" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="#fff"/><path d="M7.5 13.5l3.6 3.6 7.4-8" fill="none" stroke="#0093AB" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ICON_NO = `<svg class="mark-i" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="#D9614E"/><path d="M9 9l8 8M17 9l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  const BIG_OK = `<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#00AFCA"/><path d="M8.5 15.5l4.2 4.2 8.6-9.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const BIG_NO = `<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="#D9614E"/><path d="M10.5 10.5l9 9M19.5 10.5l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;

  function decorate() {
    $$(".flag-slot").forEach(el => { el.innerHTML = flagKZ(); });
    $(".hoist").innerHTML = `<svg aria-hidden="true"><defs><pattern id="hp" width="24" height="56" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#F5C542" stroke-width="1.8" stroke-linecap="round">${horn(12, 28, 5, 5.4)}</g>
      <path d="M12 0l2.6 3.2L12 6.4l-2.6-3.2z" fill="#F5C542"/></pattern></defs>
      <rect width="100%" height="100%" fill="url(#hp)"/></svg>`;
    let d = "";
    for (let k = 0; k < 32; k++) {
      const a = k / 32 * Math.PI * 2, w = .045;
      const p = (r, ang) => `${(500 + r * Math.cos(ang)).toFixed(1)},${(500 + r * Math.sin(ang)).toFixed(1)}`;
      d += `M${p(250, a - w)}L${p(495, a)}L${p(250, a + w)}Z`;
    }
    $(".sun").innerHTML = `<svg viewBox="0 0 1000 1000"><path d="${d}" fill="#E5F7FA"/>
      <circle cx="500" cy="500" r="215" fill="none" stroke="#E5F7FA" stroke-width="3"/>
      <circle cx="500" cy="500" r="232" fill="none" stroke="#F5C542" stroke-opacity=".4" stroke-width="1.5" stroke-dasharray="2 10"/></svg>`;
  }

  /* ---------- Hero wordmark ---------- */
  const mark = $("#mark"), plate = $(".plate");
  function buildMark() {
    const html = [..."QAZAQSTAN"].map((c, i) => `<span class="c" style="--i:${i}">${c}</span>`).join("");
    $$(".layer", mark).forEach(l => l.innerHTML = html);
  }
  function fitMark() {
    if ($("#hero").hidden) return;
    const ink = $(".ink", mark), cs = getComputedStyle(mark);
    const avail = mark.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    let size = parseFloat(cs.fontSize);
    ink.style.display = "inline-block";
    const w = ink.getBoundingClientRect().width;
    ink.style.display = "";
    if (w > 0) size = Math.max(36, Math.min(320, size * avail / w * .995));
    mark.style.fontSize = size + "px";
    mark.style.setProperty("--cut", (plate.getBoundingClientRect().bottom - mark.getBoundingClientRect().top) + "px");
  }

  /* ---------- Particles ---------- */
  const fx = $("#fx");
  const COLORS = ["#00AFCA", "#F5C542", "#7FD7E6", "#F5C542"];
  function burst(x, y, n = 22) {
    if (RM) return;
    for (let k = 0; k < n; k++) {
      const p = document.createElement("i"), s = 5 + Math.random() * 6;
      p.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s * (Math.random() < .5 ? 1 : .45)}px;background:${COLORS[k % 4]}`;
      fx.appendChild(p);
      const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 100;
      p.animate([
        { transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 40}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
      ], { duration: 800 + Math.random() * 500, easing: "cubic-bezier(.2,.75,.3,1)" }).onfinish = () => p.remove();
    }
  }
  function rain(n) {
    if (RM) return;
    for (let k = 0; k < n; k++) {
      const p = document.createElement("i"), s = 6 + Math.random() * 7;
      p.style.cssText = `left:${Math.random() * innerWidth}px;top:-20px;width:${s}px;height:${s * .5}px;background:${COLORS[k % 4]}`;
      fx.appendChild(p);
      p.animate([
        { transform: "translate(0,0) rotate(0)" },
        { transform: `translate(${(Math.random() - .5) * 220}px, ${innerHeight + 60}px) rotate(${Math.random() * 900}deg)` }
      ], { duration: 2200 + Math.random() * 1800, delay: Math.random() * 900, easing: "cubic-bezier(.3,.1,.6,1)", fill: "backwards" }).onfinish = () => p.remove();
    }
  }

  /* ---------- Screens ---------- */
  let current = $("#hero");
  async function go(to) {
    if (to === current) return;
    current.classList.add("leave");
    await wait(360);
    current.hidden = true;
    current.classList.remove("leave", "show");
    to.hidden = false;
    scrollTo(0, 0);
    to.classList.remove("arrive"); void to.offsetWidth; to.classList.add("arrive");
    current = to;
    setTimeout(() => to.classList.remove("arrive"), 650);
  }
  function goHome() {
    const hero = $("#hero");
    go(hero).then(() => {
      hero.classList.remove("enter"); void hero.offsetWidth; hero.classList.add("enter");
      requestAnimationFrame(fitMark);
    });
  }

  /* ============ O/X quiz ============ */
  let set = [], idx = 0, score = 0, answered = false, bonusGuess = 0;

  // Fixed, curated order (js/questions.js)
  function buildSession() {
    const out = window.QUESTIONS.slice(0, TOTAL);
    out.forEach(q => { if (q.img) new Image().src = q.img; });
    return out;
  }

  function tiles(q) {
    if (q.type === "country") return `<div class="opts" role="group" aria-label="답 고르기">
      <button class="opt" data-v="kz" type="button">${flagKZ("fl")}<span class="lab">카자흐스탄</span></button>
      <button class="opt" data-v="ch" type="button">${flagCH("fl sq")}<span class="lab">스위스</span></button></div>`;
    return `<div class="opts" role="group" aria-label="답 고르기">
      <button class="opt" data-v="1" type="button" aria-label="O, 맞아요"><span class="glyph">O</span><span class="lab">맞아요</span></button>
      <button class="opt" data-v="0" type="button" aria-label="X, 아니에요"><span class="glyph">X</span><span class="lab">아니에요</span></button></div>`;
  }

  function render(animateIn) {
    const q = set[idx], stage = $("#qstage");
    stage.classList.remove("sheet-open");
    const alt = q.type === "country" ? "어느 나라인지 맞혀 볼 풍경 사진" : (ALT[q.img] || "");
    const cls = `q${animateIn ? " in" : ""}`;
    const pic = q.img
      ? `<figure class="qimg"><img src="${q.img}" alt="${alt}"><figcaption>${q.caption}</figcaption></figure>`
      : `<figure class="qimg illus">${window.ILLUS[q.art]()}</figure>`;
    stage.innerHTML = `<article class="${cls}">${pic}
      <div class="qbody"><h2 class="qtext">${q.q}</h2>${tiles(q)}<div class="fb" aria-live="polite"></div></div></article>`;
    $("#count").textContent = `${pad(idx + 1)} / ${pad(TOTAL)}`;
    setProgress(idx);
    answered = false;
    $$(".opt", stage).forEach(b => b.addEventListener("click", () => choose(b)));
    // Drop the entrance class when done: a lingering transform would trap the fixed feedback sheet
    const art = $(".q", stage);
    art.addEventListener("animationend", e => { if (e.target === art) art.classList.remove("in"); });
  }

  function setProgress(n, pulse) {
    const f = $("#fill");
    f.style.width = (n / TOTAL * 100) + "%";
    $("#rail").setAttribute("aria-valuenow", n);
    if (pulse) { f.classList.remove("pulse"); void f.offsetWidth; f.classList.add("pulse"); }
  }

  const isRight = (q, v) => q.type === "ox" ? (v === "1") === q.answer : v === q.answer;
  const answerLabel = q => q.type === "ox" ? (q.answer ? "O" : "X") : (q.answer === "kz" ? "카자흐스탄" : "스위스");

  function choose(btn) {
    if (answered) return;
    answered = true;
    const q = set[idx], ok = isRight(q, btn.dataset.v);
    if (ok) score++;
    $$(".opt").forEach(b => {
      b.disabled = true;
      if (isRight(q, b.dataset.v)) { b.classList.add("right"); b.insertAdjacentHTML("beforeend", ICON_OK); }
      else if (b === btn) { b.classList.add("wrong"); b.insertAdjacentHTML("beforeend", ICON_NO); }
      else b.classList.add("dim");
    });
    if (ok) { const r = btn.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); }
    setProgress(idx + 1, true);
    const cap = $(".qimg figcaption"); if (cap) cap.classList.add("show");

    const last = idx === TOTAL - 1;
    $(".fb").innerHTML = `<div class="fb-in">
      <p class="verdict ${ok ? "ok" : "no"}">${ok ? BIG_OK : BIG_NO}${ok ? "정답!" : "아쉬워요"}<small>정답은 ${answerLabel(q)}</small></p>
      <p class="fact">${q.fact}</p>
      <div class="fb-foot"><button class="btn primary" id="next" type="button"><span class="en">${last ? "BONUS GAME" : "CONTINUE"}</span><span class="ko">${last ? "보너스 게임 하기" : "다음 문제"}</span></button></div>
    </div>`;
    $("#qstage").classList.add("sheet-open");
    const nb = $("#next");
    nb.addEventListener("click", next);
    nb.focus({ preventScroll: true });
    if (WIDE.matches) {
      const r = $(".fb").getBoundingClientRect();
      if (r.bottom > innerHeight) setTimeout(() => $(".fb").scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "end" }), 200);
    }
  }

  async function next() {
    if (idx >= TOTAL - 1) return openBonus();
    const sheet = $(".fb-in");
    if (sheet && !WIDE.matches && !RM) sheet.animate([{ transform: "none" }, { transform: "translateY(110%)" }], { duration: 260, easing: "ease-in", fill: "forwards" });
    $(".q").classList.add("out");
    await wait(280);
    idx++;
    scrollTo({ top: 0, behavior: "instant" });
    render(!RM);
  }

  function startQuiz() {
    set = buildSession(); idx = 0; score = 0; bonusGuess = 0;
    render(false);
    go($("#quiz"));
  }

  function showResult() {
    const res = $("#result"), r = window.RESULTS.find(x => score >= x.min);
    $("#rtitle").textContent = r.title;
    $("#rko").textContent = r.ko;
    $("#rnote").textContent = `${TOTAL}문제 중 ${score}문제를 맞혔어요. ${r.note}`;
    $("#num").textContent = "0";
    $("#rbonus").textContent = bonusGuess ? `보너스 게임: 내 예상 ${bonusGuess}개, 정답은 약 27개` : "";
    go(res).then(() => {
      res.classList.remove("show"); void res.offsetWidth; res.classList.add("show");
      countUp($("#num"), score, 1300, () => {
        const b = $("#num").getBoundingClientRect();
        burst(b.left + b.width / 2, b.top + b.height / 2, 30);
        rain(score >= 9 ? 110 : score >= 5 ? 70 : 40);
      });
    });
  }
  function countUp(el, target, dur, done) {
    if (RM) { el.textContent = target; done && done(); return; }
    const t0 = performance.now();
    (function step(now) {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(e * target);
      if (p < 1) requestAnimationFrame(step); else done && done();
    })(t0);
  }

  /* ============ Map game ============ */
  const msvg = $("#msvg");
  const { kz: KZ, kr: KR, krb: KRB, ka: KA } = window.MAP;
  const KMX = (KRB[0][0] + KRB[1][0]) / 2, KMY = (KRB[0][1] + KRB[1][1]) / 2;
  let guess = 10, drag = null, off = null;

  function setGuess(v) {
    guess = Math.max(1, Math.min(50, Math.round(v) || 1));
    $("#gval").textContent = guess;
    const r = $("#grange");
    r.value = guess;
    r.style.setProperty("--p", ((guess - 1) / 49 * 100) + "%");
  }
  function addKorea() {
    const g = $(".krs", msvg);
    const n = g.children.length;
    if (n >= 5) return;
    const x = 870 - n * 36, y = 405 - n * 26;
    const el = document.createElementNS(NS, "g");
    el.setAttribute("class", "kr");
    el.dataset.x = x; el.dataset.y = y;
    el.setAttribute("transform", `translate(${x} ${y})`);
    el.innerHTML = `<rect class="hit" x="${KRB[0][0] - 50}" y="${KRB[0][1] - 40}" width="${KRB[1][0] - KRB[0][0] + 100}" height="${KRB[1][1] - KRB[0][1] + 80}"/><path d="${KR}"/>`;
    g.appendChild(el);
  }
  function resetMap() {
    msvg.innerHTML = `<defs><clipPath id="mclip"><path d="${KZ}"/></clipPath></defs>
      <path class="kz" d="${KZ}"/><text class="lbl" x="440" y="300" text-anchor="middle">QAZAQSTAN</text>
      <g class="tiles" clip-path="url(#mclip)"></g><g class="refs"></g><g class="krs"></g>`;
    addKorea();
    $("#mpanel").hidden = false;
    $("#addK").hidden = false;
    $("#manswer").hidden = true;
    $(".mapbox").classList.remove("done");
    setGuess(10);
  }
  const pt = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(msvg.getScreenCTM().inverse());
  msvg.addEventListener("pointerdown", e => {
    const el = e.target.closest(".kr"); if (!el) return;
    drag = el; el.classList.add("drag"); el.parentNode.appendChild(el);
    const p = pt(e); off = { x: p.x - +el.dataset.x, y: p.y - +el.dataset.y };
    msvg.setPointerCapture(e.pointerId);
  });
  msvg.addEventListener("pointermove", e => {
    if (!drag) return;
    const p = pt(e), x = Math.max(-40, Math.min(1040, p.x - off.x)), y = Math.max(-40, Math.min(580, p.y - off.y));
    drag.dataset.x = x; drag.dataset.y = y;
    drag.setAttribute("transform", `translate(${x} ${y})`);
  });
  const endDrag = () => { if (drag) drag.classList.remove("drag"); drag = null; };
  msvg.addEventListener("pointerup", endDrag);
  msvg.addEventListener("pointercancel", endDrag);

  function revealMap() {
    $(".krs", msvg).innerHTML = "";
    $(".lbl", msvg).style.display = "none";
    $("#mpanel").hidden = true;
    $("#addK").hidden = true;
    const kz = $(".kz", msvg), tg = $(".tiles", msvg);
    // Blue copies of Korea fill Kazakhstan (area ratio ≈ 27), one gold Korea on top for reference
    const cw = Math.sqrt(KA * .8), ch = KA * 1.03 / cw, pts = [];
    for (let y = 10 + ch / 2, r = 0; y < 540; y += ch, r++)
      for (let x = 50 + (r % 2 ? cw / 2 : 0); x < 960; x += cw)
        if (pts.length < 27 && kz.isPointInFill(new DOMPoint(x, y))) pts.push([x, y]);
    pts.forEach(([x, y], k) => {
      const t = document.createElementNS(NS, "g");
      t.setAttribute("class", "tile");
      t.style.transformOrigin = `${x}px ${y}px`;
      t.style.animationDelay = (RM ? 0 : .15 + k * .07) + "s";
      t.innerHTML = `<path d="${KR}" transform="translate(${(x - KMX).toFixed(1)} ${(y - KMY).toFixed(1)})"/>`;
      tg.appendChild(t);
    });
    $(".refs", msvg).innerHTML = `<g class="ref"><path d="${KR}" transform="translate(${520 - KMX} ${290 - KMY})"/></g>`;

    bonusGuess = guess;
    const d = Math.abs(guess - 27);
    $("#mguess").textContent = `내 예상: ${guess}개`;
    $("#mmsg").textContent = d === 0 ? "완벽해요! 정확히 맞혔어요!" : d <= 3 ? "거의 정답이에요! 대단해요." : d <= 8 ? "꽤 가까웠어요!" : guess < 27 ? "생각보다 훨씬 크죠?" : "생각보다는 조금 작아요!";
    $("#mmsg").style.visibility = "hidden";
    $("#approx").style.visibility = "hidden";
    $(".mapbox").classList.add("done");
    $("#manswer").hidden = false;
    if (!WIDE.matches) {
      const top = $(".mapbox").getBoundingClientRect().top + scrollY - 64;
      scrollTo({ top, behavior: RM ? "auto" : "smooth" });
    }
    countUp($("#mnum"), pts.length, RM ? 0 : pts.length * 70 + 300, () => {
      $("#mnum").textContent = "27";
      $("#approx").style.visibility = "";
      $("#mmsg").style.visibility = "";
      if (d <= 3) { const b = $("#mnum").getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 28); }
    });
  }

  // Bonus round right after the quiz
  function openBonus() {
    resetMap();
    go($("#map"));
  }

  /* ---------- Keyboard: O/X or 1/2 to answer, Enter to continue ---------- */
  addEventListener("keydown", e => {
    if ($("#quiz").hidden || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!answered) {
      const k = e.key.toLowerCase();
      const i = (k === "1" || k === "o") ? 0 : (k === "2" || k === "x") ? 1 : -1;
      const opts = $$(".opt");
      if (i >= 0 && opts[i]) { e.preventDefault(); opts[i].click(); }
    } else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault(); next();
    }
  });

  /* ---------- Init ---------- */
  decorate();
  buildMark();
  $("#start").addEventListener("click", startQuiz);
  $("#restart").addEventListener("click", startQuiz);
  $("#toResult").addEventListener("click", showResult);
  $$("[data-home]").forEach(b => b.addEventListener("click", goHome));
  $("#addK").addEventListener("click", addKorea);
  $("#gminus").addEventListener("click", () => setGuess(guess - 1));
  $("#gplus").addEventListener("click", () => setGuess(guess + 1));
  $("#grange").addEventListener("input", e => setGuess(+e.target.value));
  $("#check").addEventListener("click", revealMap);
  $("#mretry").addEventListener("click", () => { resetMap(); scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); });
  new ResizeObserver(fitMark).observe(document.body);
  fitMark();
  if (document.fonts) document.fonts.ready.then(fitMark);
  requestAnimationFrame(() => $("#hero").classList.add("enter"));
})();
