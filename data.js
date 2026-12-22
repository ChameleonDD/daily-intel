// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月22日 · 周二",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>BVH优先的面片网格生成</em> / <em>SH纹理在视角缺口中的表现</em> / <em>Caladan多模态3D世界生成</em>。其余按重要性自动排序，红色优先。",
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
      "imp": "mid",
      "title": "BVH优先的面片网格生成",
      "sum": "BVHMesh在包围体层次上直接生成紧凑可编辑网格，避免稠密网格与顺序解码。",
      "ta": "关注其连续几何与不规则拓扑的生成方式，对程序化建模与资产管线有参考价值。",
      "src": "arXiv · cs.GR · 12-20",
      "url": "https://arxiv.org/abs/2612.33031v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "SH纹理在视角缺口中的表现",
      "sum": "论文留出连续相机扇区，测试逐texel球谐纹理在覆盖缺口内是否仍优于漫反射纹理。",
      "ta": "做捕获资产与光照贴图时，可参考其视角覆盖与正则化对SH纹理鲁棒性的结论。",
      "src": "arXiv · cs.GR · 12-20",
      "url": "https://arxiv.org/abs/2612.32675v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Caladan多模态3D世界生成",
      "sum": "Caladan统一3D生成与原生传感器渲染，在无界环境中生成粗粒度场景表示。",
      "ta": "关注其几何与传感器联合生成思路，对程序化场景与仿真环境构建有借鉴意义。",
      "src": "arXiv · cs.GR · 12-19",
      "url": "https://arxiv.org/abs/2612.32502v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "从体数据与语言学习传递函数",
      "sum": "VLTF用智能体系统从体数据和语言描述中学习传递函数，自动平衡可见性与遮挡。",
      "ta": "体渲染传递函数设计可自动化，对体积特效与可视化工具链有参考价值。",
      "src": "arXiv · cs.GR · 12-19",
      "url": "https://arxiv.org/abs/2612.32013v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "StrandLift实时头发仿真",
      "sum": "StrandLift用18,608参数的循环模型预测稀疏位移残差并修正发丝与身体接触。",
      "ta": "极轻量神经预测加接触修正，对实时头发/植被类细丝仿真的性能预算有参考。",
      "src": "arXiv · cs.GR · 12-19",
      "url": "https://arxiv.org/abs/2612.31944v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "编码智能体动画生成基准",
      "sum": "FrontierAnimation是首个面向2D/3D动画任务的编码智能体综合基准。",
      "ta": "关注代码-渲染-检查循环在动画任务上的能力边界，对程序化动画工具评估有参考。",
      "src": "arXiv · cs.GR · 12-20",
      "url": "https://arxiv.org/abs/2612.33372v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "扩散强化学习视觉生成配方",
      "sum": "论文总结扩散模型强化学习在视觉生成上的扩展观察、洞见与配方。",
      "ta": "若关注生成式资产训练，可速览其扩展经验与配方结论。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.26994"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Pixel Perceiver像素空间生成",
      "sum": "Pixel Perceiver将潜空间视频扩散Transformer转为像素空间生成器。",
      "ta": "关注潜空间到像素空间的转换思路，对视频生成管线细节有参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.32684"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "代码渲染AI视频的检测局限",
      "sum": "论文指出代码渲染的AI视频难以靠像素伪影检测与标注。",
      "ta": "了解生成内容检测的边界，对资产溯源与合规流程有参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.32296"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Substance Designer罗马墙面材质",
      "sum": "Elena Holysheva分享在Substance 3D Designer中制作写实罗马砌体材质的流程。",
      "ta": "可参考其风化石块、黏土砖与卵石砂浆的分层与做旧思路。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/making-a-realistic-roman-wall-material-in-substance-3d-designer/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Nanite中模工作流建城堡村落",
      "sum": "Xinrun Liu用Nanite中模工作流搭建山地中世纪城堡村落，并以单张可平铺木材材质覆盖所有房屋。",
      "ta": "关注Nanite中模流程与单材质复用策略，对场景搭建效率与材质预算有参考。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/shaping-an-atmospheric-medieval-castle-village-in-the-mountains-using-a-mid-poly-workflow/"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "可破坏地形与敌人寻路设计",
      "sum": "Deep Rock Galactic: Survivor导演讲解如何生成可破坏环境并在不断变化的地形上处理敌人寻路。",
      "ta": "关注动态地形下的寻路与关卡生成方案，对程序化关卡工具设计有参考。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/how-deep-rock-galactic-survivor-s-levels-were-designed-around-mining/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Blender中绘制模块化室内",
      "sum": "该工具允许在Blender中绘制平面图，环境实时自动生成。",
      "ta": "关注平面图驱动的实时模块化室内生成，对关卡与场景工具链有参考。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/paint-modular-interiors-directly-in-blender-with-this-tool/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "2026年3D与实时软件更新盘点",
      "sum": "盘点2026年3D、动画与实时软件的新功能、集成与模型。",
      "ta": "速览年度工具更新清单，便于排查可纳入管线的功能。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/software-updates-and-launches-that-caught-our-eye-in-2026/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "S.T.A.L.K.E.R. 2主机模组支持",
      "sum": "S.T.A.L.K.E.R. 2在PS5通过游戏内Mod Browser上线官方模组支持。",
      "ta": "关注主机端模组分发方式，对内容管线与资产兼容性有参考。",
      "src": "PlayStation Blog · 12-21",
      "url": "https://blog.playstation.com/2026/12/21/s-t-a-l-k-e-r-2-mods-arrive-on-ps5-ready-to-install-today/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Injustice 3预告片动捕流程",
      "sum": "Plastic Wax分享Injustice 3预告片中DC角色的动捕拍摄幕后。",
      "ta": "速览过场动画动捕流程，对角色动画管线有参考。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/animators-behind-the-injustice-3-trailer-showed-the-mocap-filming-process-for-dc-characters/"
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
