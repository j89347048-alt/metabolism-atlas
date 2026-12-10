// ============================================================
// 通路图数据 —— 通路列表 + 节点 + 连线。
// 节点通过 "term" 字段引用 terms.js 里的词条 id，
// 因此图中每个分子都能跳回词典；词典里的通路也能跳到这里。
//
// 字段说明：
//   pathways[]        id / en / zh / desc
//   nodes[]           id=图上唯一id | term=对应词条id | pathway=所属通路(用于着色) | label=图上显示名
//   edges[]           source/target=节点id | label=连线上的说明(酶或反应名) | enzyme=对应酶的词条id(可空)
//
// 注意：这个演示只画了 acetyl-CoA 一个枢纽及其直接上下游，
// 不是完整的代谢全图。你之后可以往 nodes/edges 里加更多通路。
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
    { id: "glucose", term: "glucose", pathway: "glycolysis", label: "Glucose" },
    { id: "pyruvate", term: "pyruvate", pathway: "glycolysis", label: "Pyruvate" },
    { id: "acetyl-coa", term: "acetyl-coa", pathway: "hub", label: "Acetyl-CoA" },
    { id: "fatty-acid", term: "fatty-acid", pathway: "beta-oxidation", label: "Fatty acid" },
    { id: "amino-acid", term: "amino-acid", pathway: "aa-catabolism", label: "Amino acid" },
    { id: "oxaloacetate", term: "oxaloacetate", pathway: "tca", label: "Oxaloacetate" },
    { id: "citrate", term: "citrate", pathway: "tca", label: "Citrate" },
    { id: "malonyl-coa", term: "malonyl-coa", pathway: "fa-synthesis", label: "Malonyl-CoA" },
    { id: "acetoacetate", term: "acetoacetate", pathway: "ketogenesis", label: "Acetoacetate" },
    { id: "hmg-coa", term: "hmg-coa", pathway: "cholesterol", label: "HMG-CoA" },
    { id: "cholesterol", term: "cholesterol", pathway: "cholesterol", label: "Cholesterol" }
  ],
  edges: [
    { id: "e1", source: "glucose", target: "pyruvate", label: "糖酵解", enzyme: "" },
    { id: "e2", source: "pyruvate", target: "acetyl-coa", label: "PDH", enzyme: "pyruvate-dehydrogenase" },
    { id: "e3", source: "fatty-acid", target: "acetyl-coa", label: "β-氧化", enzyme: "" },
    { id: "e4", source: "amino-acid", target: "acetyl-coa", label: "生酮氨基酸", enzyme: "" },
    { id: "e5", source: "oxaloacetate", target: "citrate", label: "CS", enzyme: "citrate-synthase" },
    { id: "e6", source: "acetyl-coa", target: "citrate", label: "CS", enzyme: "citrate-synthase" },
    { id: "e7", source: "acetyl-coa", target: "malonyl-coa", label: "ACC", enzyme: "acetyl-coa-carboxylase" },
    { id: "e8", source: "acetyl-coa", target: "acetoacetate", label: "酮体生成", enzyme: "" },
    { id: "e9", source: "acetyl-coa", target: "hmg-coa", label: "HMG-CoA合酶", enzyme: "hmg-coa-synthase" },
    { id: "e10", source: "hmg-coa", target: "cholesterol", label: "甲羟戊酸途径", enzyme: "" },
    { id: "e11", source: "citrate", target: "acetyl-coa", label: "柠檬酸裂解(胞质)", enzyme: "" }
  ]
};
