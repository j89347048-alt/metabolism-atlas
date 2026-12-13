// 通路图页：左侧词条列表 + 中间 Cytoscape 图 + 右侧详情。
// 核心交互：点击左侧词条 → 图中高亮与该词条相关的所有节点（2 跳邻域）。
(function () {
  const terms = TERMS_DATA.terms;
  const termById = {};
  terms.forEach(t => (termById[t.id] = t));

  // 节点类型 → 颜色 / 形状（在 style 里配置）
  const COLORS = {
    glycolysis: "#3b82f6",
    "beta-oxidation": "#f59e0b",
    "aa-catabolism": "#8b5cf6",
    tca: "#10b981",
    "fa-synthesis": "#14b8a6",
    ketogenesis: "#ec4899",
    cholesterol: "#b45309",
    hub: "#dc2626"
  };
  const CATEGORY_LABELS = { metabolite: "代谢物", cofactor: "辅因子/辅酶", enzyme: "酶", reaction: "反应" };
  const CATEGORY_COLORS = { metabolite: "#3b82f6", cofactor: "#d97706", enzyme: "#10b981", reaction: "#64748b" };

  // 图中实际存在的节点 id 集合（用于判断词条是否已收录进图）
  const graphNodeIds = new Set(PATHWAYS_DATA.nodes.map(n => n.id));

  const nodes = PATHWAYS_DATA.nodes.map(n => ({
    data: { id: n.id, type: n.type, pathway: n.pathway, label: n.label }
  }));
  const edges = PATHWAYS_DATA.edges.map(e => ({
    data: { id: e.id, source: e.source, target: e.target, type: e.type }
  }));

  const cy = cytoscape({
    container: document.getElementById("cy"),
    elements: { nodes, edges },
    style: [
      {
        selector: "node",
        style: {
          label: "data(label)",
          color: "#fff",
          "font-size": 9,
          "text-valign": "center",
          "text-halign": "center",
          "text-wrap": "wrap",
          "text-max-width": 72,
          "border-width": 2,
          "border-color": "#fff"
        }
      },
      { selector: 'node[type = "metabolite"]', style: {
          shape: "ellipse", width: 46, height: 46,
          "background-color": ele => COLORS[ele.data("pathway")] || "#94a3b8"
      }},
      { selector: 'node[type = "cofactor"]', style: {
          shape: "ellipse", width: 36, height: 36, "font-size": 8,
          "background-color": "#d97706"
      }},
      { selector: 'node[type = "enzyme"]', style: {
          shape: "round-rectangle", width: 54, height: 30,
          "background-color": "#10b981"
      }},
      { selector: 'node[type = "reaction"]', style: {
          shape: "diamond", width: 15, height: 15, label: "",
          "background-color": "#94a3b8", "border-width": 1
      }},
      { selector: 'node[pathway = "hub"]', style: {
          width: 62, height: 62, "border-width": 4, "border-color": "#7f1d1d", "font-size": 11
      }},
      { selector: "node.dimmed", style: { opacity: 0.12 } },
      { selector: "node.highlighted", style: { "border-width": 4, "border-color": "#111" } },
      { selector: "node.focused", style: { "border-width": 5, "border-color": "#111", "z-index": 20 } },
      {
        selector: "edge",
        style: {
          width: 1.5,
          "line-color": "#cbd5e1",
          "target-arrow-color": "#94a3b8",
          "target-arrow-shape": "triangle",
          "arrow-scale": 0.7,
          "curve-style": "bezier",
          label: ""
        }
      },
      {
        selector: 'edge[type = "catalyzes"]',
        style: { "line-style": "dashed", "line-color": "#86efac", "target-arrow-shape": "none", width: 1.2 }
      },
      { selector: "edge.dimmed", style: { opacity: 0.07 } },
      {
        selector: "edge.highlighted",
        style: { "line-color": "#dc2626", "target-arrow-color": "#dc2626", width: 2.5 }
      }
    ],
    layout: {
      name: "cose",
      animate: false,
      nodeRepulsion: 6000,
      idealEdgeLength: 70,
      edgeElasticity: 120,
      gravity: 0.25,
      padding: 40,
      randomize: true
    },
    wheelSensitivity: 0.2
  });

  function resetHighlight() {
    cy.elements().removeClass("dimmed highlighted focused");
  }

  // 高亮某个词条对应的节点 + 2 跳邻域（"与它相关的所有节点"）
  function highlightRelated(termId) {
    resetHighlight();
    const n = cy.getElementById(termId);
    if (!n || n.empty()) return false;
    const neigh = n.closedNeighborhood().closedNeighborhood();
    cy.elements().difference(neigh).addClass("dimmed");
    neigh.edges().addClass("highlighted");
    neigh.nodes().addClass("highlighted");
    n.addClass("focused");
    // 把视野移到相关区域
    cy.animate({ fit: { eles: neigh, padding: 70 }, duration: 300 });
    return true;
  }

  // ---------- 左侧词条列表 ----------
  const searchEl = document.getElementById("search");
  const listEl = document.getElementById("termList");
  const sorted = [...terms].sort((a, b) => a.en.localeCompare(b.en, "en"));
  let selectedId = null;

  function makeItem(t) {
    const li = document.createElement("li");
    li.className = "term-item" + (t.id === selectedId ? " active" : "");
    li.title = t.zh;
    const name = document.createElement("div");
    name.className = "term-name";
    name.textContent = t.en;
    const sub = document.createElement("div");
    sub.className = "term-zh";
    sub.textContent = CATEGORY_LABELS[t.category] + (t.abbr ? " · " + t.abbr : "");
    li.appendChild(name);
    li.appendChild(sub);
    li.addEventListener("click", () => select(t));
    return li;
  }

  function renderList() {
    listEl.innerHTML = "";
    const q = searchEl.value.trim().toLowerCase();
    const filtered = sorted.filter(t => {
      if (!q) return true;
      return [t.en, t.zh, t.abbr].some(s => s && s.toLowerCase().includes(q));
    });
    filtered.forEach(t => listEl.appendChild(makeItem(t)));
    if (!filtered.length) listEl.innerHTML = '<li class="none">无匹配词条</li>';
  }

  // ---------- 右侧详情 ----------
  const infoEl = document.getElementById("infoPanel");

  function sectionTitle(text) {
    const h = document.createElement("div");
    h.className = "section-title";
    h.textContent = text;
    return h;
  }

  function showEmpty() {
    infoEl.innerHTML = '<div class="hint">在左侧点击任意词条，图中会高亮与它相关的所有节点。</div>';
  }

  function showInfo(termId) {
    const t = termById[termId];
    if (!t) { showEmpty(); return; }
    const inGraph = graphNodeIds.has(termId);

    infoEl.innerHTML = "";
    const wrap = document.createElement("div");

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

    if (!inGraph) {
      const note = document.createElement("div");
      note.className = "note";
      note.textContent = "该词条暂未收录进当前这张通路图（已在词典中，等待对应的图补上）。";
      wrap.appendChild(note);
    }

    if (t.related && t.related.length) {
      wrap.appendChild(sectionTitle("相关词条（点击跳转）"));
      const box = document.createElement("div");
      box.className = "chips";
      t.related.forEach(rid => {
        if (!termById[rid]) return;
        const c = document.createElement("button");
        c.className = "chip link";
        c.textContent = termById[rid].en;
        c.addEventListener("click", () => select(termById[rid]));
        box.appendChild(c);
      });
      wrap.appendChild(box);
    }

    infoEl.appendChild(wrap);
  }

  function select(t) {
    selectedId = t.id;
    renderList();
    showInfo(t.id);
    if (!highlightRelated(t.id)) {
      // 图中没有该节点：清空高亮，只显示详情
      resetHighlight();
      cy.fit(undefined, 40);
    }
  }

  // ---------- 图例 ----------
  function buildLegend() {
    const legendEl = document.getElementById("legend");
    const items = [
      { label: "代谢物（糖酵解）", color: "#3b82f6" },
      { label: "代谢物（枢纽）", color: "#dc2626" },
      { label: "辅因子（ATP/NAD⁺等）", color: "#d97706" },
      { label: "酶", color: "#10b981" },
      { label: "反应", color: "#94a3b8" },
      { label: "催化关系（虚线）", color: "#86efac" }
    ];
    items.forEach(it => {
      const item = document.createElement("div");
      item.className = "legend-item";
      const sw = document.createElement("span");
      sw.className = "legend-swatch";
      sw.style.background = it.color;
      const label = document.createElement("span");
      label.textContent = it.label;
      item.appendChild(sw);
      item.appendChild(label);
      legendEl.appendChild(item);
    });
  }

  // ---------- 事件 ----------
  searchEl.addEventListener("input", renderList);

  cy.on("tap", "node", evt => {
    const id = evt.target.id();
    if (termById[id]) select(termById[id]);
  });
  cy.on("tap", evt => {
    if (evt.target === cy) { resetHighlight(); selectedId = null; renderList(); showEmpty(); }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    resetHighlight();
    selectedId = null;
    renderList();
    showEmpty();
    cy.fit(undefined, 40);
  });

  buildLegend();
  renderList();
  showEmpty();

  // ---------- URL 参数：?focus=词条id ----------
  const params = new URLSearchParams(location.search);
  const focus = params.get("focus");
  cy.ready(() => {
    cy.fit(undefined, 30);
    if (focus && termById[focus]) select(termById[focus]);
  });
})();
