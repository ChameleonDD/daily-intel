// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月12日 · 周六",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>GTA6横扫TGA2026</em>。其余按重要性自动排序，红色优先。",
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
      "cat": "biz",
      "imp": "mid",
      "title": "TGA2026公布32款PS新作",
      "sum": "PlayStation官方汇总TGA 2026上公布的32款将登陆PS平台的新作与预告。",
      "ta": "可快速扫一遍新作名单，判断哪些项目可能涉及植被/特效管线需求。",
      "src": "PlayStation Blog · 12-11",
      "url": "https://blog.playstation.com/2026/12/10/the-game-awards-2026-highlights-27-games-coming-to-playstation/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "TGA2026新作揭晓汇总",
      "sum": "80 Level盘点TGA 2026最佳新作揭晓，含BioShock新作、Injustice 3等。",
      "ta": "新作阵容速览，可留意哪些3A项目后续会放出渲染/特效技术分享。",
      "src": "80 Level · 12-11",
      "url": "https://80.lv/articles/best-new-game-reveals-from-the-game-awards-2026/"
    },
    {
      "cat": "biz",
      "imp": "hi",
      "rank": 1,
      "title": "GTA6横扫TGA2026",
      "sum": "Rockstar的GTA6在TGA 2026几乎包揽所有提名奖项，行业格局一边倒。",
      "ta": "行业级事件，GTA6的开放世界渲染与规模技术仍是实时图形标杆，值得持续跟踪其技术分享。",
      "src": "Game Developer · 12-11",
      "url": "https://www.gamedeveloper.com/console/untitled"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "开发者TGA呼吁政治诉求",
      "sum": "多位开发者在TGA现场呼吁Free Palestine，Xbox回应抵制行动。",
      "ta": "行业舆情，与TA技术工作无直接关联，速览即可。",
      "src": "Game Developer · 12-11",
      "url": "https://www.gamedeveloper.com/business/multiple-devs-call-for-free-palestine-at-game-awards-bucking-years-long-trend"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "非付费玩家也能变现",
      "sum": "文章讨论以非打断式游戏内广告把非付费玩家转化为新收入来源。",
      "ta": "商业化思路，与渲染/工具链无关，仅作行业背景了解。",
      "src": "80 Level · 12-11",
      "url": "https://80.lv/articles/you-re-missing-money-non-paying-players-can-still-be-a-revenue-stream/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "实时画平台本地合作游戏",
      "sum": "Linebound让玩家实时绘制平台，合作抵达出口。",
      "ta": "实时绘制平台涉及运行时几何生成，可留意其实现思路，但信息量有限。",
      "src": "80 Level · 12-12",
      "url": "https://80.lv/articles/this-local-co-op-game-challenges-you-to-draw-platforms-in-real-time/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "直到黎明2配乐与作曲公布",
      "sum": "PlayStation公布Until Dawn 2作曲与原声细节，并展示新实机。",
      "ta": "音频向资讯，与TA渲染/特效方向关联弱，速览。",
      "src": "PlayStation Blog · 12-12",
      "url": "https://blog.playstation.com/2026/12/11/the-music-of-until-dawn-2-composer-revealed-soundtrack-detailed/"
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
