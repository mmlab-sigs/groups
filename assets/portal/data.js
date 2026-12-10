/* ==========================================================================
   mmlab@SIGS Portal — Structured Academic Content
   Single source of truth for Groups, News, Highlights, Faculty, People & Alumni.
   ========================================================================== */

window.MMLAB_PORTAL = {
  groups: [
    {
      id: "seea",
      index: "01",
      theme: "indigo",
      href: "./self-evolving-embodied-agents-group/",
      shortTag: { en: "SEEA", zh: "SEEA 小组" },
      name: {
        en: "Self-Evolving Embodied Agents",
        zh: "自进化具身智能体小组",
      },
      summary: {
        en: "Building autonomous physical agents that continuously perceive, remember, and adapt in open dynamic worlds through world models, 4D perception, and test-time continual learning.",
        zh: "聚焦世界模型、多模态 4D 感知、长程具身记忆与测试时持续适应，探索能在开放动态物理世界中自主演化的智能体系统。",
      },
      pillars: {
        en: [
          "Embodied World Models & 4D Scene Perception",
          "Long-Horizon Robotic Memory & Manipulation",
          "Test-Time & Continual Adaptation under Shift",
        ],
        zh: [
          "具身世界模型与多模态 4D 场景感知",
          "长时域机器人记忆与连续操控策略",
          "分布偏移下的测试时与持续自适应",
        ],
      },
      leads: {
        en: "Prof. Zhi Wang · Dr. Jingyan Jiang",
        zh: "王智 副教授 · 姜婧妍 研究员",
      },
      venues: "CVPR · ECCV · NeurIPS · ICCV · AAAI",
    },
    {
      id: "edle",
      index: "02",
      theme: "teal",
      href: "./efficient-deep-learning-and-embodiment-group/",
      shortTag: { en: "EDLE", zh: "EDLE 小组" },
      name: {
        en: "Efficient Deep Learning & Embodiment",
        zh: "高效深度学习与具身智能小组",
      },
      summary: {
        en: "Bridging foundation-scale models and real-time physical deployment via efficient Vision-Language-Action policies, diffusion acceleration, pruning, and edge quantization.",
        zh: "围绕高效视觉-语言-动作模型、扩散策略加速、模型剪枝与量化，打通前沿大模型到机器人与资源受限端侧平台的实时部署链路。",
      },
      pillars: {
        en: [
          "Real-Time & Adaptive Vision-Language-Action",
          "Speculative & Sparse Diffusion Policy Control",
          "Model Pruning, Quantization & Edge Systems",
        ],
        zh: [
          "实时与阶段自适应 VLA 决策架构",
          "稀疏与推测解码扩散策略加速",
          "大模型剪枝、量化与边缘高效推理",
        ],
      },
      leads: {
        en: "Prof. Zhi Wang · Dr. Yuan Meng",
        zh: "王智 副教授 · 孟媛 老师",
      },
      venues: "AAAI · NeurIPS · ICML · ICLR · TPAMI",
    },
    {
      id: "agentic",
      index: "03",
      theme: "plum",
      href: "./agentic-and-embodied-large-model-training-group/",
      shortTag: { en: "Agentic", zh: "Agentic 小组" },
      name: {
        en: "Agentic & Embodied Large Model Training",
        zh: "智能体与具身大模型训练小组",
      },
      summary: {
        en: "Turning foundation-model knowledge into open-world decisions and actions through tool/GUI agents, reinforcement learning for VLA, and cross-datacenter distributed training.",
        zh: "聚焦工具与 GUI 智能体、具身大模型强化学习以及跨集群分布式训练，将大规模预训练知识转化为开放世界中的可靠决策与执行。",
      },
      pillars: {
        en: [
          "Tool-Use, GUI & Multi-Agent Collaboration",
          "Spatial Reasoning & RL for Embodied Policies",
          "Communication-Efficient Distributed Training",
        ],
        zh: [
          "工具调用、GUI 与多智能体协同决策",
          "具身空间推理与无演示强化学习",
          "跨广域网与通信受限分布式大模型训练",
        ],
      },
      leads: {
        en: "Prof. Zhi Wang",
        zh: "王智 副教授",
      },
      venues: "NeurIPS · CVPR · IEEE JSAC · SIGCOMM",
    },
  ],

  spotlightCards: [
    {
      num: "01",
      label: { en: "2026–2027 Highlights", zh: "2026–2027 顶会成果" },
      title: {
        en: "Embodied AI Across AAAI, NeurIPS, ECCV & CVPR",
        zh: "具身智能与世界模型连续入选国际顶会",
      },
      body: {
        en: "Flagship papers spanning real-time VLA foresight (WM4VLA), 4D robotic memory (RoboStream), open-world robot data (IGen), adaptive VLA compute (ElegantVLA), and spatial benchmarks (GeoMind).",
        zh: "近期在实时 VLA 预判（WM4VLA）、4D 机器人记忆（RoboStream）、开放世界数据生成（IGen）、自适应 VLA（ElegantVLA）与空间基准（GeoMind）连续发表代表工作。",
      },
      linkLabel: { en: "Selected Papers", zh: "浏览代表论文" },
      href: "#research",
    },
    {
      num: "02",
      label: { en: "Lab Distinctions", zh: "代表性学术荣誉" },
      title: {
        en: "National Science & Best Paper Awards",
        zh: "国家自然科学二等奖与顶会最佳论文",
      },
      body: {
        en: "Honored with the National Natural Science Award (2nd Prize), MOE Natural Science Award (1st Prize), IEEE TMM & ACM MM Best Paper Awards, and 1st Place at CVPR V3Det Challenge.",
        zh: "先后获国家自然科学二等奖、教育部自然科学一等奖、IEEE TMM 与 ACM MM 最佳论文奖，以及 CVPR V3Det 国际挑战赛冠军。",
      },
      linkLabel: { en: "Full Honors", zh: "查看完整荣誉" },
      href: "./zwang/awards.html",
    },
  ],

  news: [
    {
      date: "11/2026",
      en: "Released <strong>Mind2Act World</strong> — an open-source diagnostic benchmark for embodied mind, physical action, and mind-action composition (30 bimanual tasks, 180 configs).",
      zh: "开源发布具身操作诊断基准 <strong>Mind2Act World</strong>，涵盖 5 大领域 30 项双臂任务与 180 种评测配置。",
      href: "https://mind2act-world.com/",
    },
    {
      date: "11/2026",
      en: "Two papers — <strong>WM4VLA</strong> and <strong>Rethinking Calibration for VLM Pruning</strong> — accepted to <strong>AAAI 2027</strong>.",
      zh: "两篇论文 <strong>WM4VLA</strong> 与 <strong>Rethinking Calibration for VLM Pruning</strong> 被 <strong>AAAI 2027</strong> 录用。",
      href: "./efficient-deep-learning-and-embodiment-group/",
    },
    {
      date: "09/2026",
      en: "<strong>ElegantVLA</strong>, <strong>GeoMind</strong>, <strong>EIHMR</strong>, and two TTA/Agent studies accepted to <strong>NeurIPS 2026</strong>.",
      zh: "<strong>ElegantVLA</strong>、<strong>GeoMind</strong>、<strong>EIHMR</strong> 及测试时自适应与智能体 DSL 论文入选 <strong>NeurIPS 2026</strong>。",
      href: "#research",
    },
    {
      date: "07/2026",
      en: "<strong>RoboStream</strong> accepted to <strong>ECCV 2026</strong>; <strong>CurvSpec</strong> accepted to <strong>ACM MM 2026</strong>.",
      zh: "<strong>RoboStream</strong> 入选 <strong>ECCV 2026</strong>；<strong>CurvSpec</strong> 入选 <strong>ACM MM 2026</strong>。",
      href: "https://robostream123.github.io/",
    },
    {
      date: "05/2026",
      en: "<strong>Sparse ActionGen</strong> accepted to <strong>ICML 2026</strong>; <strong>VERL</strong> accepted to <strong>Findings of ACL 2026</strong>.",
      zh: "<strong>Sparse ActionGen</strong> 入选 <strong>ICML 2026</strong>；<strong>VERL</strong> 入选 <strong>Findings of ACL 2026</strong>。",
      href: "./efficient-deep-learning-and-embodiment-group/",
    },
  ],

  publications: [
    {
      id: "mind2act-world",
      group: "seea",
      groupShort: "SEEA",
      venue: "Benchmark 2026",
      title: "Mind2Act World: A Diagnostic Benchmark for Embodied Mind, Physical Action, and Mind-Action Composition in Robotic Manipulation",
      authors: "Yuzhi Huang, Jie Wu, Fanding Huang, Junchao Lin, Weichen Zhang, Ziyi Xiong, ..., Jingyan Jiang, Zhi Wang",
      summary: {
        en: "Diagnostic bimanual benchmark spanning 30 tasks, 5 domains, and 180 configurations that disentangles cognitive reasoning (Mind), physical execution (Act), and closed-loop composition.",
        zh: "覆盖 5 大真实领域 30 项双臂任务与 180 种配置的具身诊断基准，系统解耦认知推理（Mind）、物理执行（Act）与闭环组合能力。",
      },
      links: [
        { label: "Project", href: "https://mind2act-world.com/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2611.26444" },
        { label: "GitHub", href: "https://github.com/Mind2Act-Benchmark/Mind2Act_World" },
      ],
    },
    {
      id: "wm4vla",
      group: "edle",
      groupShort: "EDLE",
      venue: "AAAI 2027",
      title: "WM4VLA: Real-Time VLAs with World Model Foresight",
      authors: "Kangye Ji, Lei Bai, Huanan Liu, Ye Li, Hanyun Cui, Liuyang Song, Chenglei Wu, Hongbo Zhang, Yuan Meng, Zhi Wang",
      summary: {
        en: "Uses a world model to foresee robot observations at action-execution time, resolving latency stalls and asynchronous misalignment in real-time VLA control.",
        zh: "利用世界模型预判动作执行时刻的机器人观测，消除实时 VLA 推理中的停顿与异步错位。",
      },
      links: [
        { label: "EDLE Group", href: "./efficient-deep-learning-and-embodiment-group/" },
      ],
    },
    {
      id: "robostream",
      group: "seea",
      groupShort: "SEEA",
      venue: "ECCV 2026",
      title: "RoboStream: Weaving Spatio-Temporal Reasoning with Memory in Vision-Language Models for Robotics",
      authors: "Yuzhi Huang*, Jie Wu*, Weijue Bu*, Ziyi Xiong, Gaoyang Jiang, Ye Li, Kangye Ji, Shuzhao Xie, ..., Jingyan Jiang†, Zhi Wang†",
      summary: {
        en: "Introduces spatio-temporal fused tokens and a 4D causal memory graph enabling training-free persistent tracking and long-horizon robotic manipulation.",
        zh: "引入时空融合 Token 与 4D 因果记忆图，实现无需重训的持久目标追踪与长时域操作推理。",
      },
      links: [
        { label: "Project", href: "https://robostream123.github.io/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2603.12939" },
        { label: "Code", href: "https://github.com/yu2hi13/RoboStream" },
      ],
    },
    {
      id: "igen",
      group: "seea",
      groupShort: "SEEA · Agentic",
      venue: "CVPR 2026",
      title: "IGen: Scalable Data Generation for Robot Learning from Open-World Images",
      authors: "Chenghao Gu*, Haolan Kang*, Junchao Lin*, Jinghe Wang, Duo Wu, Shuzhao Xie, Fanding Huang, Junchen Ge, ..., Zhi Wang",
      summary: {
        en: "Automatically synthesizes structured 3D scenes, photorealistic observations, and executable robot trajectories from open-world images without manual teleoperation.",
        zh: "直接从开放世界图像自动合成结构化 3D 场景与可执行机器人轨迹，无需人工遥操作采集。",
      },
      links: [
        { label: "Project", href: "https://chenghaogu.github.io/IGen/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2512.01773" },
        { label: "Code", href: "https://github.com/ChenghaoGu/IGen_Robot" },
      ],
    },
    {
      id: "elegantvla",
      group: "edle",
      groupShort: "EDLE",
      venue: "NeurIPS 2026",
      title: "ElegantVLA: Learning When to Think for Efficient Vision-Language-Action Models",
      authors: "Ye Li, Huanan Liu, Kangye Ji, Yuan Meng, Jiajun Fan, Yuansong Wang, Shiyu Qin, Chenglei Wu, Shu-Tao Xia, Zhi Wang",
      summary: {
        en: "Phase-adaptive reinforcement-learning scheduler dynamically adjusts compute across vision encoder, LLM layers, and action head throughout manipulation.",
        zh: "提出阶段自适应强化学习调度器，在操作不同阶段动态分配视觉编码器、大模型与动作头算力。",
      },
      links: [
        { label: "EDLE Group", href: "./efficient-deep-learning-and-embodiment-group/" },
      ],
    },
    {
      id: "geomind",
      group: "agentic",
      groupShort: "Agentic",
      venue: "NeurIPS 2026",
      title: "GeoMind: A Benchmark for Spatial Understanding in Robotic Manipulation",
      authors: "Jinghe Wang*, Xinrui Cao*, Duo Wu*, Chenghao Gu, Yong Zhong, Linjia Kang, Tianyi Xiong, Zhi Wang",
      summary: {
        en: "Systematic benchmark of 54 tabletop task variants probing spatial reasoning and spatial memory as objects move, swap, and compose under constraints.",
        zh: "构建 54 类桌面操作任务变体，系统评估具身模型在动态场景中的空间推理与空间记忆能力。",
      },
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2611.12175" },
        { label: "Agentic Group", href: "./agentic-and-embodied-large-model-training-group/publications/" },
      ],
    },
    {
      id: "eihmr",
      group: "seea",
      groupShort: "SEEA",
      venue: "NeurIPS 2026",
      title: "EIHMR: Collaborative Human-Camera Estimation for Global Human Mesh Recovery",
      authors: "mmlab@SIGS SEEA Group",
      summary: {
        en: "Couples fixed-view local motion optimization with motion-aware SLAM to recover globally coherent 3D human motion and camera trajectories from monocular video.",
        zh: "协同固定视角局部运动优化与运动感知 SLAM，精准重建移动单目视频中的全局人体姿态与相机轨迹。",
      },
      links: [
        { label: "SEEA Pubs", href: "./self-evolving-embodied-agents-group/publications.html" },
      ],
    },
    {
      id: "deco-sgd",
      group: "agentic",
      groupShort: "Agentic",
      venue: "IEEE JSAC 2026",
      title: "DeCo-SGD: Taming Latency and Bandwidth for Communication-Constrained Training",
      authors: "Rongwei Lu, Duo Wu, ..., Zhi Wang",
      summary: {
        en: "Theoretical framework and adaptive communication algorithm scaling large-model training across geo-distributed clusters over wide-area networks.",
        zh: "面向跨地域广域网算力集群，提出理论完备的通信受限自适应分布式大模型训练框架。",
      },
      links: [
        { label: "Agentic Group", href: "./agentic-and-embodied-large-model-training-group/publications/" },
      ],
    },
    {
      id: "sag",
      group: "edle",
      groupShort: "EDLE",
      venue: "ICML 2026",
      title: "Sparse ActionGen: Accelerating Diffusion Policy with Real-Time Pruning",
      authors: "Kangye Ji, Jianbo Zhou, Yuan Meng, Ye Li, Hanyun Cui, Zhi Wang",
      summary: {
        en: "Real-time pruning strategy accelerating diffusion-based robotic action generation while preserving manipulation fidelity.",
        zh: "面向具身扩散策略的实时剪枝加速方法，在保持操作精度的同时显著降低控制延迟。",
      },
      links: [
        { label: "EDLE Group", href: "./efficient-deep-learning-and-embodiment-group/" },
      ],
    },
    {
      id: "seekvln",
      group: "agentic",
      groupShort: "Agentic",
      venue: "Preprint 2026",
      title: "SeekVLN: Evidence Seeking for Progress Grounding in Vision-Language Navigation",
      authors: "Zhimin Wang, Meiyuan Zhu, Duo Wu, Linjia Kang, ..., Jingyan Jiang, Yaowei Wang, Zhi Wang",
      summary: {
        en: "Overcomes progress myopia in vision-language navigation by actively seeking visual evidence before committing to physical movement.",
        zh: "通过主动视觉证据探索校准导航进度认知，解决视觉语言导航短视问题并完成实机部署。",
      },
      links: [
        { label: "Project", href: "https://zhiminwangss.github.io/seekvln-project/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2609.37353" },
      ],
    },
    {
      id: "chainvla",
      group: "seea",
      groupShort: "SEEA",
      venue: "Preprint 2026",
      title: "ChainVLA: Chaining Vision-Language-Action Queries through a Unified Execution State",
      authors: "Yuzhi Huang*, Weijue Bu*, Ziyi Xiong, Jie Wu, Fanding Huang, Jingyan Jiang†, Zhi Wang†",
      summary: {
        en: "A 1.2B VLA policy carrying sparse event memory and unfinished motion tails across queries for coherent long-horizon manipulation.",
        zh: "1.2B 视觉-语言-动作策略，跨查询持续传递稀疏事件记忆与未完成运动尾段以支撑长程操控。",
      },
      links: [
        { label: "Researcher Page", href: "./jyjiang/" },
      ],
    },
  ],

  faculty: [
    {
      id: "zwang",
      nameEn: "Zhi Wang",
      nameZh: "王智",
      role: {
        en: "Associate Professor · Principal Investigator",
        zh: "副教授 · 课题组负责人",
      },
      affiliation: {
        en: "Associate Dean, Institute of Data & Information, Tsinghua SIGS",
        zh: "清华大学深圳国际研究生院 · 清华-赛威联合创新实验室主任",
      },
      bio: {
        en: "Ph.D. (2014) & B.E. (2008), Tsinghua University. National Young Top Talent; recipient of the National Natural Science Award (2nd Prize), MOE Natural Science Award (1st Prize), IEEE TMM Best Paper Award, and ACM Multimedia Best Paper Award.",
        zh: "清华大学工学博士（2014），国家级青年人才。研究覆盖自主多媒体智能、分布式机器学习与工业具身大模型，获国家自然科学二等奖、教育部自然科学一等奖、ACM MM 与 IEEE TMM 最佳论文奖。",
      },
      photo: "./self-evolving-embodied-agents-group/assets/images/optimized/team/zhi_wang.jpg.webp",
      photoPos: "65% 24%",
      email: "wangzhi@sz.tsinghua.edu.cn",
      links: [
        { label: { en: "Homepage", zh: "个人主页" }, hrefEn: "./zwang/", hrefZh: "./zwang/index-zh.html" },
        { label: { en: "Scholar", zh: "Scholar" }, hrefEn: "https://scholar.google.com/citations?user=PK8BtpwAAAAJ&hl=en", hrefZh: "https://scholar.google.com/citations?user=PK8BtpwAAAAJ&hl=en", external: true },
      ],
    },
    {
      id: "jyjiang",
      nameEn: "Jingyan Jiang",
      nameZh: "姜婧妍",
      role: {
        en: "Researcher · SEEA Group",
        zh: "研究员 · 自进化具身智能体小组",
      },
      affiliation: {
        en: "Test-Time Adaptation & Multimodal Embodied Agents",
        zh: "研究方向：测试时与持续适应、多模态与具身智能体",
      },
      bio: {
        en: "Former postdoctoral researcher at Tsinghua SIGS with Profs. Zhi Wang and Shu-Tao Xia; Ph.D. in CS from Jilin University. 50+ publications (1.3k+ citations) across CVPR, ECCV, NeurIPS, AAAI, ACM MM, ACL, and IEEE RTSS.",
        zh: "清华大学深圳国际研究生院博士后出站，吉林大学计算机博士。长期研究动态开放环境下的可靠自适应、长期记忆与时空推理，在 CVPR、ECCV、NeurIPS、AAAI、ACM MM、ACL 等发表论文 50 余篇。",
      },
      photo: "./assets/portal/jingyan-jiang.webp",
      photoPos: "55% 20%",
      email: "jiangjingyanjlu@gmail.com",
      links: [
        { label: { en: "Homepage", zh: "个人主页" }, hrefEn: "./jyjiang/", hrefZh: "./jyjiang/zh/" },
      ],
    },
    {
      id: "ymeng",
      nameEn: "Yuan Meng",
      nameZh: "孟媛",
      role: {
        en: "Faculty · EDLE Group",
        zh: "教师 · 高效深度学习与具身智能小组",
      },
      affiliation: {
        en: "Model Compression, Quantization & Efficient Embodied AI",
        zh: "研究方向：模型压缩、量化剪枝与高效具身智能系统",
      },
      bio: {
        en: "Co-leads the Efficient Deep Learning and Embodiment Group with Prof. Zhi Wang, advancing model compression, sparse inference, real-time VLAs, and diffusion policy acceleration at AAAI, NeurIPS, ICML, ICLR, and IEEE TPAMI.",
        zh: "与王智副教授共同指导高效深度学习与具身智能小组，重点推进模型压缩、稀疏推理、高效 VLA 与扩散策略加速，成果发表于 AAAI、NeurIPS、ICML、ICLR 与 IEEE TPAMI。",
      },
      photo: "./assets/portal/yuan-meng.webp",
      photoPos: "55% 18%",
      monogram: "YM",
      email: "yuanmeng@tsinghua.edu.cn",
      links: [
        { label: { en: "Homepage", zh: "个人主页" }, hrefEn: "https://mengyuan404.github.io/", hrefZh: "https://mengyuan404.github.io/", external: true },
      ],
    },
  ],

  students: {
    phd: [
      { en: "Siqi Chen", zh: "陈思琪", year: "2023", group: "seea" },
      { en: "Shuzhao Xie", zh: "解书照", year: "2023", group: "seea", url: "https://shuzhaoxie.github.io/" },
      { en: "Weichen Zhang", zh: "张唯琛", year: "2023", group: "seea" },
      { en: "Ye Li", zh: "李也", year: "2023", group: "edle", url: "https://childtang.github.io/" },
      { en: "Duo Wu", zh: "吴铎", year: "2024", group: "agentic", url: "https://duowuyms.github.io/" },
      { en: "Rongwei Lu", zh: "路荣伟", year: "2024", group: "agentic", url: "https://rongweilu.cc/" },
      { en: "Kangye Ji", zh: "季康烨", year: "2025", group: "edle", url: "https://ky-ji.github.io/" },
      { en: "Bowen Li", zh: "李博文", year: "2025", group: "agentic" },
      { en: "Zhimin Wang", zh: "王智民", year: "2025", group: "agentic", url: "https://zhiminwangss.github.io/" },
      { en: "Xiao Fan", zh: "范潇", year: "2026", group: "seea", url: "https://xiaofan.ac.cn" },
      { en: "Yuzhi Huang", zh: "黄誉之", year: "2026", group: "seea", url: "https://yu2hi13.github.io/" },
    ],
    masters: [
      { en: "Shijia Ge", zh: "葛士嘉", year: "2023", group: "seea" },
      { en: "Qinting Jiang", zh: "蒋沁廷", year: "2023", group: "seea" },
      { en: "Xiaojie Li", zh: "李孝杰", year: "2023", group: "seea" },
      { en: "Jiajun Song", zh: "宋佳俊", year: "2023", group: "agentic" },
      { en: "Le Sun", zh: "孙乐", year: "2023", group: "agentic" },
      { en: "Chenghao Gu", zh: "顾程皓", year: "2024", group: "seea" },
      { en: "Fanding Huang", zh: "黄凡丁", year: "2024", group: "seea" },
      { en: "Letian Li", zh: "李乐天", year: "2024", group: "seea" },
      { en: "Jiacheng Jiang", zh: "姜佳成", year: "2024", group: "edle" },
      { en: "Yijun Liu", zh: "刘怡君", year: "2024", group: "edle" },
      { en: "Haotian Dong", zh: "董昊天", year: "2024", group: "agentic", url: "https://scholar.google.com/citations?user=uZcizG0AAAAJ&hl=en" },
      { en: "Jiajun Luo", zh: "罗嘉俊", year: "2024", group: "agentic", url: "https://cobalt-27.github.io/" },
      { en: "Jinghe Wang", zh: "王瀞禾", year: "2024", group: "agentic" },
      { en: "Xinwan Wen", zh: "文欣婉", year: "2024", group: "agentic" },
      { en: "Yanning Zhang", zh: "张晏宁", year: "2024", group: "agentic" },
      { en: "Yutong Jiang", zh: "江雨桐", year: "2024", group: "agentic" },
      { en: "Xiao Chen", zh: "陈骁", year: "2025", group: "seea", url: "https://cevaaa.github.io/ceva/" },
      { en: "Junchen Ge", zh: "葛俊辰", year: "2025", group: "seea" },
      { en: "Hanglei Jin", zh: "金航磊", year: "2025", group: "seea" },
      { en: "Fengnian Yang", zh: "杨丰年", year: "2025", group: "seea" },
      { en: "Zhengqi Zhang", zh: "张正奇", year: "2025", group: "seea" },
      { en: "Yutian Shen", zh: "申雨田", year: "2025", group: "edle" },
      { en: "Bingkun Zhu", zh: "朱炳坤", year: "2025", group: "agentic" },
      { en: "Chunyang Li", zh: "李春阳", year: "2025", group: "agentic" },
      { en: "Linjia Kang", zh: "康林佳", year: "2025", group: "agentic", url: "https://xiaogou1234.github.io/" },
      { en: "Tianyi Xiong", zh: "熊天毅", year: "2025", group: "agentic" },
      { en: "Xinrui Cao", zh: "曹歆蕤", year: "2025", group: "agentic" },
      { en: "Vahagn Ghazaryan", zh: "", year: "2025", group: "agentic" },
      { en: "Jiazhen Huang", zh: "黄嘉桢", year: "2026", group: "seea" },
      { en: "Hanyun Cui", zh: "崔瀚匀", year: "2026", group: "edle" },
      { en: "Huanan Liu", zh: "刘华南", year: "2026", group: "edle" },
    ],
  },

  /* ========================================================================
     LAB MOMENTS PHOTO WALL — Add more 16:9 / 4:3 group photos here anytime!
     ======================================================================== */
  labMoments: [
    {
      index: "01",
      src: "./assets/portal/lab-gathering-1600.webp",
      fullSrc: "./assets/portal/lab-gathering.webp",
      srcset: "./assets/portal/lab-gathering-1600.webp 1600w, ./assets/portal/lab-gathering.webp 3200w",
      sizes: "(max-width: 1280px) 100vw, 1240px",
      fallback: "./assets/portal/lab-gathering.jpg",
      lqip: "data:image/webp;base64,UklGRjIBAABXRUJQVlA4ICYBAACwBgCdASokABQAPt1oq1CopiOiqrgIARAbiUATpnfRx8cBKge9VDy/rNA4Zg46nWdOJE8iFr8WKWzfU8Z4AAD947CS2/IibiE/+fysWAAHV4RRjKcUle8fNonx5Gx2ZTXUGJ21GU6h/7xkE/klbkqnnatOkc4NlrCMS1SC5IXAy8x3WwTXmU7PV5Dl2/La7xNJXOAl4qVHLCLZ8rjfUPFWqDPXRZn6pbc4zReYSKOVkds6xF/xRkj65TEofEquJyXAzzDLt3tLxLedKYBN0ZYy/TRMwJIIpyhdWk+T8up+mPU4Gz7uxtopGKPHHYI3Reww2NUKMSKmLiUoOgAjDH1Zh1ivURklb2Lyt4EaMu02tlG15BqlsjDk/Xh+Xpk4JvdDK1jZAAA=",
      pos: "50% 48%",
      tab: { en: "Lab 1701C", zh: "实验室合影" },
      caption: {
        en: "mmlab@SIGS Group Gathering · Student Lab 1701C, Information Building",
        zh: "mmlab@SIGS 课题组合影 · 清华 SIGS 信息楼 1701C 实验室",
      },
    },
    {
      index: "02",
      src: "./assets/portal/pw-2026-graduation.webp",
      lqip: "data:image/webp;base64,UklGRl4BAABXRUJQVlA4IFIBAABwBwCdASokABgAPt1ipU2opaMiKqwBEBuJQBajcxTp9r8tSqY0MghHz0E5gl9QUuei2JM7O1XZKq3ESyA9zL4KQFmzwAD+3braG4KO1WSVHkvMnfclskF2vnfNtOgogeoMZdpsgDAbxTm52MfrugjMFypfHfvoryItvmechQD+b9jEIbb+igwpXeaXiPFYKm6mYq5AhEBIHOKpCAqlxb8S2CILhFTVXD8tv2DKQjFUHYkmanUEYr4Sfr88eIjFjRJMM13k4Q2+Ub0gwPvjV8LLEk3/O+R7cA1JsesHTOpiuVcKMtDK6fLCyWfQsCOzMBdX1DVWNZ3JLU4VsWZokaF9E62F8kujdxNkw3hQwzzSEXYVWa1cRWLEA/3ovbHG6XMhpzYoZF+19+wOm3UT+x9kLXMjXcwFibvmPPr6m0rP3JdoLCILfR70pdNM0Bm5FLMAAA==",
      pos: "50% 62%",
      tab: { en: "2026 Graduation", zh: "2026 毕业聚餐" },
      caption: {
        en: "mmlab@SIGS 2026 Graduation Dinner · Shenzhen",
        zh: "mmlab@SIGS 2026 年毕业聚餐合影 · 深圳",
      },
    },
    {
      index: "03",
      src: "./assets/portal/pw-2025-annual.webp",
      lqip: "data:image/webp;base64,UklGRpoBAABXRUJQVlA4II4BAADwBwCdASokABgAPt1iqE+opSOiKqgBEBuJQBahIS/FOPvvq/A0l8znyMlz75WH81t9CRoVjAGs4cB7zHqB7isFXDTWZ0+KEwAA/LSO5f8Xpur1YMrD2a1jSZjDUnynUOtYTaWteriyZZRN7iftEFClJVNlm2k2ZAZX/CyDbOmaDbeDEQ3YPlzrfkJDQTZFBruznUFHNrm5FUbcM3gktPsXanPv/IDZpA6b1CHQCeBV2SuyaROP2SmsUjY/YFlUvnQMlzL4Xp4wrO0Vgy5DKhBzGJqdpCL/jVgcRowqX/dfQzJmQ9jZPcsiUc9DyPOuqaRgRinmA8ojD29+PatcyHnYfHkAwkOHXDE6hGPF/2hollmnwcIovF0ylGQ+Hu1flQMbEFAix55KodVdsjofm8oliqxufBGYMIiyxtVyoDdNoIJm/35Twq0B28X2Aofoz+/vWPaeO2Z8OxM8xL5mGDfNPCboa1cw3xyf2CBlRC+ZQh+YjvQUmyzSTia79++fztadyk8DZVE4Xpvc3AAAAA==",
      pos: "50% 45%",
      tab: { en: "2025 Annual Meeting", zh: "2025 年会现场" },
      caption: {
        en: "mmlab@SIGS 2025 Annual Meeting · Tsinghua SIGS",
        zh: "mmlab@SIGS 2025 年度总结大会合影",
      },
    },
    {
      index: "04",
      src: "./assets/portal/pw-2025-hengqin.webp",
      lqip: "data:image/webp;base64,UklGRkoBAABXRUJQVlA4ID4BAAAQBwCdASokABgAPt1cpk0opSOiNVQIARAbiWMAwvpspVA93TefXnVur6f2pM5o15roMsLez8FLHU09ahA2ebRjwAD+7VV/mpMtbYZyD/W1CwQYAVc/FGuTUwbL2b5J7e/MJq4dzwjcuIk8vcTLrgeaL+dav9zpQZA/pJuJXyG1hrcxSPctDIZckOgjt6RGU0Vj8bEAjLv8e0WVSIzqDi1Wbyo6X/WaJMMO4fZFS0voqqct1NrhID6tYk1obefu/WbiucGEWVd5ShNhixj2Cha4S0vADTEOSf4HZhmfqAjoYBmPmUsJ8HKDu31/scVA3AOvBgwlmqH1+XCchT3bYXBXLrLCRj/PfoKfHSnCEfyJnQL8IFAe26BISkSZaEEoE9uyt5zbAraxT1dGgNodrWBszGg2AKbYBhsRNuxVCAA=",
      pos: "50% 58%",
      tab: { en: "2025 Hengqin Retreat", zh: "2025 珠海横琴" },
      caption: {
        en: "mmlab@SIGS 2025 Annual Retreat · Hengqin, Zhuhai",
        zh: "mmlab@SIGS 2025 年会团建 · 珠海横琴",
      },
    },
    {
      index: "05",
      src: "./assets/portal/pw-2024-annual.webp",
      lqip: "data:image/webp;base64,UklGRowBAABXRUJQVlA4IIABAACQBwCdASokABgAPtVeokyoJaMiMBqtUQAaiWoAnTv/0gbsugA8nRXD349WeXzHNYJm3eRS6KvyqPyA745TZVsZ/hwg4wAA/P/ncRw6vAk/xduK3ORWhpDC9BunlKXZxHMueQ2FRg6a9JPOqovXDo6uAPp8qKhwZHX/RIizJnvsumTj0LH3wBuNPez/B85WCOe/SU9K48184BzLvUCH7U+1vcF788l7UQZ3cX/Rl8lOPfikUow17oEhgG7TytTgsG9GgPoEd73wbJeTayr9Q53fFUFqo4a9QjO8YbHCYSGf9HCiUh5o4FhF9knQCCGBiA0JHIYstOAwEPj+sUs1crYcTR97RAgng8TeNa0FlPasHEG4e8+PjlHlK3amE8ekOaAlQ8QuAR/v76Xeiw4bVhdzB09TH6h/j4v+KvinhmLEkEoX1syh92ro61DqKGFGtiAQgutYOvhW0H37OYQj83Ke6I0XkMEcM+lqGfpowtOUpmXD+CwcV8HGVZ3AYlrQAAA=",
      pos: "50% 54%",
      tab: { en: "2024 Annual Meeting", zh: "2024 年终总结" },
      caption: {
        en: "mmlab@SIGS 2024 Annual Summary Meeting · Jan 2025",
        zh: "mmlab@SIGS 2024 年终总结会议合影 · 2025.01",
      },
    },
    {
      index: "06",
      src: "./self-evolving-embodied-agents-group/assets/images/optimized/team/group_photo3.jpg.webp",
      lqip: "data:image/webp;base64,UklGRhIBAABXRUJQVlA4IAYBAADwBgCdASokABkAPt1ip06opaMiKrgMARAbiWUAzNPxhkJ7gK2FFkoH/xEu3ooKWzsucx1t8XHM4LcsbexcrrAAAP72P7MfGEFkY0jn7TwCjnwhOw/B0zo5J41ue/bxYkVDd6Pf9nOqDLqnzYx2ZZYn/xetDrLuWei2avpGu2tcdV57Zy6vwbAJ+5opjXl4P3Gp/dalnZyX0StX3zbnzUTucP79y9NzJTH7/LZQynjuxBso6XU8ut8svISAYx7N0GPSKzCONzFmnYYZFf8N2tqUxeyHcG7Ux1otCVBwmdAatqbCjpvRN3s+2IL8eZr+hBjaZBesNsjZtbsOWOHr/oKvfm5IrwAA",
      pos: "50% 55%",
      tab: { en: "Dapeng Retreat", zh: "大鹏团建" },
      caption: {
        en: "mmlab@SIGS Annual Retreat · Dapeng Fortress, Shenzhen",
        zh: "mmlab@SIGS 课题组团建 · 深圳大鹏所城（“挽浪逐风，志在山海”）",
      },
    },
    {
      index: "07",
      src: "./self-evolving-embodied-agents-group/assets/images/optimized/team/group_photo2.jpg.webp",
      lqip: "data:image/webp;base64,UklGRnABAABXRUJQVlA4IGQBAABQBwCdASokABgAPt1mqlCopSOiqrgIARAbiUAYHFczucuBNzHSRaLRNChEXt7+v+bGkxqPSNFA5Sf6XijFL6MW+bAAAP7kY+OORWaLcU96SO4OSafkL9ETTyusC8Txm+7hOYrX5WehQF48A4GVV2DDz2iWk84ssUTM/piLCsmsi16Sd+HUbSdkCskme/cbCdHDmtj0MdGILeqjPsPB+Mf0y4OorFgza1XMzWRIBRFkf8+pXhC1tYXPcJCLml2DXqunwIYJ1ctePFodK/sG8MSCdMNAZg6Vqp/hroc1J7jvkl/aLr8q86In67HnN+Lfr3pxexmK2Qs5U1RE3+OWGbK8XKB1VTlSllWuCPhBmbAjCw9Gt5/noojG8zJ3y5SvUanZ83o9rHhHBeIuPeIZzArUBbKIxAb2Ed776KFgqMmiobd0pph4yh+t75gILOGlSuX1yKJinfk+NoucyT4d3vO0i66AAA==",
      pos: "50% 42%",
      tab: { en: "Faculty–Student Portrait", zh: "师门全家福" },
      caption: {
        en: "Faculty–Student Group Portrait · Tsinghua Shenzhen International Graduate School",
        zh: "清华大学深圳国际研究生院 · 师门全家福合影",
      },
    },
  ],

  /* ========================================================================
     ALUMNI — Ready for easy expansion.
     Fields: en, zh, degree, cohort, destination, url (optional)
     ======================================================================== */
  alumniDestinations: ["CUHK", "NUS", "ByteDance", "Tencent", "ModelBest"],
  alumni: [
    { en: "Chen Tang", zh: "唐辰", degree: "M.S.", cohort: "2022", destination: "CUHK", url: "https://www.chentang.cc/" },
    { en: "Nanyang Du", zh: "杜南洋", degree: "M.S.", cohort: "2022", destination: "ByteDance" },
    { en: "Haojun Sun", zh: "孙昊钧", degree: "M.S.", cohort: "2022", destination: "ModelBest" },
    { en: "Mingzi Wang", zh: "", degree: "M.S.", cohort: "2023", destination: "CUHK", url: "https://wmz-max.github.io/" },
    { en: "Siao Tang", zh: "", degree: "M.S.", cohort: "2023", destination: "NUS", url: "https://scholar.google.com/citations?user=0LBP5eIAAAAJ&hl=zh-CN" },
    { en: "Lei Chen", zh: "陈磊", degree: "M.S.", cohort: "2024", destination: "Tencent" },
    { en: "Yingxin Li", zh: "李迎欣", degree: "M.S.", cohort: "2024", destination: "ByteDance" },
    { en: "Qun Li", zh: "李群", degree: "M.S.", cohort: "2024", destination: "Tencent" },
  ],
};
