// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月18日 · 周五",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>UE Fest 西雅图2027征稿</em> / <em>CCCL 浮点精度可调</em> / <em>RTX 扩散模型降延迟</em>。其余按重要性自动排序，红色优先。",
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
      "title": "UE Fest 西雅图2027征稿",
      "sum": "Unreal Fest 西雅图2027演讲征集开启，可提交分享议题。",
      "ta": "想对外分享植被工具或渲染管线经验，这是官方投稿入口。",
      "src": "Unreal Engine · 12-17",
      "url": "https://www.unrealengine.com/events/apply-to-present-at-unreal-fest-seattle-2027"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "CCCL 浮点精度可调",
      "sum": "NVIDIA CCCL 支持灵活选择浮点精度并做数值分析。",
      "ta": "Shader/工具链里精度与性能的权衡，可参考其精度分析思路。",
      "src": "NVIDIA · 12-17",
      "url": "https://developer.nvidia.com/blog/flexible-floating-point-precision-and-analysis-in-cccl/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "RTX 扩散模型降延迟",
      "sum": "Torch-TensorRT-RTX 可降低 RTX GPU 上扩散模型推理延迟。",
      "ta": "若用扩散模型做贴图/视频生成，这是本地推理加速的现成路径。",
      "src": "NVIDIA · 12-17",
      "url": "https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender 分镜工具进展",
      "sum": "Blender 官方介绍 Story Tools 分镜混合工作流及后续方向。",
      "ta": "做预演/分镜的 TA 可关注其与 Blender 管线的衔接方式。",
      "src": "Blender 开发博客 · 12-17",
      "url": "https://code.blender.org/2026/12/story-tools/"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "FSR 4.1.2 接入 UE 实践",
      "sum": "IllFonic 分享在 UE 插件中集成 FSR 超分与帧生成的经验。",
      "ta": "FSR 超分+帧生成在 UE 里的实际接入细节，值得对照自家管线。",
      "src": "AMD GPUOpen · 12-17",
      "url": "https://gpuopen.com/learn/illfonic-halloween-the-game-threadripper-fsr/"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "野外视频重建马匹运动",
      "sum": "PhysPony 从单目野外视频做物理感知的四足全局运动重建。",
      "ta": "四足动画重建思路，对生物运动与物理约束结合有参考价值。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29285v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无界3D高斯场景生成",
      "sum": "SceneRoll 用 Diffusion Forcing 生成稳定无界的室内3D高斯场景。",
      "ta": "程序化大场景生成的新路线，关注其误差累积控制方式。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29054v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "GPU 无矩阵曲面参数化",
      "sum": "NePO 用无矩阵多层预条件与学习优化实现 GPU 曲面参数化。",
      "ta": "替代 CPU 稀疏分解的 GPU 参数化方案，对 UV 展开工具有启发。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29053v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "3D人脸距离该保什么",
      "sum": "论文探讨人脸网格对齐后距离度量应保留哪些形状差异。",
      "ta": "角色面部资产比对与检索的度量设计参考。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29015v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "可动部件三平面高斯建模",
      "sum": "多部件三平面高斯泼溅实现可关节化物体的部件级建模。",
      "ta": "可动资产的高斯表示，对数字孪生与交互式资产管线有参考。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29009v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "无载波光栅神经全息",
      "sum": "边缘端通用神经全息方法，去除载波光栅与空间滤波依赖。",
      "ta": "AR/VR 光场重建方向，关注其高频相位伪影的处理。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.28516v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "能量引导的文本生成3D",
      "sum": "E-SDS 引入视角对齐能量判别器，缓解 SDS 几何过平滑。",
      "ta": "文本转3D几何质量提升，关注其对多视角一致性的改善。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.27926v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "移动机位动态城市场景重建",
      "sum": "RigiTree 无需相机位姿，从移动机位视频重建动态城市场景。",
      "ta": "实景采集转资产的免位姿重建思路，可用于场景扫描流程。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.27727v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "LLM 驱动参数化建模",
      "sum": "PromptMorph 用 LLM+Python+Grasshopper 生成建筑参数化模型。",
      "ta": "自然语言到参数化资产的流程探索，可类比植被程序化生成。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.27304v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "UE 渲染视频编辑数据对",
      "sum": "UE-Edit 用引擎渲染生成高一致性视频编辑指令数据对。",
      "ta": "用 UE 合成训练数据的思路，对自建 AI 数据管线有直接参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.21694"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "开放世界具身仿真器",
      "sum": "Pelican-Sim 2.0 提出统一世界模型仿真器用于具身交互。",
      "ta": "仿真环境与世界模型结合，关注其场景交互建模方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.28983"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "流式动作条件世界模型",
      "sum": "RoboForcing 实现跨形态的流式动作条件世界模型。",
      "ta": "流式世界模型推理架构，对实时仿真有参考意义。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.28590"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "3D 制作 Steam 胶囊图",
      "sum": "Godot 开发者用 3D 流程制作 Steam 胶囊图，称优于 PS。",
      "ta": "宣传图走 3D 管线的实操案例，可复用其渲染与合成思路。",
      "src": "80 Level · 12-17",
      "url": "https://80.lv/articles/godot-game-developer-creates-steam-capsule-art-using-3d/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender 手绘感动画",
      "sum": "Yota Tasaki 在 Blender 中制作 2D 手绘感 FF 风动画场景。",
      "ta": "非写实风格化渲染参考，关注其材质与光照处理。",
      "src": "80 Level · 12-17",
      "url": "https://80.lv/articles/see-how-this-mesmerizing-2d-like-painterly-final-fantasy-inspired-animation-was-made-in-3d/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GameMaker 裁员重组",
      "sum": "GameMaker 因商业模式调整进行重组并裁减未披露人数员工。",
      "ta": "引擎生态变动，关注其对小型项目工具链选择的长期影响。",
      "src": "Game Developer · 12-17",
      "url": "https://www.gamedeveloper.com/business/gamemaker-restructures-lays-off-undisclosed-number-of-staff"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Halo 工作室负责人离职",
      "sum": "报道称 Halo Studios 负责人 Pierre Hintze 将离职。",
      "ta": "3A 工作室人事变动，关注后续管线与项目走向。",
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
