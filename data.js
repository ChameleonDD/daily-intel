// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月5日 · 周六",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>GenSS用生成模型做超采样</em>。其余按重要性自动排序，红色优先。",
  "channels": [
    {
      "key": "x",
      "name": "X 动态",
      "color": "#8a4fb0",
      "desc": "你关注的大佬 · 近期本人发布"
    },
    {
      "key": "tech",
      "name": "游戏技术",
      "color": "#6a52a3",
      "desc": "虚幻 / 实时渲染 / 美术工作流"
    },
    {
      "key": "flow",
      "name": "TA 工作流",
      "color": "#b06a2e",
      "desc": "Tech-Artists 论坛 · 工具/管线实操"
    },
    {
      "key": "biz",
      "name": "游戏行业",
      "color": "#3f8a6e",
      "desc": "工作室 / 商业 / 发行"
    },
    {
      "key": "gfx",
      "name": "图形学前沿",
      "color": "#2f7d8a",
      "desc": "arXiv / SIGGRAPH 论文"
    },
    {
      "key": "ai",
      "name": "AI 技术",
      "color": "#3b6fb0",
      "desc": "仅保留与游戏/实时/3D 相关"
    }
  ],
  "cards": [
    {
      "cat": "x",
      "imp": "hi",
      "rank": 2,
      "title": "Looman加Nanite优化课",
      "sum": "Tom Looman 给优化课新增两节 Nanite 课：拆解 kitbash 网格 overdraw 与 500 个空 Shading Bin 修复。",
      "ta": "原文是 Nanite VisBuffer/overdraw 与 Shading Bin 优化实战，与你正在做的 Nanite A/B 性能对比直接相关。",
      "handle": "@t_looman",
      "who": "Tom Looman · 06-25",
      "url": "https://x.com/t_looman/status/2070126139482247654"
    },
    {
      "cat": "x",
      "imp": "hi",
      "title": "UE5.8正式发布带AI集成",
      "sum": "UE5.8 上线，终端内 Claude/Codex 经 MCP 全控编辑器，可摆放道具、程序化生成城市、调灯光。",
      "ta": "原文是 UE5.8 发布及 AI 接入编辑器，含程序化生成与 MCP 控制，与你用 MCP 跑 UE 工作流直接相关。",
      "handle": "@SebAaltonen",
      "who": "转发 · 06-17",
      "url": "https://x.com/Grummz/status/2067322819814527179"
    },
    {
      "cat": "x",
      "imp": "hi",
      "title": "UE5.8实验性网格地形",
      "sum": "UE5.8 新增实验性 Mesh Terrain，不再受限高度图，支持世界分区流送与协作分块。",
      "ta": "原文是 UE5.8 Mesh Terrain 实验特性，摆脱 heightfield 限制，与你的地形导入/植被填充管线直接相关。",
      "handle": "@SebAaltonen",
      "who": "转发 · 06-17",
      "url": "https://x.com/UnrealEngine/status/2067249231887225179"
    },
    {
      "cat": "x",
      "imp": "hi",
      "title": "单图生成完整3D几何",
      "sum": "World Tracing：输入一张图，物体/场景/动态世界以完整几何浮现，每点追溯回像素。",
      "ta": "原文是单图到完整3D几何的生成，若稳定，对快速搭场景白模和资产原型有直接价值。",
      "handle": "@BenMildenhall",
      "who": "Ben Mildenhall · 06-12",
      "url": "https://x.com/HaoZhang623/status/2065455226791002472"
    },
    {
      "cat": "x",
      "imp": "mid",
      "title": "World Labs放三篇3D生成",
      "sum": "Ben Mildenhall 团队一次分享三篇新论文，借大规模生成模型与 2D 先验生成 3D 内容。",
      "ta": "原文是借 2D 先验做 3D 内容生成的三篇研究，与你关注的程序化/AI 辅助资产生成方向相关。",
      "handle": "@BenMildenhall",
      "who": "Ben Mildenhall · 06-12",
      "url": "https://x.com/theworldlabs/status/2065466830052098058"
    },
    {
      "cat": "x",
      "imp": "mid",
      "title": "Epic布道师呼吁设性能岗",
      "sum": "Ari Arnbjörnsson 在 Unreal Fest 见到职衔含 Performance 的人，呼吁工作室专设性能优化岗。",
      "ta": "原文是 Epic 布道师主张把性能优化制度化、贯穿研发全程，做引擎性能调优时值得参考其团队配置观点。",
      "handle": "@flassari",
      "who": "Ari Arnbjörnsson · 06-24",
      "url": "https://x.com/flassari/status/2069690018059211176"
    },
    {
      "cat": "x",
      "imp": "mid",
      "title": "Codex群驱动机器人研究",
      "sum": "Jim Fan 发布 ENPIRE：给 8 个 Codex agent 一队机器人加 GPU 和 token 预算自主解任务。",
      "ta": "原文是 AI agent 集群自主驱动真实机器人的实验，关注 AI 进开发/生产管线的可看其调度思路。",
      "handle": "@DrJimFan",
      "who": "Jim Fan · 06-16",
      "url": "https://x.com/DrJimFan/status/2066921736369766762"
    },
    {
      "cat": "x",
      "imp": "lo",
      "title": "Gemini视频模型登顶Arena",
      "sum": "Gemini Omni Flash 在 Video Arena 文生/图生视频双榜登顶，文生视频大幅领先 Veo 3.1。",
      "ta": "原文是视频生成模型榜单更新，视频生成迭代速度可作为 AI 生成素材能力上限的参照。",
      "handle": "@poolio",
      "who": "Ben Poole · 06-11",
      "url": "https://x.com/arena/status/2065112147093545333"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 1,
      "title": "GenSS用生成模型做超采样",
      "sum": "SIGGRAPH Asia 2026论文：从场景几何而非噪声起步，以追踪光引导，0.25spp出清晰路径追踪帧。",
      "ta": "实时路径追踪的超低采样方案，值得评估能否替代或补充现有降噪/超分链路。",
      "src": "AMD GPUOpen · 12-04",
      "url": "https://gpuopen.com/learn/genss-generative-supersampling-research/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Nodevember 2026程序化作品集",
      "sum": "年度程序化艺术挑战赛作品精选合集发布。",
      "ta": "程序化植被/材质工具的直接灵感来源，可看节点思路与构图手法。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/nodevember-2026-highlights-from-annual-procedural-art-challenge/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Substance做虹彩马赛克材质",
      "sum": "用Substance 3D Designer制作带金饰的虹彩马赛克瓷砖，含不规则碎片与方向性反射。",
      "ta": "可借鉴其碎片化+方向流的节点结构，迁移到建筑/装饰类材质。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/how-to-create-an-iridescent-mosaic-tile-material-in-substance-3d-designer/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender实体建模插件Solidia",
      "sum": "NKZ Solidia把Blender变成CAD式实体建模工作区，可输出生产级四边面网格。",
      "ta": "硬表面资产流程的潜在补充，关注其四边面重拓扑质量。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/making-solidia-a-solid-modeling-blender-add-on-for-hard-surface-design/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Godot主机移植工具免费开放",
      "sum": "W4 Games将主机移植中间件捐给Godot基金会，开发者可免费使用。",
      "ta": "引擎生态变化，若团队评估Godot需知移植门槛已降低。",
      "src": "Game Developer · 12-04",
      "url": "https://www.gamedeveloper.com/programming/godot-foundation-can-now-do-console-porting-without-going-through-w4"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "PUBG之父工作室破产",
      "sum": "Brendan Greene的PlayerUnknown Productions被荷兰法院宣告破产，地球级沙盒与Melba引擎搁置。",
      "ta": "自研引擎项目的高风险案例，关注其地球级场景技术是否流出。",
      "src": "80 Level · 12-05",
      "url": "https://80.lv/articles/pubg-creator-s-studio-goes-bankrupt-leaving-its-earth-scale-sandbox-in-limbo/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "单图重建CAD物体与房间",
      "sum": "CADRoom3D前馈式从单图恢复CAD物体与房间结构，输出紧凑3D表示。",
      "ta": "场景白盒/道具快速搭建的潜在工具，关注其CAD检索嵌入可用性。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06233v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "视频扩散重做新视角合成",
      "sum": "重新审视视频扩散模型的新视角合成适配，避免显式几何依赖与侵入式条件注入。",
      "ta": "与3D生成/场景重建相关，可看其如何保留骨干原生表示。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06207v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "USD-ECS运行时令牌化虚拟人",
      "sum": "在USD-ECS运行时中用令牌化方式组合模块化虚拟人资产，支持实时定制与生成更新。",
      "ta": "与UE的USD/资产管线思路相通，值得看其模块化组合与实时更新机制。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05985v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "TopoRefine修原生3D网格",
      "sum": "几何引导的拓扑精修，修复直接生成网格的细节缺失与表面缝隙。",
      "ta": "3D生成资产进引擎前的清理环节，关注其对顶点分布的修正效果。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05606v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "EditableWorlds免训练编辑世界",
      "sum": "无需重训练，用自然语言对扩散生成世界做局部持久编辑。",
      "ta": "程序化世界生成的可编辑性方向，关注局部编辑的持久一致性。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05581v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "MetaHuman口型可读性微调",
      "sum": "用自动唇读器作损失微调LatentSync 1.6，让游戏引擎MetaHuman角色口型可读。",
      "ta": "数字人面部动画流程参考，注意其针对引擎角色的落地方式。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05183v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "USDCraft v2物理类型建模",
      "sum": "面向仿真的自改进物理类型程序化建模，生成日常物体。",
      "ta": "程序化资产生成+物理属性标注，可关注其USD输出结构。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03411"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "SpecWAM单卡一小时实时世界模型",
      "sum": "用草稿-校正解码，在一张GPU一小时内训练出实时世界动作模型。",
      "ta": "实时世界模型训练成本参考，与游戏内动态世界生成思路相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05210"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "WBench-Long长时交互世界模型基准",
      "sum": "提出从分钟到小时级的交互式世界模型评测基准。",
      "ta": "若关注世界模型做场景生成，可看其长时一致性评测维度。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05396"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Lumine 2通玩3A游戏智能体",
      "sum": "开源通用智能体，可完成全长3A游戏流程。",
      "ta": "自动化测试/QA智能体的潜在方向，与渲染管线无直接关系。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02332"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "LiteCa省显存扩散缓存",
      "sum": "面向扩散加速的内存高效特征缓存方法。",
      "ta": "扩散推理优化通用技巧，可留意其缓存策略是否可迁移到实时管线。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.06318"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "TensorLean形式化验证GPU内核",
      "sum": "对生产级GPU内核做形式化验证。",
      "ta": "Shader/计算内核正确性验证思路，硬核但离日常较远。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05654"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "ANARI自动拆分并行渲染",
      "sum": "ANARI自动拆分实现数据并行渲染，绕开单GPU显存上限。",
      "ta": "科学可视化方向，超大场景分块渲染思路可参考。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06267v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "QAPT面向VLM的路径追踪",
      "sum": "为视觉语言模型设计问题感知路径追踪，平衡保真度与开销。",
      "ta": "渲染作为AI训练/评测数据源，与游戏渲染管线关联较弱。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06237v1"
    }
  ],
  "flashbackTitle": "",
  "sources": {
    "ok": [
      "Unreal Engine",
      "NVIDIA",
      "PlayStation Blog",
      "AMD GPUOpen",
      "arXiv · cs.GR",
      "HuggingFace",
      "80 Level",
      "Game Developer",
      "Tech-Artists",
      "X（沿用上次本机抓取）"
    ],
    "missed": "未覆盖：Blender 开发博客。"
  },
  "xStale": false
};
