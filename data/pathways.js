// ============================================================
// 通路图数据 —— 通路列表 + 节点 + 连线。
// 每个物质、每个酶、每个反应都是一个节点，节点之间用有向边连通。
//
// 节点字段：
//   id       唯一标识，必须与 terms.js 里某个词条的 id 一致（这样点词条才能定位到节点）
//   type     metabolite=代谢物 | cofactor=辅因子 | enzyme=酶 | reaction=反应
//   pathway  所属通路（用于代谢物着色）；乙酰辅酶A等交汇点标记为 "hub"
//   label    图上显示的短名
//
// 连线字段：
//   source/target   节点 id
//   type   substrate=底物(物质→反应) | product=产物(反应→物质) | catalyzes=催化(反应→酶)
//
// 当前这张图是【完整糖酵解】10 步反应 + 一步 PDH（丙酮酸 → 乙酰辅酶A），
// 作为"每个物质/酶/反应都成节点"的示范。之后可照此结构添加 TCA、β-氧化等通路。
// ============================================================
const PATHWAYS_DATA = {
  pathways: [
    { id: "glycolysis", en: "Glycolysis", zh: "糖酵解", desc: "葡萄糖分解为丙酮酸，产生ATP和NADH。" },
    { id: "beta-oxidation", en: "β-Oxidation", zh: "脂肪酸β-氧化", desc: "脂肪酸在线粒体中逐步裂解为乙酰辅酶A。" },
    { id: "aa-catabolism", en: "Amino acid catabolism", zh: "氨基酸分解", desc: "生酮氨基酸分解生成乙酰辅酶A。" },
    { id: "tca", en: "TCA cycle", zh: "三羧酸循环", desc: "乙酰辅酶A被完全氧化为CO2，产生NADH、FADH2和GTP。" },
    { id: "fa-synthesis", en: "Fatty acid synthesis", zh: "脂肪酸合成", desc: "在胞质中以乙酰辅酶A和丙二酰辅酶A为原料合成脂肪酸。" },
    { id: "ketogenesis", en: "Ketogenesis", zh: "酮体生成", desc: "肝细胞线粒体由乙酰辅酶A生成酮体。" },
    { id: "cholesterol", en: "Cholesterol synthesis", zh: "胆固醇合成", desc: "由乙酰辅酶A经甲羟戊酸途径合成胆固醇。" },
    { id: "hub", en: "Metabolic hub", zh: "代谢枢纽", desc: "连接多条通路的交汇分子。" }
  ],

  nodes: [
    // ---- 代谢物（碳骨架，按糖酵解顺序） ----
    { id: "glucose", type: "metabolite", pathway: "glycolysis", label: "Glucose" },
    { id: "g6p", type: "metabolite", pathway: "glycolysis", label: "G6P" },
    { id: "f6p", type: "metabolite", pathway: "glycolysis", label: "F6P" },
    { id: "f16bp", type: "metabolite", pathway: "glycolysis", label: "F-1,6-BP" },
    { id: "dhap", type: "metabolite", pathway: "glycolysis", label: "DHAP" },
    { id: "g3p", type: "metabolite", pathway: "glycolysis", label: "G3P" },
    { id: "bpg13", type: "metabolite", pathway: "glycolysis", label: "1,3-BPG" },
    { id: "pg3", type: "metabolite", pathway: "glycolysis", label: "3-PG" },
    { id: "pg2", type: "metabolite", pathway: "glycolysis", label: "2-PG" },
    { id: "pep", type: "metabolite", pathway: "glycolysis", label: "PEP" },
    { id: "pyruvate", type: "metabolite", pathway: "glycolysis", label: "Pyruvate" },
    { id: "acetyl-coa", type: "metabolite", pathway: "hub", label: "Acetyl-CoA" },

    // ---- 辅因子 ----
    { id: "atp", type: "cofactor", pathway: "glycolysis", label: "ATP" },
    { id: "adp", type: "cofactor", pathway: "glycolysis", label: "ADP" },
    { id: "nad", type: "cofactor", pathway: "glycolysis", label: "NAD+" },
    { id: "nadh", type: "cofactor", pathway: "glycolysis", label: "NADH" },
    { id: "pi", type: "cofactor", pathway: "glycolysis", label: "Pi" },
    { id: "h2o", type: "cofactor", pathway: "glycolysis", label: "H2O" },
    { id: "coa", type: "cofactor", pathway: "glycolysis", label: "CoA" },
    { id: "co2", type: "cofactor", pathway: "glycolysis", label: "CO2" },

    // ---- 酶 ----
    { id: "hexokinase", type: "enzyme", pathway: "glycolysis", label: "HK" },
    { id: "pgi", type: "enzyme", pathway: "glycolysis", label: "PGI" },
    { id: "pfk1", type: "enzyme", pathway: "glycolysis", label: "PFK-1" },
    { id: "aldolase", type: "enzyme", pathway: "glycolysis", label: "醛缩酶" },
    { id: "tpi", type: "enzyme", pathway: "glycolysis", label: "TPI" },
    { id: "gapdh", type: "enzyme", pathway: "glycolysis", label: "GAPDH" },
    { id: "pgk", type: "enzyme", pathway: "glycolysis", label: "PGK" },
    { id: "pgm", type: "enzyme", pathway: "glycolysis", label: "PGM" },
    { id: "enolase", type: "enzyme", pathway: "glycolysis", label: "烯醇化酶" },
    { id: "pyruvate-kinase", type: "enzyme", pathway: "glycolysis", label: "PK" },
    { id: "pyruvate-dehydrogenase", type: "enzyme", pathway: "glycolysis", label: "PDH" },

    // ---- 反应（小节点，位于物质与酶之间） ----
    { id: "r1", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r2", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r3", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r4", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r5", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r6", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r7", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r8", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r9", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r10", type: "reaction", pathway: "glycolysis", label: "" },
    { id: "r11", type: "reaction", pathway: "glycolysis", label: "" }
  ],

  edges: [
    // R1 己糖激酶：Glucose + ATP → G6P + ADP
    { id: "e1a", source: "glucose", target: "r1", type: "substrate" },
    { id: "e1b", source: "atp", target: "r1", type: "substrate" },
    { id: "e1c", source: "r1", target: "g6p", type: "product" },
    { id: "e1d", source: "r1", target: "adp", type: "product" },
    { id: "e1e", source: "r1", target: "hexokinase", type: "catalyzes" },
    // R2 磷酸葡萄糖异构酶：G6P ⇌ F6P
    { id: "e2a", source: "g6p", target: "r2", type: "substrate" },
    { id: "e2b", source: "r2", target: "f6p", type: "product" },
    { id: "e2c", source: "r2", target: "pgi", type: "catalyzes" },
    // R3 磷酸果糖激酶-1：F6P + ATP → F-1,6-BP + ADP
    { id: "e3a", source: "f6p", target: "r3", type: "substrate" },
    { id: "e3b", source: "atp", target: "r3", type: "substrate" },
    { id: "e3c", source: "r3", target: "f16bp", type: "product" },
    { id: "e3d", source: "r3", target: "adp", type: "product" },
    { id: "e3e", source: "r3", target: "pfk1", type: "catalyzes" },
    // R4 醛缩酶：F-1,6-BP → DHAP + G3P
    { id: "e4a", source: "f16bp", target: "r4", type: "substrate" },
    { id: "e4b", source: "r4", target: "dhap", type: "product" },
    { id: "e4c", source: "r4", target: "g3p", type: "product" },
    { id: "e4d", source: "r4", target: "aldolase", type: "catalyzes" },
    // R5 磷酸丙糖异构酶：DHAP ⇌ G3P
    { id: "e5a", source: "dhap", target: "r5", type: "substrate" },
    { id: "e5b", source: "r5", target: "g3p", type: "product" },
    { id: "e5c", source: "r5", target: "tpi", type: "catalyzes" },
    // R6 GAPDH：G3P + NAD+ + Pi → 1,3-BPG + NADH
    { id: "e6a", source: "g3p", target: "r6", type: "substrate" },
    { id: "e6b", source: "nad", target: "r6", type: "substrate" },
    { id: "e6c", source: "pi", target: "r6", type: "substrate" },
    { id: "e6d", source: "r6", target: "bpg13", type: "product" },
    { id: "e6e", source: "r6", target: "nadh", type: "product" },
    { id: "e6f", source: "r6", target: "gapdh", type: "catalyzes" },
    // R7 磷酸甘油酸激酶：1,3-BPG + ADP → 3-PG + ATP
    { id: "e7a", source: "bpg13", target: "r7", type: "substrate" },
    { id: "e7b", source: "adp", target: "r7", type: "substrate" },
    { id: "e7c", source: "r7", target: "pg3", type: "product" },
    { id: "e7d", source: "r7", target: "atp", type: "product" },
    { id: "e7e", source: "r7", target: "pgk", type: "catalyzes" },
    // R8 磷酸甘油酸变位酶：3-PG ⇌ 2-PG
    { id: "e8a", source: "pg3", target: "r8", type: "substrate" },
    { id: "e8b", source: "r8", target: "pg2", type: "product" },
    { id: "e8c", source: "r8", target: "pgm", type: "catalyzes" },
    // R9 烯醇化酶：2-PG → PEP + H2O
    { id: "e9a", source: "pg2", target: "r9", type: "substrate" },
    { id: "e9b", source: "r9", target: "pep", type: "product" },
    { id: "e9c", source: "r9", target: "h2o", type: "product" },
    { id: "e9d", source: "r9", target: "enolase", type: "catalyzes" },
    // R10 丙酮酸激酶：PEP + ADP → Pyruvate + ATP
    { id: "e10a", source: "pep", target: "r10", type: "substrate" },
    { id: "e10b", source: "adp", target: "r10", type: "substrate" },
    { id: "e10c", source: "r10", target: "pyruvate", type: "product" },
    { id: "e10d", source: "r10", target: "atp", type: "product" },
    { id: "e10e", source: "r10", target: "pyruvate-kinase", type: "catalyzes" },
    // R11 PDH：Pyruvate + NAD+ + CoA → Acetyl-CoA + NADH + CO2
    { id: "e11a", source: "pyruvate", target: "r11", type: "substrate" },
    { id: "e11b", source: "nad", target: "r11", type: "substrate" },
    { id: "e11c", source: "coa", target: "r11", type: "substrate" },
    { id: "e11d", source: "r11", target: "acetyl-coa", type: "product" },
    { id: "e11e", source: "r11", target: "nadh", type: "product" },
    { id: "e11f", source: "r11", target: "co2", type: "product" },
    { id: "e11g", source: "r11", target: "pyruvate-dehydrogenase", type: "catalyzes" }
  ]
};
