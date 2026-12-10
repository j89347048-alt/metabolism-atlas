// 通路图页交互逻辑：用 Cytoscape.js 渲染节点/连线，支持点击高亮与词条联动。
(function () {
  const terms = TERMS_DATA.terms;
  const termById = {};
  terms.forEach(t => (termById[t.id] = t));
  const pathwayById = {};
  PATHWAYS_DATA.pathways.forEach(p => (pathwayById[p.id] = p));

  // 通路 → 颜色（决定节点着色）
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
  const CATEGORY_LABELS = { metabolite: "代谢物", enzyme: "酶", cofactor: "辅因子/辅酶" };

  const nodes = PATHWAYS_DATA.nodes.map(n => ({
    data: { id: n.id, term: n.term, pathway: n.pathway, label: n.label }
  }));
  const edges = PATHWAYS_DATA.edges.map(e => ({
    data: { id: e.id, source: e.source, target: e.target, label: e.label, enzyme: e.enzyme || "" }
  }));

  const cy = cytoscape({
    container: document.getElementById("cy"),
    elements: { nodes, edges },
    style: [
      {
        selector: "node",
        style: {
          "background-color": ele => COLORS[ele.data("pathway")] || "#999",
          label: "data(label)",
          color: "#fff",
          "font-size": 11,
          "text-valign": "center",
          "text-halign": "center",
          "text-wrap": "wrap",
          "text-max-width": 90,
          width: 54,
          height: 54,
          "border-width": 2,
          "border-color": "#fff"
        }
      },
      {
        selector: 'node[pathway = "hub"]',
        style: { width: 80, height: 80, "font-size": 13, "border-width": 4, "border-color": "#7f1d1d" }
      },
      { selector: "node.dimmed", style: { opacity: 0.15 } },
      { selector: "node.highlighted", style: { "border-width": 5, "border-color": "#111" } },
      {
        selector: "edge",
        style: {
          width: 2,
          "line-color": "#cbd5e1",
          "target-arrow-color": "#94a3b8",
          "target-arrow-shape": "triangle",
          "curve-style": "bezier",
          label: "data(label)",
          color: "#64748b",
          "font-size": 9,
          "text-background-color": "#fff",
          "text-background-opacity": 0.85,
          "text-background-padding": 2
        }
      },
      { selector: "edge.dimmed", style: { opacity: 0.1 } },
      {
        selector: "edge.highlighted",
        style: { "line-color": "#dc2626", "target-arrow-color": "#dc2626", width: 3 }
      }
    ],
    layout: {
      name: "breadthfirst",
      directed: false,
      roots: "#acetyl-coa",
      spacingFactor: 1.3,
      padding: 50
    },
    wheelSensitivity: 0.2
  });

  function resetHighlight() {
    cy.elements().removeClass("dimmed highlighted");
  }

  function highlightNeighborhood(id) {
    resetHighlight();
    const n = cy.getElementById(id);
    const neigh = n.closedNeighborhood();
    cy.elements().difference(neigh).addClass("dimmed");
    neigh.edges().addClass("highlighted");
    n.addClass("highlighted");
  }

  function highlightPathway(pid) {
    resetHighlight();
    cy.nodes().filter(ele => ele.data("pathway") !== pid).addClass("dimmed");
    cy.edges().addClass("dimmed");
    cy.nodes().filter(ele => ele.data("pathway") === pid).addClass("highlighted");
  }

  // ---------- 右侧信息面板 ----------
  const infoEl = document.getElementById("infoPanel");

  function showEmpty() {
    infoEl.innerHTML =
      '<div class="hint">点击图中的节点查看词条，点击空白处重置。</div>';
  }

  function sectionTitle(text) {
    const h = document.createElement("div");
    h.className = "section-title";
    h.textContent = text;
    return h;
  }

  function showInfo(nodeId) {
    const node = cy.getElementById(nodeId);
    const t = termById[node.data("term")];
    if (!t) { showEmpty(); return; }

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
    badge.style.background = { metabolite: "#3b82f6", enzyme: "#10b981", cofactor: "#f59e0b" }[t.category] || "#64748b";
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
      wrap.appendChild(sectionTitle("出现的通路（点击高亮）"));
      const box = document.createElement("div");
      box.className = "chips";
      t.pathways.forEach(pid => {
        const p = pathwayById[pid];
        if (!p) return;
        const c = document.createElement("button");
        c.className = "chip link";
        c.textContent = p.zh || p.en;
        c.addEventListener("click", () => highlightPathway(p.id));
        box.appendChild(c);
      });
      wrap.appendChild(box);
    }

    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = "在词典中查看 →";
    btn.addEventListener("click", () => {
      location.href = "index.html?term=" + encodeURIComponent(t.id);
    });
    wrap.appendChild(btn);

    infoEl.appendChild(wrap);
  }

  // ---------- 图例 ----------
  function buildLegend() {
    const legendEl = document.getElementById("legend");
    const order = ["hub", "glycolysis", "beta-oxidation", "aa-catabolism", "tca", "fa-synthesis", "ketogenesis", "cholesterol"];
    order.forEach(pid => {
      const p = pathwayById[pid];
      if (!p) return;
      const item = document.createElement("div");
      item.className = "legend-item";
      const sw = document.createElement("span");
      sw.className = "legend-swatch";
      sw.style.background = COLORS[pid];
      const label = document.createElement("span");
      label.textContent = p.zh || p.en;
      item.appendChild(sw);
      item.appendChild(label);
      item.addEventListener("click", () => highlightPathway(pid));
      legendEl.appendChild(item);
    });
  }

  // ---------- 事件 ----------
  cy.on("tap", "node", evt => {
    const id = evt.target.id();
    highlightNeighborhood(id);
    showInfo(id);
  });
  cy.on("tap", evt => {
    if (evt.target === cy) { resetHighlight(); showEmpty(); }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    resetHighlight();
    showEmpty();
    cy.fit(undefined, 40);
  });

  buildLegend();
  showEmpty();

  // ---------- URL 参数：?focus=词条id 或 ?pathway=通路id ----------
  const params = new URLSearchParams(location.search);
  const focus = params.get("focus");
  const pw = params.get("pathway");

  cy.ready(() => {
    cy.fit(undefined, 40);
    if (focus && cy.getElementById(focus).nonempty()) {
      highlightNeighborhood(focus);
      showInfo(focus);
    } else if (pw) {
      highlightPathway(pw);
    }
  });
})();
