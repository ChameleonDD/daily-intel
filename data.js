// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月23日 · 周三",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>无贴图游戏神经渲染</em>。其余按重要性自动排序，红色优先。",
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
      "title": "无贴图游戏神经渲染",
      "sum": "RenderWeave用逐物体参考图加引擎深度、物体ID与场景信息做神经渲染，探索免贴图游戏。",
      "ta": "直接对接引擎G-Buffer与物体ID，值得看它如何绕开贴图/材质制作流程。",
      "src": "arXiv · cs.GR · 12-21",
      "url": "https://arxiv.org/abs/2612.35623v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "蓝噪声AO遮挡点复用",
      "sum": "针对遮挡点复用导致的块状伪影，提出蓝噪声采样与分组联合优化，伪影可穿透降噪残留。",
      "ta": "光追AO降噪链路的伪影来源，做实时GI/AO时值得对照采样策略。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.36645v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "可微隐式几何内核",
      "sum": "TorchCAD提供可微分的隐式几何CAD内核，支持干涉检查、装配约束与网格导出。",
      "ta": "程序化建模与几何约束求解的可微方案，可关注其对网格导出的兼容性。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37246v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "缺陷网格水密化",
      "sum": "面向孔洞、自交与朝向不一致的缺陷网格，用体素内外标签优化重建水密实体。",
      "ta": "扫描/生成资产进引擎前的清理环节，可参考其朝向无关的鲁棒思路。",
      "src": "arXiv · cs.GR · 12-21",
      "url": "https://arxiv.org/abs/2612.34364v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无数据切割降阶仿真",
      "sum": "NeuralCut用无数据学习框架做可变形3D物体的降阶切割仿真，处理位移不连续。",
      "ta": "破坏/切割类特效的实时仿真方向，关注其免训练数据的降阶思路。",
      "src": "arXiv · cs.GR · 12-21",
      "url": "https://arxiv.org/abs/2612.34570v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "多关节可变形接触仿真",
      "sum": "EnJade模拟多关节与可变形物体的耦合接触动力学，兼顾每步成本与多碰撞求解。",
      "ta": "布料/软体与角色接触的物理方案，可看其截断策略对实时性的取舍。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.36140v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "毫米波雷达全景点泼溅",
      "sum": "用旋转毫米波雷达孔径采集360度视图，做全景点泼溅重建几何与新视角。",
      "ta": "恶劣天气下的采集重建路线，与常规摄影测量互补，速览即可。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37699v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "物理仿真驱动文生视频",
      "sum": "提出先做智能体物理仿真再合成的文生视频框架，强调几何支持交互与运动符合物理。",
      "ta": "关注其把物理约束前置到生成流程的做法，对程序化内容生成有参考。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37228v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "多智能体接触交互学习",
      "sum": "去中心化多智能体策略学习，解决接触丰富交互中的主动接触与防穿透协调。",
      "ta": "与角色/物理交互相关但偏机器人，速览其接触约束建模。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37736v1"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Unity写实草地着色器",
      "sum": "AA Foliage Studio Pro可在Unity中绘制蕨类、草甸与野花，支持摇摆与被踩踏。",
      "ta": "植被工具方向直接相关，值得看其踩踏交互与着色器实现方式。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/create-realistic-grass-in-unity-that-sways-gets-trampled/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender磨砂透明塑料材质",
      "sum": "PrimePoly分享在Blender中制作写实磨砂透明塑料道具的材质教程。",
      "ta": "材质基础功速览，可参考其透明与粗糙度的平衡手法。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/how-to-create-a-matte-transparent-plastic-material-in-blender/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Arcane动画分解分享",
      "sum": "Fortiche前高级角色动画师Claudia Coviello拆解《Arcane》关键镜头的动画做法。",
      "ta": "角色动画参考，速览其关键帧与表演处理。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/fortiche-animator-shares-arcane-animation-breakdowns/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "影视级VFX挑战赛揭晓",
      "sum": "CG Lounge公布Production VFX Challenge获奖作品，要求做出可进大片的镜头。",
      "ta": "特效作品集参考，速览获奖镜头的合成与特效思路。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/cg-lounge-reveals-winners-of-its-production-vfx-challenge/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "独立游戏发行失败复盘",
      "sum": "12年从业者转发行后复盘：Steam愿望单未转化为销量，以及什么游戏值得再给机会。",
      "ta": "了解发行侧真实数据与预期落差，对工具/内容立项判断有参考。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/you-can-do-everything-right-and-your-indie-game-can-still-fail/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Destiny手游将停服",
      "sum": "Destiny: Rising上线不到18个月即宣布关停，此前曾获TGA最佳手游提名。",
      "ta": "手游生命周期速览，关注其停服节奏即可。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/destiny-mobile-game-shutting-down-less-than-18-months-after-launch/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "塞尔达真人电影首曝",
      "sum": "《塞尔达传说》真人电影首支预告公布，导演Wes Ball与《猩球崛起》视效团队再合作。",
      "ta": "影视视效团队动向速览，与实时渲染关联有限。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/the-first-legend-of-zelda-movie-trailer-takes-us-to-live-action-hyrule/"
    }
  ],
  "flashbackTitle": "",
  "sources": {
    "ok": [
      "Unreal Engine",
      "NVIDIA",
      "Blender 开发博客",
      "PlayStation Blog",
      "AMD GPUOpen",
      "arXiv · cs.GR",
      "HuggingFace",
      "80 Level",
      "Game Developer",
      "X（沿用上次本机抓取）"
    ],
    "missed": "未覆盖：Tech-Artists。"
  },
  "xStale": false
};
