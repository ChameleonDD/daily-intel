// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月4日 · 周五",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>UEFN 打通 UE 技能与 UE6</em>。其余按重要性自动排序，红色优先。",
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
      "cat": "tech",
      "imp": "hi",
      "rank": 1,
      "title": "UEFN 打通 UE 技能与 UE6",
      "sum": "UEFN 更新让 UE 开发者用现有工具触达 Fortnite 海量玩家，并为 UE6 铺路。",
      "ta": "关注 UEFN 与 UE6 的衔接方式，判断团队工具链是否需要提前适配。",
      "src": "Unreal Engine · 12-03",
      "url": "https://www.unrealengine.com/news/uefn-for-unreal-engine-developers-your-ue-skills-a-whole-new-audience"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "CUDA Tile 混合 SIMT 内核",
      "sum": "CUDA Tile 允许在同一内核中按 tile 编程并调用 SIMT 库函数。",
      "ta": "若自研 GPU 程序化/流体求解器，这种 tile 抽象可简化内核编写。",
      "src": "NVIDIA · 12-03",
      "url": "https://developer.nvidia.com/blog/combine-tile-code-and-simt-library-calls-in-one-kernel-with-nvidia-cuda-tile/"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "无 GPU 验证 AI 工厂栈",
      "sum": "用 Mokka 在无 GPU 硬件时测试 GPU 栈，再上 DSX Air 仿真平台运行。",
      "ta": "与游戏实时渲染无关，仅作基础设施速览。",
      "src": "NVIDIA · 12-03",
      "url": "https://developer.nvidia.com/blog/how-to-validate-an-ai-factory-software-stack-ahead-of-hardware-delivery/"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Alpamayo 推理式机器人导航",
      "sum": "NVIDIA 用推理模型依据任务意图引导机器人移动。",
      "ta": "机器人导航方向，与 TA 本职关联弱，速览即可。",
      "src": "NVIDIA · 12-03",
      "url": "https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "交互 3D 资产需行为保证",
      "sum": "SimSure 指出视觉逼真的 3D 资产在模拟交互中可能倾倒或自开门。",
      "ta": "程序化生成的资产若用于交互，需关注物理合理性而非只看渲染效果。",
      "src": "arXiv · cs.GR · 12-02",
      "url": "https://arxiv.org/abs/2612.04156v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "v-Means 可解释聚类",
      "sum": "提出可见且可解释的聚类算法，缓解 k-means 选 k 的困难。",
      "ta": "通用聚类方法，与图形管线关联有限。",
      "src": "arXiv · cs.GR · 12-02",
      "url": "https://arxiv.org/abs/2612.02951v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无人机重建田间植物表型",
      "sum": "对比神经 3D 重建的几何质量而非渲染质量，用于田间植物性状测量。",
      "ta": "植被方向可参考其以几何质量评估重建的思路。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.02831v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "HoliLight 统一光照理解与重打光",
      "sum": "将光照理解、环境贴图估计与图像重打光整合为一个框架。",
      "ta": "环境光照估计与重打光对材质/HDRI 工作流有参考价值。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.02776v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "VISTA-CAD 文本生成参数化 CAD",
      "sum": "用视觉信息约束文本到参数化 CAD 生成，并做确定性验证减少几何错误。",
      "ta": "偏 CAD 生成，与游戏资产管线关联间接。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.02631v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "DiffusionPOND 少步扩散在线 RL",
      "sum": "面向少步扩散模型的可扩展在线强化学习方法。",
      "ta": "通用扩散训练方法，未涉及游戏或实时渲染。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03900"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "MLLM 提升 4D 运动理解",
      "sum": "用问题对齐的相对轨迹改进多模态大模型的 4D 理解。",
      "ta": "偏多模态理解，与 TA 工作流关联弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.04349"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "3AGameFactory 评测 LLM 做游戏",
      "sum": "提出评估 LLM 真实游戏开发能力的基准 GameBench。",
      "ta": "可了解 LLM 在游戏开发任务上的能力边界。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.01413"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "fwDiT 跨步特征前传加速",
      "sum": "通过跨步特征前传增强扩散 Transformer。",
      "ta": "扩散模型加速方向，未提实时渲染应用。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02632"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Synchro 视频世界模型",
      "sum": "以视角-时间自回归学习统一视频世界模型。",
      "ta": "世界模型方向，与引擎实时管线暂无直接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.04228"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Game408 长线叙事推理基准",
      "sum": "评估在长时程叙事游戏世界中从线索推理到行动的能力。",
      "ta": "偏游戏 AI 推理评测，与 TA 关联弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35460"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "GameSWE 实时游戏运行时评测",
      "sum": "在真实游戏运行时中评估编码智能体。",
      "ta": "关注智能体与游戏运行时交互的评测方式即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.39516"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "STLoD-GS 时空 LOD 4D 高斯",
      "sum": "按需测试时致密化的时空 LOD 4D 高斯泼溅方法。",
      "ta": "LOD 与 4D 高斯结合，对动态场景表示与性能有参考意义。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03230"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "AgentAssemble 自改进装配 3D 资产",
      "sum": "用自改进智能体完成铰接式 3D 资产的装配。",
      "ta": "程序化资产装配方向，可留意其对铰接结构的处理。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40798"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "UnboundRun 实时无限跑酷世界",
      "sum": "用 3D 可见性引导记忆生成实时无限跑酷世界。",
      "ta": "实时程序化世界生成，与植被/场景程序化思路相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02942"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Crashtral 整车碰撞仿真基础模型",
      "sum": "面向整车碰撞仿真的基础模型。",
      "ta": "工业仿真方向，与游戏实时渲染无关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.04257"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "免训练扩散 Transformer 结构化剪枝",
      "sum": "无需训练即可对扩散 Transformer 做结构化剪枝。",
      "ta": "模型压缩方向，未提实时渲染落地。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40797"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "育碧用 Snowdrop 重制雷曼 3D",
      "sum": "Rayman Legends Retold 在 Snowdrop 中重建 2D 平台跳跃，Maya 绑定并手工制作 7000+ 动画片段。",
      "ta": "可看其绑定与海量手工动画在引擎内的组织方式。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/how-ubisoft-rebuilt-rayman-legends-in-3d-with-over-7-000-handcrafted-animations/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Steam 八成新作难过 10 人",
      "sum": "研究称超 80% Steam 新作同时在线未破 10 人，生成式 AI 与市场饱和加剧曝光难题。",
      "ta": "行业环境信息，了解独立发行难度即可。",
      "src": "80 Level · 12-03",
      "url": "https://80.lv/articles/steam-discoverability-crisis-over-80-of-new-releases-never-pass-10-concurrent-players/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "HydroFX 2.0 GPU 水体求解进 Houdini",
      "sum": "GPU 驱动的水体求解器 HydroFX 2.0 登陆 Houdini。",
      "ta": "流体特效方向可关注其 GPU 求解性能与 Houdini 集成方式。",
      "src": "80 Level · 12-03",
      "url": "https://80.lv/articles/this-gpu-powered-water-solver-comes-to-houdini/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Octoputs 模块化拖拽移动工具",
      "sum": "Unity 拖拽交互工具，提供 40+ 可调修饰器构建移动系统。",
      "ta": "偏玩法原型工具，与 TA 管线关联有限。",
      "src": "80 Level · 12-03",
      "url": "https://80.lv/articles/octoputs-modular-movement-drag-and-drop-toolkit-for-unity/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Google 推 AI 游戏工具 Pillowfort",
      "sum": "Google 实验性工具 Pillowfort 号称数分钟内塑造可玩 2D 或 3D 游戏。",
      "ta": "AI 生成游戏原型方向，可速览其能力边界。",
      "src": "Game Developer · 12-03",
      "url": "https://www.gamedeveloper.com/pc/google-unveils-another-experimental-ai-game-dev-tool-called-pillowfort"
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
