/* Brussels → Beijing: interactive culture challenge.
   Text and video paths live in content.js; this file is only the logic. */
(() => {
  const C = window.CONTENT;
  const app = document.getElementById("app");
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  /* ---------------- state ---------------- */
  const S = {
    scale: 0,
    revealed: new Set(),
    guesses: {},
    sc: { i: 0, phase: "intro", choice: null },
    order: C.scenarios.map(() => (Math.random() < 0.5 ? ["a", "b"] : ["b", "a"])),
    scResults: [], // first choice per scenario: true/false
    quiz: { i: 0, answers: [] },
  };

  /* ---------------- router ---------------- */
  const views = { home, map, scenarios, quiz, results, archive };
  function go(name) {
    if (location.hash.slice(1) === name) render();
    else location.hash = name;
  }
  function render() {
    const name = location.hash.slice(1) || "home";
    const view = views[name] || home;
    stopVideos();
    document.body.dataset.view = name;
    app.innerHTML = "";
    app.classList.remove("enter");
    void app.offsetWidth;
    app.classList.add("enter");
    view();
    updateSteps(name);
    scrollTop();
  }
  window.addEventListener("hashchange", render);
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) {
      e.preventDefault();
      go(b.dataset.go);
    }
  });
  function stopVideos() {
    app.querySelectorAll("video").forEach((v) => v.pause());
  }
  function updateSteps(name) {
    const order = ["map", "scenarios", "quiz"];
    const idx = name === "results" ? 3 : order.indexOf(name);
    document.querySelectorAll("#steps button").forEach((b, i) => {
      b.classList.toggle("active", i === idx);
      b.classList.toggle("done", idx > i);
    });
  }

  const h = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content;
  };

  /* ================= HOME ================= */
  function home() {
    app.append(
      h(`
      <section class="hero">
        <p class="eyebrow">An intercultural challenge for future expats</p>
        <h1>${esc(C.site.tagline).replace("Test yourself first.", "<em>Test yourself first.</em>")}</h1>
        <p class="lead">${esc(C.site.intro)}</p>
        <div class="hero-cta">
          <button class="btn primary big" data-go="map">Start challenge <span class="btn-arrow">→</span></button>
          <span class="hint">≈ 15 minutes · works on phone and laptop · sound on</span>
        </div>
        <div class="route" aria-hidden="true">
          <div class="city"><span class="dot be"></span><b>Brussels</b><small>BRU · UTC+1</small></div>
          <svg class="route-line" viewBox="0 0 400 60" preserveAspectRatio="none">
            <path d="M5 50 Q200 -20 395 50" />
            <circle r="4"><animateMotion dur="5s" repeatCount="indefinite" path="M5 50 Q200 -20 395 50" /></circle>
          </svg>
          <div class="city right"><span class="dot cn"></span><b>Beijing</b><small>PEK · UTC+8</small></div>
        </div>
      </section>

      <section class="facts">
        ${C.facts
          .map(
            (f) => `<div class="fact"><small>${esc(f.label)}</small><strong>${esc(f.value)}</strong><span>${esc(f.note)}</span></div>`
          )
          .join("")}
      </section>

      <section class="block">
        <div class="block-head">
          <p class="eyebrow">Three words to know before you land</p>
          <h2>The basics of Chinese work culture</h2>
        </div>
        <div class="concepts">
          ${C.keyConcepts
            .map(
              (k) => `<article class="concept"><span class="hanzi">${esc(k.hanzi)}</span><h3>${esc(k.term)}</h3><p>${esc(k.text)}</p></article>`
            )
            .join("")}
        </div>
      </section>

      <section class="block">
        <div class="block-head">
          <p class="eyebrow">How the challenge works</p>
          <h2>Three steps, from theory to practice</h2>
        </div>
        <ol class="howto">
          <li><span>01</span><h3>Culture Map</h3><p>Explore Erin Meyer’s 8 scales. Guess where China sits, then compare it with Belgium.</p></li>
          <li><span>02</span><h3>5 video scenarios</h3><p>Watch a real workplace situation, choose what you would do and see what happens.</p></li>
          <li><span>03</span><h3>Final quiz</h3><p>8 questions to test what you learned, plus practical tips for your first weeks.</p></li>
        </ol>
        <div class="center"><button class="btn primary" data-go="map">Start challenge →</button></div>
      </section>
    `)
    );
  }

  /* ================= CULTURE MAP ================= */
  function map() {
    const n = C.scales.length;
    app.append(
      h(`
      <section class="page-head">
        <p class="eyebrow">Step 1 of 3 · The Culture Map</p>
        <h1>Eight scales that shape <em>how we work</em></h1>
        <p class="lead">Management professor Erin Meyer compares cultures on eight scales. No position is right or wrong: what matters is the <b>relative</b> distance between Belgium and China. For each scale, first guess where China sits.</p>
      </section>

      <section class="map-layout">
        <div class="scale-card" id="scaleCard"></div>
        <aside class="profile">
          <div class="profile-head">
            <h3>Your culture profile</h3>
            <div class="legend"><span><i class="be"></i>Belgium</span><span><i class="cn"></i>China</span></div>
          </div>
          <div id="profile"></div>
          <p class="profile-note"><span id="revCount">0</span> / ${n} scales revealed · <button class="text-btn" id="revealAll">reveal all</button></p>
        </aside>
      </section>
      <div class="center map-next" id="mapNext"></div>
    `)
    );
    document.getElementById("revealAll").onclick = () => {
      C.scales.forEach((s) => S.revealed.add(s.id));
      drawScale();
      drawProfile();
    };
    drawScale();
    drawProfile();
  }

  function drawScale() {
    const s = C.scales[S.scale];
    const n = C.scales.length;
    const rev = S.revealed.has(s.id);
    const guess = S.guesses[s.id];
    const card = document.getElementById("scaleCard");
    card.innerHTML = `
      <div class="scale-top">
        <span class="counter">${String(S.scale + 1).padStart(2, "0")} <i>/ ${String(n).padStart(2, "0")}</i></span>
        <div class="dots">${C.scales
          .map((x, i) => `<button class="${i === S.scale ? "on" : ""} ${S.revealed.has(x.id) ? "seen" : ""}" data-i="${i}" aria-label="${esc(x.name)}"></button>`)
          .join("")}</div>
      </div>
      <h2>${esc(s.name)}</h2>
      <p class="def">${esc(s.definition)}</p>

      <div class="track-wrap">
        <div class="track ${rev ? "revealed" : "guessing"}" id="track" role="slider" tabindex="0"
             aria-label="Your guess for China" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${guess ?? 50}">
          <div class="track-bar"></div>
          <div class="marker guess ${guess == null ? "hidden" : ""}" style="left:${guess ?? 50}%"><span>Your guess</span></div>
          <div class="marker be" style="left:${rev ? s.belgium : 50}%"><span>Belgium</span></div>
          <div class="marker cn" style="left:${rev ? s.china : 50}%"><span>China</span></div>
        </div>
        <div class="track-labels"><span>${esc(s.left)}</span><span>${esc(s.right)}</span></div>
      </div>

      ${
        rev
          ? `<div class="reveal-body">
              ${guess != null ? `<p class="guess-score">${guessVerdict(guess, s.china)}</p>` : ""}
              <div class="compare">
                <div class="side be"><h4><i></i>Belgium</h4><p>${esc(s.belgiumText)}</p></div>
                <div class="side cn"><h4><i></i>China</h4><p>${esc(s.chinaText)}</p></div>
              </div>
              <div class="example"><small>At work</small><p>${esc(s.example)}</p><span class="tag">You will see this in Scenario ${s.scenario}</span></div>
            </div>`
          : `<p class="guess-hint">${guess == null ? "Tap or drag on the scale: where do you think <b>China</b> sits?" : "Happy with your guess?"}</p>
             <div class="center"><button class="btn primary" id="reveal">${guess == null ? "Just show me" : "Reveal the answer"}</button></div>`
      }

      <div class="scale-nav">
        <button class="btn ghost" id="prev" ${S.scale === 0 ? "disabled" : ""}>← Previous</button>
        <button class="btn ${rev ? "primary" : "ghost"}" id="next">${S.scale === n - 1 ? "Finish map" : "Next scale"} →</button>
      </div>
    `;
    card.querySelectorAll(".dots button").forEach((b) => (b.onclick = () => setScale(+b.dataset.i)));
    card.querySelector("#prev").onclick = () => setScale(S.scale - 1);
    card.querySelector("#next").onclick = () => {
      S.revealed.add(s.id);
      if (S.scale < n - 1) setScale(S.scale + 1);
      else {
        drawScale();
        drawProfile();
        document.getElementById("mapNext").scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    const r = card.querySelector("#reveal");
    if (r)
      r.onclick = () => {
        S.revealed.add(s.id);
        drawScale();
        drawProfile();
      };
    if (!rev) bindGuess(card.querySelector("#track"), s);
    else
      requestAnimationFrame(() => {
        card.querySelectorAll(".marker").forEach((m) => m.classList.add("in"));
      });
  }

  function guessVerdict(g, real) {
    const d = Math.abs(g - real);
    if (d <= 10) return `🎯 Spot on: you were only ${d} points off.`;
    if (d <= 25) return `👍 Close: ${d} points off.`;
    return `🤔 ${d} points off. That’s exactly why this map is useful.`;
  }

  function bindGuess(track, s) {
    const set = (clientX) => {
      const r = track.getBoundingClientRect();
      const v = Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
      S.guesses[s.id] = v;
      const m = track.querySelector(".marker.guess");
      m.classList.remove("hidden");
      m.style.left = v + "%";
      track.setAttribute("aria-valuenow", v);
    };
    let dragging = false;
    track.addEventListener("pointerdown", (e) => {
      dragging = true;
      set(e.clientX);
      track.setPointerCapture?.(e.pointerId);
    });
    track.addEventListener("pointermove", (e) => dragging && set(e.clientX));
    track.addEventListener("pointerup", () => {
      dragging = false;
      const hint = document.querySelector(".guess-hint");
      const btn = document.getElementById("reveal");
      if (hint) hint.textContent = "Happy with your guess?";
      if (btn) btn.textContent = "Reveal the answer";
    });
    track.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const cur = S.guesses[s.id] ?? 50;
      S.guesses[s.id] = Math.min(100, Math.max(0, cur + (e.key === "ArrowRight" ? 5 : -5)));
      drawScale();
      document.getElementById("track").focus();
    });
  }

  function setScale(i) {
    S.scale = Math.max(0, Math.min(C.scales.length - 1, i));
    drawScale();
    drawProfile();
  }

  function drawProfile() {
    const el = document.getElementById("profile");
    if (!el) return;
    const rowH = 44, top = 14, W = 100;
    const H = top * 2 + rowH * (C.scales.length - 1);
    const pts = (key) =>
      C.scales
        .map((s, i) => (S.revealed.has(s.id) ? `${s[key]},${top + i * rowH}` : null))
        .filter(Boolean)
        .join(" ");
    el.innerHTML = `
      <div class="profile-chart">
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="lines">
          <polyline class="pl be" points="${pts("belgium")}" />
          <polyline class="pl cn" points="${pts("china")}" />
        </svg>
        ${C.scales
          .map((s, i) => {
            const rev = S.revealed.has(s.id);
            return `<button class="prow ${i === S.scale ? "on" : ""}" style="top:${top + i * rowH}px" data-i="${i}">
              <span class="pname">${esc(s.name)}</span>
              <span class="pline"></span>
              ${rev ? `<i class="pdot be" style="left:${s.belgium}%"></i><i class="pdot cn" style="left:${s.china}%"></i>` : `<i class="pq">?</i>`}
            </button>`;
          })
          .join("")}
      </div>`;
    el.querySelector(".profile-chart").style.height = H + "px";
    el.querySelectorAll(".prow").forEach((b) => (b.onclick = () => setScale(+b.dataset.i)));
    document.getElementById("revCount").textContent = S.revealed.size;
    const next = document.getElementById("mapNext");
    next.innerHTML =
      S.revealed.size === C.scales.length
        ? `<p class="done-note">Map complete. Notice how China sits further right on almost every scale? Now see what that means in practice.</p>
           <button class="btn primary big" data-go="scenarios">Start the scenarios →</button>`
        : `<button class="text-btn" data-go="scenarios">Skip to the scenarios →</button>`;
  }

  /* ================= SCENARIOS ================= */
  function scenarios() {
    const total = C.scenarios.length;
    if (S.sc.i >= total) return scenariosDone();
    const sc = C.scenarios[S.sc.i];
    const ph = S.sc.phase;
    app.append(
      h(`
      <section class="sc-head">
        <div class="sc-progress">${C.scenarios
          .map((_, i) => `<span class="${i < S.sc.i ? (S.scResults[i] ? "ok" : "bad") : i === S.sc.i ? "on" : ""}"></span>`)
          .join("")}</div>
        <p class="eyebrow">Step 2 of 3 · Scenario ${S.sc.i + 1} of ${total}</p>
        <h1>${esc(sc.title)}</h1>
        <div class="chips">${sc.scales.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>
      </section>
      <section class="sc-body" id="scBody"></section>
    `)
    );
    const body = document.getElementById("scBody");
    if (ph === "intro") {
      body.append(
        player(sc.video, sc.situation, "Watch the situation", () => setPhase("choose"), "What would you do? →")
      );
    } else if (ph === "choose") {
      body.append(
        h(`
        <div class="situation"><small>The situation</small><p>${esc(sc.situation)}</p></div>
        <h2 class="question">${esc(sc.question)}</h2>
        <div class="choices">
          ${S.order[S.sc.i]
            .map(
              (k, idx) => `<button class="choice" data-k="${k}">
                <span class="letter">${idx === 0 ? "A" : "B"}</span>
                <strong>${esc(sc.choices[k].label)}</strong>
                <p>${esc(sc.choices[k].text)}</p>
              </button>`
            )
            .join("")}
        </div>
        <div class="center"><button class="text-btn" id="rewatch">↺ Watch the situation again</button></div>
      `)
      );
      body.querySelectorAll(".choice").forEach(
        (b) =>
          (b.onclick = () => {
            const k = b.dataset.k;
            if (S.scResults[S.sc.i] === undefined) S.scResults[S.sc.i] = k === sc.correct;
            S.sc.choice = k;
            setPhase("outcome");
          })
      );
      body.querySelector("#rewatch").onclick = () => setPhase("intro");
    } else if (ph === "outcome") {
      const ch = sc.choices[S.sc.choice];
      body.append(player(ch.video, ch.outcome, "What happens next", () => setPhase("feedback"), "See the feedback →"));
    } else if (ph === "feedback") {
      body.append(feedback(sc));
    }
  }

  function setPhase(p) {
    S.sc.phase = p;
    render();
  }

  function player(src, text, label, onDone, doneLabel) {
    const frag = h(`
      <div class="player">
        <div class="screen">
          ${src ? `<video playsinline controls preload="auto" src="${esc(src)}"></video>` : ""}
          <div class="fallback" ${src ? "hidden" : ""}>
            <span class="fb-icon">▶</span>
            <small>Video coming soon</small>
            <p>${esc(text)}</p>
          </div>
        </div>
        <div class="player-bar">
          <span class="player-label"><i class="rec"></i>${esc(label)}</span>
          <button class="btn primary" id="doneBtn">${src ? "Skip video →" : doneLabel}</button>
        </div>
        ${src ? `<details class="transcript"><summary>Read what happens</summary><p>${esc(text)}</p></details>` : ""}
      </div>`);
    const v = frag.querySelector("video");
    const btn = frag.querySelector("#doneBtn");
    btn.onclick = onDone;
    if (v) {
      const fail = () => {
        v.remove();
        btn.textContent = doneLabel;
        btn.closest(".player").querySelector(".fallback").hidden = false;
        btn.closest(".player").querySelector(".transcript")?.remove();
      };
      v.addEventListener("error", fail);
      v.addEventListener("ended", () => {
        btn.textContent = doneLabel;
        btn.classList.add("pulse");
      });
      setTimeout(() => v.play().catch(() => {}), 50);
    }
    return frag;
  }

  function feedback(sc) {
    const k = S.sc.choice;
    const ok = k === sc.correct;
    const other = k === "a" ? "b" : "a";
    const f = sc.feedback;
    const last = S.sc.i === C.scenarios.length - 1;
    const frag = h(`
      <div class="feedback ${ok ? "good" : "bad"}">
        <div class="verdict">
          <span class="v-icon">${ok ? "✓" : "✕"}</span>
          <div>
            <h2>${ok ? "Well done! Here’s why this works…" : "Not quite. Here’s why…"}</h2>
            <p>You chose: <b>${esc(sc.choices[k].label)}</b>. ${esc(sc.choices[k].outcome)}</p>
          </div>
        </div>
        <div class="fb-grid">
          <div class="fb cn"><h4><i></i>In China</h4><p>${esc(f.china)}</p></div>
          <div class="fb be"><h4><i></i>In Belgium</h4><p>${esc(f.belgium)}</p></div>
          ${f.extra ? `<div class="fb wide"><p>${esc(f.extra)}</p></div>` : ""}
        </div>
        <div class="lesson"><small>Lesson</small><p>${esc(f.lesson)}</p></div>
        <div class="fb-actions">
          <button class="btn ghost" id="other">See the other choice play out</button>
          <button class="btn primary" id="nextSc">${last ? "Finish scenarios →" : "Next scenario →"}</button>
        </div>
      </div>`);
    frag.querySelector("#other").onclick = () => {
      S.sc.choice = other;
      setPhase("outcome");
    };
    frag.querySelector("#nextSc").onclick = () => {
      S.sc = { i: S.sc.i + 1, phase: "intro", choice: null };
      render();
    };
    return frag;
  }

  function scenariosDone() {
    const score = S.scResults.filter(Boolean).length;
    app.append(
      h(`
      <section class="page-head center-text">
        <p class="eyebrow">Step 2 of 3 · Complete</p>
        <h1>You got <em>${score} of ${C.scenarios.length}</em> scenarios right</h1>
        <p class="lead">${score === C.scenarios.length ? "Impressive. Your colleagues in Beijing will notice." : "Every mistake here is one you won’t make in Beijing."} One last step: a quick quiz to lock in what you learned.</p>
        <div class="recap">${C.scenarios
          .map(
            (s, i) => `<div class="recap-item ${S.scResults[i] ? "ok" : "bad"}"><span>${S.scResults[i] ? "✓" : "✕"}</span>${esc(s.title)}</div>`
          )
          .join("")}</div>
        <div class="hero-cta center"><button class="btn primary big" data-go="quiz">Start the quiz →</button></div>
        <button class="text-btn" id="replay">↺ Replay the scenarios</button>
      </section>`)
    );
    document.getElementById("replay").onclick = () => {
      S.sc = { i: 0, phase: "intro", choice: null };
      S.scResults = [];
      render();
    };
  }

  /* ================= QUIZ ================= */
  function quiz() {
    const Q = C.quiz;
    if (S.quiz.i >= Q.length) return go("results");
    const q = Q[S.quiz.i];
    const answered = S.quiz.answers[S.quiz.i];
    app.append(
      h(`
      <section class="quiz">
        <div class="quiz-top">
          <p class="eyebrow">Step 3 of 3 · Question ${S.quiz.i + 1} of ${Q.length}</p>
          <div class="qbar"><span style="width:${(S.quiz.i / Q.length) * 100}%"></span></div>
        </div>
        <h1 class="q">${esc(q.q)}</h1>
        <div class="options">
          ${q.options
            .map((o, i) => {
              let cls = "";
              if (answered != null) cls = i === q.answer ? "right" : i === answered ? "wrong" : "dim";
              return `<button class="option ${cls}" data-i="${i}" ${answered != null ? "disabled" : ""}>
                <span class="ol">${"ABC"[i]}</span><span class="ot">${esc(o.t)}</span>
                ${answered != null && (i === answered || i === q.answer) ? `<span class="of">${esc(o.f)}</span>` : ""}
              </button>`;
            })
            .join("")}
        </div>
        <div class="quiz-nav">${
          answered != null
            ? `<button class="btn primary" id="qNext">${S.quiz.i === Q.length - 1 ? "See my results →" : "Next question →"}</button>`
            : ""
        }</div>
      </section>`)
    );
    app.querySelectorAll(".option").forEach(
      (b) =>
        (b.onclick = () => {
          S.quiz.answers[S.quiz.i] = +b.dataset.i;
          render();
        })
    );
    const n = document.getElementById("qNext");
    if (n)
      n.onclick = () => {
        S.quiz.i++;
        S.quiz.i >= Q.length ? go("results") : render();
      };
  }

  /* ================= RESULTS ================= */
  function results() {
    const Q = C.quiz;
    const qScore = S.quiz.answers.filter((a, i) => a === Q[i].answer).length;
    const sScore = S.scResults.filter(Boolean).length;
    const total = qScore + sScore;
    const max = Q.length + C.scenarios.length;
    const pct = Math.round((total / max) * 100);
    const level =
      pct >= 85
        ? ["Ready for take-off", "You read between the lines like a local. Beijing, here you come."]
        : pct >= 60
        ? ["Almost there", "You know the basics. Look over the tips below before you board."]
        : ["Keep practising", "Culture shock is normal. Go back over the Culture Map and try again."];
    const R = 52, CIRC = 2 * Math.PI * R;
    app.append(
      h(`
      <section class="results">
        <div class="score-card">
          <svg viewBox="0 0 120 120" class="ring">
            <circle cx="60" cy="60" r="${R}" class="ring-bg"/>
            <circle cx="60" cy="60" r="${R}" class="ring-fg" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}" data-off="${CIRC * (1 - pct / 100)}"/>
          </svg>
          <div class="ring-text"><strong>${pct}%</strong><small>${total} / ${max}</small></div>
        </div>
        <p class="eyebrow">Your result</p>
        <h1>${level[0]}</h1>
        <p class="lead">${level[1]}</p>
        <div class="split-score">
          <div><small>Scenarios</small><strong>${sScore}<i>/${C.scenarios.length}</i></strong></div>
          <div><small>Quiz</small><strong>${qScore}<i>/${Q.length}</i></strong></div>
        </div>
      </section>

      <section class="block">
        <div class="block-head"><p class="eyebrow">Take these with you</p><h2>Practical tips for working in China</h2></div>
        <ol class="tips">${C.tips.map((t, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span><p>${esc(t)}</p></li>`).join("")}</ol>
        <div class="center gap">
          <button class="btn primary" id="restart">↺ Take the challenge again</button>
          <button class="btn ghost" data-go="archive">Watch all videos</button>
        </div>
      </section>`)
    );
    requestAnimationFrame(() =>
      setTimeout(() => {
        const fg = app.querySelector(".ring-fg");
        fg.style.strokeDashoffset = fg.dataset.off;
      }, 100)
    );
    document.getElementById("restart").onclick = () => {
      S.scale = 0;
      S.revealed.clear();
      S.guesses = {};
      S.sc = { i: 0, phase: "intro", choice: null };
      S.scResults = [];
      S.quiz = { i: 0, answers: [] };
      go("home");
    };
  }

  /* ================= ARCHIVE ================= */
  function archive() {
    const card = (src, title, sub) => `
      <figure class="arch-item">
        ${src ? `<video controls preload="metadata" playsinline src="${esc(src)}#t=0.5"></video>` : `<div class="arch-empty">Coming soon</div>`}
        <figcaption><strong>${esc(title)}</strong><small>${esc(sub)}</small></figcaption>
      </figure>`;
    app.append(
      h(`
      <section class="page-head">
        <p class="eyebrow">Video archive</p>
        <h1>All scenarios, <em>every outcome</em></h1>
        <p class="lead">Rewatch any situation and both choices.</p>
      </section>
      ${C.scenarios
        .map(
          (s, i) => `
        <section class="arch-row">
          <h3><span>Scenario ${i + 1}</span>${esc(s.title)}</h3>
          <div class="arch-grid">
            ${card(s.video, "The situation", s.scales.join(" · "))}
            ${card(s.choices.a.video, s.choices.a.label, s.correct === "a" ? "✓ Recommended" : "✕ Not recommended")}
            ${card(s.choices.b.video, s.choices.b.label, s.correct === "b" ? "✓ Recommended" : "✕ Not recommended")}
          </div>
        </section>`
        )
        .join("")}
    `)
    );
  }

  /* footer */
  document.getElementById("footer").innerHTML = `
    <p>${esc(C.site.course)}</p>
    <p class="muted">${esc(C.site.team)}</p>
    <p class="muted small">Scale positions are approximations based on Erin Meyer, <i>The Culture Map</i> (2014). Cultures are generalisations: every person is different.</p>`;

  render();
})();
