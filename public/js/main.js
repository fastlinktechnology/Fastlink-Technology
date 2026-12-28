{
  const $ = (i) => document.getElementById(i),
    all = (s, r = document) => [...r.querySelectorAll(s)],
    root = document.documentElement,
    WA = "https://wa.me/923009680758?text=";
  $("yr").textContent = new Date().getFullYear();
  /* theme */
  const lab = () => $("theme").setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  lab();
  $("theme").onclick = () => {
    const d = root.dataset.theme === "dark";
    d ? delete root.dataset.theme : (root.dataset.theme = "dark");
    lab();
    try {
      localStorage.setItem("fl-theme", d ? "light" : "dark");
    } catch (e) {}
  };
  /* menu */
  const menu = (o) => {
    $("hd").classList.toggle("open", o);
    $("burger").setAttribute("aria-expanded", o);
    $("burger").setAttribute("aria-label", o ? "Close menu" : "Open menu");
    document.body.style.overflow = o ? "hidden" : "";
  };
  $("burger").onclick = () => menu(!$("hd").classList.contains("open"));
  $("nav").onclick = (e) => e.target.closest("a") && menu(false);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("hd").classList.contains("open")) {
      menu(false);
      $("burger").focus();
    }
  });
  matchMedia("(min-width:1180px)").addEventListener("change", () => menu(false));
  /* opening scene: light leaves the Fastlink building, runs along each glass strand under the street and reaches a home.
   The strands are part of the drawing; only the points of light are painted here. */
  if ($("light")) {
    const cv = $("light"),
      c = cv.getContext("2d"),
      hero = $("hero"),
      still = matchMedia("(prefers-reduced-motion:reduce)").matches,
      phone = innerWidth < 861,
      TOP = 270;
    const dots = {},
      dot = (h) =>
        dots[h] ||
        (dots[h] = (() => {
          const q = document.createElement("canvas");
          q.width = q.height = 48;
          const s = q.getContext("2d"),
            g = s.createRadialGradient(24, 24, 0, 24, 24, 24);
          g.addColorStop(0, "#fff");
          g.addColorStop(0.18, "#fff");
          g.addColorStop(0.32, h + "cc");
          g.addColorStop(0.6, h + "33");
          g.addColorStop(1, h + "00");
          s.fillStyle = g;
          s.fillRect(0, 0, 48, 48);
          return q;
        })());
    let W,
      Hh,
      k,
      ox,
      oy,
      F = null,
      raf = 0,
      on = true,
      last = 0;
    /* each strand is measured once: a point every 6 units */
    const trace = (d) => {
      const T = d.match(/[A-Z]|-?[\d.]+/g),
        o = [];
      let i = 0,
        x = 0,
        y = 0,
        rest = 0;
      const N = () => +T[i++],
        to = (X, Y) => {
          const l = Math.hypot(X - x, Y - y);
          let s = 6 - rest;
          while (s <= l) {
            o.push(x + ((X - x) * s) / l, y + ((Y - y) * s) / l);
            s += 6;
          }
          rest = l - (s - 6);
          x = X;
          y = Y;
        },
        cv3 = (p, q, r, s, X, Y) => {
          const a = x,
            b = y,
            n = Math.max(4, Math.ceil((Math.abs(X - a) + Math.abs(Y - b)) / 7));
          for (let j = 1; j <= n; j++) {
            const t = j / n,
              u = 1 - t;
            to(
              u * u * u * a + 3 * u * u * t * p + 3 * u * t * t * r + t * t * t * X,
              u * u * u * b + 3 * u * u * t * q + 3 * u * t * t * s + t * t * t * Y,
            );
          }
        };
      while (i < T.length) {
        const k = T[i++];
        if (k === "M") {
          x = N();
          y = N();
          o.push(x, y);
        } else if (k === "V") to(x, N());
        else if (k === "L") to(N(), N());
        else if (k === "C") cv3(N(), N(), N(), N(), N(), N());
        else if (k === "Q") {
          const p = N(),
            q = N(),
            X = N(),
            Y = N();
          cv3(x + ((p - x) * 2) / 3, y + ((q - y) * 2) / 3, X + ((p - X) * 2) / 3, Y + ((q - Y) * 2) / 3, X, Y);
        }
      }
      return o;
    };
    const read = () => {
      let n = 0,
        was;
      F = all("#fibers path").map((p) => {
        const a = trace(p.getAttribute("d")),
          m = a.length / 2 - 1,
          L = m * 6,
          run = [];
        n++;
        for (let s = (n * 137) % 420; s < L + 90; s += 430 + ((n * 53) % 160)) run.push(s);
        const end = Math.round(a[2 * m] / 30),
          home = a[2 * m + 1] < 540 && end !== was;
        was = end;
        return { a, m, L, run, v: 150 + ((n * 37) % 70), dot: dot(p.getAttribute("stroke")), home, x: a[2 * m], hit: 0 };
      });
    };
    const size = () => {
      const g = hero.querySelector(".ground").getBoundingClientRect(),
        h = hero.getBoundingClientRect(),
        D = Math.min(devicePixelRatio || 1, phone ? 2 : 1.5);
      k = Math.max(g.width / 1600, g.height / 664);
      W = hero.clientWidth;
      const base = g.bottom - h.top,
        top = base - (664 - TOP) * k;
      Hh = (664 - TOP) * k;
      cv.style.cssText = `display:block;left:0;top:${top}px;width:${W}px;height:${Hh}px`;
      cv.width = W * D;
      cv.height = Hh * D;
      ox = g.left - h.left + (g.width - 1600 * k) / 2;
      c.setTransform(k * D, 0, 0, k * D, ox * D, -TOP * k * D);
      oy = -ox / k;
    };
    const draw = (dt) => {
      c.clearRect(oy - 10, TOP - 10, W / k + 20, Hh / k + 20);
      const l = oy - 12,
        r = oy + W / k + 12;
      for (const f of F) {
        for (let j = 0; j < f.run.length; j++) {
          let s = (f.run[j] += f.v * dt);
          if (s > f.L + 90) {
            f.run[j] = s - (f.L + 90);
            s = f.run[j];
            if (f.home) f.hit = 1;
          }
          for (let i = 0; i < 9; i++) {
            const d = s - i * 7;
            if (d < 0 || d > f.L) continue;
            const n = Math.min(f.m, Math.round(d / 6)),
              x = f.a[2 * n],
              y = f.a[2 * n + 1];
            if (x < l || x > r) continue;
            const z = i ? 4.6 - i * 0.38 : 7.5;
            c.globalAlpha = i ? 0.62 - i * 0.062 : 1;
            c.drawImage(f.dot, x - z, y - z, 2 * z, 2 * z);
          }
        }
        if (f.home && f.x > l && f.x < r) {
          f.hit = Math.max(0, f.hit - dt * 1.3);
          const z = 7 + 5 * f.hit;
          c.globalAlpha = 0.3 + 0.6 * f.hit;
          c.drawImage(f.dot, f.x - z, 507 - z, 2 * z, 2 * z);
        }
      }
      c.globalAlpha = 1;
    };
    const loop = (n) => {
        raf = 0;
        if (!on) return;
        if (phone && n - last < 30) {
          raf = requestAnimationFrame(loop);
          return;
        }
        draw(Math.min(0.06, (n - last) / 1000));
        last = n;
        raf = requestAnimationFrame(loop);
      },
      go = () => {
        if (still || raf || !F) return;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      };
    const idle = self.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 900 }) : (f) => setTimeout(f, 200);
    let tm;
    idle(() => {
      read();
      size();
      draw(0);
      go();
      new ResizeObserver(() => {
        clearTimeout(tm);
        tm = setTimeout(() => {
          size();
          draw(0);
        }, 80);
      }).observe(hero);
      new IntersectionObserver((e) => {
        on = e[0].isIntersecting;
        if (on) go();
      }).observe(hero);
    });
    /* homes are always lit: the fiber brings internet, so only WiFi and online activity appear, right to left */
    if (!still)
      all(".wifi,.app").forEach((g) => {
        g.classList.add("soon");
        const b = g.getBoundingClientRect(),
          x = Math.min(1, Math.max(0, (b.left + b.width / 2) / innerWidth));
        setTimeout(() => g.classList.remove("soon"), 500 + 1900 * (1 - x) + (g.classList.contains("app") ? 500 : 0));
      });
  }
  /* phones: the route picture slowly follows the cable; a touch hands it over */
  {
    const el = document.querySelector(".route");
    if (el && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      let run = false,
        mine = true,
        dir = 1,
        x = 0,
        l = 0;
      const step = (n) => {
        if (!run || !mine) return;
        const max = el.scrollWidth - el.clientWidth;
        if (max > 40) {
          x += dir * Math.min(0.05, (n - l) / 1000) * 46;
          if (x > max + 60) dir = -1;
          if (x < -60) dir = 1;
          el.scrollLeft = x;
        }
        l = n;
        requestAnimationFrame(step);
      };
      for (const e of ["pointerdown", "touchstart", "wheel", "keydown"]) el.addEventListener(e, () => (mine = false), { passive: true });
      new IntersectionObserver(
        (e) => {
          const on = e.at(-1).isIntersecting;
          if (on && !run) {
            run = true;
            l = performance.now();
            requestAnimationFrame(step);
          } else if (!on) run = false;
        },
        { threshold: 0.5 },
      ).observe(el);
    }
  }
  /* pause hero and lane motion off screen */
  const vis = new IntersectionObserver((es) =>
    es.forEach((e) =>
      e.target.getAnimations({ subtree: true }).forEach((a) => {
        if (a.effect.getComputedTiming().iterations === Infinity) e.isIntersecting ? a.play() : a.pause();
      }),
    ),
  );
  ["hero", "lanes", "fiber", "supply", "phero"].forEach((i) => $(i) && vis.observe($(i)));
  /* phone bar at the bottom: hidden over the opening scene and over the form; menu highlight */
  const secs = all("#nav a")
      .filter((a) => a.hash && a.pathname === location.pathname)
      .map((a) => [a, document.querySelector(a.hash)])
      .filter((x) => x[1]),
    first = $("hero") || $("phero");
  let past = false,
    atForm = false;
  const dock = () => $("dock").classList.toggle("on", past && !atForm);
  new IntersectionObserver(
    (e) => {
      past = !e.at(-1).isIntersecting;
      dock();
    },
    { rootMargin: "-120px 0px 0px" },
  ).observe(first.querySelector(".cta"));
  if ($("req"))
    new IntersectionObserver(
      (e) => {
        atForm = e.at(-1).isIntersecting;
        dock();
      },
      { rootMargin: "-20% 0px -20%" },
    ).observe($("req"));
  const here = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        for (const [a, s] of secs) if (s === e.target) e.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
      }),
    { rootMargin: "-35% 0px -64%" },
  );
  secs.forEach((x) => here.observe(x[1]));
  /* package finder */
  const lanes = all(".lane"),
    names = ["2 to 10 Mbps", "10 to 20 Mbps", "20 to 100 Mbps"];
  if ($("uses"))
    $("uses").onchange = () => {
      const v = all(":checked", $("uses")).map((i) => +i.value),
        n = v.length ? Math.max(...v) : -1;
      lanes.forEach((l, i) => l.classList.toggle("pick", i === n));
      $("say").textContent = n < 0 ? "" : names[n] + " suits this best.";
      if (n >= 0) {
        $("p" + (n + 1)).checked = true;
        write();
      }
    };
  /* request form writes the WhatsApp message */
  const kind = () => ($("k3").checked ? "sup" : $("k2").checked ? "job" : "net");
  const write = () => {
    const k = kind(),
      j = k !== "net",
      nm = $("nm").value.trim(),
      nt = $("nt").value.trim();
    let t = "Assalam o Alaikum, ";
    if (j) {
      const w = all("#wk :checked").map((i) => i.value),
        c = $("co").value.trim();
      t += `I need a quotation for ${k === "sup" ? "general order supply" : w.length ? w.join(", ") : "fiber optic work"}.`;
      if (k === "sup" && $("it").value.trim()) t += "\nItems: " + $("it").value.trim();
      if (nm) t += "\nName: " + nm;
      if (c) t += "\nCompany: " + c;
    } else {
      const p = document.querySelector("#pk :checked").value,
        a = $("ar").value;
      t +=
        p === "Office or business"
          ? "I want internet for my office or business."
          : p.startsWith("Company")
            ? `please send me the current ${$("cy").value === "another company" ? "packages of another company" : $("cy").value + " packages"} and details.`
            : "I want an internet connection.";
      if (p && p !== "Office or business" && !p.startsWith("Company")) t += (p.endsWith("Mbps") ? "\nSpeed: " : "\nPackage: ") + p;
      else if (!p) t += "\nPlease help me choose a package.";
      if (nm) t += "\nName: " + nm;
      if (a) t += "\nArea: " + (a === "other" ? "not on your list, I will send my location" : a);
    }
    if (nt) t += "\n" + nt;
    $("msg").textContent = t;
    $("send").href = WA + encodeURIComponent(t);
  };
  /* dropdowns: a styled list over each select in the form. The select stays, hidden, and holds the value */
  const drops = all("#req select").map((sel) => {
    const lbl = sel.closest("label"),
      box = document.createElement("div"),
      btn = document.createElement("button"),
      ul = document.createElement("ul"),
      name = lbl.firstChild.textContent.trim(),
      opts = [...sel.options].slice(1);
    let at = -1,
      typed = "",
      tm;
    box.className = "drop";
    btn.type = "button";
    btn.id = sel.id + "-btn";
    ul.id = sel.id + "-list";
    ul.hidden = true;
    ul.setAttribute("role", "listbox");
    ul.setAttribute("aria-label", name);
    for (const [k, v] of [["role", "combobox"], ["aria-haspopup", "listbox"], ["aria-expanded", "false"], ["aria-controls", ul.id], ["aria-label", name]]) btn.setAttribute(k, v);
    const items = opts.map((o, i) => {
      const li = document.createElement("li");
      li.id = ul.id + i;
      li.setAttribute("role", "option");
      li.textContent = o.text;
      li.onmousemove = () => at !== i && mark(i, false);
      li.onclick = () => choose(i);
      ul.append(li);
      return li;
    });
    const sync = () => {
        btn.textContent = sel.selectedOptions[0].text;
        btn.classList.toggle("none", sel.selectedIndex === 0);
        items.forEach((li, i) => li.setAttribute("aria-selected", i === sel.selectedIndex - 1));
      },
      mark = (i, scroll = true) => {
        at = Math.max(0, Math.min(items.length - 1, i));
        items.forEach((li, j) => li.classList.toggle("at", j === at));
        btn.setAttribute("aria-activedescendant", items[at].id);
        const li = items[at];
        if (scroll) {
          if (li.offsetTop < ul.scrollTop + 6) ul.scrollTop = li.offsetTop - 6;
          else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight - 6) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 6;
        }
      },
      open = (o) => {
        if (o === !ul.hidden) return;
        ul.hidden = !o;
        box.classList.toggle("open", o);
        btn.setAttribute("aria-expanded", o);
        if (!o) return btn.removeAttribute("aria-activedescendant");
        btn.focus({ preventScroll: true });
        /* opens to the side with room, and never taller than that room */
        const r = btn.getBoundingClientRect(),
          below = innerHeight - r.bottom - 18,
          above = r.top - 90,
          up = below < Math.min(ul.scrollHeight, 260) && above > below;
        box.classList.toggle("up", up);
        ul.style.maxHeight = Math.max(160, Math.min(400, up ? above : below)) + "px";
        mark(sel.selectedIndex - 1);
      },
      choose = (i) => {
        sel.selectedIndex = i + 1;
        open(false);
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      };
    btn.onclick = () => open(ul.hidden);
    btn.onblur = () => open(false);
    ul.onmousedown = (e) => e.preventDefault();
    ul.addEventListener("click", (e) => e.preventDefault());
    btn.onkeydown = (e) => {
      const k = e.key,
        shut = ul.hidden;
      if (e.ctrlKey || e.metaKey || (e.altKey && k.length === 1)) return;
      if (k === "Tab") return;
      if (k === "Escape") return open(false);
      if (k === "Enter" || (k === " " && !typed)) shut ? open(true) : choose(at);
      else if (k === "ArrowDown") shut ? open(true) : mark(at + 1);
      else if (k === "ArrowUp") shut ? open(true) : mark(at - 1);
      else if (k === "Home" || k === "End") {
        open(true);
        mark(k === "Home" ? 0 : items.length - 1);
      } else if (k.length === 1) {
        open(true);
        typed += k.toLowerCase();
        clearTimeout(tm);
        tm = setTimeout(() => (typed = ""), 600);
        const i = opts.findIndex((o) => o.text.toLowerCase().startsWith(typed));
        if (i >= 0) mark(i);
      } else return;
      e.preventDefault();
    };
    sel.hidden = true;
    lbl.htmlFor = btn.id;
    box.append(btn, ul);
    lbl.append(box);
    return sync;
  });
  const show = () => {
    const k = kind();
    drops.forEach((sync) => sync());
    all("#req .net,#req .job,#req .sup").forEach((e) => (e.hidden = !e.classList.contains(k)));
    $("cyw").hidden = k !== "net" || !$("p6").checked;
    write();
  };
  $("req").addEventListener("input", write);
  $("req").addEventListener("change", show);
  $("req").onsubmit = (e) => {
    e.preventDefault();
    $("send").click();
  };
  {
    const k = document.body.dataset.kind;
    if (k) $(k).checked = true;
  }
  show();
  all("[data-plan]").forEach((a) =>
    a.addEventListener("click", (e) => {
      const r = all("#pk input").find((i) => i.value === a.dataset.plan);
      r.checked = true;
      $("k1").checked = true;
      show();
      if (a.classList.contains("btn")) {
        e.preventDefault();
        $("start").scrollIntoView();
      }
    }),
  );
  all("[data-job]").forEach((a) =>
    a.addEventListener("click", () => {
      $("k2").checked = true;
      show();
    }),
  );
  all("[data-sup]").forEach((a) =>
    a.addEventListener("click", () => {
      $("k3").checked = true;
      show();
    }),
  );
  all("#zones a").forEach((a) => {
    const n = a.dataset.a || a.textContent;
    a.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use href="#pin"/></svg>');
    a.onclick = () => {
      $("k1").checked = true;
      $("ar").value = n;
      show();
    };
  });
}
