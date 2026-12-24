// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月24日 · 周四",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>3DGS致密化改用CT误差体</em> / <em>透明物体重建突破折射约束</em> / <em>4D CT烘焙为欧拉高斯泼溅</em>。其余按重要性自动排序，红色优先。",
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
      "title": "3DGS致密化改用CT误差体",
      "sum": "EViL用断层扫描误差体在像素射线深度上定位误差，指导3DGS图元致密化。",
      "ta": "3DGS致密化从启发式转向误差驱动，值得关注其对重建质量与图元预算的影响。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.39566v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "透明物体重建突破折射约束",
      "sum": "Glassmaker从位姿图像重建强折射、多材质透明物体，处理内部界面。",
      "ta": "透明材质重建一直是难点，可看其如何处理折射与多界面，对材质/渲染有参考。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.39476v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "4D CT烘焙为欧拉高斯泼溅",
      "sum": "4D-CTBakeGS把4D CT体积序列烘焙成欧拉高斯泼溅，支持自由视角渲染。",
      "ta": "把体积序列转成可实时渲染的高斯表示，思路可借鉴到体积/特效数据的实时化。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.38326v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "渐进残差学习补3DGS误差",
      "sum": "Painter's GS用渐进残差学习弥补单组高斯在视角相关外观与细节上的残差。",
      "ta": "针对3DGS视角相关残差的补丁式方案，关注其对实时渲染开销与质量的权衡。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37777v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "GPIS透射率无偏直接估计",
      "sum": "针对高斯过程隐式曲面渲染，提出无偏的直接透射率估计方法。",
      "ta": "涉及参与介质与不确定几何的透射率估计，属渲染理论前沿，速览即可。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37980v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "隐式绘画生成二维矢量场",
      "sum": "用隐函数导出的法向与切向场定义ODE族，实现艺术图像合成与可视化。",
      "ta": "矢量场几何设计的图形学方法，与程序化生成思路相关，可速览。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.39632v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "稀疏注意力加速3D与视频生成",
      "sum": "TES-Attn用空间剖分与矩匹配实现免训练稀疏注意力，缓解长序列推理瓶颈。",
      "ta": "面向扩散Transformer的3D/视频生成推理加速，关注其选择成本与粒度权衡。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.39026v1"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Blender免费程序化破碎工具",
      "sum": "Jolan Huijskes发布免费Blender程序化破碎生成器。",
      "ta": "程序化破碎可直接用于破坏类资产与特效预制，值得试用。",
      "src": "80 Level · 12-23",
      "url": "https://80.lv/articles/generate-procedural-fractures-in-blender-with-this-free-tool/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE渔村水Shader与独特贴图流程",
      "sum": "案例讲解UE中渔村场景为何选独特贴图流程而非trim sheet，及动态水Shader。",
      "ta": "水Shader含动态波纹、焦散与泡沫，贴图流程取舍对场景制作有直接参考。",
      "src": "80 Level · 12-23",
      "url": "https://80.lv/articles/how-to-build-hidden-chinese-fishing-village-in-unreal-engine-with-unique-texture-workflow/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender二维三维分镜工作流",
      "sum": "介绍Blender中Story Tools的现状、艺术家用法与后续规划。",
      "ta": "分镜工具链动态，与TA日常关联较弱，速览即可。",
      "src": "80 Level · 12-23",
      "url": "https://80.lv/articles/understanding-2d-3d-storyboarding-workflow-in-blender/"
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
