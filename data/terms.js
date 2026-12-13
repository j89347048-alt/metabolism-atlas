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

    // ---------- β-氧化（脂肪酸分解，Ch17）----------
    {
      id: "fatty-acyl-coa", en: "Fatty acyl-CoA", zh: "脂酰辅酶A（胞质）", abbr: "Acyl-CoA", category: "metabolite",
      definition: "脂肪酸活化后与辅酶A形成的硫酯（胞质中）。需经肉碱穿梭进入线粒体才能进行β-氧化。",
      pathways: ["beta-oxidation"], related: ["fatty-acid", "fatty-acyl-coa-mito", "acyl-coa-synthetase", "cpt1"]
    },
    {
      id: "fatty-acyl-coa-mito", en: "Fatty acyl-CoA (mitochondrial)", zh: "脂酰辅酶A（线粒体）", abbr: "Acyl-CoA (mito)", category: "metabolite",
      definition: "进入线粒体基质后的脂酰辅酶A，是β-氧化循环的底物。每轮β-氧化缩短两个碳并生成一个乙酰辅酶A。",
      pathways: ["beta-oxidation"], related: ["fatty-acyl-coa", "enoyl-coa", "acetyl-coa", "cpt1", "acyl-coa-dehydrogenase", "thiolase"]
    },
    {
      id: "enoyl-coa", en: "trans-Δ2-Enoyl-CoA", zh: "反-Δ2-烯脂酰辅酶A", abbr: "Enoyl-CoA", category: "metabolite",
      definition: "β-氧化第一次脱氢的产物，含反式双键，经烯脂酰辅酶A水合酶加水。",
      pathways: ["beta-oxidation"], related: ["fatty-acyl-coa-mito", "hydroxyacyl-coa", "acyl-coa-dehydrogenase", "enoyl-coa-hydratase"]
    },
    {
      id: "hydroxyacyl-coa", en: "L-β-Hydroxyacyl-CoA", zh: "L-β-羟脂酰辅酶A", abbr: "Hydroxyacyl-CoA", category: "metabolite",
      definition: "水合产物，经β-羟脂酰辅酶A脱氢酶氧化。",
      pathways: ["beta-oxidation"], related: ["enoyl-coa", "ketoacyl-coa", "enoyl-coa-hydratase", "hydroxyacyl-coa-dehydrogenase"]
    },
    {
      id: "ketoacyl-coa", en: "β-Ketoacyl-CoA", zh: "β-酮脂酰辅酶A", abbr: "Ketoacyl-CoA", category: "metabolite",
      definition: "第二次脱氢的产物，经硫解酶裂解为乙酰辅酶A和缩短两个碳的脂酰辅酶A。",
      pathways: ["beta-oxidation"], related: ["hydroxyacyl-coa", "acetyl-coa", "hydroxyacyl-coa-dehydrogenase", "thiolase"]
    },

    // ---------- 氨基酸分解 / 尿素循环（Ch18）----------
    {
      id: "alpha-keto-acid", en: "α-Keto acid", zh: "α-酮酸", abbr: "", category: "metabolite",
      definition: "氨基酸转氨后脱去氨基留下的碳骨架，可进入TCA循环氧化或用于糖异生/生酮。",
      pathways: ["aa-catabolism"], related: ["amino-acid", "glu", "aminotransferase"]
    },
    {
      id: "glu", en: "Glutamate", zh: "谷氨酸", abbr: "Glu", category: "metabolite",
      definition: "携带氨基的中心分子。转氨酶把氨基转移给α-酮戊二酸生成Glu；Glu再经谷氨酸脱氢酶释放NH4+。",
      pathways: ["aa-catabolism"], related: ["alpha-keto-acid", "nh4", "akg", "aminotransferase", "glutamate-dehydrogenase"]
    },
    {
      id: "nh4", en: "Ammonia (NH4+)", zh: "氨（铵）", abbr: "NH4+", category: "metabolite",
      definition: "游离氨，对动物有毒，需经尿素循环转化为尿素排出。在肝线粒体由谷氨酸脱氢酶产生。",
      pathways: ["aa-catabolism"], related: ["glu", "glutamate-dehydrogenase", "cps1", "urea"]
    },
    {
      id: "carbamoyl-phosphate", en: "Carbamoyl phosphate", zh: "氨基甲酰磷酸", abbr: "", category: "metabolite",
      definition: "尿素循环第一步产物，由CPS I催化NH4+与HCO3-缩合生成，提供活化的氨基甲酰基。",
      pathways: ["aa-catabolism"], related: ["nh4", "ornithine", "cps1", "otc"]
    },
    {
      id: "ornithine", en: "Ornithine", zh: "鸟氨酸", abbr: "", category: "metabolite",
      definition: "尿素循环的载体分子，接受氨基甲酰基生成瓜氨酸；在精氨酸酶反应后再生。",
      pathways: ["aa-catabolism"], related: ["carbamoyl-phosphate", "citrulline", "arg", "otc", "arginase"]
    },
    {
      id: "citrulline", en: "Citrulline", zh: "瓜氨酸", abbr: "", category: "metabolite",
      definition: "尿素循环中间产物，由鸟氨酸与氨基甲酰磷酸缩合生成，随后与Asp缩合。",
      pathways: ["aa-catabolism"], related: ["ornithine", "argininosuccinate", "asp", "otc", "ass"]
    },
    {
      id: "argininosuccinate", en: "Argininosuccinate", zh: "精氨酸琥珀酸", abbr: "", category: "metabolite",
      definition: "尿素循环中间产物，由瓜氨酸与Asp缩合生成，随后裂解为Arg和延胡索酸。",
      pathways: ["aa-catabolism"], related: ["citrulline", "arg", "fumarate", "asp", "ass", "asl"]
    },
    {
      id: "arg", en: "Arginine", zh: "精氨酸", abbr: "Arg", category: "metabolite",
      definition: "尿素循环中间产物，经精氨酸酶水解为尿素和鸟氨酸。",
      pathways: ["aa-catabolism"], related: ["argininosuccinate", "urea", "ornithine", "asl", "arginase"]
    },
    {
      id: "urea", en: "Urea", zh: "尿素", abbr: "", category: "metabolite",
      definition: "尿素循环的终产物，两个氮原子分别来自NH4+和Asp，碳来自CO2，经尿排出。",
      pathways: ["aa-catabolism"], related: ["arg", "ornithine", "arginase", "nh4"]
    },
    {
      id: "asp", en: "Aspartate", zh: "天冬氨酸", abbr: "Asp", category: "metabolite",
      definition: "尿素循环的第二个氮供体。由草酰乙酸转氨生成，与瓜氨酸缩合进入尿素循环。",
      pathways: ["aa-catabolism", "tca"], related: ["oxaloacetate", "citrulline", "argininosuccinate", "ass"]
    },

    // ---------- 氧化磷酸化（呼吸链，Ch19）----------
    {
      id: "complex-i", en: "Complex I (NADH dehydrogenase)", zh: "复合体I（NADH脱氢酶）", abbr: "Complex I", category: "enzyme",
      definition: "呼吸链第一个质子泵，把NADH的电子经FMN、Fe-S中心传给泛醌，并泵出4个H+。",
      pathways: ["oxidative-phosphorylation"], related: ["nadh", "q", "nad"]
    },
    {
      id: "complex-iii", en: "Complex III (cytochrome bc1)", zh: "复合体III（细胞色素bc1）", abbr: "Complex III", category: "enzyme",
      definition: "把泛醌的电子传给细胞色素c，经Q循环泵出质子。",
      pathways: ["oxidative-phosphorylation"], related: ["q", "cytc"]
    },
    {
      id: "complex-iv", en: "Complex IV (cytochrome oxidase)", zh: "复合体IV（细胞色素氧化酶）", abbr: "Complex IV", category: "enzyme",
      definition: "把细胞色素c的电子传给O2生成H2O，并泵出质子。",
      pathways: ["oxidative-phosphorylation"], related: ["cytc", "o2", "h2o"]
    },
    {
      id: "atp-synthase", en: "ATP synthase", zh: "ATP合酶", abbr: "", category: "enzyme",
      definition: "F0F1复合体，利用质子梯度驱动ADP+Pi合成ATP（结合变构/旋转催化）。",
      pathways: ["oxidative-phosphorylation"], related: ["adp", "atp"]
    },
    {
      id: "q", en: "Ubiquinone (coenzyme Q)", zh: "泛醌（辅酶Q）", abbr: "Q", category: "metabolite",
      definition: "脂溶性移动电子载体，可在复合体I/II与复合体III之间传递电子。",
      pathways: ["oxidative-phosphorylation"], related: ["complex-i", "complex-iii", "fadh2", "nadh"]
    },
    {
      id: "cytc", en: "Cytochrome c", zh: "细胞色素c", abbr: "Cyt c", category: "metabolite",
      definition: "可溶性移动电子载体，在复合体III与复合体IV之间传递电子。",
      pathways: ["oxidative-phosphorylation"], related: ["complex-iii", "complex-iv"]
    },
    {
      id: "o2", en: "Oxygen", zh: "氧气", abbr: "O2", category: "metabolite",
      definition: "呼吸链的最终电子受体，在复合体IV被还原为水。",
      pathways: ["oxidative-phosphorylation"], related: ["complex-iv", "h2o"]
    },
    {
      id: "fadh2", en: "FADH2", zh: "还原型黄素腺嘌呤二核苷酸", abbr: "FADH2", category: "metabolite",
      definition: "琥珀酸脱氢酶（复合体II）等产生的电子载体，把电子交给泛醌进入呼吸链（不泵质子）。",
      pathways: ["oxidative-phosphorylation"], related: ["succinate-dehydrogenase", "q"]
    },

    // ---------- 光合磷酸化（Ch19-II）----------
    {
      id: "light", en: "Light (photon)", zh: "光（光子）", abbr: "", category: "metabolite",
      definition: "光能，驱动光系统II和光系统I的电子激发与电荷分离。",
      pathways: ["photophosphorylation"], related: ["psii", "psi"]
    },
    {
      id: "psii", en: "Photosystem II", zh: "光系统II", abbr: "PSII", category: "enzyme",
      definition: "光反应的核心复合体（反应中心P680），吸收光能后从水夺取电子，经质体醌传给Cyt b6f，并裂解水放出O2。",
      pathways: ["photophosphorylation"], related: ["light", "h2o", "o2", "pq", "psi"]
    },
    {
      id: "psi", en: "Photosystem I", zh: "光系统I", abbr: "PSI", category: "enzyme",
      definition: "光反应中第二个光系统（反应中心P700），吸收光能后把电子经铁氧还蛋白传给NADP+。",
      pathways: ["photophosphorylation"], related: ["light", "pc", "fd", "psii"]
    },
    {
      id: "pq", en: "Plastoquinone", zh: "质体醌", abbr: "PQ", category: "metabolite",
      definition: "脂溶性移动电子载体，把PSII的电子传给细胞色素b6f复合体（类似泛醌）。",
      pathways: ["photophosphorylation"], related: ["psii", "cytb6f"]
    },
    {
      id: "cytb6f", en: "Cytochrome b6f complex", zh: "细胞色素b6f复合体", abbr: "Cyt b6f", category: "enzyme",
      definition: "类似呼吸链复合体III，把质体醌的电子传给质体蓝素，同时泵出质子建立质子梯度。",
      pathways: ["photophosphorylation"], related: ["pq", "pc"]
    },
    {
      id: "pc", en: "Plastocyanin", zh: "质体蓝素", abbr: "PC", category: "metabolite",
      definition: "含铜的可溶性电子载体，把电子从Cyt b6f传给PSI（类似细胞色素c）。",
      pathways: ["photophosphorylation"], related: ["cytb6f", "psi"]
    },
    {
      id: "fd", en: "Ferredoxin", zh: "铁氧还蛋白", abbr: "Fd", category: "metabolite",
      definition: "含2Fe-2S的可溶性电子载体，接受PSI的高能电子并传给Fd:NADP+还原酶。",
      pathways: ["photophosphorylation"], related: ["psi", "fdnr"]
    },
    {
      id: "fdnr", en: "Ferredoxin:NADP+ reductase", zh: "铁氧还蛋白-NADP+还原酶", abbr: "FNR", category: "enzyme",
      definition: "催化铁氧还蛋白把电子传给NADP+生成NADPH。",
      pathways: ["photophosphorylation"], related: ["fd", "nadp", "nadph"]
    },
    {
      id: "nadph", en: "NADPH", zh: "还原型烟酰胺腺嘌呤二核苷酸磷酸", abbr: "NADPH", category: "metabolite",
      definition: "光合磷酸化的还原力产物，用于卡尔文循环固定CO2（也用于脂肪酸、核苷酸合成）。",
      pathways: ["photophosphorylation"], related: ["nadp", "fdnr"]
    },
    {
      id: "nadp", en: "NADP+", zh: "烟酰胺腺嘌呤二核苷酸磷酸（氧化态）", abbr: "NADP+", category: "metabolite",
      definition: "光合磷酸化的最终电子受体，在FNR处接受电子还原为NADPH。",
      pathways: ["photophosphorylation"], related: ["nadph", "fdnr"]
    },

    // ---------- 糖异生 / 卡尔文循环（Ch20）----------
    {
      id: "pyruvate-carboxylase", en: "Pyruvate carboxylase", zh: "丙酮酸羧化酶", abbr: "PC", category: "enzyme",
      definition: "催化丙酮酸羧化为草酰乙酸（消耗ATP，辅基生物素），是糖异生的第一个旁路酶。被乙酰辅酶A别构激活。",
      pathways: ["gluconeogenesis"], related: ["pyruvate", "oxaloacetate", "acetyl-coa"]
    },
    {
      id: "pepck", en: "PEP carboxykinase", zh: "磷酸烯醇式丙酮酸羧激酶", abbr: "PEPCK", category: "enzyme",
      definition: "催化草酰乙酸脱羧生成磷酸烯醇式丙酮酸（PEP），是糖异生的第二个旁路酶。",
      pathways: ["gluconeogenesis"], related: ["oxaloacetate", "pep"]
    },
    {
      id: "fbpase1", en: "Fructose-1,6-bisphosphatase-1", zh: "果糖-1,6-二磷酸酶-1", abbr: "FBPase-1", category: "enzyme",
      definition: "催化果糖-1,6-二磷酸水解为果糖-6-磷酸，绕过PFK-1的不可逆步骤。被AMP、F-2,6-BP抑制。",
      pathways: ["gluconeogenesis"], related: ["f16bp", "f6p", "amp", "f26bp"]
    },
    {
      id: "glucose-6-phosphatase", en: "Glucose-6-phosphatase", zh: "葡萄糖-6-磷酸酶", abbr: "", category: "enzyme",
      definition: "催化葡萄糖-6-磷酸水解为葡萄糖，绕过了己糖激酶的不可逆步骤。存在于肝、肾内质网，肌肉和脑中没有。",
      pathways: ["gluconeogenesis"], related: ["g6p", "glucose"]
    },
    {
      id: "rubisco", en: "Rubisco", zh: "核酮糖-1,5-二磷酸羧化酶/加氧酶", abbr: "Rubisco", category: "enzyme",
      definition: "催化CO2与RuBP缩合生成两分子3-磷酸甘油酸，是卡尔文循环的CO2固定酶，也是地球上含量最丰富的酶。兼具加氧酶活性（导致光呼吸）。",
      pathways: ["calvin-cycle"], related: ["co2", "rubp", "pg3"]
    },
    {
      id: "calvin-reduction", en: "Calvin reduction step", zh: "卡尔文还原步骤", abbr: "", category: "enzyme",
      definition: "利用ATP和NADPH把3-磷酸甘油酸还原为3-磷酸甘油醛（本质是糖酵解步骤6-7的逆转，用NADPH）。",
      pathways: ["calvin-cycle"], related: ["pg3", "g3p", "nadph", "atp"]
    },
    {
      id: "calvin-regeneration", en: "RuBP regeneration step", zh: "RuBP再生步骤", abbr: "", category: "enzyme",
      definition: "由转酮酶和转醛酶等催化，把5个三碳糖重组为3个RuBP，使卡尔文循环得以继续。",
      pathways: ["calvin-cycle"], related: ["g3p", "rubp"]
    },
    {
      id: "rubp", en: "Ribulose-1,5-bisphosphate", zh: "核酮糖-1,5-二磷酸", abbr: "RuBP", category: "metabolite",
      definition: "卡尔文循环的CO2受体，被rubisco羧化后裂解为两分子3-磷酸甘油酸。",
      pathways: ["calvin-cycle"], related: ["co2", "rubisco", "pg3"]
    },

    // ---------- 脂质合成（Ch21）----------
    {
      id: "fas", en: "Fatty acid synthase", zh: "脂肪酸合酶", abbr: "FAS", category: "enzyme",
      definition: "多酶复合体，催化脂肪酸合成：以乙酰辅酶A为起始、丙二酰辅酶A提供二碳单位，经缩合-还原-脱水-还原四步循环，最终生成软脂酸（C16）。",
      pathways: ["fa-synthesis"], related: ["acetyl-coa", "malonyl-coa", "palmitate"]
    },
    {
      id: "palmitate", en: "Palmitate", zh: "软脂酸（棕榈酸）", abbr: "", category: "metabolite",
      definition: "脂肪酸合成的主要终产物（16碳饱和脂肪酸），可进一步延长、去饱和或酯化为甘油三酯。",
      pathways: ["fa-synthesis"], related: ["fas", "palmitoyl-coa"]
    },
    {
      id: "palmitoyl-coa", en: "Palmitoyl-CoA", zh: "软脂酰辅酶A", abbr: "", category: "regulator",
      definition: "软脂酸的辅酶A硫酯。作为脂肪酸合成的终产物，别构抑制乙酰辅酶A羧化酶（产物反馈）。",
      pathways: ["fa-synthesis"], related: ["palmitate", "acetyl-coa-carboxylase"]
    },
    {
      id: "hmg-coa-reductase", en: "HMG-CoA reductase", zh: "HMG-CoA还原酶", abbr: "HMGCR", category: "enzyme",
      definition: "催化HMG-CoA还原为甲羟戊酸（用2分子NADPH），是胆固醇合成的限速酶，也是他汀类降脂药的靶点。",
      pathways: ["cholesterol"], related: ["hmg-coa", "mevalonate"]
    },
    {
      id: "mevalonate", en: "Mevalonate", zh: "甲羟戊酸", abbr: "", category: "metabolite",
      definition: "胆固醇合成的关键中间体，由HMG-CoA还原生成，是甲羟戊酸途径的起点，后续经异戊二烯单位合成胆固醇。",
      pathways: ["cholesterol"], related: ["hmg-coa-reductase", "cholesterol"]
    },

    // ---------- 氮同化 / 核苷酸合成（Ch22）----------
    {
      id: "n2", en: "Nitrogen (N2)", zh: "氮气", abbr: "N2", category: "metabolite",
      definition: "大气中的氮气，经固氮酶还原为氨，是生物体氮元素的最终来源。",
      pathways: ["nitrogen-assimilation"], related: ["nitrogenase", "nh4"]
    },
    {
      id: "nitrogenase", en: "Nitrogenase", zh: "固氮酶", abbr: "", category: "enzyme",
      definition: "存在于某些细菌（固氮生物）中，催化N2还原为NH3，消耗大量ATP，对O2极敏感。",
      pathways: ["nitrogen-assimilation"], related: ["n2", "nh4"]
    },
    {
      id: "glutamine-synthetase", en: "Glutamine synthetase", zh: "谷氨酰胺合成酶", abbr: "GS", category: "enzyme",
      definition: "催化NH4+与谷氨酸合成谷氨酰胺（消耗ATP），是氨同化的第一步，也把氨固定进有机分子。",
      pathways: ["nitrogen-assimilation"], related: ["nh4", "glu", "gln"]
    },
    {
      id: "glutamate-synthase", en: "Glutamate synthase", zh: "谷氨酸合酶", abbr: "GOGAT", category: "enzyme",
      definition: "催化谷氨酰胺与α-酮戊二酸生成两分子谷氨酸（细菌和植物有，动物没有）。",
      pathways: ["nitrogen-assimilation"], related: ["gln", "akg", "glu"]
    },
    {
      id: "gln", en: "Glutamine", zh: "谷氨酰胺", abbr: "Gln", category: "metabolite",
      definition: "氨的无毒运输形式，其酰胺氮是多种含氮化合物（核苷酸、氨基酸等）的氮供体。",
      pathways: ["nitrogen-assimilation"], related: ["glu", "nh4", "glutamine-synthetase", "glutamate-synthase"]
    },
    {
      id: "prpp", en: "PRPP", zh: "5-磷酸核糖-1-焦磷酸", abbr: "PRPP", category: "metabolite",
      definition: "由核糖-5-磷酸与ATP合成，是嘌呤和嘧啶核苷酸从头合成的共同前体。",
      pathways: ["nucleotide-synthesis"], related: ["r5p", "purine-synthesis", "pyrimidine-synthesis"]
    },
    {
      id: "purine-synthesis", en: "Purine synthesis (de novo)", zh: "嘌呤核苷酸从头合成", abbr: "", category: "enzyme",
      definition: "以PRPP为起点，经多步反应在核糖上逐步拼装嘌呤环，最终生成IMP。受AMP、GMP反馈抑制。",
      pathways: ["nucleotide-synthesis"], related: ["prpp", "imp", "amp", "gmp"]
    },
    {
      id: "imp", en: "IMP", zh: "次黄嘌呤核苷酸", abbr: "IMP", category: "metabolite",
      definition: "第一个具有完整嘌呤环的中间产物，是AMP和GMP的共同前体。",
      pathways: ["nucleotide-synthesis"], related: ["purine-synthesis", "amp", "gmp"]
    },
    {
      id: "gmp", en: "GMP", zh: "鸟嘌呤核苷酸", abbr: "GMP", category: "metabolite",
      definition: "由IMP经脱氢和转氨生成的嘌呤核苷酸，反馈抑制嘌呤合成。",
      pathways: ["nucleotide-synthesis"], related: ["imp", "purine-synthesis"]
    },
    {
      id: "pyrimidine-synthesis", en: "Pyrimidine synthesis (de novo)", zh: "嘧啶核苷酸从头合成", abbr: "", category: "enzyme",
      definition: "以氨基甲酰磷酸和天冬氨酸为原料先合成嘧啶环（乳清酸），再连到PRPP上生成UMP。受CTP反馈抑制。",
      pathways: ["nucleotide-synthesis"], related: ["carbamoyl-phosphate", "prpp", "ump", "ctp"]
    },
    {
      id: "ump", en: "UMP", zh: "尿嘧啶核苷酸", abbr: "UMP", category: "metabolite",
      definition: "嘧啶核苷酸从头合成的第一个产物，可转化为CTP和脱氧核苷酸。",
      pathways: ["nucleotide-synthesis"], related: ["pyrimidine-synthesis", "ctp", "dndp"]
    },
    {
      id: "ctp", en: "CTP", zh: "胞嘧啶核苷三磷酸", abbr: "CTP", category: "metabolite",
      definition: "由UMP转化而来的嘧啶核苷酸，反馈抑制嘧啶合成（ATCase）。",
      pathways: ["nucleotide-synthesis"], related: ["ump", "pyrimidine-synthesis"]
    },
    {
      id: "ribonucleotide-reductase", en: "Ribonucleotide reductase", zh: "核糖核苷酸还原酶", abbr: "", category: "enzyme",
      definition: "在NDP水平还原核糖为脱氧核糖，生成dNDP，是DNA合成前体的关键酶。受ATP/dATP等别构调节。",
      pathways: ["nucleotide-synthesis"], related: ["ump", "dndp"]
    },
    {
      id: "dndp", en: "dNDP", zh: "脱氧核苷二磷酸", abbr: "dNDP", category: "metabolite",
      definition: "脱氧核苷二磷酸，是DNA合成的前体，由核糖核苷酸还原酶还原生成。",
      pathways: ["nucleotide-synthesis"], related: ["ribonucleotide-reductase", "ump"]
    },

    // ---------- 激素调节（Ch23）----------
    {
      id: "insulin", en: "Insulin", zh: "胰岛素", abbr: "", category: "regulator",
      definition: "胰岛β细胞分泌的激素，响应高血糖。促进糖酵解、糖原合成和脂肪酸合成，抑制糖异生，是'饱食状态'的信号。",
      pathways: ["hormonal-regulation"], related: ["pfk1", "acetyl-coa-carboxylase"]
    },
    {
      id: "glucagon", en: "Glucagon", zh: "胰高血糖素", abbr: "", category: "regulator",
      definition: "胰岛α细胞分泌的激素，响应低血糖。促进糖原分解和糖异生，抑制糖酵解，是'空腹状态'的信号。",
      pathways: ["hormonal-regulation"], related: ["pfk1", "fbpase1"]
    },
    {
      id: "epinephrine", en: "Epinephrine", zh: "肾上腺素", abbr: "", category: "regulator",
      definition: "肾上腺髓质分泌的激素，响应应激。促进糖原分解和糖异生，为肌肉活动快速供能。",
      pathways: ["hormonal-regulation"], related: ["fbpase1"]
    },
    {
      id: "adiponectin", en: "Adiponectin", zh: "脂联素", abbr: "", category: "regulator",
      definition: "脂肪细胞分泌的脂联素，激活AMPK，增强胰岛素敏感性、抑制糖异生和脂肪酸合成，与胰岛素抵抗负相关。",
      pathways: ["hormonal-regulation"], related: ["ampk"]
    },
    {
      id: "ampk", en: "AMPK", zh: "AMP活化蛋白激酶", abbr: "AMPK", category: "enzyme",
      definition: "AMP活化蛋白激酶。AMP升高（能量不足）时被激活，磷酸化并抑制消耗ATP的合成途径（如ACC），促进分解代谢。",
      pathways: ["hormonal-regulation"], related: ["amp", "acetyl-coa-carboxylase", "adiponectin"]
    },

    // ---------- 磷酸戊糖途径 ----------
    {
      id: "r5p", en: "Ribose-5-phosphate", zh: "5-磷酸核糖", abbr: "R5P", category: "metabolite",
      definition: "戊糖磷酸途径（PPP）的产物，用于核苷酸（核酸）的从头合成。PPP 还产生 NADPH 作为还原力，并释放 CO2。",
      pathways: ["ppp"], related: ["g6p"]
    },

    // ---------- 柠檬酸循环 · 代谢物 ----------
    {
      id: "isocitrate", en: "Isocitrate", zh: "异柠檬酸", abbr: "", category: "metabolite",
      definition: "柠檬酸经乌头酸酶异构化生成的产物，是异柠檬酸脱氢酶的底物。",
      pathways: ["tca"], related: ["citrate", "akg", "aconitase", "isocitrate-dehydrogenase"]
    },
    {
      id: "akg", en: "α-Ketoglutarate", zh: "α-酮戊二酸", abbr: "α-KG", category: "metabolite",
      definition: "TCA循环的中间产物，经α-酮戊二酸脱氢酶氧化脱羧生成琥珀酰辅酶A；也是氨基酸代谢的枢纽。",
      pathways: ["tca"], related: ["isocitrate", "succinyl-coa", "isocitrate-dehydrogenase", "akg-dehydrogenase"]
    },
    {
      id: "succinyl-coa", en: "Succinyl-CoA", zh: "琥珀酰辅酶A", abbr: "", category: "metabolite",
      definition: "TCA循环中间产物，经琥珀酰辅酶A合成酶生成琥珀酸并产生GTP（底物水平磷酸化）。其高能硫酯键用于GTP合成。",
      pathways: ["tca"], related: ["akg", "succinate", "akg-dehydrogenase", "succinyl-coa-synthetase"]
    },
    {
      id: "succinate", en: "Succinate", zh: "琥珀酸（丁二酸）", abbr: "", category: "metabolite",
      definition: "TCA循环中间产物，经琥珀酸脱氢酶氧化为延胡索酸（该酶即呼吸链复合体II）。",
      pathways: ["tca"], related: ["succinyl-coa", "fumarate", "succinyl-coa-synthetase", "succinate-dehydrogenase"]
    },
    {
      id: "fumarate", en: "Fumarate", zh: "延胡索酸（反丁烯二酸）", abbr: "", category: "metabolite",
      definition: "TCA循环中间产物，经延胡索酸酶水合生成苹果酸。",
      pathways: ["tca"], related: ["succinate", "malate", "succinate-dehydrogenase", "fumarase"]
    },
    {
      id: "malate", en: "Malate", zh: "苹果酸", abbr: "", category: "metabolite",
      definition: "TCA循环中间产物，经苹果酸脱氢酶氧化生成草酰乙酸，完成一轮循环。",
      pathways: ["tca"], related: ["fumarate", "oxaloacetate", "fumarase", "malate-dehydrogenase"]
    },

    // ---------- 糖酵解 · 辅因子 ----------
    {
      id: "atp", en: "Adenosine triphosphate", zh: "三磷酸腺苷", abbr: "ATP", category: "cofactor",
      definition: "细胞的通用能量货币。糖酵解前段消耗ATP（已糖激酶、磷酸果糖激酶-1），后段生成ATP（磷酸甘油酸激酶、丙酮酸激酶）。ATP浓度高时别构抑制PFK-1和丙酮酸激酶，减缓糖酵解。",
      pathways: ["glycolysis"], related: ["adp", "hexokinase", "pfk1", "pgk", "pyruvate-kinase"]
    },
    {
      id: "adp", en: "Adenosine diphosphate", zh: "二磷酸腺苷", abbr: "ADP", category: "cofactor",
      definition: "ATP水解脱去一个磷酸的产物，可接受高能磷酸基重新生成ATP。ADP（以及AMP）水平升高代表能量不足，别构激活PFK-1。",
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

    // ---------- 别构调节物 ----------
    {
      id: "amp", en: "AMP", zh: "一磷酸腺苷", abbr: "AMP", category: "regulator",
      definition: "腺苷酸（adenosine monophosphate）。AMP 水平升高代表细胞能量不足，是磷酸果糖激酶-1（PFK-1）的别构激活剂。",
      pathways: ["glycolysis"], related: ["pfk1", "atp", "adp"]
    },
    {
      id: "f26bp", en: "Fructose-2,6-bisphosphate", zh: "2,6-二磷酸果糖", abbr: "F-2,6-BP", category: "regulator",
      definition: "由磷酸果糖激酶-2（PFK-2）生成的调节分子。是磷酸果糖激酶-1（PFK-1）最强的别构激活剂，同时抑制果糖二磷酸酶-1，从而协调糖酵解与糖异生。",
      pathways: ["glycolysis"], related: ["pfk1"]
    },

    {
      id: "lcfa", en: "Long-chain fatty acids", zh: "长链脂肪酸", abbr: "LC-FAs", category: "regulator",
      definition: "长链脂肪酸。是丙酮酸激酶（PK）的别构抑制剂；脂肪酸氧化旺盛时抑制糖酵解，节约葡萄糖。",
      pathways: ["glycolysis", "beta-oxidation"], related: ["pyruvate-kinase"]
    },

    {
      id: "ca2", en: "Calcium ion", zh: "钙离子", abbr: "Ca2+", category: "regulator",
      definition: "钙离子。肌肉收缩等信号使胞内 Ca2+ 升高，Ca2+ 别构激活 TCA 循环的多个酶（异柠檬酸脱氢酶、α-酮戊二酸脱氢酶、柠檬酸合酶）和丙酮酸脱氢酶，是能量需求的信号。",
      pathways: ["tca"], related: ["isocitrate-dehydrogenase", "akg-dehydrogenase", "citrate-synthase", "pyruvate-dehydrogenase"]
    },

    {
      id: "nag", en: "N-Acetylglutamate", zh: "N-乙酰谷氨酸", abbr: "NAG", category: "regulator",
      definition: "由乙酰辅酶A与谷氨酸合成的调节分子。是氨基甲酰磷酸合成酶I（CPS I）的必需别构激活剂，尿素循环的正调节信号（氮负荷升高时增加）。",
      pathways: ["aa-catabolism"], related: ["cps1"]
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

    // ---------- 柠檬酸循环 · 酶 ----------
    {
      id: "aconitase", en: "Aconitase", zh: "乌头酸酶", abbr: "", category: "enzyme",
      definition: "催化柠檬酸与异柠檬酸之间的可逆异构化（经顺乌头酸中间体）。",
      pathways: ["tca"], related: ["citrate", "isocitrate"]
    },
    {
      id: "isocitrate-dehydrogenase", en: "Isocitrate dehydrogenase", zh: "异柠檬酸脱氢酶", abbr: "ICDH", category: "enzyme",
      definition: "催化异柠檬酸氧化脱羧生成α-酮戊二酸和NADH，是TCA循环的限速酶和重要调控点。受ATP、NADH抑制，受ADP、Ca2+激活。",
      pathways: ["tca"], related: ["isocitrate", "akg", "nad", "nadh", "atp", "adp", "ca2"]
    },
    {
      id: "akg-dehydrogenase", en: "α-Ketoglutarate dehydrogenase", zh: "α-酮戊二酸脱氢酶复合体", abbr: "α-KGDH", category: "enzyme",
      definition: "催化α-酮戊二酸氧化脱羧生成琥珀酰辅酶A和NADH，与丙酮酸脱氢酶复合体结构相似。受ATP、NADH、琥珀酰辅酶A抑制，受ADP、Ca2+激活。",
      pathways: ["tca"], related: ["akg", "succinyl-coa", "nad", "nadh", "atp", "adp", "ca2"]
    },
    {
      id: "succinyl-coa-synthetase", en: "Succinyl-CoA synthetase", zh: "琥珀酰辅酶A合成酶", abbr: "SCS", category: "enzyme",
      definition: "催化琥珀酰辅酶A生成琥珀酸，同时把能量储存在GTP中（底物水平磷酸化）。",
      pathways: ["tca"], related: ["succinyl-coa", "succinate"]
    },
    {
      id: "succinate-dehydrogenase", en: "Succinate dehydrogenase", zh: "琥珀酸脱氢酶", abbr: "SDH", category: "enzyme",
      definition: "催化琥珀酸氧化为延胡索酸，同时把电子交给FAD生成FADH2。它是TCA循环中唯一膜结合的酶，即呼吸链复合体II。",
      pathways: ["tca"], related: ["succinate", "fumarate"]
    },
    {
      id: "fumarase", en: "Fumarase", zh: "延胡索酸酶", abbr: "", category: "enzyme",
      definition: "催化延胡索酸水合生成苹果酸。",
      pathways: ["tca"], related: ["fumarate", "malate"]
    },
    {
      id: "malate-dehydrogenase", en: "Malate dehydrogenase", zh: "苹果酸脱氢酶", abbr: "MDH", category: "enzyme",
      definition: "催化苹果酸氧化为草酰乙酸，同时将NAD+还原为NADH，完成TCA循环最后一轮。",
      pathways: ["tca"], related: ["malate", "oxaloacetate", "nad", "nadh"]
    },

    // ---------- β-氧化 · 酶 ----------
    {
      id: "acyl-coa-synthetase", en: "Fatty acyl-CoA synthetase", zh: "脂酰辅酶A合成酶", abbr: "ACS", category: "enzyme",
      definition: "催化脂肪酸活化为脂酰辅酶A，消耗ATP（ATP→AMP+PPi），在线粒体外膜进行。",
      pathways: ["beta-oxidation"], related: ["fatty-acid", "fatty-acyl-coa"]
    },
    {
      id: "cpt1", en: "Carnitine palmitoyltransferase I", zh: "肉碱棕榈酰转移酶I", abbr: "CPT1", category: "enzyme",
      definition: "催化脂酰辅酶A转为脂酰肉碱，是脂肪酸进入线粒体的限速步骤。被丙二酰辅酶A别构抑制。",
      pathways: ["beta-oxidation"], related: ["fatty-acyl-coa", "fatty-acyl-coa-mito", "malonyl-coa"]
    },
    {
      id: "acyl-coa-dehydrogenase", en: "Acyl-CoA dehydrogenase", zh: "脂酰辅酶A脱氢酶", abbr: "ACD", category: "enzyme",
      definition: "催化β-氧化第一次脱氢，生成反-Δ2-烯脂酰辅酶A，电子交给FAD。",
      pathways: ["beta-oxidation"], related: ["fatty-acyl-coa-mito", "enoyl-coa"]
    },
    {
      id: "enoyl-coa-hydratase", en: "Enoyl-CoA hydratase", zh: "烯脂酰辅酶A水合酶", abbr: "ECH", category: "enzyme",
      definition: "催化水合，把烯脂酰辅酶A转为L-β-羟脂酰辅酶A。",
      pathways: ["beta-oxidation"], related: ["enoyl-coa", "hydroxyacyl-coa"]
    },
    {
      id: "hydroxyacyl-coa-dehydrogenase", en: "L-β-Hydroxyacyl-CoA dehydrogenase", zh: "L-β-羟脂酰辅酶A脱氢酶", abbr: "HADH", category: "enzyme",
      definition: "催化β-氧化第二次脱氢，生成β-酮脂酰辅酶A，电子交给NAD+。",
      pathways: ["beta-oxidation"], related: ["hydroxyacyl-coa", "ketoacyl-coa"]
    },
    {
      id: "thiolase", en: "Acyl-CoA acetyltransferase (thiolase)", zh: "硫解酶", abbr: "Thiolase", category: "enzyme",
      definition: "催化硫解，把β-酮脂酰辅酶A裂解为乙酰辅酶A和缩短两个碳的脂酰辅酶A，完成一轮β-氧化。",
      pathways: ["beta-oxidation"], related: ["ketoacyl-coa", "acetyl-coa", "fatty-acyl-coa-mito"]
    },

    // ---------- 氨基酸分解 / 尿素循环 · 酶 ----------
    {
      id: "aminotransferase", en: "Aminotransferase", zh: "转氨酶", abbr: "", category: "enzyme",
      definition: "以PLP为辅基，催化氨基酸与α-酮戊二酸之间的氨基转移，生成α-酮酸和谷氨酸。",
      pathways: ["aa-catabolism"], related: ["amino-acid", "alpha-keto-acid", "glu"]
    },
    {
      id: "glutamate-dehydrogenase", en: "Glutamate dehydrogenase", zh: "谷氨酸脱氢酶", abbr: "GDH", category: "enzyme",
      definition: "催化谷氨酸氧化脱氨基生成α-酮戊二酸和NH4+。别构受ADP/GDP激活、ATP/GTP抑制。",
      pathways: ["aa-catabolism"], related: ["glu", "akg", "nh4", "adp", "atp"]
    },
    {
      id: "cps1", en: "Carbamoyl phosphate synthetase I", zh: "氨基甲酰磷酸合成酶I", abbr: "CPS I", category: "enzyme",
      definition: "尿素循环的限速酶，在肝线粒体催化NH4+与HCO3-缩合生成氨基甲酰磷酸，消耗2ATP。受N-乙酰谷氨酸别构激活。",
      pathways: ["aa-catabolism"], related: ["nh4", "carbamoyl-phosphate", "nag"]
    },
    {
      id: "otc", en: "Ornithine transcarbamoylase", zh: "鸟氨酸氨甲酰转移酶", abbr: "OTC", category: "enzyme",
      definition: "催化氨基甲酰磷酸与鸟氨酸缩合生成瓜氨酸。",
      pathways: ["aa-catabolism"], related: ["carbamoyl-phosphate", "ornithine", "citrulline"]
    },
    {
      id: "ass", en: "Argininosuccinate synthetase", zh: "精氨酸琥珀酸合成酶", abbr: "ASS", category: "enzyme",
      definition: "催化瓜氨酸与Asp缩合生成精氨酸琥珀酸，消耗ATP。",
      pathways: ["aa-catabolism"], related: ["citrulline", "asp", "argininosuccinate"]
    },
    {
      id: "asl", en: "Argininosuccinate lyase", zh: "精氨酸琥珀酸裂解酶", abbr: "ASL", category: "enzyme",
      definition: "催化精氨酸琥珀酸裂解为Arg和延胡索酸。",
      pathways: ["aa-catabolism"], related: ["argininosuccinate", "arg", "fumarate"]
    },
    {
      id: "arginase", en: "Arginase", zh: "精氨酸酶", abbr: "", category: "enzyme",
      definition: "催化Arg水解为尿素和鸟氨酸，完成尿素循环。",
      pathways: ["aa-catabolism"], related: ["arg", "urea", "ornithine"]
    },
    {
      id: "aspartate-aminotransferase", en: "Aspartate aminotransferase", zh: "天冬氨酸转氨酶（谷草转氨酶）", abbr: "AST", category: "enzyme",
      definition: "以PLP为辅基，催化草酰乙酸与谷氨酸之间的可逆转氨：草酰乙酸 + 谷氨酸 ⇌ 天冬氨酸 + α-酮戊二酸。为尿素循环提供Asp（克雷布斯自行车的一环）。",
      pathways: ["aa-catabolism"], related: ["oxaloacetate", "glu", "asp", "akg"]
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

    // ---------- 柠檬酸循环 · 反应 ----------
    {
      id: "r12", en: "Citrate synthase reaction", zh: "柠檬酸合酶反应", abbr: "", category: "reaction",
      definition: "柠檬酸合酶催化：乙酰辅酶A + 草酰乙酸 → 柠檬酸 + CoA。TCA循环的起始不可逆步骤。",
      pathways: ["tca"], related: ["citrate-synthase", "acetyl-coa", "oxaloacetate", "citrate", "coa"]
    },
    {
      id: "r13", en: "Aconitase reaction", zh: "乌头酸酶反应", abbr: "", category: "reaction",
      definition: "乌头酸酶催化：柠檬酸 ⇌ 异柠檬酸（经顺乌头酸中间体）。",
      pathways: ["tca"], related: ["aconitase", "citrate", "isocitrate"]
    },
    {
      id: "r14", en: "Isocitrate dehydrogenase reaction", zh: "异柠檬酸脱氢酶反应", abbr: "", category: "reaction",
      definition: "异柠檬酸脱氢酶催化：异柠檬酸 → α-酮戊二酸 + CO2 + NADH。氧化脱羧，不可逆，限速。",
      pathways: ["tca"], related: ["isocitrate-dehydrogenase", "isocitrate", "akg", "nad", "nadh", "co2"]
    },
    {
      id: "r15", en: "α-Ketoglutarate dehydrogenase reaction", zh: "α-酮戊二酸脱氢酶反应", abbr: "", category: "reaction",
      definition: "α-酮戊二酸脱氢酶复合体催化：α-酮戊二酸 + CoA + NAD+ → 琥珀酰辅酶A + CO2 + NADH。氧化脱羧，不可逆。",
      pathways: ["tca"], related: ["akg-dehydrogenase", "akg", "succinyl-coa", "coa", "nad", "nadh", "co2"]
    },
    {
      id: "r16", en: "Succinyl-CoA synthetase reaction", zh: "琥珀酰辅酶A合成酶反应", abbr: "", category: "reaction",
      definition: "琥珀酰辅酶A合成酶催化：琥珀酰辅酶A + GDP + Pi → 琥珀酸 + GTP + CoA。底物水平磷酸化。",
      pathways: ["tca"], related: ["succinyl-coa-synthetase", "succinyl-coa", "succinate", "coa"]
    },
    {
      id: "r17", en: "Succinate dehydrogenase reaction", zh: "琥珀酸脱氢酶反应", abbr: "", category: "reaction",
      definition: "琥珀酸脱氢酶催化：琥珀酸 → 延胡索酸 + FADH2。脱氢（唯一膜结合酶）。",
      pathways: ["tca"], related: ["succinate-dehydrogenase", "succinate", "fumarate"]
    },
    {
      id: "r18", en: "Fumarase reaction", zh: "延胡索酸酶反应", abbr: "", category: "reaction",
      definition: "延胡索酸酶催化：延胡索酸 + H2O → 苹果酸。水合。",
      pathways: ["tca"], related: ["fumarase", "fumarate", "malate", "h2o"]
    },
    {
      id: "r19", en: "Malate dehydrogenase reaction", zh: "苹果酸脱氢酶反应", abbr: "", category: "reaction",
      definition: "苹果酸脱氢酶催化：苹果酸 + NAD+ → 草酰乙酸 + NADH。脱氢，完成循环。",
      pathways: ["tca"], related: ["malate-dehydrogenase", "malate", "oxaloacetate", "nad", "nadh"]
    },

    // ---------- β-氧化 · 反应 ----------
    {
      id: "r20", en: "Fatty acyl-CoA synthetase reaction", zh: "脂酰辅酶A合成酶反应", abbr: "", category: "reaction",
      definition: "脂酰辅酶A合成酶催化：脂肪酸 + CoA + ATP → 脂酰辅酶A + AMP + PPi。活化步骤。",
      pathways: ["beta-oxidation"], related: ["acyl-coa-synthetase", "fatty-acid", "fatty-acyl-coa"]
    },
    {
      id: "r21", en: "CPT1 reaction", zh: "肉碱棕榈酰转移酶I反应", abbr: "", category: "reaction",
      definition: "肉碱棕榈酰转移酶I（CPT1）催化：脂酰辅酶A + 肉碱 → 脂酰肉碱 + CoA，把脂酰基转运进线粒体。",
      pathways: ["beta-oxidation"], related: ["cpt1", "fatty-acyl-coa", "fatty-acyl-coa-mito"]
    },
    {
      id: "r22", en: "Acyl-CoA dehydrogenase reaction", zh: "脂酰辅酶A脱氢酶反应", abbr: "", category: "reaction",
      definition: "脂酰辅酶A脱氢酶催化：脂酰辅酶A → 反-Δ2-烯脂酰辅酶A + FADH2。第一次脱氢。",
      pathways: ["beta-oxidation"], related: ["acyl-coa-dehydrogenase", "fatty-acyl-coa-mito", "enoyl-coa"]
    },
    {
      id: "r23", en: "Enoyl-CoA hydratase reaction", zh: "烯脂酰辅酶A水合酶反应", abbr: "", category: "reaction",
      definition: "烯脂酰辅酶A水合酶催化：烯脂酰辅酶A + H2O → L-β-羟脂酰辅酶A。水合。",
      pathways: ["beta-oxidation"], related: ["enoyl-coa-hydratase", "enoyl-coa", "hydroxyacyl-coa"]
    },
    {
      id: "r24", en: "Hydroxyacyl-CoA dehydrogenase reaction", zh: "L-β-羟脂酰辅酶A脱氢酶反应", abbr: "", category: "reaction",
      definition: "L-β-羟脂酰辅酶A脱氢酶催化：羟脂酰辅酶A → β-酮脂酰辅酶A + NADH。第二次脱氢。",
      pathways: ["beta-oxidation"], related: ["hydroxyacyl-coa-dehydrogenase", "hydroxyacyl-coa", "ketoacyl-coa"]
    },
    {
      id: "r25", en: "Thiolase reaction", zh: "硫解酶反应", abbr: "", category: "reaction",
      definition: "硫解酶催化：β-酮脂酰辅酶A + CoA → 乙酰辅酶A + 脂酰辅酶A（缩短2碳）。",
      pathways: ["beta-oxidation"], related: ["thiolase", "ketoacyl-coa", "acetyl-coa", "fatty-acyl-coa-mito"]
    },

    // ---------- 氨基酸分解 / 尿素循环 · 反应 ----------
    {
      id: "r26", en: "Transamination reaction", zh: "转氨反应", abbr: "", category: "reaction",
      definition: "转氨酶催化：氨基酸 + α-酮戊二酸 → α-酮酸 + 谷氨酸。以PLP为辅基。",
      pathways: ["aa-catabolism"], related: ["aminotransferase", "amino-acid", "alpha-keto-acid", "glu"]
    },
    {
      id: "r27", en: "Glutamate dehydrogenase reaction", zh: "谷氨酸脱氢酶反应", abbr: "", category: "reaction",
      definition: "谷氨酸脱氢酶催化：谷氨酸 + NAD(P)+ → α-酮戊二酸 + NH4+ + NAD(P)H。氧化脱氨基。",
      pathways: ["aa-catabolism"], related: ["glutamate-dehydrogenase", "glu", "akg", "nh4"]
    },
    {
      id: "r28", en: "CPS I reaction", zh: "氨基甲酰磷酸合成酶I反应", abbr: "", category: "reaction",
      definition: "CPS I催化：NH4+ + HCO3- + 2ATP → 氨基甲酰磷酸 + 2ADP + Pi。尿素循环限速步骤。",
      pathways: ["aa-catabolism"], related: ["cps1", "nh4", "carbamoyl-phosphate", "nag"]
    },
    {
      id: "r29", en: "Ornithine transcarbamoylase reaction", zh: "鸟氨酸氨甲酰转移酶反应", abbr: "", category: "reaction",
      definition: "OTC催化：氨基甲酰磷酸 + 鸟氨酸 → 瓜氨酸 + Pi。",
      pathways: ["aa-catabolism"], related: ["otc", "carbamoyl-phosphate", "ornithine", "citrulline"]
    },
    {
      id: "r30", en: "Argininosuccinate synthetase reaction", zh: "精氨酸琥珀酸合成酶反应", abbr: "", category: "reaction",
      definition: "ASS催化：瓜氨酸 + Asp + ATP → 精氨酸琥珀酸 + AMP + PPi。",
      pathways: ["aa-catabolism"], related: ["ass", "citrulline", "asp", "argininosuccinate"]
    },
    {
      id: "r31", en: "Argininosuccinate lyase reaction", zh: "精氨酸琥珀酸裂解酶反应", abbr: "", category: "reaction",
      definition: "ASL催化：精氨酸琥珀酸 → Arg + 延胡索酸。",
      pathways: ["aa-catabolism"], related: ["asl", "argininosuccinate", "arg", "fumarate"]
    },
    {
      id: "r32", en: "Arginase reaction", zh: "精氨酸酶反应", abbr: "", category: "reaction",
      definition: "精氨酸酶催化：Arg + H2O → 尿素 + 鸟氨酸。完成尿素循环。",
      pathways: ["aa-catabolism"], related: ["arginase", "arg", "urea", "ornithine"]
    },
    {
      id: "r33", en: "Aspartate aminotransferase reaction", zh: "天冬氨酸转氨酶反应", abbr: "", category: "reaction",
      definition: "AST催化：草酰乙酸 + 谷氨酸 ⇌ 天冬氨酸 + α-酮戊二酸。以PLP为辅基，为尿素循环提供Asp。",
      pathways: ["aa-catabolism"], related: ["aspartate-aminotransferase", "oxaloacetate", "glu", "asp", "akg"]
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
