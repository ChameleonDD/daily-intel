// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月9日 · 周三",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>GS-Filter 抗锯齿高斯泼溅</em> / <em>神经纹理压缩可字节压缩</em> / <em>单图自动场景布光</em>。其余按重要性自动排序，红色优先。",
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
      "title": "GS-Filter 抗锯齿高斯泼溅",
      "sum": "提出神经滤波方案，抑制3DGS在焦距或距离变化时的针状伪影。",
      "ta": "3DGS实时渲染的锯齿伪影是落地痛点，滤波思路可直接借鉴到你的植被泼溅管线。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.12680v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 2,
      "title": "神经纹理压缩可字节压缩",
      "sum": "提出可字节压缩的特征网格，降低游戏高分辨率纹理包体。",
      "ta": "直击游戏包体与纹理内存，NTC在引擎内的两种部署方式值得细读。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.12666v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 3,
      "title": "单图自动场景布光",
      "sum": "用图像模型给未打光渲染视图打光，再反解出可复现的灯光。",
      "ta": "把布光从手工迭代变成反解问题，对场景灯光工具链有直接启发。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.12511v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "实时生成式渲染新框架",
      "sum": "EdenLive 支持从任意视觉参考做实时生成式渲染。",
      "ta": "实时生成式渲染若成立，会重塑材质与后处理的表现边界，值得跟踪。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.11880"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "稀疏化实现实时视频编辑",
      "sum": "面向 Minimax-H3 的稀疏化方案，推动实时视频编辑。",
      "ta": "稀疏化是实时化的通用杠杆，可对照你 Niagara 与后处理的性能取舍。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13358"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "逐射线深度增强前馈3DGS",
      "sum": "用逐射线深度分布改进前馈式3D高斯泼溅渲染质量。",
      "ta": "前馈3DGS的渲染质量提升，与程序化植被的泼溅表达路线相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13496"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "稀疏航拍生成城市网格",
      "sum": "MetroMesh 通过几何锚定的掩码体素补全，从稀疏航拍生成城市网格。",
      "ta": "城市级程序化生成与体素补全，对大规模场景搭建工具有参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13005"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "真实捕捉转可交互世界",
      "sum": "SimNet++ 从真实场景重建几何与物理结构，生成可交互世界。",
      "ta": "几何加物理结构的联合重建，是程序化场景与物理交互的交叉点。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.13621v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "3D场景可迁移编辑方向",
      "sum": "TAG-Edit3D 用自适应几何引导学习可迁移的3D场景编辑方向。",
      "ta": "单参考图跨视角编辑，关注其如何保持几何与无关内容不变。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.13320v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "任意亏格网格多立方体分割",
      "sum": "提出面向任意亏格网格的鲁棒多立方体分割流水线。",
      "ta": "多立方体映射是硬表面重拓扑基础，工具链层面可速览。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.12154v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "频谱追踪加速扩散采样",
      "sum": "用频谱追踪替代手工选频，加速扩散模型渐进分辨率采样。",
      "ta": "扩散加速偏AI生成侧，与实时渲染管线关联有限，速览即可。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.12113v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "视觉程序统一视频生成控制",
      "sum": "Program2Video 用视觉程序作为统一词汇，实现可控视频生成。",
      "ta": "程序化控制思路与你的程序化生成工作流同源，可看其控制粒度。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.13678v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "端侧高效图像生成编辑",
      "sum": "DreamLite2 用混合扩散Transformer实现端侧图像生成与编辑。",
      "ta": "端侧效率优化思路可参考，但与引擎渲染无直接关系。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.12225"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "世界模型需要多少记忆",
      "sum": "探讨世界模型所需记忆容量的问题。",
      "ta": "世界模型记忆机制偏研究，暂与实时渲染管线距离较远。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13504"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "单步扩散动态高斯混合",
      "sum": "GauBlend 用单步扩散构建动态高斯混合，实现单样本可动头部头像。",
      "ta": "高斯混合加扩散的组合，对角色类泼溅表达有间接参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38753"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Blender 复刻旗帜VFX",
      "sum": "分享快速制作发光飘动旗帜动画的 Blender 教程。",
      "ta": "发光飘动旗帜的做法可直接迁移到植被风动与发光特效的快速原型。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/learn-to-recreate-elreda-s-flag-vfx-from-the-zenless-zone-zero-prophecy-music-video/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "免费蜘蛛侠漫画着色器",
      "sum": "作者免费发布受蜘蛛侠宇宙启发的 Blender 漫画着色器。",
      "ta": "风格化着色器是材质表现的好样本，可拆解其描边与色阶实现。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/grab-this-free-spider-verse-inspired-comic-shader-for-blender/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Clip Studio 可画3D头部",
      "sum": "Clip Studio Paint 更新支持直接在3D头部模型上绘制。",
      "ta": "3D贴图绘制流程改进，对角色纹理工作流有小幅参考。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/clip-studio-paint-s-latest-update-lets-you-paint-on-3d-head-models/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "UE 助力叙事设计师作品集",
      "sum": "案例讲述叙事设计师如何借虚幻引擎扩展技能、打造作品集。",
      "ta": "偏职业成长向，可速览了解 UE 在非技术岗的用法。",
      "src": "Game Developer · 12-08",
      "url": "https://www.gamedeveloper.com/programming/how-unreal-engine-helped-this-narrative-designer-build-a-strong-portfolio-piece"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "育碧开发者暗藏反AI信息",
      "sum": "《雷曼》新作内含隐藏代码，触发抗议用AI取代人类开发者的文本。",
      "ta": "反映一线开发者对AI的态度，值得留意团队协作与工具引入的舆情。",
      "src": "Game Developer · 12-08",
      "url": "https://www.gamedeveloper.com/pc/ubisoft-developers-sneak-anti-ai-message-into-new-rayman-title"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Pardo 工作室上线即关停",
      "sum": "Rob Pardo 创立的 Bonfire Studios 在首作发售11天后宣布关闭。",
      "ta": "十年老将工作室速亡，提醒关注项目风险与团队稳定性。",
      "src": "Game Developer · 12-08",
      "url": "https://www.gamedeveloper.com/pc/blizzard-vet-rob-pardo-s-studio-announces-shutdown-eleven-days-after-game-launch"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "索尼设定光盘订单终期",
      "sum": "据报道索尼为新 PlayStation 光盘订单设定最终日期。",
      "ta": "实体媒介退场影响包体与资产分发策略，可速览。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/sony-reportedly-sets-final-date-for-new-playstation-disc-orders/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GTA6 领跑 BAFTA 提名",
      "sum": "GTA6 获 BAFTA 游戏奖17个奖项中11项提名。",
      "ta": "行业风向标，速览即可，无技术信息。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/gta-6-gets-nominated-in-11-out-of-17-bafta-games-awards-2027-categories/"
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
