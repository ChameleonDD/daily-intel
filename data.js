// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月14日 · 周一",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>扩散模型蒸馏实时虚拟人</em> / <em>FLAME加入肌肉物理驱动</em> / <em>6G沉浸通信几何令牌传输</em>。其余按重要性自动排序，红色优先。",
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
      "title": "扩散模型蒸馏实时虚拟人",
      "sum": "将音频驱动说话头扩散模型蒸馏为6.6M参数自回归虚拟人，实现实时交互。",
      "ta": "关注其蒸馏配方能否迁移到游戏内实时面部动画与虚拟人管线。",
      "src": "arXiv · cs.GR · 12-11",
      "url": "https://arxiv.org/abs/2612.18661v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "FLAME加入肌肉物理驱动",
      "sum": "MyoFLAME为FLAME统计人脸模型引入逆物理肌肉激活，解释面部形变成因。",
      "ta": "参数化人脸模型增加解剖层，可用于更可信的面部动画与表演捕捉。",
      "src": "arXiv · cs.GR · 12-11",
      "url": "https://arxiv.org/abs/2612.18467v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "6G沉浸通信几何令牌传输",
      "sum": "VGTT以前馈视觉几何令牌传输，同步3D物理世界与数字孪生。",
      "ta": "实时几何属性传输思路，可留意其对远程渲染/数字孪生同步的启发。",
      "src": "arXiv · cs.GR · 12-11",
      "url": "https://arxiv.org/abs/2612.18012v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "图像自动转刺绣针迹文件",
      "sum": "EmbroiderAnything从自然图像生成机器可读刺绣针迹文件，免手工数字化。",
      "ta": "图像到结构化工艺数据的生成思路，可类比程序化纹理/图案生成流程。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.17744v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "帧感知稀疏注意力加速视频扩散",
      "sum": "Frame Attention提出帧感知稀疏注意力，提升视频扩散生成效率。",
      "ta": "视频扩散推理加速方案，对实时视频生成与特效管线有参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.16349"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "视频生成管线评估诊断框架",
      "sum": "Vibrics用于评估、诊断并改进视频生成管线。",
      "ta": "可作为评估视频生成工具链质量的参考框架。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.12662"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "实时直播角色替换",
      "sum": "Loxi-Edit实现实时参考引导的角色替换，面向直播视频流。",
      "ta": "实时视频角色替换技术，可关注其在虚拟主播/实时特效中的应用潜力。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.12697"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "度量代理几何估计",
      "sum": "MAGE利用偶然标尺进行度量级代理几何估计。",
      "ta": "度量级几何估计对场景重建与资产制作有潜在参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17342"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "巨手神游戏原型技术解析",
      "sum": "80 Level介绍Osuika巨手神游戏原型的概念与技术细节。",
      "ta": "可速览其原型实现思路，寻找交互与视觉表现灵感。",
      "src": "80 Level · 12-14",
      "url": "https://80.lv/articles/this-weird-god-game-lets-you-play-as-giant-hand/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Wētā FX融合定格与数字VFX",
      "sum": "Wētā FX与LAIKA分享在定格动画《Wildwood》中融合数字VFX的细节。",
      "ta": "数字VFX与定格实拍融合的流程细节，对混合管线与材质匹配有参考。",
      "src": "80 Level · 12-14",
      "url": "https://80.lv/articles/how-w-t-fx-brought-digital-vfx-to-laika-s-stop-motion-film-wildwood/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "生化奇兵重制扩展销魂城",
      "sum": "艺术总监透露重制版将扩展销魂城、现代化战斗，并用新技术呈现场景。",
      "ta": "关注其用现代技术重建经典场景的美术与渲染方向。",
      "src": "80 Level · 12-14",
      "url": "https://80.lv/articles/bioshock-remake-will-expand-rapture-modernize-combat-more/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "任天堂eShop封杀低质山寨",
      "sum": "任天堂更新eShop指南，禁止缺乏审核与质量控制的低质山寨游戏。",
      "ta": "平台质量门槛收紧，对独立团队上线策略有影响。",
      "src": "Game Developer · 12-14",
      "url": "https://www.gamedeveloper.com/console/nintendo-appears-to-update-eshop-guidelines-to-bar-extremely-low-effort-games"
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
