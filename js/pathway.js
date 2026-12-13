// 通路图页：左侧词条列表 + 中间 Cytoscape 图 + 右侧详情。
// 交互：点击左侧词条 → 图中高亮与该词条相关的所有节点（2 跳邻域）。
// 说明：酶和反应已合并为"步骤框"（绿框，标酶名），点击步骤框看反应方程式。
(function () {
  const terms = TERMS_DATA.terms;
  const termById = {};
  terms.forEach(t => (termById[t.id] = t));

  // 节点类型 → 颜色
  const COLORS = {
    glycolysis: "#3b82f6",
    "beta-oxidation": "#a16207",
    "aa-catabolism": "#be123c",
    tca: "#f97316",
    "fa-synthesis": "#14b8a6",
    ketogenesis: "#ec4899",
    cholesterol: "#b45309",
    hub: "#dc2626",
    ppp: "#0d9488",
    "oxidative-phosphorylation": "#4f46e5",
    photophosphorylation: "#65a30d",
    gluconeogenesis: "#0e7490",
    "calvin-cycle": "#15803d",
    "nitrogen-assimilation": "#6d28d9",
    "nucleotide-synthesis": "#0f766e",
    "hormonal-regulation": "#0e7490"
  };
  const CATEGORY_LABELS = { metabolite: "代谢物", cofactor: "辅因子/辅酶", enzyme: "酶", reaction: "反应", regulator: "别构调节物" };
  const CATEGORY_COLORS = { metabolite: "#3b82f6", cofactor: "#d97706", enzyme: "#10b981", reaction: "#64748b", regulator: "#8b5cf6" };

  // 词条 id → 图上节点 id（酶词条和对应反应词条都指向同一个步骤节点）
  const nodeIdByTerm = new Map();

  const nodes = PATHWAYS_DATA.nodes.map(n => ({
    data: { id: n.id, type: n.type, pathway: n.pathway, label: n.label, term: n.term || n.id }
  }));
  const edges = PATHWAYS_DATA.edges.map(e => ({
    data: { id: e.id, source: e.source, target: e.target, type: e.type, label: e.label || "", view: e.view || "" }
  }));

  nodes.forEach(n => {
    nodeIdByTerm.set(n.data.term, n.data.id);
    if (n.data.id !== n.data.term) nodeIdByTerm.set(n.data.id, n.data.id);
  });

  const cy = cytoscape({
    container: document.getElementById("cy"),
    elements: { nodes, edges },
    style: [
      {
        selector: "node",
        style: {
          label: "data(label)",
          color: "#fff",
          "font-size": 12,
          "text-valign": "center",
          "text-halign": "center",
          "text-wrap": "wrap",
          "text-max-width": 104,
          "border-width": 2,
          "border-color": "#fff"
        }
      },
      { selector: 'node[type = "metabolite"]', style: {
          shape: "round-rectangle", width: 84, height: 34,
          "background-color": ele => COLORS[ele.data("pathway")] || "#94a3b8"
      }},
      { selector: 'node[type = "cofactor"]', style: {
          shape: "round-rectangle", width: 64, height: 30, "font-size": 11,
          "background-color": "#d97706"
      }},
      { selector: 'node[type = "enzyme"]', style: {
          shape: "round-rectangle", width: 122, height: 46, "font-size": 11,
          "text-max-width": 116,
          "background-color": "#10b981"
      }},
      { selector: 'node[pathway = "hub"]', style: {
          width: 100, height: 40, "border-width": 3, "border-color": "#7f1d1d"
      }},
      { selector: 'node[type = "modulator"]', style: {
          shape: "round-rectangle", width: 92, height: 30, "font-size": 11,
          "background-color": "#8b5cf6"
      }},
      { selector: "node.dimmed", style: { opacity: 0.12 } },
      { selector: "node.highlighted", style: { "border-width": 4, "border-color": "#111" } },
      { selector: "node.focused", style: { "border-width": 5, "border-color": "#111", "z-index": 20 } },
      {
        selector: "edge",
        style: {
          width: 2,
          "line-color": "#64748b",
          "target-arrow-color": "#475569",
          "target-arrow-shape": "triangle",
          "arrow-scale": 1.3,
          "curve-style": "bezier",
          label: ""
        }
      },
      { selector: 'edge[type = "branch"]', style: {
          "line-color": "#0d9488", "target-arrow-color": "#0d9488", width: 2.5,
          label: "data(label)", "font-size": 10, color: "#0f766e",
          "text-background-color": "#fff", "text-background-opacity": 0.9, "text-background-padding": 2
      }},
      { selector: 'edge[type = "activates"]', style: { "line-color": "#16a34a", "target-arrow-color": "#16a34a", "target-arrow-shape": "triangle", "arrow-scale": 1.2 } },
      { selector: 'edge[type = "inhibits"]', style: { "line-color": "#b91c1c", "target-arrow-color": "#b91c1c", "target-arrow-shape": "tee", "arrow-scale": 1.5 } },
      { selector: "edge.dimmed", style: { opacity: 0.07 } },
      { selector: "edge.hop1-edge", style: { width: 3 } },
      { selector: "edge.hop2-edge", style: { "line-style": "dashed", "line-dash-pattern": [7, 6], width: 1.6 } }
    ],
    layout: {
      name: "cose",
      animate: false,
      nodeRepulsion: 9000,
      idealEdgeLength: 90,
      edgeElasticity: 120,
      gravity: 0.3,
      numIter: 1000,
      padding: 20,
      fit: true,
      randomize: true
    },
    wheelSensitivity: 0.2
  });

  // 别构调节默认隐藏：调节边和调节物节点先藏起来，点击酶时再展开
  const regEdges = cy.edges().filter(e => {
    const t = e.data("type");
    return t === "activates" || t === "inhibits";
  });
  const modNodes = cy.nodes().filter(n => n.data("type") === "modulator");
  regEdges.hide();
  modNodes.hide();

  function resetHighlight() {
    cy.elements().removeClass("dimmed focused hop1-edge hop2-edge");
  }

  // 高亮某词条对应的节点及其上下游：
  // 与词条直接相连的边 → 实线；这些物质再往外的上下游边 → 虚线；更远才淡出。
  function highlightRelated(termId) {
    resetHighlight();
    const nodeId = nodeIdByTerm.get(termId);
    if (!nodeId) return false;
    const focal = cy.getElementById(nodeId);
    if (!focal || focal.empty()) return false;

    // 1 步：直接相连的物质（实线）；2 步：它们再往外的上下游（虚线）；超出 2 步的部分全部虚化
    const directNodes = focal.neighborhood("node");
    const hop2Nodes = directNodes.neighborhood("node");
    const hop3Nodes = hop2Nodes.neighborhood("node");
    const visNodes = focal.union(directNodes).union(hop2Nodes).union(hop3Nodes);
    const visEdges = visNodes
      .connectedEdges()
      .filter(e => visNodes.contains(e.source()) && visNodes.contains(e.target()));

    const directEdges = focal.connectedEdges();  // 1 步箭头 → 实线
    const dashedEdges = visEdges.difference(directEdges);  // 第 2 步箭头 → 虚线

    cy.elements().addClass("dimmed");
    visNodes.removeClass("dimmed");
    directEdges.removeClass("dimmed").addClass("hop1-edge");
    dashedEdges.removeClass("dimmed").addClass("hop2-edge");
    focal.removeClass("dimmed").addClass("focused");

    // 把被点击的节点移到画面中央，保持当前缩放不变
    cy.animate({ center: { eles: focal }, duration: 300 });
    return true;
  }

  // 显示某个酶的别构调节（调节边 + 调节物），其余调节保持隐藏
  function showRegulationFor(enzymeId) {
    regEdges.hide();
    modNodes.hide();
    const incoming = regEdges.filter(e => e.target().id() === enzymeId);
    if (incoming.length > 0) {
      incoming.show();
      incoming.sources().show();
    }
  }

  // 隐藏全部别构调节
  function hideAllRegulation() {
    regEdges.hide();
    modNodes.hide();
  }

  // ---------- 通路筛选 ----------
  const SHARED_NODES = new Set(["g6p", "fumarate", "oxaloacetate", "akg", "h2o", "o2"]);
  // 糖异生视图：这些节点（共享中间物 + 共享酶 + 旁路酶）要显示，旁路掉的 HK/PFK-1/PK 不显示
  const GLUCONEO_NODES = new Set([
    "pyruvate", "oxaloacetate", "pep", "pg2", "pg3", "bpg13", "g3p", "dhap", "f16bp", "f6p", "g6p", "glucose",
    "pgi", "aldolase", "tpi", "gapdh", "pgk", "pgm", "enolase",
    "pyruvate-carboxylase", "pepck", "fbpase1", "glucose-6-phosphatase"
  ]);
  // 糖异生视图里要隐藏的、糖酵解方向的正向共享边
  const FORWARD_SHARED_EDGES = new Set([
    "e2a", "e2b", "e4a", "e4b", "e4c", "e5a", "e5b", "e6a", "e6d", "e7a", "e7c", "e8a", "e8b", "e9a", "e9b"
  ]);
  const FILTERS = [
    { id: "all", label: "All" },
    { id: "glycolysis", label: "Glycolysis" },
    { id: "tca", label: "TCA" },
    { id: "beta-oxidation", label: "β-Ox" },
    { id: "aa-catabolism", label: "Amino acid" },
    { id: "oxidative-phosphorylation", label: "OxPhos" },
    { id: "photophosphorylation", label: "Photo" },
    { id: "gluconeogenesis", label: "Gluconeogenesis" },
    { id: "calvin-cycle", label: "Calvin" },
    { id: "fa-synthesis", label: "FA synthesis" },
    { id: "cholesterol", label: "Cholesterol" },
    { id: "nitrogen-assimilation", label: "Nitrogen" },
    { id: "nucleotide-synthesis", label: "Nucleotide" },
    { id: "ppp", label: "PPP" }
  ];
  let activePathway = "all";

  function applyFilter() {
    const showAll = activePathway === "all";
    const isGluconeo = activePathway === "gluconeogenesis";

    // 节点显隐
    cy.nodes().forEach(n => {
      let show;
      if (isGluconeo) show = GLUCONEO_NODES.has(n.data("id"));
      else show = showAll || n.data("pathway") === activePathway;
      if (show) n.show(); else n.hide();
    });
    // 非糖异生视图：补上连到可见节点的枢纽/共享节点
    if (!showAll && !isGluconeo) {
      cy.nodes()
        .filter(nn => nn.data("pathway") === "hub" || SHARED_NODES.has(nn.data("id")))
        .forEach(nn => {
          if (nn.visible()) return;
          if (nn.neighborhood("node").filter(m => m.visible()).length > 0) nn.show();
        });
    }

    // 边显隐
    regEdges.hide();
    modNodes.hide();
    cy.edges().forEach(e => {
      const isReg = regEdges.contains(e);
      const id = e.data("id");
      const isReverse = e.data("view") === "gluconeo";
      if (isGluconeo) {
        // 糖异生视图：隐藏糖酵解方向的正向共享边，显示反向共享边
        if (isReg || FORWARD_SHARED_EDGES.has(id)) { e.hide(); return; }
      } else {
        if (isReg || isReverse) { e.hide(); return; }
      }
      const bothVisible = e.source().visible() && e.target().visible();
      if (bothVisible) e.show(); else e.hide();
    });
  }

  function setFilter(pid) {
    activePathway = pid;
    resetHighlight();
    hideAllRegulation();
    applyFilter();
    selectedTermId = null;
    renderList();
    showEmpty();
    document.querySelectorAll(".pathway-filter").forEach(b => {
      b.classList.toggle("active", b.dataset.pid === pid);
    });
    cy.fit(undefined, 30);
  }

  function buildFilters() {
    const el = document.getElementById("pathwayFilters");
    FILTERS.forEach(f => {
      const b = document.createElement("button");
      b.className = "pathway-filter" + (f.id === "all" ? " active" : "");
      b.dataset.pid = f.id;
      b.textContent = f.label;
      b.addEventListener("click", () => setFilter(f.id));
      el.appendChild(b);
    });
  }

  // ---------- 左侧词条列表 ----------
  const searchEl = document.getElementById("search");
  const listEl = document.getElementById("termList");
  const sorted = [...terms].sort((a, b) => a.en.localeCompare(b.en, "en"));
  let selectedTermId = null;

  function makeItem(t) {
    const li = document.createElement("li");
    li.className = "term-item" + (t.id === selectedTermId ? " active" : "");
    li.title = t.zh;
    const name = document.createElement("div");
    name.className = "term-name";
    name.textContent = t.en + (t.abbr ? " (" + t.abbr + ")" : "");
    const sub = document.createElement("div");
    sub.className = "term-zh";
    sub.textContent = CATEGORY_LABELS[t.category];
    li.appendChild(name);
    li.appendChild(sub);
    li.addEventListener("click", () => selectTerm(t.id));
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
    const inGraph = nodeIdByTerm.has(termId);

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
        c.addEventListener("click", () => selectTerm(rid));
        box.appendChild(c);
      });
      wrap.appendChild(box);
    }

    infoEl.appendChild(wrap);
  }

  function selectTerm(termId) {
    selectedTermId = termId;
    renderList();
    showInfo(termId);
    // 默认隐藏全部调节；若选中的是酶，则展开该酶的调节
    hideAllRegulation();
    const nodeId = nodeIdByTerm.get(termId);
    if (nodeId) {
      const node = cy.getElementById(nodeId);
      if (node && node.nonempty() && node.data("type") === "enzyme") {
        showRegulationFor(nodeId);
      }
    }
    if (!highlightRelated(termId)) {
      resetHighlight();
      cy.fit(undefined, 40);
    }
  }

  // ---------- 图例 ----------
  function buildLegend() {
    const legendEl = document.getElementById("legend");
    const items = [
      { label: "Metabolite (glycolysis)", color: "#3b82f6" },
      { label: "Metabolite (TCA)", color: "#f97316" },
      { label: "Metabolite (β-oxidation)", color: "#a16207" },
      { label: "Metabolite (amino acid)", color: "#be123c" },
      { label: "Metabolite (oxphos/energy)", color: "#4f46e5" },
      { label: "Metabolite (photosynthesis)", color: "#65a30d" },
      { label: "Metabolite (gluconeogenesis)", color: "#0e7490" },
      { label: "Metabolite (Calvin cycle)", color: "#15803d" },
      { label: "Metabolite (fatty acid synthesis)", color: "#14b8a6" },
      { label: "Metabolite (cholesterol)", color: "#b45309" },
      { label: "Metabolite (nitrogen)", color: "#6d28d9" },
      { label: "Metabolite (nucleotide)", color: "#0f766e" },
      { label: "Hub metabolite", color: "#dc2626" },
      { label: "Allosteric regulator", color: "#8b5cf6" },
      { label: "Enzyme / reaction step", color: "#10b981" },
      { label: "Pentose phosphate pathway", color: "#0d9488" },
      { label: "Activation (→)", color: "#16a34a" },
      { label: "Inhibition (⊣)", color: "#b91c1c" }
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
    const termId = evt.target.data("term");
    if (termById[termId]) selectTerm(termId);
  });
  cy.on("tap", evt => {
    if (evt.target === cy) { resetHighlight(); hideAllRegulation(); selectedTermId = null; renderList(); showEmpty(); }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    resetHighlight();
    hideAllRegulation();
    selectedTermId = null;
    renderList();
    showEmpty();
    cy.fit(undefined, 40);
  });

  buildLegend();
  buildFilters();
  renderList();
  showEmpty();

  // ---------- URL 参数：?focus=词条id ----------
  const params = new URLSearchParams(location.search);
  const focus = params.get("focus");
  cy.ready(() => {
    applyFilter();
    cy.fit(undefined, 30);
    if (focus && termById[focus]) selectTerm(focus);
  });
})();
