// ============================================================
// 通路图数据 —— 通路列表 + 节点 + 连线。
//
// 节点字段：
//   id       节点唯一标识
//   type     metabolite=代谢物 | enzyme=酶（步骤框） | modulator=别构调节物
//   pathway  所属通路；乙酰辅酶A等交汇点标记为 "hub"
//   label    图上显示的短名
//   term     点击显示的词条 id（步骤框 id 是酶、term 是反应）
//
// 连线字段：
//   type   substrate=底物 | product=产物 | branch=通路分支 | activates=别构激活 | inhibits=别构抑制
//
// 说明：当前覆盖糖酵解（Ch14）+ 柠檬酸循环（Ch16）。
// 能量/电子载体不再画成辅因子框，只在别构调节中作为调节物出现。
// ============================================================
const PATHWAYS_DATA = {
  pathways: [
    { id: "glycolysis", en: "Glycolysis", zh: "糖酵解", desc: "葡萄糖分解为丙酮酸，产生ATP和NADH。" },
    { id: "tca", en: "TCA cycle", zh: "三羧酸循环", desc: "乙酰辅酶A被完全氧化为CO2，产生NADH、FADH2和GTP。" },
    { id: "ppp", en: "Pentose phosphate pathway", zh: "磷酸戊糖途径", desc: "G6P 氧化生成核糖-5-磷酸（R5P）与 NADPH。" },
    { id: "beta-oxidation", en: "β-Oxidation", zh: "脂肪酸β-氧化", desc: "脂肪酸在线粒体中逐步裂解为乙酰辅酶A。" },
    { id: "aa-catabolism", en: "Amino acid catabolism", zh: "氨基酸分解", desc: "生酮氨基酸分解生成乙酰辅酶A。" },
    { id: "fa-synthesis", en: "Fatty acid synthesis", zh: "脂肪酸合成", desc: "在胞质中以乙酰辅酶A和丙二酰辅酶A为原料合成脂肪酸。" },
    { id: "ketogenesis", en: "Ketogenesis", zh: "酮体生成", desc: "肝细胞线粒体由乙酰辅酶A生成酮体。" },
    { id: "cholesterol", en: "Cholesterol synthesis", zh: "胆固醇合成", desc: "由乙酰辅酶A经甲羟戊酸途径合成胆固醇。" },
    { id: "hub", en: "Metabolic hub", zh: "代谢枢纽", desc: "连接多条通路的交汇分子。" },
    { id: "oxidative-phosphorylation", en: "Oxidative phosphorylation", zh: "氧化磷酸化", desc: "NADH/FADH2 经呼吸链把电子传给 O2，建立质子梯度驱动 ATP 合成。" },
    { id: "photophosphorylation", en: "Photophosphorylation", zh: "光合磷酸化", desc: "光驱动 H2O 的电子经 PSII→PSI 传给 NADP+，建立质子梯度驱动 ATP 合成。" },
    { id: "gluconeogenesis", en: "Gluconeogenesis", zh: "糖异生", desc: "从丙酮酸等三碳前体合成葡萄糖，绕过糖酵解的3个不可逆步骤。" },
    { id: "calvin-cycle", en: "Calvin cycle", zh: "卡尔文循环", desc: "光合生物固定CO2生成三碳糖的循环。" },
    { id: "nitrogen-assimilation", en: "Nitrogen assimilation", zh: "氮同化", desc: "N2 固定为氨，再经 Glu/Gln 进入有机分子。" },
    { id: "nucleotide-synthesis", en: "Nucleotide synthesis", zh: "核苷酸合成", desc: "从 PRPP 等前体合成嘌呤和嘧啶核苷酸。" },
    { id: "hormonal-regulation", en: "Hormonal regulation", zh: "激素调节", desc: "胰岛素、胰高血糖素、肾上腺素、AMPK 等对代谢通路的整合调节。" }
  ],

  nodes: [
    // ---- 糖酵解代谢物 ----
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

    // ---- 柠檬酸循环代谢物 ----
    { id: "oxaloacetate", type: "metabolite", pathway: "tca", label: "OAA" },
    { id: "citrate", type: "metabolite", pathway: "tca", label: "Citrate" },
    { id: "isocitrate", type: "metabolite", pathway: "tca", label: "Isocitrate" },
    { id: "akg", type: "metabolite", pathway: "tca", label: "α-KG" },
    { id: "succinyl-coa", type: "metabolite", pathway: "tca", label: "Succinyl-CoA" },
    { id: "succinate", type: "metabolite", pathway: "tca", label: "Succinate" },
    { id: "fumarate", type: "metabolite", pathway: "tca", label: "Fumarate" },
    { id: "malate", type: "metabolite", pathway: "tca", label: "Malate" },

    // ---- β-氧化代谢物（脂肪酸分解，Ch17） ----
    { id: "fatty-acid", type: "metabolite", pathway: "beta-oxidation", label: "Fatty acid" },
    { id: "fatty-acyl-coa", type: "metabolite", pathway: "beta-oxidation", label: "Acyl-CoA" },
    { id: "fatty-acyl-coa-mito", type: "metabolite", pathway: "beta-oxidation", label: "Acyl-CoA (mito)" },
    { id: "enoyl-coa", type: "metabolite", pathway: "beta-oxidation", label: "Enoyl-CoA" },
    { id: "hydroxyacyl-coa", type: "metabolite", pathway: "beta-oxidation", label: "Hydroxyacyl-CoA" },
    { id: "ketoacyl-coa", type: "metabolite", pathway: "beta-oxidation", label: "Ketoacyl-CoA" },

    // ---- 氨基酸分解 / 尿素循环代谢物（Ch18） ----
    { id: "amino-acid", type: "metabolite", pathway: "aa-catabolism", label: "Amino acids" },
    { id: "alpha-keto-acid", type: "metabolite", pathway: "aa-catabolism", label: "α-Keto acids" },
    { id: "glu", type: "metabolite", pathway: "aa-catabolism", label: "Glu" },
    { id: "nh4", type: "metabolite", pathway: "aa-catabolism", label: "NH4+" },
    { id: "carbamoyl-phosphate", type: "metabolite", pathway: "aa-catabolism", label: "Carbamoyl-P" },
    { id: "ornithine", type: "metabolite", pathway: "aa-catabolism", label: "Ornithine" },
    { id: "citrulline", type: "metabolite", pathway: "aa-catabolism", label: "Citrulline" },
    { id: "argininosuccinate", type: "metabolite", pathway: "aa-catabolism", label: "Argininosuccinate" },
    { id: "arg", type: "metabolite", pathway: "aa-catabolism", label: "Arg" },
    { id: "urea", type: "metabolite", pathway: "aa-catabolism", label: "Urea" },
    { id: "asp", type: "metabolite", pathway: "aa-catabolism", label: "Asp" },

    // ---- 磷酸戊糖途径产物 ----
    { id: "r5p", type: "metabolite", pathway: "ppp", label: "R5P" },

    // ---- 别构调节物（紫色框，默认隐藏） ----
    { id: "amp", type: "metabolite", pathway: "nucleotide-synthesis", label: "AMP" },
    { id: "f26bp", type: "modulator", pathway: "glycolysis", label: "F-2,6-BP" },
    { id: "lcfa", type: "modulator", pathway: "glycolysis", label: "LC-FAs" },
    { id: "coa", type: "modulator", pathway: "tca", label: "CoA" },
    { id: "ca2", type: "modulator", pathway: "tca", label: "Ca2+" },
    { id: "malonyl-coa", type: "metabolite", pathway: "fa-synthesis", label: "Malonyl-CoA" },
    { id: "nag", type: "modulator", pathway: "aa-catabolism", label: "N-Acetylglutamate" },

    // ---- 能量/电子载体（可见代谢物，Ch19） ----
    { id: "atp", type: "metabolite", pathway: "oxidative-phosphorylation", label: "ATP" },
    { id: "adp", type: "metabolite", pathway: "oxidative-phosphorylation", label: "ADP" },
    { id: "nad", type: "metabolite", pathway: "oxidative-phosphorylation", label: "NAD+" },
    { id: "nadh", type: "metabolite", pathway: "oxidative-phosphorylation", label: "NADH" },

    // ---- 氧化磷酸化（呼吸链）节点 ----
    { id: "complex-i", type: "enzyme", pathway: "oxidative-phosphorylation", label: "Complex I\n(NADH DH)" },
    { id: "complex-iii", type: "enzyme", pathway: "oxidative-phosphorylation", label: "Complex III\n(bc1)" },
    { id: "complex-iv", type: "enzyme", pathway: "oxidative-phosphorylation", label: "Complex IV\n(Cyt oxidase)" },
    { id: "atp-synthase", type: "enzyme", pathway: "oxidative-phosphorylation", label: "ATP synthase" },
    { id: "q", type: "metabolite", pathway: "oxidative-phosphorylation", label: "Q (ubiquinone)" },
    { id: "cytc", type: "metabolite", pathway: "oxidative-phosphorylation", label: "Cyt c" },
    { id: "o2", type: "metabolite", pathway: "oxidative-phosphorylation", label: "O2" },
    { id: "h2o", type: "metabolite", pathway: "oxidative-phosphorylation", label: "H2O" },
    { id: "fadh2", type: "metabolite", pathway: "oxidative-phosphorylation", label: "FADH2" },

    // ---- 光合磷酸化节点（Ch19-II） ----
    { id: "light", type: "metabolite", pathway: "photophosphorylation", label: "Light (photon)" },
    { id: "psii", type: "enzyme", pathway: "photophosphorylation", label: "PSII\n(P680)" },
    { id: "psi", type: "enzyme", pathway: "photophosphorylation", label: "PSI\n(P700)" },
    { id: "pq", type: "metabolite", pathway: "photophosphorylation", label: "Plastoquinone" },
    { id: "cytb6f", type: "enzyme", pathway: "photophosphorylation", label: "Cyt b6f" },
    { id: "pc", type: "metabolite", pathway: "photophosphorylation", label: "Plastocyanin" },
    { id: "fd", type: "metabolite", pathway: "photophosphorylation", label: "Ferredoxin" },
    { id: "fdnr", type: "enzyme", pathway: "photophosphorylation", label: "Fd:NADP+\nreductase" },
    { id: "nadph", type: "metabolite", pathway: "photophosphorylation", label: "NADPH" },
    { id: "nadp", type: "metabolite", pathway: "photophosphorylation", label: "NADP+" },

    // ---- 糖异生 / 卡尔文循环节点（Ch20） ----
    { id: "pyruvate-carboxylase", type: "enzyme", pathway: "gluconeogenesis", label: "PC\n(Carboxylation)" },
    { id: "pepck", type: "enzyme", pathway: "gluconeogenesis", label: "PEPCK\n(Decarboxylation)" },
    { id: "fbpase1", type: "enzyme", pathway: "gluconeogenesis", label: "FBPase-1\n(Dephosphorylation)" },
    { id: "glucose-6-phosphatase", type: "enzyme", pathway: "gluconeogenesis", label: "G6Pase\n(Hydrolysis)" },
    { id: "rubisco", type: "enzyme", pathway: "calvin-cycle", label: "Rubisco\n(Carboxylation)" },
    { id: "calvin-reduction", type: "enzyme", pathway: "calvin-cycle", label: "Calvin reduction\n(→ G3P)" },
    { id: "calvin-regeneration", type: "enzyme", pathway: "calvin-cycle", label: "RuBP regeneration\n(→ RuBP)" },
    { id: "rubp", type: "metabolite", pathway: "calvin-cycle", label: "RuBP" },
    { id: "co2", type: "metabolite", pathway: "calvin-cycle", label: "CO2" },

    // ---- 脂质合成节点（Ch21） ----
    { id: "acetyl-coa-carboxylase", type: "enzyme", pathway: "fa-synthesis", label: "ACC\n(Carboxylation)" },
    { id: "fas", type: "enzyme", pathway: "fa-synthesis", label: "FAS\n(4-step cycle)" },
    { id: "palmitate", type: "metabolite", pathway: "fa-synthesis", label: "Palmitate" },
    { id: "palmitoyl-coa", type: "modulator", pathway: "fa-synthesis", label: "Palmitoyl-CoA" },
    { id: "hmg-coa-synthase", type: "enzyme", pathway: "cholesterol", label: "HMGCS\n(Condensation)" },
    { id: "hmg-coa", type: "metabolite", pathway: "cholesterol", label: "HMG-CoA" },
    { id: "hmg-coa-reductase", type: "enzyme", pathway: "cholesterol", label: "HMGCR\n(Reduction)" },
    { id: "mevalonate", type: "metabolite", pathway: "cholesterol", label: "Mevalonate" },
    { id: "cholesterol", type: "metabolite", pathway: "cholesterol", label: "Cholesterol" },

    // ---- 氮同化 / 核苷酸合成节点（Ch22） ----
    { id: "n2", type: "metabolite", pathway: "nitrogen-assimilation", label: "N2" },
    { id: "nitrogenase", type: "enzyme", pathway: "nitrogen-assimilation", label: "Nitrogenase\n(N2 fixation)" },
    { id: "glutamine-synthetase", type: "enzyme", pathway: "nitrogen-assimilation", label: "GS\n(Gln synthesis)" },
    { id: "glutamate-synthase", type: "enzyme", pathway: "nitrogen-assimilation", label: "GOGAT\n(Glu synthesis)" },
    { id: "gln", type: "metabolite", pathway: "nitrogen-assimilation", label: "Gln" },
    { id: "prpp", type: "metabolite", pathway: "nucleotide-synthesis", label: "PRPP" },
    { id: "purine-synthesis", type: "enzyme", pathway: "nucleotide-synthesis", label: "Purine synthesis" },
    { id: "imp", type: "metabolite", pathway: "nucleotide-synthesis", label: "IMP" },
    { id: "gmp", type: "metabolite", pathway: "nucleotide-synthesis", label: "GMP" },
    { id: "pyrimidine-synthesis", type: "enzyme", pathway: "nucleotide-synthesis", label: "Pyrimidine synthesis" },
    { id: "ump", type: "metabolite", pathway: "nucleotide-synthesis", label: "UMP" },
    { id: "ctp", type: "metabolite", pathway: "nucleotide-synthesis", label: "CTP" },
    { id: "ribonucleotide-reductase", type: "enzyme", pathway: "nucleotide-synthesis", label: "Ribonucleotide reductase" },
    { id: "dndp", type: "metabolite", pathway: "nucleotide-synthesis", label: "dNDP" },

    // ---- 激素调节（Ch23） ----
    { id: "insulin", type: "modulator", pathway: "hormonal-regulation", label: "Insulin" },
    { id: "glucagon", type: "modulator", pathway: "hormonal-regulation", label: "Glucagon" },
    { id: "epinephrine", type: "modulator", pathway: "hormonal-regulation", label: "Epinephrine" },
    { id: "adiponectin", type: "modulator", pathway: "hormonal-regulation", label: "Adiponectin" },
    { id: "ampk", type: "enzyme", pathway: "hormonal-regulation", label: "AMPK" },

    // ---- 糖酵解步骤框 ----
    { id: "hexokinase", type: "enzyme", pathway: "glycolysis", label: "HK\n(Phosphorylation)", term: "r1" },
    { id: "pgi", type: "enzyme", pathway: "glycolysis", label: "PGI\n(Isomerization)", term: "r2" },
    { id: "pfk1", type: "enzyme", pathway: "glycolysis", label: "PFK-1\n(Phosphorylation)", term: "r3" },
    { id: "aldolase", type: "enzyme", pathway: "glycolysis", label: "Aldolase\n(Cleavage)", term: "r4" },
    { id: "tpi", type: "enzyme", pathway: "glycolysis", label: "TPI\n(Isomerization)", term: "r5" },
    { id: "gapdh", type: "enzyme", pathway: "glycolysis", label: "GAPDH\n(Oxidation)", term: "r6" },
    { id: "pgk", type: "enzyme", pathway: "glycolysis", label: "PGK\n(Phosphorylation)", term: "r7" },
    { id: "pgm", type: "enzyme", pathway: "glycolysis", label: "PGM\n(Isomerization)", term: "r8" },
    { id: "enolase", type: "enzyme", pathway: "glycolysis", label: "Enolase\n(Dehydration)", term: "r9" },
    { id: "pyruvate-kinase", type: "enzyme", pathway: "glycolysis", label: "PK\n(Phosphorylation)", term: "r10" },
    { id: "pyruvate-dehydrogenase", type: "enzyme", pathway: "glycolysis", label: "PDH\n(Ox. decarbox.)", term: "r11" },

    // ---- 柠檬酸循环步骤框 ----
    { id: "citrate-synthase", type: "enzyme", pathway: "tca", label: "CS\n(Condensation)", term: "r12" },
    { id: "aconitase", type: "enzyme", pathway: "tca", label: "Aconitase\n(Dehydration)", term: "r13" },
    { id: "isocitrate-dehydrogenase", type: "enzyme", pathway: "tca", label: "ICDH\n(Ox. decarbox.)", term: "r14" },
    { id: "akg-dehydrogenase", type: "enzyme", pathway: "tca", label: "α-KGDH\n(Ox. decarbox.)", term: "r15" },
    { id: "succinyl-coa-synthetase", type: "enzyme", pathway: "tca", label: "SCS\n(Phosphorylation)", term: "r16" },
    { id: "succinate-dehydrogenase", type: "enzyme", pathway: "tca", label: "SDH\n(Dehydrogenation)", term: "r17" },
    { id: "fumarase", type: "enzyme", pathway: "tca", label: "Fumarase\n(Hydration)", term: "r18" },
    { id: "malate-dehydrogenase", type: "enzyme", pathway: "tca", label: "MDH\n(Dehydrogenation)", term: "r19" },

    // ---- β-氧化步骤框 ----
    { id: "acyl-coa-synthetase", type: "enzyme", pathway: "beta-oxidation", label: "ACS\n(Activation)", term: "r20" },
    { id: "cpt1", type: "enzyme", pathway: "beta-oxidation", label: "CPT1\n(Transport)", term: "r21" },
    { id: "acyl-coa-dehydrogenase", type: "enzyme", pathway: "beta-oxidation", label: "ACD\n(Dehydrogenation)", term: "r22" },
    { id: "enoyl-coa-hydratase", type: "enzyme", pathway: "beta-oxidation", label: "ECH\n(Hydration)", term: "r23" },
    { id: "hydroxyacyl-coa-dehydrogenase", type: "enzyme", pathway: "beta-oxidation", label: "HADH\n(Dehydrogenation)", term: "r24" },
    { id: "thiolase", type: "enzyme", pathway: "beta-oxidation", label: "Thiolase\n(Thiolysis)", term: "r25" },

    // ---- 氨基酸分解 / 尿素循环步骤框 ----
    { id: "aminotransferase", type: "enzyme", pathway: "aa-catabolism", label: "Aminotransferase\n(Transamination)", term: "r26" },
    { id: "glutamate-dehydrogenase", type: "enzyme", pathway: "aa-catabolism", label: "GDH\n(Ox. deamination)", term: "r27" },
    { id: "cps1", type: "enzyme", pathway: "aa-catabolism", label: "CPS I\n(Carbamoylation)", term: "r28" },
    { id: "otc", type: "enzyme", pathway: "aa-catabolism", label: "OTC\n(Transcarbamoyl.)", term: "r29" },
    { id: "ass", type: "enzyme", pathway: "aa-catabolism", label: "ASS\n(Condensation)", term: "r30" },
    { id: "asl", type: "enzyme", pathway: "aa-catabolism", label: "ASL\n(Cleavage)", term: "r31" },
    { id: "arginase", type: "enzyme", pathway: "aa-catabolism", label: "Arginase\n(Hydrolysis)", term: "r32" },
    { id: "aspartate-aminotransferase", type: "enzyme", pathway: "aa-catabolism", label: "AST\n(Transamination)", term: "r33" }
  ],

  edges: [
    // ================= 糖酵解主通路 =================
    { id: "e1a", source: "glucose", target: "hexokinase", type: "substrate" },
    { id: "e1c", source: "hexokinase", target: "g6p", type: "product" },
    { id: "e2a", source: "g6p", target: "pgi", type: "substrate" },
    { id: "e2b", source: "pgi", target: "f6p", type: "product" },
    { id: "e3a", source: "f6p", target: "pfk1", type: "substrate" },
    { id: "e3c", source: "pfk1", target: "f16bp", type: "product" },
    { id: "e4a", source: "f16bp", target: "aldolase", type: "substrate" },
    { id: "e4b", source: "aldolase", target: "dhap", type: "product" },
    { id: "e4c", source: "aldolase", target: "g3p", type: "product" },
    { id: "e5a", source: "dhap", target: "tpi", type: "substrate" },
    { id: "e5b", source: "tpi", target: "g3p", type: "product" },
    { id: "e6a", source: "g3p", target: "gapdh", type: "substrate" },
    { id: "e6d", source: "gapdh", target: "bpg13", type: "product" },
    { id: "e7a", source: "bpg13", target: "pgk", type: "substrate" },
    { id: "e7c", source: "pgk", target: "pg3", type: "product" },
    { id: "e8a", source: "pg3", target: "pgm", type: "substrate" },
    { id: "e8b", source: "pgm", target: "pg2", type: "product" },
    { id: "e9a", source: "pg2", target: "enolase", type: "substrate" },
    { id: "e9b", source: "enolase", target: "pep", type: "product" },
    { id: "e10a", source: "pep", target: "pyruvate-kinase", type: "substrate" },
    { id: "e10c", source: "pyruvate-kinase", target: "pyruvate", type: "product" },
    { id: "e11a", source: "pyruvate", target: "pyruvate-dehydrogenase", type: "substrate" },
    { id: "e11d", source: "pyruvate-dehydrogenase", target: "acetyl-coa", type: "product" },

    // ================= 柠檬酸循环主通路 =================
    // 1 CS: Acetyl-CoA + OAA → Citrate
    { id: "t1a", source: "acetyl-coa", target: "citrate-synthase", type: "substrate" },
    { id: "t1b", source: "oxaloacetate", target: "citrate-synthase", type: "substrate" },
    { id: "t1c", source: "citrate-synthase", target: "citrate", type: "product" },
    // 2 Aconitase: Citrate ⇌ Isocitrate
    { id: "t2a", source: "citrate", target: "aconitase", type: "substrate" },
    { id: "t2b", source: "aconitase", target: "isocitrate", type: "product" },
    // 3 ICDH: Isocitrate → α-KG
    { id: "t3a", source: "isocitrate", target: "isocitrate-dehydrogenase", type: "substrate" },
    { id: "t3b", source: "isocitrate-dehydrogenase", target: "akg", type: "product" },
    // 4 α-KGDH: α-KG → Succinyl-CoA
    { id: "t4a", source: "akg", target: "akg-dehydrogenase", type: "substrate" },
    { id: "t4b", source: "akg-dehydrogenase", target: "succinyl-coa", type: "product" },
    // 5 SCS: Succinyl-CoA → Succinate
    { id: "t5a", source: "succinyl-coa", target: "succinyl-coa-synthetase", type: "substrate" },
    { id: "t5b", source: "succinyl-coa-synthetase", target: "succinate", type: "product" },
    // 6 SDH: Succinate → Fumarate
    { id: "t6a", source: "succinate", target: "succinate-dehydrogenase", type: "substrate" },
    { id: "t6b", source: "succinate-dehydrogenase", target: "fumarate", type: "product" },
    // 7 Fumarase: Fumarate → Malate
    { id: "t7a", source: "fumarate", target: "fumarase", type: "substrate" },
    { id: "t7b", source: "fumarase", target: "malate", type: "product" },
    // 8 MDH: Malate → OAA
    { id: "t8a", source: "malate", target: "malate-dehydrogenase", type: "substrate" },
    { id: "t8b", source: "malate-dehydrogenase", target: "oxaloacetate", type: "product" },

    // ================= 磷酸戊糖途径分支 =================
    { id: "ppp1", source: "g6p", target: "r5p", type: "branch", label: "PPP" },

    // ================= 别构调节（激活=绿箭头，抑制=红T形平头线） =================
    // --- 糖酵解 ---
    // PFK-1：ATP、柠檬酸抑制；AMP、ADP、F-2,6-BP 激活
    { id: "reg_atp_pfk1", source: "atp", target: "pfk1", type: "inhibits" },
    { id: "reg_cit_pfk1", source: "citrate", target: "pfk1", type: "inhibits" },
    { id: "reg_amp_pfk1", source: "amp", target: "pfk1", type: "activates" },
    { id: "reg_adp_pfk1", source: "adp", target: "pfk1", type: "activates" },
    { id: "reg_f26bp_pfk1", source: "f26bp", target: "pfk1", type: "activates" },
    // PK：ATP、乙酰辅酶A、长链脂肪酸抑制；F-1,6-BP 激活
    { id: "reg_atp_pk", source: "atp", target: "pyruvate-kinase", type: "inhibits" },
    { id: "reg_acoa_pk", source: "acetyl-coa", target: "pyruvate-kinase", type: "inhibits" },
    { id: "reg_lcfa_pk", source: "lcfa", target: "pyruvate-kinase", type: "inhibits" },
    { id: "reg_f16bp_pk", source: "f16bp", target: "pyruvate-kinase", type: "activates" },
    // HK：G6P 反馈抑制
    { id: "reg_g6p_hk", source: "g6p", target: "hexokinase", type: "inhibits" },

    // --- PDH 复合体（Ch16）---
    // 抑制：ATP、乙酰辅酶A、NADH、长链脂肪酸；激活：AMP、CoA、NAD+、Ca2+
    { id: "reg_atp_pdh", source: "atp", target: "pyruvate-dehydrogenase", type: "inhibits" },
    { id: "reg_acoa_pdh", source: "acetyl-coa", target: "pyruvate-dehydrogenase", type: "inhibits" },
    { id: "reg_nadh_pdh", source: "nadh", target: "pyruvate-dehydrogenase", type: "inhibits" },
    { id: "reg_lcfa_pdh", source: "lcfa", target: "pyruvate-dehydrogenase", type: "inhibits" },
    { id: "reg_amp_pdh", source: "amp", target: "pyruvate-dehydrogenase", type: "activates" },
    { id: "reg_coa_pdh", source: "coa", target: "pyruvate-dehydrogenase", type: "activates" },
    { id: "reg_nad_pdh", source: "nad", target: "pyruvate-dehydrogenase", type: "activates" },
    { id: "reg_ca2_pdh", source: "ca2", target: "pyruvate-dehydrogenase", type: "activates" },

    // --- 柠檬酸合酶（CS）---
    // 抑制：ATP、NADH、柠檬酸、琥珀酰辅酶A；激活：ADP、Ca2+
    { id: "reg_atp_cs", source: "atp", target: "citrate-synthase", type: "inhibits" },
    { id: "reg_nadh_cs", source: "nadh", target: "citrate-synthase", type: "inhibits" },
    { id: "reg_cit_cs", source: "citrate", target: "citrate-synthase", type: "inhibits" },
    { id: "reg_scoa_cs", source: "succinyl-coa", target: "citrate-synthase", type: "inhibits" },
    { id: "reg_adp_cs", source: "adp", target: "citrate-synthase", type: "activates" },
    { id: "reg_ca2_cs", source: "ca2", target: "citrate-synthase", type: "activates" },

    // --- 异柠檬酸脱氢酶（ICDH）---
    // 抑制：ATP、NADH；激活：ADP、Ca2+
    { id: "reg_atp_icdh", source: "atp", target: "isocitrate-dehydrogenase", type: "inhibits" },
    { id: "reg_nadh_icdh", source: "nadh", target: "isocitrate-dehydrogenase", type: "inhibits" },
    { id: "reg_adp_icdh", source: "adp", target: "isocitrate-dehydrogenase", type: "activates" },
    { id: "reg_ca2_icdh", source: "ca2", target: "isocitrate-dehydrogenase", type: "activates" },

    // --- α-酮戊二酸脱氢酶（α-KGDH）---
    // 抑制：ATP、NADH、琥珀酰辅酶A；激活：ADP、Ca2+
    { id: "reg_atp_akgdh", source: "atp", target: "akg-dehydrogenase", type: "inhibits" },
    { id: "reg_nadh_akgdh", source: "nadh", target: "akg-dehydrogenase", type: "inhibits" },
    { id: "reg_scoa_akgdh", source: "succinyl-coa", target: "akg-dehydrogenase", type: "inhibits" },
    { id: "reg_adp_akgdh", source: "adp", target: "akg-dehydrogenase", type: "activates" },
    { id: "reg_ca2_akgdh", source: "ca2", target: "akg-dehydrogenase", type: "activates" },

    // ================= β-氧化（Ch17） =================
    // 活化：Fatty acid → Acyl-CoA
    { id: "bx1a", source: "fatty-acid", target: "acyl-coa-synthetase", type: "substrate" },
    { id: "bx1b", source: "acyl-coa-synthetase", target: "fatty-acyl-coa", type: "product" },
    // 肉碱穿梭：Acyl-CoA(胞质) → Acyl-CoA(线粒体)
    { id: "bx2a", source: "fatty-acyl-coa", target: "cpt1", type: "substrate" },
    { id: "bx2b", source: "cpt1", target: "fatty-acyl-coa-mito", type: "product" },
    // 第1次脱氢：Acyl-CoA → Enoyl-CoA
    { id: "bx3a", source: "fatty-acyl-coa-mito", target: "acyl-coa-dehydrogenase", type: "substrate" },
    { id: "bx3b", source: "acyl-coa-dehydrogenase", target: "enoyl-coa", type: "product" },
    // 水合：Enoyl-CoA → Hydroxyacyl-CoA
    { id: "bx4a", source: "enoyl-coa", target: "enoyl-coa-hydratase", type: "substrate" },
    { id: "bx4b", source: "enoyl-coa-hydratase", target: "hydroxyacyl-coa", type: "product" },
    // 第2次脱氢：Hydroxyacyl-CoA → Ketoacyl-CoA
    { id: "bx5a", source: "hydroxyacyl-coa", target: "hydroxyacyl-coa-dehydrogenase", type: "substrate" },
    { id: "bx5b", source: "hydroxyacyl-coa-dehydrogenase", target: "ketoacyl-coa", type: "product" },
    // 硫解：Ketoacyl-CoA → Acetyl-CoA + Acyl-CoA(线粒体，缩短2碳)
    { id: "bx6a", source: "ketoacyl-coa", target: "thiolase", type: "substrate" },
    { id: "bx6b", source: "thiolase", target: "acetyl-coa", type: "product" },
    { id: "bx6c", source: "thiolase", target: "fatty-acyl-coa-mito", type: "product" },

    // --- β-氧化调节（Ch17）---
    // CPT1 被丙二酰辅酶A抑制（协调脂肪酸合成与分解）
    { id: "reg_malonyl_cpt1", source: "malonyl-coa", target: "cpt1", type: "inhibits" },

    // ================= 氨基酸分解 / 尿素循环（Ch18） =================
    // 转氨：氨基酸 + α-KG → α-酮酸 + Glu
    { id: "aa1a", source: "amino-acid", target: "aminotransferase", type: "substrate" },
    { id: "aa1b", source: "aminotransferase", target: "alpha-keto-acid", type: "product" },
    { id: "aa1c", source: "aminotransferase", target: "glu", type: "product" },
    // 谷氨酸脱氢酶：Glu → α-KG + NH4+
    { id: "aa2a", source: "glu", target: "glutamate-dehydrogenase", type: "substrate" },
    { id: "aa2b", source: "glutamate-dehydrogenase", target: "akg", type: "product" },
    { id: "aa2c", source: "glutamate-dehydrogenase", target: "nh4", type: "product" },
    // 尿素循环：NH4+ → 氨基甲酰磷酸 → 瓜氨酸 → 精氨酸琥珀酸 → 精氨酸 + 延胡索酸 → 尿素 + 鸟氨酸
    { id: "aa3a", source: "nh4", target: "cps1", type: "substrate" },
    { id: "aa3b", source: "cps1", target: "carbamoyl-phosphate", type: "product" },
    { id: "aa4a", source: "carbamoyl-phosphate", target: "otc", type: "substrate" },
    { id: "aa4b", source: "ornithine", target: "otc", type: "substrate" },
    { id: "aa4c", source: "otc", target: "citrulline", type: "product" },
    { id: "aa5a", source: "citrulline", target: "ass", type: "substrate" },
    { id: "aa5b", source: "asp", target: "ass", type: "substrate" },
    { id: "aa5c", source: "ass", target: "argininosuccinate", type: "product" },
    { id: "aa6a", source: "argininosuccinate", target: "asl", type: "substrate" },
    { id: "aa6b", source: "asl", target: "arg", type: "product" },
    { id: "aa6c", source: "asl", target: "fumarate", type: "product" },
    { id: "aa7a", source: "arg", target: "arginase", type: "substrate" },
    { id: "aa7b", source: "arginase", target: "urea", type: "product" },
    { id: "aa7c", source: "arginase", target: "ornithine", type: "product" },
    // 克雷布斯自行车 / 天冬氨酸转氨：OAA + Glu ⇌ Asp + α-KG（谷草转氨酶 AST）
    { id: "aa_oa_ast_a", source: "oxaloacetate", target: "aspartate-aminotransferase", type: "substrate" },
    { id: "aa_oa_ast_b", source: "glu", target: "aspartate-aminotransferase", type: "substrate" },
    { id: "aa_oa_ast_c", source: "aspartate-aminotransferase", target: "asp", type: "product" },
    { id: "aa_oa_ast_d", source: "aspartate-aminotransferase", target: "akg", type: "product" },

    // --- 氨基酸分解 / 尿素循环调节（Ch18）---
    // 谷氨酸脱氢酶：ADP/GDP 激活，ATP/GTP 抑制（低能量加速氨基酸氧化）
    { id: "reg_adp_gdh", source: "adp", target: "glutamate-dehydrogenase", type: "activates" },
    { id: "reg_atp_gdh", source: "atp", target: "glutamate-dehydrogenase", type: "inhibits" },
    // CPS I：N-乙酰谷氨酸正调节
    { id: "reg_nag_cps1", source: "nag", target: "cps1", type: "activates" },

    // ================= 氧化磷酸化（Ch19） =================
    // 呼吸链电子流：NADH → Complex I → Q → Complex III → Cyt c → Complex IV → O2 → H2O
    { id: "op1a", source: "nadh", target: "complex-i", type: "substrate" },
    { id: "op1b", source: "complex-i", target: "nad", type: "product" },
    { id: "op1c", source: "complex-i", target: "q", type: "product" },
    { id: "op2a", source: "fadh2", target: "q", type: "substrate" },
    { id: "op3a", source: "q", target: "complex-iii", type: "substrate" },
    { id: "op3b", source: "complex-iii", target: "cytc", type: "product" },
    { id: "op4a", source: "cytc", target: "complex-iv", type: "substrate" },
    { id: "op4b", source: "o2", target: "complex-iv", type: "substrate" },
    { id: "op4c", source: "complex-iv", target: "h2o", type: "product" },
    // ATP 合酶：质子梯度驱动 ADP + Pi → ATP
    { id: "op5a", source: "adp", target: "atp-synthase", type: "substrate" },
    { id: "op5b", source: "atp-synthase", target: "atp", type: "product" },

    // 把 NADH/FADH2 与前面的分解通路连接（代表性能量产出点）
    { id: "src_nadh_gapdh", source: "gapdh", target: "nadh", type: "product" },
    { id: "src_nadh_pdh", source: "pyruvate-dehydrogenase", target: "nadh", type: "product" },
    { id: "src_nadh_icdh", source: "isocitrate-dehydrogenase", target: "nadh", type: "product" },
    { id: "src_nadh_akgdh", source: "akg-dehydrogenase", target: "nadh", type: "product" },
    { id: "src_nadh_mdh", source: "malate-dehydrogenase", target: "nadh", type: "product" },
    { id: "src_nadh_hadh", source: "hydroxyacyl-coa-dehydrogenase", target: "nadh", type: "product" },
    { id: "src_fadh2_sdh", source: "succinate-dehydrogenase", target: "fadh2", type: "product" },

    // ================= 光合磷酸化（Ch19-II） =================
    // 光驱动电子流：H2O → PSII → 质体醌 → Cyt b6f → 质体蓝素 → PSI → 铁氧还蛋白 → FNR → NADPH
    { id: "pp1a", source: "light", target: "psii", type: "substrate" },
    { id: "pp1b", source: "h2o", target: "psii", type: "substrate" },
    { id: "pp1c", source: "psii", target: "o2", type: "product" },
    { id: "pp1d", source: "psii", target: "pq", type: "product" },
    { id: "pp2a", source: "pq", target: "cytb6f", type: "substrate" },
    { id: "pp2b", source: "cytb6f", target: "pc", type: "product" },
    { id: "pp3a", source: "pc", target: "psi", type: "substrate" },
    { id: "pp3b", source: "light", target: "psi", type: "substrate" },
    { id: "pp3c", source: "psi", target: "fd", type: "product" },
    { id: "pp4a", source: "fd", target: "fdnr", type: "substrate" },
    { id: "pp4b", source: "nadp", target: "fdnr", type: "substrate" },
    { id: "pp4c", source: "fdnr", target: "nadph", type: "product" },

    // ================= 糖异生（Ch20） =================
    // 绕过糖酵解3个不可逆步骤的旁路
    { id: "gn1a", source: "pyruvate", target: "pyruvate-carboxylase", type: "substrate" },
    { id: "gn1b", source: "pyruvate-carboxylase", target: "oxaloacetate", type: "product" },
    { id: "gn2a", source: "oxaloacetate", target: "pepck", type: "substrate" },
    { id: "gn2b", source: "pepck", target: "pep", type: "product" },
    { id: "gn3a", source: "f16bp", target: "fbpase1", type: "substrate" },
    { id: "gn3b", source: "fbpase1", target: "f6p", type: "product" },
    { id: "gn4a", source: "g6p", target: "glucose-6-phosphatase", type: "substrate" },
    { id: "gn4b", source: "glucose-6-phosphatase", target: "glucose", type: "product" },
    // --- 糖异生/糖酵解的反向调节 ---
    { id: "reg_acoa_pc", source: "acetyl-coa", target: "pyruvate-carboxylase", type: "activates" },
    { id: "reg_amp_fbpase1", source: "amp", target: "fbpase1", type: "inhibits" },
    { id: "reg_f26bp_fbpase1", source: "f26bp", target: "fbpase1", type: "inhibits" },

    // ================= 卡尔文循环（Ch20） =================
    { id: "cv1a", source: "co2", target: "rubisco", type: "substrate" },
    { id: "cv1b", source: "rubp", target: "rubisco", type: "substrate" },
    { id: "cv1c", source: "rubisco", target: "pg3", type: "product" },
    { id: "cv2a", source: "pg3", target: "calvin-reduction", type: "substrate" },
    { id: "cv2b", source: "calvin-reduction", target: "g3p", type: "product" },
    { id: "cv3a", source: "g3p", target: "calvin-regeneration", type: "substrate" },
    { id: "cv3b", source: "calvin-regeneration", target: "rubp", type: "product" },

    // ================= 糖异生视角：共享步骤的反向边（仅糖异生视图显示） =================
    // PGI 反向：F6P → G6P
    { id: "gnrev_pgi_a", source: "f6p", target: "pgi", type: "substrate", view: "gluconeo" },
    { id: "gnrev_pgi_b", source: "pgi", target: "g6p", type: "product", view: "gluconeo" },
    // 醛缩酶反向：DHAP + G3P → F1,6BP
    { id: "gnrev_ald_a", source: "dhap", target: "aldolase", type: "substrate", view: "gluconeo" },
    { id: "gnrev_ald_b", source: "g3p", target: "aldolase", type: "substrate", view: "gluconeo" },
    { id: "gnrev_ald_c", source: "aldolase", target: "f16bp", type: "product", view: "gluconeo" },
    // TPI 反向：G3P → DHAP
    { id: "gnrev_tpi_a", source: "g3p", target: "tpi", type: "substrate", view: "gluconeo" },
    { id: "gnrev_tpi_b", source: "tpi", target: "dhap", type: "product", view: "gluconeo" },
    // GAPDH 反向：1,3BPG → G3P
    { id: "gnrev_gapdh_a", source: "bpg13", target: "gapdh", type: "substrate", view: "gluconeo" },
    { id: "gnrev_gapdh_b", source: "gapdh", target: "g3p", type: "product", view: "gluconeo" },
    // PGK 反向：3PG → 1,3BPG
    { id: "gnrev_pgk_a", source: "pg3", target: "pgk", type: "substrate", view: "gluconeo" },
    { id: "gnrev_pgk_b", source: "pgk", target: "bpg13", type: "product", view: "gluconeo" },
    // PGM 反向：2PG → 3PG
    { id: "gnrev_pgm_a", source: "pg2", target: "pgm", type: "substrate", view: "gluconeo" },
    { id: "gnrev_pgm_b", source: "pgm", target: "pg3", type: "product", view: "gluconeo" },
    // 烯醇化酶反向：PEP → 2PG
    { id: "gnrev_eno_a", source: "pep", target: "enolase", type: "substrate", view: "gluconeo" },
    { id: "gnrev_eno_b", source: "enolase", target: "pg2", type: "product", view: "gluconeo" },

    // ================= 脂质合成（Ch21） =================
    // 脂肪酸合成：acetyl-CoA → malonyl-CoA → FAS → palmitate
    { id: "fa1a", source: "acetyl-coa", target: "acetyl-coa-carboxylase", type: "substrate" },
    { id: "fa1b", source: "acetyl-coa-carboxylase", target: "malonyl-coa", type: "product" },
    { id: "fa2a", source: "malonyl-coa", target: "fas", type: "substrate" },
    { id: "fa2b", source: "acetyl-coa", target: "fas", type: "substrate" },
    { id: "fa2c", source: "fas", target: "palmitate", type: "product" },
    // 胆固醇合成：acetyl-CoA → HMG-CoA → mevalonate → cholesterol
    { id: "ch1a", source: "acetyl-coa", target: "hmg-coa-synthase", type: "substrate" },
    { id: "ch1b", source: "hmg-coa-synthase", target: "hmg-coa", type: "product" },
    { id: "ch2a", source: "hmg-coa", target: "hmg-coa-reductase", type: "substrate" },
    { id: "ch2b", source: "hmg-coa-reductase", target: "mevalonate", type: "product" },
    { id: "ch3", source: "mevalonate", target: "cholesterol", type: "branch", label: "Squalene → cholesterol" },
    // --- 脂质合成调节 ---
    { id: "reg_cit_acc", source: "citrate", target: "acetyl-coa-carboxylase", type: "activates" },
    { id: "reg_palmcoa_acc", source: "palmitoyl-coa", target: "acetyl-coa-carboxylase", type: "inhibits" },

    // ================= 氮同化 / 核苷酸合成（Ch22） =================
    // 氮同化：N2 → NH4+ → Gln → Glu
    { id: "nt1a", source: "n2", target: "nitrogenase", type: "substrate" },
    { id: "nt1b", source: "nitrogenase", target: "nh4", type: "product" },
    { id: "nt2a", source: "nh4", target: "glutamine-synthetase", type: "substrate" },
    { id: "nt2b", source: "glu", target: "glutamine-synthetase", type: "substrate" },
    { id: "nt2c", source: "glutamine-synthetase", target: "gln", type: "product" },
    { id: "nt3a", source: "gln", target: "glutamate-synthase", type: "substrate" },
    { id: "nt3b", source: "akg", target: "glutamate-synthase", type: "substrate" },
    { id: "nt3c", source: "glutamate-synthase", target: "glu", type: "product" },
    // 核苷酸合成：PRPP → 嘌呤 → IMP → AMP/GMP；嘧啶 → UMP → CTP；NDP → dNDP
    { id: "nc1", source: "r5p", target: "prpp", type: "branch", label: "PRPP synthetase" },
    { id: "nc2a", source: "prpp", target: "purine-synthesis", type: "substrate" },
    { id: "nc2b", source: "purine-synthesis", target: "imp", type: "product" },
    { id: "nc2c", source: "imp", target: "amp", type: "branch", label: "AMP synthesis" },
    { id: "nc2d", source: "imp", target: "gmp", type: "branch", label: "GMP synthesis" },
    { id: "nc3a", source: "carbamoyl-phosphate", target: "pyrimidine-synthesis", type: "substrate" },
    { id: "nc3b", source: "pyrimidine-synthesis", target: "ump", type: "product" },
    { id: "nc3c", source: "ump", target: "ctp", type: "branch", label: "CTP synthesis" },
    { id: "nc4a", source: "ump", target: "ribonucleotide-reductase", type: "substrate" },
    { id: "nc4b", source: "ribonucleotide-reductase", target: "dndp", type: "product" },
    // --- 反馈调节 ---
    { id: "reg_amp_purine", source: "amp", target: "purine-synthesis", type: "inhibits" },
    { id: "reg_gmp_purine", source: "gmp", target: "purine-synthesis", type: "inhibits" },
    { id: "reg_ctp_pyrimidine", source: "ctp", target: "pyrimidine-synthesis", type: "inhibits" },

    // ================= 激素调节（Ch23） =================
    // 胰岛素：促进糖酵解和脂肪酸合成
    { id: "reg_insulin_pfk1", source: "insulin", target: "pfk1", type: "activates" },
    { id: "reg_insulin_acc", source: "insulin", target: "acetyl-coa-carboxylase", type: "activates" },
    // 胰高血糖素：抑制糖酵解、促进糖异生
    { id: "reg_glucagon_pfk1", source: "glucagon", target: "pfk1", type: "inhibits" },
    { id: "reg_glucagon_fbpase1", source: "glucagon", target: "fbpase1", type: "activates" },
    // 肾上腺素：促进糖异生（肝）
    { id: "reg_epi_fbpase1", source: "epinephrine", target: "fbpase1", type: "activates" },
    // AMPK：AMP激活，抑制脂肪酸合成
    { id: "reg_amp_ampk", source: "amp", target: "ampk", type: "activates" },
    { id: "reg_ampk_acc", source: "ampk", target: "acetyl-coa-carboxylase", type: "inhibits" },
    { id: "reg_adiponectin_ampk", source: "adiponectin", target: "ampk", type: "activates" }
  ]
};
