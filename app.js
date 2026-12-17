(function () {
  const D = window.PORTFOLIO;
  const page = document.body.dataset.page;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ext = (href, inner, cls = "") => (href ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : "");

  const ICON = {
    github: '<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>',
    linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
    youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>',
    facebook: '<path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/>',
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.700 0 15.300 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.400-11.800a1.400 1.400 0 1 0 0 2.900 1.400 1.400 0 0 0 0-2.900z"/>',
    play: '<path d="M4.5 2.4v19.2a1 1 0 0 0 1.500.9l16-9.600a1 1 0 0 0 0-1.800l-16-9.600a1 1 0 0 0-1.500.9z"/>',
    code: '<path d="M8.700 16.300 4.400 12l4.300-4.300-1.400-1.400L1.600 12l5.700 5.700 1.400-1.400zm6.600 0 4.300-4.300-4.300-4.300 1.400-1.400L22.400 12l-5.700 5.700-1.400-1.400z"/>',
    link: '<path d="M14 3v2h3.600l-9.800 9.800 1.400 1.400L19 6.400V10h2V3h-7zM5 5h6V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6h-2v6H5V5z"/>',
    arrow: '<path d="M13.500 4.500 12.100 5.900 17.200 11H4v2h13.200l-5.100 5.100 1.400 1.400L21 12z"/>',
    search: '<path d="M10.500 3a7.500 7.500 0 1 0 4.600 13.400l4.800 4.800 1.400-1.400-4.800-4.800A7.500 7.500 0 0 0 10.500 3zm0 2a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11z"/>',
    menu: '<path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z"/>',
    book: '<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v16h12V8h-4V4H6zm2 7h8v2H8v-2zm0 4h8v2H8v-2z"/>',
    download: '<path d="M11 3h2v9.200l3.600-3.600L18 10l-6 6-6-6 1.400-1.400L11 12.200V3zM5 18h14v3H5v-3z"/>'
  };
  const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${ICON[n]}</svg>`;
  const SOCIAL_LABEL = { github: "GitHub", linkedin: "LinkedIn", youtube: "YouTube", instagram: "Instagram", facebook: "Facebook" };
  const iconSocials = () => Object.keys(SOCIAL_LABEL).filter((k) => D.social[k]).map((k) => ext(D.social[k], icon(k) + `<span class="sr">${SOCIAL_LABEL[k]}</span>`, "btn-ic")).join("");
  const socials = (cls) => Object.keys(SOCIAL_LABEL).filter((k) => D.social[k]).map((k) => ext(D.social[k], `${icon(k)}<span>${SOCIAL_LABEL[k]}</span>`, cls)).join("");

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -6% 0px" })
    : null;

  // ---------- Shared chrome ----------
  const NAV = [
    ["index.html", "home", "Home"], ["projects.html", "projects", "Projects"], ["learning.html", "learning", "Skills & learning"],
    ["mobile.html", "mobile", "Mobile apps & games"], ["academics.html", "academics", "Academics"]
  ];
  $("nav").innerHTML = `<a class="brand" href="index.html">Avinash Singh</a><button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu">${icon("menu")}<span>Menu</span></button><nav id="menu" aria-label="Primary">${NAV.map(
    ([h, k, t]) => `<a href="${h}"${k === page ? ' aria-current="page"' : page === "case" && k === "projects" ? ' aria-current="true"' : ""}>${t}</a>`
  ).join("")}<a href="contact.html" class="nav-cta"${page === "contact" ? ' aria-current="page"' : ""}>Contact</a></nav>`;
  const setMenu = (open) => { $("nav").classList.toggle("open", open); $("menuBtn").setAttribute("aria-expanded", open); };
  $("menuBtn").addEventListener("click", () => setMenu(!$("nav").classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("nav").classList.contains("open")) { setMenu(false); $("menuBtn").focus(); } });
  document.addEventListener("click", (e) => { if (!$("nav").contains(e.target)) setMenu(false); });

  const closing = page === "contact" ? "" : `<section class="close"><h2>Hiring for GenAI? Let’s talk.</h2><p>${esc(D.contactLine)}</p>
    <a class="big-mail" href="mailto:${esc(D.email)}">${esc(D.email)}</a></section>`;
  $("foot").innerHTML = `<div class="foot-in">${closing}<div class="foot-grid"><div class="foot-about"><a class="brand" href="index.html">${esc(D.name)}</a><p>Generative AI and Agentic AI engineer building LLM applications, RAG systems and agentic workflows.</p></div><nav aria-label="Footer" class="foot-nav"><b>Pages</b>${NAV.map(([h, , t]) => `<a href="${h}">${t}</a>`).join("")}<a href="contact.html">Contact</a></nav><div class="foot-nav"><b>Elsewhere</b>${Object.keys(SOCIAL_LABEL).filter((k) => D.social[k]).map((k) => ext(D.social[k], SOCIAL_LABEL[k])).join("")}${ext(D.resume, "Resume (PDF)")}</div></div><div class="foot-base"><span>© ${new Date().getFullYear()} ${esc(D.name)}</span><a href="#top">Back to top</a></div></div>`;
  document.title = {
    home: `${D.name} — ${D.role}`, projects: `Projects — ${D.name}`, learning: `Skills & learning — ${D.name}`,
    mobile: `Mobile apps & games — ${D.name}`, academics: `Academics — ${D.name}`, contact: `Contact — ${D.name}`
  }[page] || document.title;
  const isApp = (p) => p.category === "mobile" || p.category === "game";
  const portrait = () => `<img class="portrait" src="${esc(D.photo)}" alt="Portrait of ${esc(D.name)}" width="480" height="480" decoding="async">`;
  const stackLines = () => Object.entries(D.skills).map(([g, arr]) => `<div class="line"><dt>${esc(g)}</dt><dd>${arr.map(esc).join(", ")}</dd></div>`).join("");
  const row = (when, title, org, pts) =>
    `<div class="line exp"><div><h3>${esc(title)}</h3><p>${esc(org)}</p><p class="when">${esc(when)}</p></div><ul class="dots">${(pts || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

  // ---------- Project cards ----------
  const CAT = { genai: ["GenAI", "t0"], ml: ["Machine learning", "t1"], mobile: ["Mobile app", "t2"], game: ["Game", "t3"] };
  // Simple line drawings for apps until real screenshots are added through `gallery`
  const GLYPH = {
    music: '<path d="M14 40V28a18 18 0 0 1 36 0v12"/><rect x="9" y="36" width="11" height="17" rx="5"/><rect x="44" y="36" width="11" height="17" rx="5"/>',
    weather: '<circle cx="24" cy="23" r="8"/><path d="M24 7v4M8 23h4M12.700 11.700l2.800 2.800M35.300 11.700l-2.800 2.800"/><path d="M24 51h22a9 9 0 0 0 1-18 13 13 0 0 0-25-1 9.500 9.500 0 0 0 2 19z"/>',
    house: '<path d="M9 31 32 11l23 20"/><path d="M15 27v26h34V27"/><path d="M27 53V39h10v14"/>',
    image: '<rect x="9" y="13" width="46" height="38" rx="5"/><circle cx="22" cy="26" r="4"/><path d="m11 47 14-13 9 8 8-9 12 12"/>',
    maze: '<path d="M10 10h44v44H10V18"/><path d="M18 46V18h28v28H26V26h12v12"/>',
    bird: '<path d="M10 35c0-12 9-20 20-20 9 0 16 6 17 14l9 4-9 4c-2 8-9 13-17 13-11 0-20-5-20-15z"/><circle cx="36" cy="27" r="2"/><path d="M15 33c6-3 13-1 16 5-6 4-13 3-16-5z"/>',
    phone: '<rect x="18" y="7" width="28" height="50" rx="6"/><path d="M29 50h6"/>'
  };
  const glyph = (n) => `<svg viewBox="0 0 64 64" width="84" height="84" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPH[n] || GLYPH.phone}</svg>`;
  const slug = (s) => "p-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const pageOf = (p) => (isApp(p) ? "mobile.html" : "projects.html") + "#" + slug(p.title);
  const fig = (src, alt, w, h, cls) => `<figure class="${cls}"><img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></figure>`;
  const dots = (arr) => `<ul class="dots">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  // Pipeline as real text: three across and back on wide panels, one column on phones
  const steps = (list, cls) => `<ol class="flow ${cls}">${list.map(([t, note, key], i) => `<li${key ? ' class="key"' : ""} style="--i:${i}"><b>${esc(t)}</b><span>${esc(note)}</span></li>`).join("")}</ol>`;
  const hasMedia = (p) => p.flow || p.parts || p.image || p.gallery;
  function card(p, wide, lead) {
    const [label, tone] = CAT[p.category] || CAT.ml;
    const gallery = (p.gallery || []).map((g, n) => fig(g, `${p.title} screenshot ${n + 1}`, 720, 450, "shot")).join("");
    const media = (p.flow ? steps(p.flow, "seq") : "") + (p.parts ? steps(p.parts, "set") : "") + (p.image ? fig(p.image, p.imageAlt || p.title, 720, 300, "diagram") : "") + gallery;
    // Wide card without a picture: the points take the panel instead of leaving it empty
    const pointsInPanel = wide && !media;
    const panel = media || (isApp(p) ? glyph(p.glyph) : "") || (pointsInPanel ? dots(p.points) : "");
    const links =
      (p.caseStudy ? `<a class="lbtn play" href="${esc(p.caseStudy)}">${icon("book")}Case study<span class="sr"> for ${esc(p.title)}</span></a>` : "") +
      ext(p.playStore, `${icon("play")}Google Play`, "lbtn play") +
      ext(p.github, `${icon("github")}Code<span class="sr"> for ${esc(p.title)}</span>`, "lbtn") +
      ext(p.demo, `${icon("link")}Live demo`, "lbtn") +
      ext(p.youtube, `${icon("youtube")}Watch`, "lbtn");
    return `<article class="tilt ${wide ? "wide" : ""} ${lead ? "flagship" : ""} reveal" id="${slug(p.title)}"><div class="tface ${tone}">
      ${panel ? `<div class="tshot${pointsInPanel ? " text" : ""}">${panel}</div>` : ""}
      <div class="tbody">
        <div class="thead"><h3>${esc(p.title)}</h3><span class="cat">${esc(label === p.type ? label : label + ", " + p.type)}</span></div>
        <p>${esc(p.summary)}</p>
        ${pointsInPanel || (isApp(p) && p.points.length < 2) ? "" : dots(p.points)}
        <div class="pills">${p.stack.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div>
        ${links || p.updated ? `<div class="tfoot"><div class="links">${links}</div>${p.updated ? `<span class="upd">Updated ${new Date(p.updated + "-01T00:00:00").toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</span>` : ""}</div>` : ""}
      </div></div></article>`;
  }
  // Illustrated cards first, text cards after; an odd one out goes full width, so rows never leave a hole
  const run = (list) => list.map((p, i) => card(p, i === 0 && list.length % 2 === 1)).join("");
  const cardList = (list) => run(list.filter(hasMedia)) + run(list.filter((p) => !hasMedia(p)));

  // ---------- Page: home ----------
  if (page === "home") {
    $("status").textContent = D.status;
    if (D.photo) $("name").insertAdjacentHTML("afterend", portrait());
    $("name").textContent = D.name;
    $("role").textContent = D.role;
    $("intro").textContent = D.intro;
    $("cta").innerHTML = ext(D.resume, "Download resume", "btn primary") + `<a class="btn" href="projects.html">View projects</a>` + iconSocials();
    $("featured").innerHTML = D.projects.filter((p) => p.featured).map((p, i) => card(p, true, i === 0)).join("");
    $("nowChips").innerHTML = D.learning.now.map((n) => `<li class="line"><h3>${esc(n.title)}</h3><p>${esc(n.note)}</p></li>`).join("");
    $("stackList").innerHTML = stackLines();
    $("expList").innerHTML = D.experience.map((e) => row(e.period, e.title || e.role, e.org, e.points)).join("");
    projectSearch();
  }

  // ---------- Project search: TF-IDF vectors, cosine ranking, PCA map. All in the browser. ----------
  function projectSearch() {
    const STOP = new Set("a an and as at by for from in into is it its of on or the to with that this where which each when uses used using built build app project projects".split(" "));
    const words = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !STOP.has(w)).map((w) => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w));
    const P = D.projects, N = P.length;
    const docs = P.map((p) => {
      const tf = {}, add = (s, k) => words(s).forEach((w) => (tf[w] = (tf[w] || 0) + k));
      add(p.title, 3); add(p.type + " " + CAT[p.category][0], 2); add(p.stack.join(" "), 2); add(p.summary + " " + p.points.join(" "), 1);
      return tf;
    });
    const df = {};
    docs.forEach((d) => Object.keys(d).forEach((w) => (df[w] = (df[w] || 0) + 1)));
    const vec = (tf) => {
      const v = {};
      let n = 0;
      for (const w in tf) if (df[w]) { v[w] = (1 + Math.log(tf[w])) * Math.log(1 + N / df[w]); n += v[w] * v[w]; }
      n = Math.sqrt(n) || 1;
      for (const w in v) v[w] /= n;
      return v;
    };
    const dot = (a, b) => { let s = 0; for (const w in a) if (b[w]) s += a[w] * b[w]; return s; };
    const V = docs.map(vec);

    // Map layout: first two principal components of the similarity matrix, nudged apart so no dots overlap
    const G = V.map((a) => V.map((b) => dot(a, b)));
    const mean = G.map((r) => r.reduce((x, y) => x + y, 0) / N), all = mean.reduce((x, y) => x + y, 0) / N;
    const M = G.map((r, i) => r.map((g, j) => g - mean[i] - mean[j] + all));
    const axis = () => {
      let v = M.map((_, i) => Math.sin(i * 2.3 + 1)), l = 1;
      for (let k = 0; k < 200; k++) {
        const u = M.map((r) => r.reduce((s, m, j) => s + m * v[j], 0));
        l = Math.hypot(...u) || 1;
        v = u.map((x) => x / l);
      }
      M.forEach((r, i) => r.forEach((_, j) => (r[j] -= l * v[i] * v[j])));
      const order = [...v].sort((a, b) => a - b), lo = order[0], span = order[N - 1] - lo || 1;
      return v.map((x) => 0.5 * ((x - lo) / span) + 0.5 * (order.indexOf(x) / (N - 1)));
    };
    const X = axis(), Y = axis(), W = 480, H = 190, PAD = 20;
    const pos = X.map((x, i) => [PAD + x * (W - 2 * PAD), PAD + Y[i] * (H - 2 * PAD)]);
    for (let k = 0; k < 80; k++) for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) {
      const dx = pos[i][0] - pos[j][0] || 0.1, dy = pos[i][1] - pos[j][1] || 0.1, d = Math.hypot(dx, dy);
      if (d < 32) [[i, 1], [j, -1]].forEach(([n, s]) => {
        pos[n][0] = Math.min(W - PAD, Math.max(PAD, pos[n][0] + (s * dx * (32 - d)) / d / 2));
        pos[n][1] = Math.min(H - PAD, Math.max(PAD, pos[n][1] + (s * dy * (32 - d)) / d / 2));
      });
    }
    $("map").innerHTML = `<g class="links-g"></g><circle class="q" r="7"/>` +
      P.map((p, i) => `<g class="dot ${CAT[p.category][1]}" style="transform:translate(${pos[i][0].toFixed(1)}px,${pos[i][1].toFixed(1)}px)"><title>${esc(p.title)}</title><circle class="hit-area" r="15"/><circle r="6"/><text y="4.500" text-anchor="middle"></text></g>`).join("") + '<text class="lab"></text>';
    const linkG = $("map").querySelector(".links-g"), lab = $("map").querySelector(".lab"), gs = [...$("map").querySelectorAll(".dot")], q = $("map").querySelector(".q");

    const input = $("probeQuery"), vocab = Object.keys(df);
    let shown = null, say;
    // Pointing at a result lights its dot and link; pointing at a dot also names it
    const point = (i, name) => {
      gs.forEach((g, n) => g.classList.toggle("on", n === i));
      [...linkG.children].forEach((l) => l.classList.toggle("on", +l.dataset.i === i));
      lab.textContent = name ? P[i].title : "";
      if (!name) return;
      const [x, y] = pos[i];
      lab.setAttribute("x", x < 110 ? 4 : x > W - 110 ? W - 4 : x);
      lab.setAttribute("y", y < 34 ? y + 28 : y - 18);
      lab.setAttribute("text-anchor", x < 110 ? "start" : x > W - 110 ? "end" : "middle");
    };
    gs.forEach((g, i) => { g.addEventListener("pointerenter", () => point(i, true)); g.addEventListener("pointerleave", () => point(-1)); });
    const fromResult = (e) => { const r = e.target.closest("a[data-i]"); point(r ? +r.dataset.i : -1); };
    ["pointerover", "focusin"].forEach((ev) => $("probeResults").addEventListener(ev, fromResult));
    ["pointerleave", "focusout"].forEach((ev) => $("probeResults").addEventListener(ev, () => point(-1)));
    const search = () => {
      const tf = {};
      words(input.value).forEach((w) => (df[w] ? [w] : w.length > 1 ? vocab.filter((t) => t.startsWith(w)) : []).forEach((t) => (tf[t] = 1)));
      const qv = vec(tf);
      const top = V.map((v, i) => [i, dot(qv, v)]).filter((r) => r[1] > 0.02).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const sum = top.reduce((s, r) => s + r[1], 0) || 1;
      const at = [0, 1].map((k) => top.reduce((s, [i, sc]) => s + pos[i][k] * sc, 0) / sum);
      // Put the query marker in the clearest spot near its matches
      let best = -1, spot = at;
      for (let k = 0; k < 24 && top.length; k++) for (const rad of [34, 48]) {
        const c = [at[0] + rad * Math.cos(k * Math.PI / 12), at[1] + rad * Math.sin(k * Math.PI / 12)];
        if (c[0] < PAD || c[0] > W - PAD || c[1] < PAD || c[1] > H - PAD) continue;
        const room = Math.min(...pos.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1])));
        if (room > best) { best = room; spot = c; }
      }
      at.splice(0, 2, ...spot);
      $("map").classList.toggle("none", !top.length);
      q.style.transform = `translate(${at[0]}px,${at[1]}px)`;
      gs.forEach((g, i) => {
        const r = top.findIndex((t) => t[0] === i);
        g.classList.toggle("hit", r > -1);
        g.lastElementChild.textContent = r > -1 ? r + 1 : "";
      });
      const key = top.map((t) => t[0] + ":" + t[1].toFixed(2)).join() + (top.length ? "" : !!input.value.trim());
      $("probeTry").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === input.value));
      if (key === shown) return;
      shown = key;
      point(-1);
      linkG.innerHTML = top.map(([i], n) => `<line pathLength="1" data-i="${i}" style="--i:${n}" x1="${at[0]}" y1="${at[1]}" x2="${pos[i][0]}" y2="${pos[i][1]}"/>`).join("");
      clearTimeout(say);
      say = setTimeout(() => ($("probeSay").textContent = top.length ? `${top.length} matches: ${top.map(([i]) => P[i].title).join(", ")}` : "No matching project"), 600);
      $("probeResults").innerHTML = top.length
        ? top.map(([i, s], n) => `<li style="--i:${n}"><a data-i="${i}" href="${pageOf(P[i])}"><span class="pr-title">${esc(P[i].title)}</span><span class="pr-score">${s.toFixed(2)}</span><span class="pr-snip">${esc(P[i].type)}</span></a></li>`).join("")
        : `<li class="none">${input.value.trim() ? "No project matches that. Try a tool name such as FastAPI or Docker." : "Type a skill, tool or idea to rank my projects."}</li>`;
    };
    $("probeField").insertAdjacentHTML("afterbegin", icon("search"));
    $("probeTry").innerHTML = D.search.suggestions.map((s) => `<button type="button">${esc(s)}</button>`).join("");
    $("probeTry").addEventListener("click", (e) => { if (e.target.closest("button")) { input.value = e.target.textContent; search(); } });
    $("probeFoot").textContent = `Each dot is one of ${N} projects, placed by text similarity. Ranked live in your browser with TF-IDF and cosine similarity.`;
    input.value = D.search.query;
    input.addEventListener("input", search);
    input.addEventListener("focus", () => input.select());
    search();
  }

  // ---------- Page: projects ----------
  if (page === "projects" || page === "mobile") {
    const isMobilePage = page === "mobile";
    const pool = D.projects.filter((p) => (isMobilePage ? isApp(p) : !isApp(p)));
    const cats = isMobilePage
      ? [["all", "All"], ["mobile", "Mobile apps"], ["game", "Games"]]
      : [["all", "All"], ["genai", "GenAI"], ["ml", "Machine learning"]];
    const count = (k) => (k === "all" ? pool.length : pool.filter((p) => p.category === k).length);
    let active = "all", running;
    const EMPTY = {
      all: "Flutter apps and games with Google Play links will appear here.",
      mobile: "Flutter apps with Google Play links will appear here.",
      game: "Games will appear here.",
      genai: "GenAI projects will appear here.", ml: "Machine learning projects will appear here."
    };
    const render = () => {
      const list = pool.filter((p) => active === "all" || p.category === active);
      $("projectList").innerHTML = list.length ? cardList(list) : `<p class="empty-note">${esc(EMPTY[active] || "")}</p>`;
      $("filters").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === active));
      observe(); tilt();
    };
    $("filters").innerHTML = cats.map(([k, t]) => `<button class="chip" type="button" data-k="${k}" aria-pressed="${k === active}">${t}<span>${count(k)}</span></button>`).join("");
    $("filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.dataset.k === active) return;
      active = b.dataset.k;
      if (reduce || !document.startViewTransition) return render();
      const name = (on) => document.querySelectorAll("#projectList .tilt").forEach((c) => (c.style.viewTransitionName = on ? c.id : ""));
      name(true);
      const vt = document.startViewTransition(() => { render(); name(true); });
      vt.ready.catch(() => {}); // a quick second click simply skips the first animation
      running = vt;
      vt.finished.catch(() => {}).then(() => { if (running === vt) name(false); });
    });
    render();
  }

  // ---------- Page: case study ----------
  if (page === "case") {
    const p = D.projects.find((x) => x.title === document.body.dataset.project);
    $("caseCta").innerHTML = ext(p.demo, "Live demo", "btn primary") + ext(p.youtube, "Watch the demo", "btn") + ext(p.github, "View the code", p.demo ? "btn" : "btn primary");
    $("paths").innerHTML = p.caseFlows.map((c) => `<article class="path reveal"><div class="tface t0"><div class="tshot">${steps(c.flow, "seq")}</div></div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></article>`).join("");
    if (p.shots && p.shots.length) {
      $("shots").hidden = false;
      $("shotList").innerHTML = p.shots.map(([src, cap]) => `<figure><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" decoding="async"><figcaption>${esc(cap)}</figcaption></figure>`).join("");
    }
    // Port of backend/app/job/matching.py
    const ALIAS = { ml: "machine learning", ai: "artificial intelligence", dl: "deep learning", nlp: "natural language processing", genai: "generative ai", "gen ai": "generative ai", llm: "large language model", llms: "large language model" };
    const norm = (s) => { const k = s.trim().toLowerCase().split(/\s+/).join(" "); return Object.hasOwn(ALIAS, k) ? ALIAS[k] : k; };
    const list = (id) => [...new Map($(id).value.split(/[,\n]/).filter((s) => s.trim()).map((s) => [norm(s), s.trim()]).reverse()).entries()].reverse();
    const match = () => {
      const have = new Set(list("mResume").map((x) => x[0])), job = list("mJob");
      const hit = job.filter((x) => have.has(x[0])), miss = job.filter((x) => !have.has(x[0]));
      const score = job.length ? (hit.length / job.length) * 100 : 0;
      $("mScore").textContent = +score.toFixed(2) + "%";
      $("mCount").textContent = job.length ? `${hit.length} of ${job.length} skills matched` : "Add at least one job skill";
      $("mBar").style.transform = `scaleX(${score / 100})`;
      const group = (t, xs, c) => (xs.length ? `<h3>${t}</h3><div class="pills">${xs.map((x) => `<span class="pill ${c}">${esc(x[1])}</span>`).join("")}</div>` : "");
      $("mLists").innerHTML = group("Matched", hit, "ok") + group("Missing", miss, "no");
    };
    ["mResume", "mJob"].forEach((id) => $(id).addEventListener("input", match));
    match();
  }

  // ---------- Page: academics ----------
  if (page === "academics") {
    $("acadList").innerHTML = D.education
      .map((e) => {
        const cert = /certificat/i.test(e.org) || e.link;
        return `<article class="tilt reveal"><div class="tface ${cert ? "t1" : "t0"} mini"><div class="tbody">
          <div class="thead"><h3>${esc(e.title)}</h3><span class="cat">${cert ? "Certification" : "Degree"}</span></div><p>${esc(e.org)}</p>
          <p class="period">${esc(e.period)}</p>
          ${e.link ? `<div class="links">${ext(e.link, `${icon("link")}View certificate`, "lbtn")}</div>` : ""}
        </div></div></article>`;
      })
      .join("");
  }

  // ---------- Page: contact ----------
  if (page === "contact") {
    $("contactSub").textContent = D.contactLine;
    if (D.photo) $("top").insertAdjacentHTML("beforeend", portrait());
    $("bigMail").href = "mailto:" + D.email;
    $("bigMail").textContent = D.email;
    const items = Object.keys(SOCIAL_LABEL).filter((k) => D.social[k]).map((k) => ext(D.social[k], `${icon(k)}<span><b>${SOCIAL_LABEL[k]}</b><small>${esc(D.social[k].replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</small></span>`, "cbox"));
    items.push(ext(D.resume, `${icon("download")}<span><b>Resume</b><small>Download PDF</small></span>`, "cbox"));
    $("contactList").innerHTML = items.join("");
  }

  // ---------- Page: learning ----------
  if (page === "learning") {
    $("nowList").innerHTML = D.learning.now
      .map((n) => `<article class="tilt reveal"><div class="tface t0 mini"><div class="tbody"><h3>${esc(n.title)}</h3><p>${esc(n.note)}</p>
        <div class="pills">${n.topics.map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div></div></div></article>`)
      .join("");
    $("doneList").innerHTML = D.learning.done.map((x) => `<li>${esc(x)}</li>`).join("");
    $("nextList").innerHTML = D.learning.next.map((x) => `<li>${esc(x)}</li>`).join("");
    $("skillList").innerHTML = stackLines();

    const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    const entry = (a) => `<li class="reveal"><time datetime="${esc(a.date)}">${fmt(a.date)}</time><span class="tag">${esc(a.type)}</span>
      <div><h3>${a.link ? ext(a.link, esc(a.title)) : esc(a.title)}</h3><p>${esc(a.text || "")}</p></div></li>`;
    if (D.notes && D.notes.length) {
      $("notes").hidden = false;
      $("noteList").innerHTML = [...D.notes].sort((a, b) => b.date.localeCompare(a.date)).map(entry).join("");
    }
    const items = [...D.activity].sort((a, b) => b.date.localeCompare(a.date));
    const types = ["All", ...new Set(items.map((a) => a.type))];
    let active = "All";
    const renderLog = () => {
      const list = items.filter((a) => active === "All" || a.type === active);
      $("timeline").innerHTML = list.length ? list.map(entry).join("") : '<li class="empty">Nothing here yet.</li>';
      observe();
    };
    $("filters").innerHTML = types.map((t) => `<button class="chip" type="button" aria-pressed="${t === active}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
    $("filters").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      active = b.dataset.t;
      $("filters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      renderLog();
    });
    renderLog();
  }

  // ---------- 3D tilt (mouse only, off for reduced motion) ----------
  function tilt() {
    if (reduce || !window.matchMedia("(hover: hover)").matches) return;
    document.querySelectorAll(".tilt:not([data-t])").forEach((el) => {
      el.dataset.t = "1";
      const face = el.firstElementChild;
      el.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        const max = r.width > 700 ? 2.5 : 7; // wide cards move less
        face.style.setProperty("--rx", (-y * max).toFixed(2) + "deg");
        face.style.setProperty("--ry", (x * max).toFixed(2) + "deg");
        face.classList.add("live");
      });
      el.addEventListener("pointerleave", () => {
        face.classList.remove("live");
        face.style.setProperty("--rx", "0deg");
        face.style.setProperty("--ry", "0deg");
      });
    });
  }

  // ---------- Quiet scroll reveal ----------
  function observe() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  }
  observe();
  tilt();

  // Links from the home search land exactly on the project card
  const target = location.hash.startsWith("#p-") && $(location.hash.slice(1));
  if (target) window.addEventListener("load", () => target.scrollIntoView({ behavior: "instant", block: "start" }));
})();
