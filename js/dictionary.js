// 词典页交互逻辑：搜索、分类筛选、A-Z 导航、词条详情、跳转到通路图。
(function () {
  const terms = TERMS_DATA.terms;
  const pathways = PATHWAYS_DATA.pathways;

  const termById = {};
  terms.forEach(t => (termById[t.id] = t));
  const pathwayById = {};
  pathways.forEach(p => (pathwayById[p.id] = p));

  const CATEGORY_LABELS = { metabolite: "代谢物", enzyme: "酶", cofactor: "辅因子/辅酶", reaction: "反应", regulator: "别构调节物" };
  const CATEGORY_COLORS = { metabolite: "#3b82f6", enzyme: "#10b981", cofactor: "#d97706", reaction: "#64748b", regulator: "#8b5cf6" };

  // 按英文名排序
  const sorted = [...terms].sort((a, b) => a.en.localeCompare(b.en, "en"));

  const searchEl = document.getElementById("search");
  const filtersEl = document.getElementById("filters");
  const letterNavEl = document.getElementById("letterNav");
  const listEl = document.getElementById("termList");
  const detailEl = document.getElementById("detail");

  let activeCategory = "all";
  let query = "";
  let selectedId = null;

  // ---------- 分类筛选 ----------
  function buildFilters() {
    ["all", "metabolite", "enzyme", "cofactor", "reaction", "regulator"].forEach(c => {
      const b = document.createElement("button");
      b.className = "chip" + (c === "all" ? " active" : "");
      b.dataset.cat = c;
      b.textContent = c === "all" ? "全部" : CATEGORY_LABELS[c];
      b.addEventListener("click", () => {
        activeCategory = c;
        [...filtersEl.children].forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        renderList();
      });
      filtersEl.appendChild(b);
    });
  }

  // ---------- A-Z 导航 ----------
  function buildLetterNav() {
    const present = new Set(sorted.map(t => t.en[0].toUpperCase()));
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(L => {
      const s = document.createElement("span");
      s.className = "letter" + (present.has(L) ? "" : " disabled");
      s.textContent = L;
      if (present.has(L)) {
        s.addEventListener("click", () => {
          const el = document.getElementById("letter-" + L);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      letterNavEl.appendChild(s);
    });
  }

  function matches(t) {
    if (activeCategory !== "all" && t.category !== activeCategory) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return [t.en, t.zh, t.abbr].some(s => s && s.toLowerCase().includes(q));
  }

  function makeItem(t) {
    const li = document.createElement("li");
    li.className = "term-item" + (t.id === selectedId ? " active" : "");
    const name = document.createElement("div");
    name.className = "term-name";
    name.textContent = t.en;
    const zh = document.createElement("div");
    zh.className = "term-zh";
    zh.textContent = t.zh + (t.abbr ? " · " + t.abbr : "");
    li.appendChild(name);
    li.appendChild(zh);
    li.addEventListener("click", () => select(t));
    return li;
  }

  function renderList() {
    listEl.innerHTML = "";
    const filtered = sorted.filter(matches);

    if (query) {
      filtered.forEach(t => listEl.appendChild(makeItem(t)));
      if (!filtered.length) listEl.innerHTML = '<li class="none">无匹配词条</li>';
      return;
    }

    const groups = {};
    filtered.forEach(t => {
      const L = t.en[0].toUpperCase();
      (groups[L] = groups[L] || []).push(t);
    });
    Object.keys(groups).sort().forEach(L => {
      const h = document.createElement("li");
      h.className = "letter-header";
      h.id = "letter-" + L;
      h.textContent = L;
      listEl.appendChild(h);
      groups[L].forEach(t => listEl.appendChild(makeItem(t)));
    });
    if (!filtered.length) listEl.innerHTML = '<li class="none">无匹配词条</li>';
  }

  function sectionTitle(text) {
    const h = document.createElement("div");
    h.className = "section-title";
    h.textContent = text;
    return h;
  }

  function renderDetail(t) {
    detailEl.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "term-detail";

    const title = document.createElement("h2");
    title.textContent = t.en;
    wrap.appendChild(title);

    const sub = document.createElement("div");
    sub.className = "term-sub";
    sub.textContent = t.zh + (t.abbr ? "（" + t.abbr + "）" : "");
    wrap.appendChild(sub);

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.style.background = CATEGORY_COLORS[t.category] || "#64748b";
    badge.textContent = CATEGORY_LABELS[t.category] || t.category;
    wrap.appendChild(badge);

    if (t.role === "hub") {
      const hub = document.createElement("span");
      hub.className = "badge hub";
      hub.textContent = "枢纽分子";
      wrap.appendChild(hub);
    }

    const def = document.createElement("p");
    def.className = "definition";
    def.textContent = t.definition;
    wrap.appendChild(def);

    if (t.pathways && t.pathways.length) {
      wrap.appendChild(sectionTitle("出现的通路"));
      const box = document.createElement("div");
      box.className = "chips";
      t.pathways.forEach(pid => {
        const p = pathwayById[pid];
        if (!p) return;
        const c = document.createElement("button");
        c.className = "chip link";
        c.textContent = p.zh || p.en;
        c.addEventListener("click", () => {
          location.href = "pathways.html?pathway=" + encodeURIComponent(p.id);
        });
        box.appendChild(c);
      });
      wrap.appendChild(box);
    }

    if (t.related && t.related.length) {
      wrap.appendChild(sectionTitle("相关词条"));
      const box = document.createElement("div");
      box.className = "chips";
      t.related.forEach(rid => {
        const r = termById[rid];
        if (!r) return;
        const c = document.createElement("button");
        c.className = "chip link";
        c.textContent = r.en;
        c.addEventListener("click", () => select(r));
        box.appendChild(c);
      });
      wrap.appendChild(box);
    }

    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = "在通路图中查看 →";
    btn.addEventListener("click", () => {
      location.href = "pathways.html?focus=" + encodeURIComponent(t.id);
    });
    wrap.appendChild(btn);

    detailEl.appendChild(wrap);
  }

  function select(t) {
    selectedId = t.id;
    renderList();
    renderDetail(t);
  }

  // ---------- 初始化 ----------
  searchEl.addEventListener("input", () => {
    query = searchEl.value.trim();
    renderList();
  });

  buildFilters();
  buildLetterNav();
  renderList();

  // 支持从通路图跳回来：index.html?term=acetyl-coa
  const params = new URLSearchParams(location.search);
  const tid = params.get("term");
  if (tid && termById[tid]) select(termById[tid]);
})();
