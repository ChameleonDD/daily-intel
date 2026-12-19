// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月19日 · 周六",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>UE5.9 高斯泼溅学习内容上线</em> / <em>全流程 UE 动画管线案例</em> / <em>Dynamo 推理引擎容器化</em>。其余按重要性自动排序，红色优先。",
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
      "cat": "flow",
      "imp": "mid",
      "title": "UE5.9 高斯泼溅学习内容上线",
      "sum": "Epic 十二月免费课程涵盖 UE5.9 的 Unreal Canvas、WebAssembly 与高斯泼溅。",
      "ta": "高斯泼溅在 UE 内的落地路径值得关注，可评估其用于植被/场景扫描资产的可行性。",
      "src": "Unreal Engine · 12-18",
      "url": "https://www.unrealengine.com/learning/december-epic-learning-content-unreal-canvas-gaussian-splats-and-more"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "全流程 UE 动画管线案例",
      "sum": "Brown Bag Films 的《Dasher》全片在 UE 内完成，含关键帧动画。",
      "ta": "实时管线对评审与协作流程的影响，可参考其非游戏项目的 UE 生产组织方式。",
      "src": "Unreal Engine · 12-18",
      "url": "https://www.unrealengine.com/spotlights/on-dasher-inside-brown-bag-films-all-in-unreal-engine-pipeline"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Dynamo 推理引擎容器化",
      "sum": "NVIDIA Dynamo 支持将 vLLM、SGLang、TensorRT-LLM 各自放入独立容器运行。",
      "ta": "与游戏渲染无关，仅作推理部署侧速览。",
      "src": "NVIDIA · 12-18",
      "url": "https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "高分辨率像素扩散预览方案",
      "sum": "PixelPrism 提出高效高分辨率像素扩散，并提供高保真预览。",
      "ta": "像素级扩散若可用于贴图/纹理生成，值得留意其预览与效率取舍。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.27478"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Unity 三季森林资产包",
      "sum": "Forest 2 资产包可在 URP/HDRP 中搭建夏秋冬山毛榉林并控制积雪分布。",
      "ta": "积雪落点控制与多季植被切换的实现思路，对植被工具与材质混合有参考价值。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/build-a-forest-for-three-seasons-with-this-unity-asset-pack/"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "几何节点复刻斑点人",
      "sum": "Cartesian Caramel 用 Blender 几何节点复刻《蜘蛛侠：平行宇宙》的 The Spot。",
      "ta": "程序化几何节点做角色特效的案例，可借鉴其节点化建模思路。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/cartesian-caramel-recreates-spider-verse-s-the-spot-with-geometry-nodes/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "DokeV 放出实机预告",
      "sum": "Pearl Abyss 时隔多年发布《DokeV》实机预告片。",
      "ta": "开放世界宝可梦风格项目的画面表现可作速览参考。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/studio-behind-crimson-desert-released-gameplay-trailer-for-its-pok-mon-style-open-world-adventure/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "雷曼角色表情测试",
      "sum": "育碧动画师 Lucas Pico 在 Maya 中分享《Rayman Legends Retold》表情测试。",
      "ta": "角色表情动画测试流程速览，与植被/特效本职关联较弱。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/ubisoft-animator-shares-expression-test-for-rayman-legends-retold/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "《漫漫长夜2》实机预告",
      "sum": "Hinterland 公布《BLACKFROST: The Long Dark 2》实机预告，强调生火玩法。",
      "ta": "雪地森林场景与篝火特效表现可作速览参考。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/hinterland-revealed-the-blackfrost-the-long-dark-2-gameplay-trailer/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Houdini 程序化森林精灵",
      "sum": "Loïc Frimat 用 Houdini 与 Karma 制作森林精灵，并将 SpeedTree 基础转为程序化树。",
      "ta": "SpeedTree 资产接入 Houdini 程序化流程的做法，直接对应植被工具链。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/princess-mononoke-inspired-forest-spirit-made-in-houdini-karma/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "RGG 负责人谈女性玩家",
      "sum": "RGG 工作室负责人横山昌义在直播中称不迎合性别，并单独提及女性玩家群体。",
      "ta": "行业言论类新闻，与 TA 工作无直接关联。",
      "src": "Game Developer · 12-18",
      "url": "https://www.gamedeveloper.com/marketing/-it-s-fine-if-they-all-leave-rgg-studio-head-dismisses-growing-female-fanbase-in-livestream-appearance"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GDC 反作弊报告发布",
      "sum": "GDC 新报告汇总工作室与发行商在对抗作弊者方面的经验。",
      "ta": "安全侧速览，与渲染/工具链无直接关系。",
      "src": "Game Developer · 12-18",
      "url": "https://www.gamedeveloper.com/programming/give-yourself-a-game-security-primer-with-gdc-s-anti-cheat-report"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Halo 工作室负责人离职",
      "sum": "Halo Studios 负责人 Pierre Hintze 离职，由 Damon Conn 与 Angela Hession 接任。",
      "ta": "人事变动类新闻，速览即可。",
      "src": "Game Developer · 12-17",
      "url": "https://www.gamedeveloper.com/console/report-head-of-halo-studios-pierre-hintze-is-departing-the-company"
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
