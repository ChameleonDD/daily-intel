// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月2日 · 周三",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>Epic 11月免费学习内容上线</em> / <em>FlowSplat 用归一化流分配高斯</em> / <em>DiffNeuSim 可微神经肌肉仿真器</em>。其余按重要性自动排序，红色优先。",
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
      "title": "Epic 11月免费学习内容上线",
      "sum": "涵盖AI工作流、风格化MetaHuman、跑酷玩法与MegaLights等UE教程。",
      "ta": "MegaLights与风格化MetaHuman教程值得一看，可直接对照自家光照与角色管线。",
      "src": "Unreal Engine · 11-30",
      "url": "https://www.unrealengine.com/learning/november-epic-learning-content-ai-workflows-stylized-metahumans-mover-and-more"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "FlowSplat 用归一化流分配高斯",
      "sum": "用归一化流做全局高斯分配，改善稀疏视角重建质量。",
      "ta": "稀疏视角重建的全局基元分配思路，可参考其初始化策略用于植被/场景扫描资产。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.41893v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "DiffNeuSim 可微神经肌肉仿真器",
      "sum": "GPU加速可微全身肌肉骨骼动力学仿真，含356块肌肉。",
      "ta": "与游戏实时管线距离较远，仅作生物力学仿真动向速览。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.41579v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "有理调和纹理表达高频外观",
      "sum": "用热核纹理的有理形式提升逐核表达力，还原高频表面外观。",
      "ta": "高频表面外观的纹理表示新思路，对材质细节压缩与还原有潜在参考价值。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40905v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Proteus 可扩展穿衣人体数据引擎",
      "sum": "面向模板对齐穿衣人体几何的可扩展数据引擎，资产可直接驱动动画。",
      "ta": "模板对齐+骨骼绑定的统一表示，对角色资产生成与批量绑定流程有参考意义。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40830v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "VMEdit 零样本视频动作编辑",
      "sum": "通过代理到真实的迁移，实现语言指令引导的视频人体动作编辑。",
      "ta": "动作编辑思路可关注，但与实时引擎工作流暂无直接接口。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40463v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯光线追踪支持广角重建",
      "sum": "提出面向广角镜头的高斯光线追踪方法，弥补光栅化在广角下的不足。",
      "ta": "广角/鱼眼相机下的3DGS重建，对扫描类资产与全景采集有实用价值。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40342v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Holosoma 人形全身动作追踪开源",
      "sum": "面向Unitree G1的开源可复现全身动作追踪器。",
      "ta": "机器人动捕方向，与游戏动画管线关联有限，速览即可。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40248v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Warp-2DGS 可学习扭曲核",
      "sum": "为2D高斯泼溅引入可学习扭曲核，缓解边缘与细节过平滑。",
      "ta": "2DGS高频几何细节恢复的改进，对扫描植被/硬表面重建质量有参考。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.40152v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "批量增量势接触加速机器人",
      "sum": "共享结构而非决策的批量IPC，加速可变形操作轨迹求解。",
      "ta": "物理接触求解加速，与游戏布料/柔体有间接关联，速览。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39802v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "JADE 可编辑次表面散射",
      "sum": "在Radiant Foam上重建可编辑散射介质，实现半透明外观编辑。",
      "ta": "可编辑SSS对皮肤/植被叶片等半透明材质离线到实时迁移有启发。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39801v1"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Scribe3D 从VR草图直出3D",
      "sum": "免训练将VR草图坐标直接转为可编辑3D部件程序，不经2D中转。",
      "ta": "程序化建模的交互式输入路径，对关卡/道具快速原型有潜在价值。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39576v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "Hodge分解引导整数锥优化",
      "sum": "用Hodge分解分离平滑扇与纯旋涡，改进曲面参数化整数锥选择。",
      "ta": "参数化/UV展开的几何处理底层方法，偏学术，速览。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39518v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "AAAWorld 单提示生成3A有多远",
      "sum": "评测单条提示词生成3A级游戏世界的当前能力边界。",
      "ta": "直接对标3A内容生成，值得看其评测维度与失败案例。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38800"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Eidetic Code World Model",
      "sum": "提出一种代码世界模型论文，摘要信息有限。",
      "ta": "信息不足，仅记录标题，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.28878"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Mundo 可定制世界模型",
      "sum": "面向可定制化的世界模型研究。",
      "ta": "世界模型方向，与程序化世界生成有潜在关联，值得关注。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.37932"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "GuaVAE 引导对齐VAE训练",
      "sum": "面向潜扩散的端到端引导对齐VAE训练方法。",
      "ta": "生成模型底层训练技巧，与TA日常无直接接口，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.41506"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "ZETA 面向3A游戏的实时AGI",
      "sum": "提出面向前沿3A游戏的零号具身任务智能体。",
      "ta": "标题直指3A游戏内智能体，值得看其任务框架与引擎集成方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.36517"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "ThinkerBell 先理解再生成",
      "sum": "面向轨迹条件视频动作编辑的先理解后生成框架。",
      "ta": "视频动作编辑，与实时动画管线关联弱，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40295"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "PAN 2 概念与感知联合建模",
      "sum": "联合概念与感知建模以支持世界模拟与推演推理。",
      "ta": "世界模拟推理方向，偏研究，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38268"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Ref-Renderer 超越几何代理",
      "sum": "用外观感知的视频世界替代几何代理进行渲染。",
      "ta": "外观感知渲染与世界模型结合，对实时渲染替代方案有探索价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.41277"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "IrisMix 分层扩散妆容迁移",
      "sum": "基于分层扩散的可组合妆容迁移与编辑。",
      "ta": "角色面部贴图/妆容方向，关联有限，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35956"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "对抗式程序化建模学建筑室内",
      "sum": "用对抗式方法学习生成建筑室内布局的程序。",
      "ta": "程序化生成室内布局，对关卡/场景PCG工具有直接参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40922"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "SE-JEPA 自演化潜世界模型",
      "sum": "提出自演化的潜空间世界模型。",
      "ta": "世界模型研究动向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.39434"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Blender 新增节点式多物理仿真",
      "sum": "Flo-Dynamics框架支持火水烟、布料与刚体的GPU节点式仿真。",
      "ta": "节点式多物理仿真，可作植被/流体特效的离线预演与资产制作参考。",
      "src": "80 Level · 12-01",
      "url": "https://80.lv/articles/blender-gets-new-node-based-multiphysics-simulation-framework/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Unity URP 全息效果Shader教程",
      "sum": "用Shader Graph在URP中制作两种程序化全息效果。",
      "ta": "程序化实时特效的可定制做法，跨引擎思路可迁移到Niagara/材质。",
      "src": "80 Level · 12-01",
      "url": "https://80.lv/articles/how-to-create-hologram-effects-in-unity-urp-with-shader-graph/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Valve取消明年2月Steam新品节",
      "sum": "因AI生成游戏涌入导致提交积压，Valve取消2月Next Fest并承诺改进。",
      "ta": "平台审核与AI内容洪流的行业信号，影响独立发行节奏。",
      "src": "Game Developer · 12-01",
      "url": "https://www.gamedeveloper.com/pc/valve-cancels-february-2027-steam-next-fest-to-make-improvements"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "腾讯旗下Yager申请破产",
      "sum": "德国工作室Yager在多年波折项目后向当局申请破产。",
      "ta": "行业动态，与本職工作无直接关联，速览。",
      "src": "Game Developer · 11-30",
      "url": "https://www.gamedeveloper.com/business/german-studio-yager-files-for-bankruptcy-after-a-quarter-century"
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
      "Tech-Artists",
      "X（沿用上次本机抓取）"
    ],
    "missed": ""
  },
  "xStale": false
};
