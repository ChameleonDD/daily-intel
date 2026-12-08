// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月8日 · 周二",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>冻结扩散模型变可控渲染器</em> / <em>Vidu S3 主打实时交互与游戏</em>。其余按重要性自动排序，红色优先。",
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
      "title": "冻结扩散模型变可控渲染器",
      "sum": "AMD GPUOpen 介绍 SIGGRAPH Asia 2026 的 DAGS，将冻结图像扩散模型转为可控渲染器。",
      "ta": "关注它如何从噪声路径追踪输入独立操控几何与外观，与实时降噪/生成式渲染管线思路直接相关。",
      "src": "AMD GPUOpen · 12-07",
      "url": "https://gpuopen.com/learn/dags-generative-rendering-research/"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "rank": 2,
      "title": "Vidu S3 主打实时交互与游戏",
      "sum": "Vidu S3 论文标题强调实时交互、编辑与代码驱动的游戏生成。",
      "ta": "标题直接点名实时与游戏，值得看其交互延迟与编辑方式是否能接入引擎侧工作流。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05429"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "单图重建视觉物理一致场景",
      "sum": "VibeShaping 从单视图图像重建兼顾视觉对齐与物理稳定性的组合式 3D 场景。",
      "ta": "可关注其如何平衡外观拟合与物理约束，对程序化场景摆放与碰撞合理性有参考价值。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11034v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "3D 资产面向下游任务分部件",
      "sum": "TaskPart 将生成的单一融合 3D 表面按下游任务需求分解为部件。",
      "ta": "生成资产常是整块网格，部件化对绑定、植被/道具拆分与后续工具链处理有直接意义。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11164v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "动物毛发基于发丝重建新法",
      "sum": "PatchLocks 用几何条件化的 patch 扩散先验重建动物毛发发丝，避开人类头发共享头皮图限制。",
      "ta": "毛发/植被类发丝重建思路可借鉴，关注其多视角优化成本是否比逐只数小时优化更低。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10527v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "蒙皮权重姿态插值平滑优化",
      "sum": "PIS 提出姿态插值平滑性指标，用于精修自动绑定产生的蒙皮权重。",
      "ta": "针对 LBS 糖纸伪影的权重精修，对角色/植被骨骼动画质量与自动绑定流程有实用价值。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10443v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "前馈 3DGS 覆盖感知支架精修",
      "sum": "CoReSplat 为前馈 3D 高斯泼溅提出覆盖感知的 scaffold 精修方法。",
      "ta": "3DGS 质量与覆盖问题直接影响场景重建资产可用性，可关注其是否利于实时渲染部署。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05662"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "视频转可编辑参数化 CAD",
      "sum": "VidCADeau 结合人类相机运动，从视频生成可执行的 CadQuery 程序。",
      "ta": "关注其从观测推断建模操作的能力，对硬表面资产参数化重建流程有启发。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10776v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "文本图像多模态生成 CAD",
      "sum": "CADeau 从自然语言与图像生成可执行 CadQuery 程序的可编辑 CAD 模型。",
      "ta": "可编辑几何生成对硬表面道具与模块化资产管线有潜在价值，注意其输出为 CAD 程序而非网格。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10754v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "可微半空间基元紧凑 CSG 抽象",
      "sum": "用可微半空间基元做 3D 形状 CSG 抽象，在紧凑参数与精度间取平衡。",
      "ta": "程序化建模与形状抽象思路可速览，关注其参数规模是否适合运行时生成。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10607v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "单图化身建模为神经动力系统",
      "sum": "将单图 3D 化身建模为神经动力系统，使服装随运动与环境自然响应。",
      "ta": "服装动态响应思路可速览，与角色布料模拟方向相关但偏离线重建。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10476v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "统一几何与运动的服装重建",
      "sum": "DressFlow 联合恢复服装细节几何与稠密跨帧运动，弥补现有采集数据缺失。",
      "ta": "布料动态数据采集与重建，可速览其对物理参数估计的潜在用途。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10442v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "扁平点云 Transformer 主干",
      "sum": "JPT 用固定空间分辨率与通道宽度的标准注意力构建扁平点云 Transformer。",
      "ta": "点云处理去专用结构的思路可速览，与 3D 资产理解后端相关。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11389v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "连续域条带切割图像缩放",
      "sum": "书法切割在连续图像域用条带切割替代像素缝，实现内容感知缩放。",
      "ta": "纹理/贴图内容感知缩放思路可速览，与 TA 日常贴图处理关联较弱。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11431v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "先规划物体运动再生成像素",
      "sum": "提出在像素生成前先规划物体运动的图生视频方法。",
      "ta": "运动先验对可控视频生成有意义，可关注其是否利于引擎内预演或特效参考生成。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.10531"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "多模态多保真世界建模数据集",
      "sum": "WorldRender 提供面向代理条件世界建模的多模态多保真数据集。",
      "ta": "世界模型数据构建可速览，关注其代理条件是否可用于引擎内场景模拟。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.11702"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "多主体视频运动轨迹身份解耦",
      "sum": "MoTIF 对多主体视频生成中的运动、轨迹与身份进行分解。",
      "ta": "多主体可控生成可速览，与特效/角色参考视频制作有间接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.10066"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Substance 复刻经典灰塑料质感",
      "sum": "教程分享在 Substance 3D Painter 中还原经典 PlayStation 灰色塑料材质的方法。",
      "ta": "硬表面塑料材质制作细节可作材质库参考，关注其粗糙度与磨损层搭建思路。",
      "src": "80 Level · 12-08",
      "url": "https://80.lv/articles/how-to-make-realistic-gray-plastic-texture-of-the-classic-playstation-console-in-substance-3d-painter/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Aseprite 获类 Blender 3D 编辑器",
      "sum": "新工具为 Aseprite 加入类 Blender 的 3D 编辑器，支持模型绘制与展开。",
      "ta": "像素工作流接入 3D 绘制/UV 展开，对贴图与低模资产流程有工具链参考价值。",
      "src": "80 Level · 12-07",
      "url": "https://80.lv/articles/aseprite-gets-blender-like-3d-editor-with-this-new-tool/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "RuneScape 升级画面并测 Vulkan",
      "sum": "Jagex 谈在保留经典风格前提下更新 Gielinor 视觉，并测试 Vulkan 支持。",
      "ta": "老项目渲染后端迁移到 Vulkan 的实践，对管线兼容与视觉保真取舍有参考。",
      "src": "80 Level · 12-08",
      "url": "https://80.lv/articles/how-jagex-is-updating-runescape-without-losing-its-old-school-charm/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "2026 游戏业忠诚度创新低",
      "sum": "InGame Job 报告显示欧洲游戏业在持续裁员下从业者忠诚度创纪录走低。",
      "ta": "行业环境速览，涉及薪资、AI 采用与工作条件，与个人职业判断相关。",
      "src": "80 Level · 12-07",
      "url": "https://80.lv/articles/in-2026-games-industry-loyalty-hits-record-low-amid-ongoing-layoffs/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Ananta 定档 2027 年 1 月",
      "sum": "都市开放世界 RPG Ananta 将于 2027 年 1 月 15 日登陆 PS5，公布新实机。",
      "ta": "开放世界新作动态速览，可留意其都市场景与动作系统的呈现水准。",
      "src": "PlayStation Blog · 12-08",
      "url": "https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/"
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
