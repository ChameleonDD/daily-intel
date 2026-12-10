// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月10日 · 周四",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>AMD开源四面体笼渲染</em> / <em>智能体闭环做Real2Sim</em> / <em>生成网格自动重拓扑</em>。其余按重要性自动排序，红色优先。",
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
      "title": "AMD开源四面体笼渲染",
      "sum": "AMD WorldMotion TetCageAPI 源码上线 GPUOpen，含两个笼构建器与五个光追示例。",
      "ta": "动画几何的四面体笼包裹可用于形变代理与碰撞，DX/Vulkan 光追示例可直接对照实现。",
      "src": "AMD GPUOpen · 12-09",
      "url": "https://gpuopen.com/learn/amd-worldmotion-tetcageapi/"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "rank": 2,
      "title": "智能体闭环做Real2Sim",
      "sum": "AHa-3D 让编码智能体写 Blender 程序，渲染比对后迭代修正，实现照片视频重建场景。",
      "ta": "程序化场景生成的新范式：渲染-比对-编辑闭环，可借鉴到工具链自动搭建与验证。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15487v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 3,
      "title": "生成网格自动重拓扑",
      "sum": "LCQRemesh 为动画做环线约束的四边面重网格，把稠密三角网格转成可动画拓扑。",
      "ta": "直击生成资产落地痛点：边环约束的四边化是绑定与形变的前置，值得评估接入管线。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14255v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "紧凑高斯体可视化",
      "sum": "VolGauss 学习紧凑高斯表示，相机导航高效渲染且快速响应传输函数编辑。",
      "ta": "体渲染的表示与传输函数交互思路，可参考其自适应分配策略。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15337v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "辐射度求解新解法",
      "sum": "提出两种确定性辐射度求解方法，含可证明收敛的负光遮挡处理。",
      "ta": "全局光照离线/预计算方向的数学进展，关注负光遮挡收敛性对漫反射 GI 的意义。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14693v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯子空间形变重建",
      "sum": "Evolving Gaussian Subspace 用自适应蒙皮权重做基于物理的形变重建逆仿真。",
      "ta": "低维子空间加速逆仿真，蒙皮权重自适应思路对形变代理有参考价值。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14247v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "3D重建智能体基准",
      "sum": "AgentReconArena 评测 VLM 智能体做 3D 重建，输出可编辑物体组成的结构化场景。",
      "ta": "关注其评测维度：可编辑结构化场景正是内容生产管线想要的输出形态。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15179v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "高斯头部风格化编辑",
      "sum": "Editability Map 引导 4D 高斯头部替身形变，保留身份与表情动作做风格迁移。",
      "ta": "风格化与动作保真的解耦手段，对角色资产风格化流程有借鉴。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14733v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "高斯泼溅不确定性校准",
      "sum": "为 3D 高斯泼溅做保形不确定性校准，量化重建结果的置信度。",
      "ta": "扫描资产质量评估可用置信度做筛选，减少人工挑拣。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.15426"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "参考图驱动仿真渲染",
      "sum": "RobotDLSS 从参考图像做 sim-to-real 渲染迁移。",
      "ta": "仿真到真实的渲染域迁移思路，与实时渲染降噪/超分命名相近但目标不同，注意区分。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14021"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "具身仿真200倍加速",
      "sum": "SpatialRT 为照片级具身仿真提供超 200 倍加速。",
      "ta": "大规模仿真吞吐优化思路，可关注其加速结构设计。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14607"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "掩码几何世界模型",
      "sum": "MaskWM 以掩码派生几何做物体中心的世界建模。",
      "ta": "物体级几何表示对场景程序化搭建与可编辑性有启发。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.07627"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "场景图引导视频扩散",
      "sum": "用场景图引导视频扩散模型生成。",
      "ta": "结构化条件控制生成的思路，速览即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.37241"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "文生图扩散蒸馏新法",
      "sum": "条件吸引与边缘排斥的扩散蒸馏方法。",
      "ta": "蒸馏加速方向，与实时生成相关但非直接管线技术。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14481"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "迪士尼机器人步态框架",
      "sum": "StyleWarp 用少量动画师手作步态循环生成可控速度的风格化运动。",
      "ta": "少量动画样本驱动程序化运动，与动画/程序化生成工具链思路相通。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/disney-research-develops-new-framework-for-more-controllable-robot-movement/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "18K三角面榴弹发射器",
      "sum": "作者详解 18,000 三角面 M79 道具建模，用高度细节在 Painter 做旧油污。",
      "ta": "武器道具的做旧与面数控制参考，Substance 高度细节流程可复用。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/3d-modeling-weathering-18k-triangle-m79-grenade-launcher-prop/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "星战剧集VFX拆解",
      "sum": "VFX 布局师分享《安多》镜头如何由视效团队制作。",
      "ta": "影视视效镜头布局拆解，可速览参考。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/vfx-layout-artist-on-disney-s-star-wars-series-shared-a-vfx-breakdown/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "沙特基金拟合并EA",
      "sum": "报道称沙特私人投资基金寻求将 EA 与 Savvy Games Group 合并。",
      "ta": "行业格局级变动，关注对引擎与工具链生态的潜在影响。",
      "src": "Game Developer · 12-09",
      "url": "https://www.gamedeveloper.com/business/report-saudi-private-investment-fund-seeks-to-merge-electronic-arts-with-savvy-games-group"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Paradox用AI做测试",
      "sum": "Paradox Tinto 工作室经理称用 AI 做崩溃调试、测试与内容写作。",
      "ta": "AI 进入 QA 与内容生产环节的实例，速览。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/apparently-paradox-uses-ai-to-debug-crashes-write-content-perform-testing-much-more/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "KOTOR重制预告泄露",
      "sum": "Xbox 商店早期列表出现《星球大战 KOTOR》重制预告，Saber 开发。",
      "ta": "行业动态速览。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/star-wars-kotor-remake-trailer-has-reportedly-surfaced-online/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "NCCL运行时诊断",
      "sum": "NVIDIA 发布 NCCL 运行时诊断，加速排查多卡多节点通信问题。",
      "ta": "分布式训练/渲染集群排障工具，速览备用。",
      "src": "NVIDIA · 12-09",
      "url": "https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/"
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
