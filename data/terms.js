// ============================================================
// 词典数据 —— 所有词条都在这里。
// 你只需要编辑这个文件（以及 pathways.js），不需要碰任何代码。
// 字段说明：
//   id         唯一标识（英文小写、连字符）。通路图节点的 id 就是这里的 id，
//              这样"左侧词条 ↔ 图里节点"才能对得上。
//   en         英文名（用于 A-Z 排序）
//   zh         中文名
//   abbr       缩写（没有就留空字符串 ""）
//   category   metabolite=代谢物 | cofactor=辅因子/辅酶 | enzyme=酶 | reaction=反应
//   role       可选，hub=枢纽分子（连接多条通路的交汇点）
//   definition 一句话定义（重点写清楚"从哪来、到哪去、为什么重要"）
//   pathways   它出现在哪些通路（用 pathways.js 里的通路 id）
//   related    相关词条 id 数组
// ============================================================
const TERMS_DATA = {
  terms: [

    // ---------- 糖酵解 · 代谢物（按反应顺序） ----------
    {
      id: "glucose", en: "Glucose", zh: "葡萄糖", abbr: "Glc", category: "metabolite",
      definition: "六碳单糖，糖酵解的起点，也是细胞最主要的能量底物。",
      pathways: ["glycolysis"], related: ["g6p", "hexokinase"]
    },
    {
      id: "g6p", en: "Glucose-6-phosphate", zh: "6-磷酸葡萄糖", abbr: "G6P", category: "metabolite",
      definition: "糖酵解第一步产物，由己糖激酶催化葡萄糖磷酸化生成。也是戊糖磷酸途径、糖原合成等多个通路的共同分支点。",
      pathways: ["glycolysis"], related: ["glucose", "f6p", "hexokinase", "pgi"]
    },
    {
      id: "f6p", en: "Fructose-6-phosphate", zh: "6-磷酸果糖", abbr: "F6P", category: "metabolite",
      definition: "由6-磷酸葡萄糖异构化而来，是磷酸果糖激酶-1的底物。",
      pathways: ["glycolysis"], related: ["g6p", "f16bp", "pgi", "pfk1"]
    },
    {
      id: "f16bp", en: "Fructose-1,6-bisphosphate", zh: "1,6-二磷酸果糖", abbr: "F-1,6-BP", category: "metabolite",
      definition: "由磷酸果糖激酶-1催化生成，是糖酵解的重要调节中间体，也作为丙酮酸激酶的别构激活剂。",
      pathways: ["glycolysis"], related: ["f6p", "dhap", "g3p", "pfk1", "aldolase"]
    },
    {
      id: "dhap", en: "Dihydroxyacetone phosphate", zh: "磷酸二羟丙酮", abbr: "DHAP", category: "metabolite",
      definition: "醛缩酶裂解1,6-二磷酸果糖的产物之一，可经磷酸丙糖异构酶转化为3-磷酸甘油醛；也是甘油脂质合成的前体。",
      pathways: ["glycolysis"], related: ["f16bp", "g3p", "aldolase", "tpi"]
    },
    {
      id: "g3p", en: "Glyceraldehyde-3-phosphate", zh: "3-磷酸甘油醛", abbr: "G3P", category: "metabolite",
      definition: "糖酵解及戊糖磷酸途径共用的关键三碳中间体，是后续氧化步骤的底物。",
      pathways: ["glycolysis"], related: ["f16bp", "dhap", "bpg13", "aldolase", "tpi", "gapdh"]
    },
    {
      id: "bpg13", en: "1,3-Bisphosphoglycerate", zh: "1,3-二磷酸甘油酸", abbr: "1,3-BPG", category: "metabolite",
      definition: "含高能酰基磷酸键，经磷酸甘油酸激酶把磷酸基转移给ADP生成ATP（底物水平磷酸化）。",
      pathways: ["glycolysis"], related: ["g3p", "pg3", "gapdh", "pgk"]
    },
    {
      id: "pg3", en: "3-Phosphoglycerate", zh: "3-磷酸甘油酸", abbr: "3-PG", category: "metabolite",
      definition: "可经磷酸甘油酸变位酶生成2-磷酸甘油酸，也是丝氨酸合成的分支前体。",
      pathways: ["glycolysis"], related: ["bpg13", "pg2", "pgk", "pgm"]
    },
    {
      id: "pg2", en: "2-Phosphoglycerate", zh: "2-磷酸甘油酸", abbr: "2-PG", category: "metabolite",
      definition: "烯醇化酶的底物。",
      pathways: ["glycolysis"], related: ["pg3", "pep", "pgm", "enolase"]
    },
    {
      id: "pep", en: "Phosphoenolpyruvate", zh: "磷酸烯醇式丙酮酸", abbr: "PEP", category: "metabolite",
      definition: "含高能磷酸烯醇键，经丙酮酸激酶生成丙酮酸并产生ATP（第二次底物水平磷酸化）；也是糖异生的关键中间体。",
      pathways: ["glycolysis"], related: ["pg2", "pyruvate", "enolase", "pyruvate-kinase"]
    },
    {
      id: "pyruvate", en: "Pyruvate", zh: "丙酮酸", abbr: "Pyr", category: "metabolite",
      definition: "糖酵解的终产物（三碳酮酸）。有氧条件下经丙酮酸脱氢酶复合体氧化脱羧生成乙酰辅酶A；无氧时还原为乳酸。",
      pathways: ["glycolysis", "tca"], related: ["pep", "acetyl-coa", "pyruvate-kinase", "pyruvate-dehydrogenase"]
    },

    // ---------- 糖酵解 · 辅因子 ----------
    {
      id: "atp", en: "Adenosine triphosphate", zh: "三磷酸腺苷", abbr: "ATP", category: "cofactor",
      definition: "细胞的通用能量货币。糖酵解前段消耗ATP（已糖激酶、磷酸果糖激酶-1），后段生成ATP（磷酸甘油酸激酶、丙酮酸激酶）。",
      pathways: ["glycolysis"], related: ["adp", "hexokinase", "pfk1", "pgk", "pyruvate-kinase"]
    },
    {
      id: "adp", en: "Adenosine diphosphate", zh: "二磷酸腺苷", abbr: "ADP", category: "cofactor",
      definition: "ATP水解脱去一个磷酸的产物，可接受高能磷酸基重新生成ATP。",
      pathways: ["glycolysis"], related: ["atp", "pgk", "pyruvate-kinase"]
    },
    {
      id: "nad", en: "Nicotinamide adenine dinucleotide (oxidized)", zh: "烟酰胺腺嘌呤二核苷酸（氧化态）", abbr: "NAD+", category: "cofactor",
      definition: "重要电子受体，在脱氢反应中接受2个电子和1个质子生成NADH。",
      pathways: ["glycolysis", "tca"], related: ["nadh", "gapdh", "pyruvate-dehydrogenase"]
    },
    {
      id: "nadh", en: "Nicotinamide adenine dinucleotide (reduced)", zh: "烟酰胺腺嘌呤二核苷酸（还原态）", abbr: "NADH", category: "cofactor",
      definition: "还原态电子载体，把电子送入呼吸链进行氧化磷酸化。",
      pathways: ["glycolysis", "tca"], related: ["nad", "gapdh", "pyruvate-dehydrogenase"]
    },
    {
      id: "pi", en: "Inorganic phosphate", zh: "无机磷酸", abbr: "Pi", category: "cofactor",
      definition: "磷酸根离子，参与磷酸化反应（如3-磷酸甘油醛脱氢酶反应）。",
      pathways: ["glycolysis"], related: ["bpg13", "gapdh"]
    },
    {
      id: "h2o", en: "Water", zh: "水", abbr: "H2O", category: "cofactor",
      definition: "烯醇化酶反应的副产物，也是众多水解反应的反应物。",
      pathways: ["glycolysis"], related: ["pg2", "pep", "enolase"]
    },
    {
      id: "coa", en: "Coenzyme A", zh: "辅酶A", abbr: "CoA", category: "cofactor",
      definition: "由泛酸衍生的辅酶，通过硫酯键携带酰基（如乙酰基），是酰基转移反应的核心载体。",
      pathways: ["tca", "fa-synthesis", "ketogenesis", "cholesterol"], related: ["acetyl-coa", "pyruvate-dehydrogenase"]
    },
    {
      id: "co2", en: "Carbon dioxide", zh: "二氧化碳", abbr: "CO2", category: "cofactor",
      definition: "丙酮酸脱氢酶氧化脱羧的产物，也是TCA循环中多个脱羧反应的产物。",
      pathways: ["glycolysis", "tca"], related: ["pyruvate", "acetyl-coa", "pyruvate-dehydrogenase"]
    },

    // ---------- 糖酵解 · 酶 ----------
    {
      id: "hexokinase", en: "Hexokinase", zh: "己糖激酶", abbr: "HK", category: "enzyme",
      definition: "催化葡萄糖磷酸化为6-磷酸葡萄糖，消耗1分子ATP，是糖酵解的第一步。受其产物6-磷酸葡萄糖反馈抑制。",
      pathways: ["glycolysis"], related: ["glucose", "g6p", "atp"]
    },
    {
      id: "pgi", en: "Phosphoglucose isomerase", zh: "磷酸葡萄糖异构酶", abbr: "PGI", category: "enzyme",
      definition: "催化6-磷酸葡萄糖与6-磷酸果糖的可逆异构化（醛糖↔酮糖）。",
      pathways: ["glycolysis"], related: ["g6p", "f6p"]
    },
    {
      id: "pfk1", en: "Phosphofructokinase-1", zh: "磷酸果糖激酶-1", abbr: "PFK-1", category: "enzyme",
      definition: "催化6-磷酸果糖磷酸化为1,6-二磷酸果糖，是糖酵解的限速酶。受ATP、柠檬酸抑制，受AMP、果糖-2,6-二磷酸激活。",
      pathways: ["glycolysis"], related: ["f6p", "f16bp", "atp"]
    },
    {
      id: "aldolase", en: "Aldolase", zh: "醛缩酶", abbr: "", category: "enzyme",
      definition: "催化1,6-二磷酸果糖裂解为磷酸二羟丙酮和3-磷酸甘油醛。",
      pathways: ["glycolysis"], related: ["f16bp", "dhap", "g3p"]
    },
    {
      id: "tpi", en: "Triose phosphate isomerase", zh: "磷酸丙糖异构酶", abbr: "TPI", category: "enzyme",
      definition: "催化磷酸二羟丙酮与3-磷酸甘油醛的可逆互变，使两个三碳产物汇合进入后续代谢。",
      pathways: ["glycolysis"], related: ["dhap", "g3p"]
    },
    {
      id: "gapdh", en: "Glyceraldehyde-3-phosphate dehydrogenase", zh: "3-磷酸甘油醛脱氢酶", abbr: "GAPDH", category: "enzyme",
      definition: "催化3-磷酸甘油醛氧化并磷酸化为1,3-二磷酸甘油酸，同时生成NADH。",
      pathways: ["glycolysis"], related: ["g3p", "bpg13", "nad", "nadh", "pi"]
    },
    {
      id: "pgk", en: "Phosphoglycerate kinase", zh: "磷酸甘油酸激酶", abbr: "PGK", category: "enzyme",
      definition: "催化1,3-二磷酸甘油酸把高能磷酸基转移给ADP生成ATP（第一次底物水平磷酸化）。",
      pathways: ["glycolysis"], related: ["bpg13", "pg3", "adp", "atp"]
    },
    {
      id: "pgm", en: "Phosphoglycerate mutase", zh: "磷酸甘油酸变位酶", abbr: "PGM", category: "enzyme",
      definition: "催化3-磷酸甘油酸与2-磷酸甘油酸的可逆互变（磷酸基在C2与C3间转移）。",
      pathways: ["glycolysis"], related: ["pg3", "pg2"]
    },
    {
      id: "enolase", en: "Enolase", zh: "烯醇化酶", abbr: "", category: "enzyme",
      definition: "催化2-磷酸甘油酸脱水生成磷酸烯醇式丙酮酸，形成一个高能磷酸烯醇键。",
      pathways: ["glycolysis"], related: ["pg2", "pep", "h2o"]
    },
    {
      id: "pyruvate-kinase", en: "Pyruvate kinase", zh: "丙酮酸激酶", abbr: "PK", category: "enzyme",
      definition: "催化磷酸烯醇式丙酮酸生成丙酮酸并产生ATP（第二次底物水平磷酸化），受果糖-1,6-二磷酸别构激活。",
      pathways: ["glycolysis"], related: ["pep", "pyruvate", "adp", "atp"]
    },
    {
      id: "pyruvate-dehydrogenase", en: "Pyruvate dehydrogenase complex", zh: "丙酮酸脱氢酶复合体", abbr: "PDH", category: "enzyme",
      definition: "催化丙酮酸氧化脱羧生成乙酰辅酶A的多酶复合体，连接糖酵解与TCA循环，是不可逆的限速步骤。辅因子含TPP、硫辛酸、CoA、FAD、NAD+。",
      pathways: ["glycolysis", "tca"], related: ["pyruvate", "acetyl-coa", "nad", "nadh", "coa", "co2", "tpp"]
    },

    // ---------- 糖酵解 · 反应 ----------
    {
      id: "r1", en: "Hexokinase reaction", zh: "己糖激酶反应", abbr: "", category: "reaction",
      definition: "己糖激酶催化：葡萄糖 + ATP → 6-磷酸葡萄糖 + ADP。糖酵解起始的耗能不可逆步骤。",
      pathways: ["glycolysis"], related: ["hexokinase", "glucose", "atp", "g6p", "adp"]
    },
    {
      id: "r2", en: "Phosphoglucose isomerase reaction", zh: "磷酸葡萄糖异构酶反应", abbr: "", category: "reaction",
      definition: "磷酸葡萄糖异构酶催化：6-磷酸葡萄糖 ⇌ 6-磷酸果糖。",
      pathways: ["glycolysis"], related: ["pgi", "g6p", "f6p"]
    },
    {
      id: "r3", en: "Phosphofructokinase-1 reaction", zh: "磷酸果糖激酶-1反应", abbr: "", category: "reaction",
      definition: "磷酸果糖激酶-1催化：6-磷酸果糖 + ATP → 1,6-二磷酸果糖 + ADP。糖酵解的限速步骤。",
      pathways: ["glycolysis"], related: ["pfk1", "f6p", "atp", "f16bp", "adp"]
    },
    {
      id: "r4", en: "Aldolase reaction", zh: "醛缩酶反应", abbr: "", category: "reaction",
      definition: "醛缩酶催化：1,6-二磷酸果糖 → 磷酸二羟丙酮 + 3-磷酸甘油醛。六碳裂解为两个三碳。",
      pathways: ["glycolysis"], related: ["aldolase", "f16bp", "dhap", "g3p"]
    },
    {
      id: "r5", en: "Triose phosphate isomerase reaction", zh: "磷酸丙糖异构酶反应", abbr: "", category: "reaction",
      definition: "磷酸丙糖异构酶催化：磷酸二羟丙酮 ⇌ 3-磷酸甘油醛。",
      pathways: ["glycolysis"], related: ["tpi", "dhap", "g3p"]
    },
    {
      id: "r6", en: "GAPDH reaction", zh: "3-磷酸甘油醛脱氢酶反应", abbr: "", category: "reaction",
      definition: "3-磷酸甘油醛脱氢酶催化：3-磷酸甘油醛 + NAD+ + Pi → 1,3-二磷酸甘油酸 + NADH。产生NADH的氧化步骤。",
      pathways: ["glycolysis"], related: ["gapdh", "g3p", "nad", "pi", "bpg13", "nadh"]
    },
    {
      id: "r7", en: "Phosphoglycerate kinase reaction", zh: "磷酸甘油酸激酶反应", abbr: "", category: "reaction",
      definition: "磷酸甘油酸激酶催化：1,3-二磷酸甘油酸 + ADP → 3-磷酸甘油酸 + ATP。第一次底物水平磷酸化。",
      pathways: ["glycolysis"], related: ["pgk", "bpg13", "adp", "pg3", "atp"]
    },
    {
      id: "r8", en: "Phosphoglycerate mutase reaction", zh: "磷酸甘油酸变位酶反应", abbr: "", category: "reaction",
      definition: "磷酸甘油酸变位酶催化：3-磷酸甘油酸 ⇌ 2-磷酸甘油酸。",
      pathways: ["glycolysis"], related: ["pgm", "pg3", "pg2"]
    },
    {
      id: "r9", en: "Enolase reaction", zh: "烯醇化酶反应", abbr: "", category: "reaction",
      definition: "烯醇化酶催化：2-磷酸甘油酸 → 磷酸烯醇式丙酮酸 + H2O。",
      pathways: ["glycolysis"], related: ["enolase", "pg2", "pep", "h2o"]
    },
    {
      id: "r10", en: "Pyruvate kinase reaction", zh: "丙酮酸激酶反应", abbr: "", category: "reaction",
      definition: "丙酮酸激酶催化：磷酸烯醇式丙酮酸 + ADP → 丙酮酸 + ATP。第二次底物水平磷酸化。",
      pathways: ["glycolysis"], related: ["pyruvate-kinase", "pep", "adp", "pyruvate", "atp"]
    },
    {
      id: "r11", en: "Pyruvate dehydrogenase reaction", zh: "丙酮酸脱氢酶反应", abbr: "", category: "reaction",
      definition: "丙酮酸脱氢酶复合体催化：丙酮酸 + NAD+ + CoA → 乙酰辅酶A + NADH + CO2。连接糖酵解与TCA循环的不可逆步骤。",
      pathways: ["glycolysis", "tca"], related: ["pyruvate-dehydrogenase", "pyruvate", "nad", "coa", "acetyl-coa", "nadh", "co2"]
    },

    // ---------- 枢纽分子（乙酰辅酶A 及其上下游，供"串联"） ----------
    {
      id: "acetyl-coa", en: "Acetyl-CoA", zh: "乙酰辅酶A", abbr: "AcCoA", category: "metabolite", role: "hub",
      definition: "乙酰基与辅酶A形成的硫酯，是糖、脂、氨基酸三大代谢汇合的核心枢纽。来源：丙酮酸氧化脱羧、脂肪酸β-氧化、生酮氨基酸分解；去向：TCA循环、脂肪酸合成、酮体生成、胆固醇合成。",
      pathways: ["glycolysis", "beta-oxidation", "aa-catabolism", "tca", "fa-synthesis", "ketogenesis", "cholesterol"],
      related: ["pyruvate", "oxaloacetate", "citrate", "malonyl-coa", "acetoacetate", "hmg-coa", "coa", "pyruvate-dehydrogenase"]
    },
    {
      id: "oxaloacetate", en: "Oxaloacetate", zh: "草酰乙酸", abbr: "OAA", category: "metabolite",
      definition: "TCA循环的起始底物，与乙酰辅酶A缩合生成柠檬酸。也是糖异生和回补反应（anaplerosis）的重要中间体。",
      pathways: ["tca"], related: ["citrate", "acetyl-coa"]
    },
    {
      id: "citrate", en: "Citrate", zh: "柠檬酸", abbr: "", category: "metabolite",
      definition: "TCA循环第一个中间产物，由草酰乙酸与乙酰辅酶A经柠檬酸合酶催化生成。可被运出线粒体，在胞质被ATP-柠檬酸裂解酶裂解，为脂肪酸合成提供乙酰辅酶A（柠檬酸穿梭）。",
      pathways: ["tca", "fa-synthesis"], related: ["oxaloacetate", "acetyl-coa", "citrate-synthase"]
    },
    {
      id: "malonyl-coa", en: "Malonyl-CoA", zh: "丙二酰辅酶A", abbr: "", category: "metabolite",
      definition: "脂肪酸合成的直接二碳供体，由乙酰辅酶A羧化酶（ACC）催化乙酰辅酶A羧化生成，这一步是脂肪酸合成的限速步骤。",
      pathways: ["fa-synthesis"], related: ["acetyl-coa", "acetyl-coa-carboxylase"]
    },
    {
      id: "acetoacetate", en: "Acetoacetate", zh: "乙酰乙酸", abbr: "", category: "metabolite",
      definition: "三种酮体之一，在肝细胞线粒体由乙酰辅酶A缩合生成，可被外周组织重新利用供能。",
      pathways: ["ketogenesis"], related: ["acetyl-coa", "hmg-coa"]
    },
    {
      id: "hmg-coa", en: "HMG-CoA", zh: "3-羟基-3-甲基戊二酰辅酶A", abbr: "HMG-CoA", category: "metabolite",
      definition: "酮体生成与胆固醇合成的共同中间体。线粒体中裂解为乙酰乙酸；胞质中经HMG-CoA还原酶生成甲羟戊酸（胆固醇合成的限速步骤）。",
      pathways: ["ketogenesis", "cholesterol"], related: ["acetyl-coa", "acetoacetate", "cholesterol", "hmg-coa-synthase"]
    },
    {
      id: "cholesterol", en: "Cholesterol", zh: "胆固醇", abbr: "", category: "metabolite",
      definition: "甾醇类脂质，细胞膜的重要组成成分，也是类固醇激素、胆汁酸和维生素D的前体。",
      pathways: ["cholesterol"], related: ["hmg-coa"]
    },
    {
      id: "fatty-acid", en: "Fatty acid", zh: "脂肪酸", abbr: "FA", category: "metabolite",
      definition: "长链羧酸。在β-氧化中逐步裂解为乙酰辅酶A，是重要的能量储存分子。",
      pathways: ["beta-oxidation"], related: ["acetyl-coa"]
    },
    {
      id: "amino-acid", en: "Amino acid", zh: "氨基酸", abbr: "", category: "metabolite",
      definition: "蛋白质的基本单位。生酮氨基酸（如亮氨酸、赖氨酸）分解生成乙酰辅酶A或乙酰乙酰辅酶A。",
      pathways: ["aa-catabolism"], related: ["acetyl-coa"]
    },

    // ---------- 其他酶与辅因子（当前图未收录，留待扩充） ----------
    {
      id: "citrate-synthase", en: "Citrate synthase", zh: "柠檬酸合酶", abbr: "CS", category: "enzyme",
      definition: "催化乙酰辅酶A与草酰乙酸缩合生成柠檬酸，是TCA循环的起始酶和关键调控点。",
      pathways: ["tca"], related: ["citrate", "oxaloacetate", "acetyl-coa"]
    },
    {
      id: "acetyl-coa-carboxylase", en: "Acetyl-CoA carboxylase", zh: "乙酰辅酶A羧化酶", abbr: "ACC", category: "enzyme",
      definition: "催化乙酰辅酶A羧化为丙二酰辅酶A，是脂肪酸合成的限速酶。辅基为生物素，受柠檬酸别构激活、软脂酰辅酶A反馈抑制。",
      pathways: ["fa-synthesis"], related: ["acetyl-coa", "malonyl-coa", "biotin"]
    },
    {
      id: "hmg-coa-synthase", en: "HMG-CoA synthase", zh: "HMG-CoA 合酶", abbr: "", category: "enzyme",
      definition: "催化乙酰乙酰辅酶A与乙酰辅酶A缩合生成HMG-CoA，是酮体生成的关键酶。",
      pathways: ["ketogenesis"], related: ["hmg-coa", "acetyl-coa"]
    },
    {
      id: "tpp", en: "Thiamine pyrophosphate", zh: "硫胺素焦磷酸", abbr: "TPP", category: "cofactor",
      definition: "维生素B1的活性形式，丙酮酸脱氢酶复合体的辅因子，参与α-酮酸的脱羧。",
      pathways: ["glycolysis"], related: ["pyruvate-dehydrogenase"]
    },
    {
      id: "biotin", en: "Biotin", zh: "生物素", abbr: "", category: "cofactor",
      definition: "羧化酶的辅基（如乙酰辅酶A羧化酶、丙酮酸羧化酶），作为CO2的载体。",
      pathways: ["fa-synthesis"], related: ["acetyl-coa-carboxylase"]
    }
  ]
};
