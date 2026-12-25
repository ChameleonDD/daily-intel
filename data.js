// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月25日 · 周五",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>3DGS自适应多图元混合</em> / <em>GPU光追架构逆向建模</em> / <em>可变形体碰撞神经算子</em>。其余按重要性自动排序，红色优先。",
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
      "title": "3DGS自适应多图元混合",
      "sum": "提出按局部内容自适应选择图元类型的3DGS重建方法，避免全场景单一图元开销。",
      "ta": "植被/场景重建若用3DGS，可关注按区域切换图元以压缩表示成本。",
      "src": "arXiv · cs.GR · 12-24",
      "url": "https://arxiv.org/abs/2612.40857v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "GPU光追架构逆向建模",
      "sum": "用竞争时序模型设计探针，逆向刻画GPU光追中着色器与固定硬件的行为。",
      "ta": "做光追性能分析时，可参考其对命中反馈时序与资源争用的建模思路。",
      "src": "arXiv · cs.GR · 12-24",
      "url": "https://arxiv.org/abs/2612.40742v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "可变形体碰撞神经算子",
      "sum": "提出成对神经能量算子，提升多物体可变形碰撞动力学预测的可扩展性。",
      "ta": "偏物理仿真研究，与实时渲染管线关联有限，速览即可。",
      "src": "arXiv · cs.GR · 12-24",
      "url": "https://arxiv.org/abs/2612.40383v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "感知引导渲染代码搜索",
      "sum": "用人类视觉感知引导在渲染算法设计空间中搜索降本优化方案。",
      "ta": "与材质/Shader性能优化思路相通，可借鉴其感知驱动的搜索框架。",
      "src": "arXiv · cs.GR · 12-24",
      "url": "https://arxiv.org/abs/2612.40376v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "可控生物物理人脸生成",
      "sum": "生成兼顾几何与生物物理属性的写实人脸，支持外观与属性编辑。",
      "ta": "偏角色生成方向，与植被/特效本职关联弱。",
      "src": "arXiv · cs.GR · 12-24",
      "url": "https://arxiv.org/abs/2612.40133v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "单目四足动物3D运动恢复",
      "sum": "从单目视频恢复重力对齐世界坐标下的四足动物3D运动，跨物种。",
      "ta": "可作角色动画参考数据来源，非实时渲染核心。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.39975v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "自回归生成可仿真3D资产",
      "sum": "自底向上自回归生成带关节结构的3D资产，可直接用于物理仿真。",
      "ta": "程序化资产生成若需接入仿真，可关注其部件与关节的生成方式。",
      "src": "arXiv · cs.GR · 12-23",
      "url": "https://arxiv.org/abs/2612.39800v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "无VAE流式参考渲染",
      "sum": "PixRenderer提出无VAE的流式生成式参考渲染方案。",
      "ta": "生成式渲染新方向，摘要信息有限，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.41443"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "动作条件世界模型可靠性",
      "sum": "DreamTamer改进动作条件世界模型，从偶然采样走向可靠预测。",
      "ta": "与世界模型/仿真相关，非实时渲染直接相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.39173"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "角色美术幕后解析",
      "sum": "Eternal Strands角色美术分享羽毛导师角色Oria的建模与贴图流程。",
      "ta": "可看羽毛类角色材质与贴图处理手法。",
      "src": "80 Level · 12-24",
      "url": "https://80.lv/articles/eternal-strands-character-artist-shared-a-behind-the-scenes-look-at-oria/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "眼球软体组织仿真",
      "sum": "Alex Samorodov展示眼球软体与组织仿真的制作探索。",
      "ta": "软体/组织仿真案例，可参考其形变表现。",
      "src": "80 Level · 12-24",
      "url": "https://80.lv/articles/this-creepy-eyeball-is-feeling-christmas-spirit/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "2026年度3D软件工具盘点",
      "sum": "回顾2026年建模、动画、VFX与游戏引擎领域的主要软件发布与新工具。",
      "ta": "一次性梳理全年工具链变化，适合查漏补缺。",
      "src": "80 Level · 12-24",
      "url": "https://80.lv/articles/2026-recap-the-biggest-3d-software-releases-new-tools/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "全球游戏市场达2169亿美元",
      "sum": "GamesIndustry.biz年度信息图显示全球游戏市场2169亿美元，GTA6为2026最大作。",
      "ta": "行业大盘参考，与TA日常无直接关联。",
      "src": "80 Level · 12-24",
      "url": "https://80.lv/articles/global-games-market-value-stands-at-usd216-9b-gta-6-is-the-biggest-title-of-2026-more/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender表面贴花工具",
      "sum": "Jesse Miettinen发布一款改善表面贴花效果的Blender工具。",
      "ta": "贴花类小工具，可关注其投影与融合实现。",
      "src": "80 Level · 12-24",
      "url": "https://80.lv/articles/handy-blender-tool-for-better-surface-decals/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "222三角面低模角色",
      "sum": "Vivini演示如何用仅222个三角面制作低多边形3D角色。",
      "ta": "极限低模案例，可看其剪影与面数分配取舍。",
      "src": "80 Level · 12-24",
      "url": "https://80.lv/articles/how-to-create-low-poly-3d-character-with-just-222-triangles/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "纽约时报脑力游戏跨平台",
      "sum": "纽约时报分享从Wordle到Connections的跨平台游戏运营经验。",
      "ta": "偏产品运营话题，与TA工作无关。",
      "src": "Game Developer · 12-24",
      "url": "https://www.gamedeveloper.com/mobile/gdc-side-quest-what-wordle-and-connections-taught-the-new-york-times-about-making-crossplay"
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
