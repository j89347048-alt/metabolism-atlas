// ============================================================
// 词典数据 —— 所有词条都在这里。
// 你只需要编辑这个文件（以及 pathways.js），不需要碰任何代码。
// 字段说明：
//   id         唯一标识（英文小写、连字符），被通路图和其他词条引用
//   en         英文名（用于 A-Z 排序）
//   zh         中文名
//   abbr       缩写（没有就留空字符串 ""）
//   category   metabolite=代谢物 | enzyme=酶 | cofactor=辅因子/辅酶
//   role       可选，hub=枢纽分子（连接多条通路的交汇点）
//   definition 一句话定义（重点写清楚"从哪来、到哪去、为什么重要"）
//   pathways   它出现在哪些通路（用 pathways.js 里的通路 id）
//   related    相关词条 id 数组
// ============================================================
const TERMS_DATA = {
  terms: [
    {
      id: "acetyl-coa",
      en: "Acetyl-CoA",
      zh: "乙酰辅酶A",
      abbr: "AcCoA",
      category: "metabolite",
      role: "hub",
      definition: "乙酰基与辅酶A形成的硫酯，是糖、脂、氨基酸三大代谢汇合的核心枢纽。来源：丙酮酸氧化脱羧、脂肪酸β-氧化、生酮氨基酸分解；去向：TCA循环、脂肪酸合成、酮体生成、胆固醇合成。",
      pathways: ["glycolysis", "beta-oxidation", "aa-catabolism", "tca", "fa-synthesis", "ketogenesis", "cholesterol"],
      related: ["pyruvate", "oxaloacetate", "citrate", "malonyl-coa", "acetoacetate", "hmg-coa", "coa"]
    },
    {
      id: "glucose",
      en: "Glucose",
      zh: "葡萄糖",
      abbr: "Glc",
      category: "metabolite",
      definition: "六碳单糖，糖酵解的起点，也是细胞最主要的能量底物。",
      pathways: ["glycolysis"],
      related: ["pyruvate"]
    },
    {
      id: "pyruvate",
      en: "Pyruvate",
      zh: "丙酮酸",
      abbr: "Pyr",
      category: "metabolite",
      definition: "糖酵解的终产物（三碳酮酸）。有氧条件下经丙酮酸脱氢酶复合体氧化脱羧生成乙酰辅酶A；无氧时还原为乳酸。",
      pathways: ["glycolysis", "tca"],
      related: ["glucose", "acetyl-coa", "pyruvate-dehydrogenase"]
    },
    {
      id: "oxaloacetate",
      en: "Oxaloacetate",
      zh: "草酰乙酸",
      abbr: "OAA",
      category: "metabolite",
      definition: "TCA循环的起始底物，与乙酰辅酶A缩合生成柠檬酸。也是糖异生和回补反应（anaplerosis）的重要中间体。",
      pathways: ["tca"],
      related: ["citrate", "acetyl-coa"]
    },
    {
      id: "citrate",
      en: "Citrate",
      zh: "柠檬酸",
      abbr: "",
      category: "metabolite",
      definition: "TCA循环第一个中间产物，由草酰乙酸与乙酰辅酶A经柠檬酸合酶催化生成。可被运出线粒体，在胞质被ATP-柠檬酸裂解酶裂解，为脂肪酸合成提供乙酰辅酶A（柠檬酸穿梭）。",
      pathways: ["tca", "fa-synthesis"],
      related: ["oxaloacetate", "acetyl-coa", "citrate-synthase"]
    },
    {
      id: "malonyl-coa",
      en: "Malonyl-CoA",
      zh: "丙二酰辅酶A",
      abbr: "",
      category: "metabolite",
      definition: "脂肪酸合成的直接二碳供体，由乙酰辅酶A羧化酶（ACC）催化乙酰辅酶A羧化生成，这一步是脂肪酸合成的限速步骤。",
      pathways: ["fa-synthesis"],
      related: ["acetyl-coa", "acetyl-coa-carboxylase"]
    },
    {
      id: "acetoacetate",
      en: "Acetoacetate",
      zh: "乙酰乙酸",
      abbr: "",
      category: "metabolite",
      definition: "三种酮体之一，在肝细胞线粒体由乙酰辅酶A缩合生成，可被外周组织重新利用供能。",
      pathways: ["ketogenesis"],
      related: ["acetyl-coa", "hmg-coa"]
    },
    {
      id: "hmg-coa",
      en: "HMG-CoA",
      zh: "3-羟基-3-甲基戊二酰辅酶A",
      abbr: "HMG-CoA",
      category: "metabolite",
      definition: "酮体生成与胆固醇合成的共同中间体。线粒体中裂解为乙酰乙酸；胞质中经HMG-CoA还原酶生成甲羟戊酸（胆固醇合成的限速步骤）。",
      pathways: ["ketogenesis", "cholesterol"],
      related: ["acetyl-coa", "acetoacetate", "cholesterol", "hmg-coa-synthase"]
    },
    {
      id: "cholesterol",
      en: "Cholesterol",
      zh: "胆固醇",
      abbr: "",
      category: "metabolite",
      definition: "甾醇类脂质，细胞膜的重要组成成分，也是类固醇激素、胆汁酸和维生素D的前体。",
      pathways: ["cholesterol"],
      related: ["hmg-coa"]
    },
    {
      id: "fatty-acid",
      en: "Fatty acid",
      zh: "脂肪酸",
      abbr: "FA",
      category: "metabolite",
      definition: "长链羧酸。在β-氧化中逐步裂解为乙酰辅酶A，是重要的能量储存分子。",
      pathways: ["beta-oxidation"],
      related: ["acetyl-coa"]
    },
    {
      id: "amino-acid",
      en: "Amino acid",
      zh: "氨基酸",
      abbr: "",
      category: "metabolite",
      definition: "蛋白质的基本单位。生酮氨基酸（如亮氨酸、赖氨酸）分解生成乙酰辅酶A或乙酰乙酰辅酶A。",
      pathways: ["aa-catabolism"],
      related: ["acetyl-coa"]
    },
    {
      id: "pyruvate-dehydrogenase",
      en: "Pyruvate dehydrogenase complex",
      zh: "丙酮酸脱氢酶复合体",
      abbr: "PDH",
      category: "enzyme",
      definition: "催化丙酮酸氧化脱羧生成乙酰辅酶A的多酶复合体，连接糖酵解与TCA循环，是不可逆的限速步骤。辅因子含TPP、硫辛酸、CoA、FAD、NAD+。",
      pathways: ["glycolysis", "tca"],
      related: ["pyruvate", "acetyl-coa", "tpp", "coa", "nad"]
    },
    {
      id: "citrate-synthase",
      en: "Citrate synthase",
      zh: "柠檬酸合酶",
      abbr: "CS",
      category: "enzyme",
      definition: "催化乙酰辅酶A与草酰乙酸缩合生成柠檬酸，是TCA循环的起始酶和关键调控点。",
      pathways: ["tca"],
      related: ["citrate", "oxaloacetate", "acetyl-coa"]
    },
    {
      id: "acetyl-coa-carboxylase",
      en: "Acetyl-CoA carboxylase",
      zh: "乙酰辅酶A羧化酶",
      abbr: "ACC",
      category: "enzyme",
      definition: "催化乙酰辅酶A羧化为丙二酰辅酶A，是脂肪酸合成的限速酶。辅基为生物素，受柠檬酸别构激活、软脂酰辅酶A反馈抑制。",
      pathways: ["fa-synthesis"],
      related: ["acetyl-coa", "malonyl-coa", "biotin"]
    },
    {
      id: "hmg-coa-synthase",
      en: "HMG-CoA synthase",
      zh: "HMG-CoA 合酶",
      abbr: "",
      category: "enzyme",
      definition: "催化乙酰乙酰辅酶A与乙酰辅酶A缩合生成HMG-CoA，是酮体生成的关键酶。",
      pathways: ["ketogenesis"],
      related: ["hmg-coa", "acetyl-coa"]
    },
    {
      id: "coa",
      en: "Coenzyme A",
      zh: "辅酶A",
      abbr: "CoA",
      category: "cofactor",
      definition: "由泛酸衍生的辅酶，通过硫酯键携带酰基（如乙酰基），是酰基转移反应的核心载体。",
      pathways: ["beta-oxidation", "tca", "fa-synthesis", "ketogenesis", "cholesterol"],
      related: ["acetyl-coa"]
    },
    {
      id: "nad",
      en: "Nicotinamide adenine dinucleotide",
      zh: "烟酰胺腺嘌呤二核苷酸",
      abbr: "NAD+/NADH",
      category: "cofactor",
      definition: "重要的电子载体：氧化态NAD+接受氢生成还原态NADH，把电子送入呼吸链，是氧化还原反应的核心辅酶。",
      pathways: ["glycolysis", "tca"],
      related: ["pyruvate-dehydrogenase"]
    },
    {
      id: "atp",
      en: "Adenosine triphosphate",
      zh: "三磷酸腺苷",
      abbr: "ATP",
      category: "cofactor",
      definition: "细胞的通用能量货币，高能磷酸键水解释放的能量驱动大多数耗能反应。",
      pathways: ["glycolysis", "tca"],
      related: []
    },
    {
      id: "tpp",
      en: "Thiamine pyrophosphate",
      zh: "硫胺素焦磷酸",
      abbr: "TPP",
      category: "cofactor",
      definition: "维生素B1的活性形式，丙酮酸脱氢酶复合体的辅因子，参与α-酮酸的脱羧。",
      pathways: ["glycolysis"],
      related: ["pyruvate-dehydrogenase"]
    },
    {
      id: "biotin",
      en: "Biotin",
      zh: "生物素",
      abbr: "",
      category: "cofactor",
      definition: "羧化酶的辅基（如乙酰辅酶A羧化酶、丙酮酸羧化酶），作为CO2的载体。",
      pathways: ["fa-synthesis"],
      related: ["acetyl-coa-carboxylase"]
    }
  ]
};
