// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年11月30日 · 周一",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>4D椭球体精确体渲染</em> / <em>Kiln异步流生成美术网格</em> / <em>PlantWeaver生成可仿真植物群</em>。其余按重要性自动排序，红色优先。",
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
      "title": "4D椭球体精确体渲染",
      "sum": "4EVER用4D椭球体沿光线积分，解决4D高斯体视频的闪烁与混叠。",
      "ta": "体视频重建的精确积分方案，可关注其对动态场景时序稳定性的处理思路。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.37956v1"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "rank": 2,
      "title": "Kiln异步流生成美术网格",
      "sum": "Kiln用异步扩散流在保持拓扑完整下做局部编辑与复杂度控制。",
      "ta": "面向美术的网格生成+局部编辑，值得看其拓扑保持与显式复杂度控制机制。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.37349v1"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "rank": 3,
      "title": "PlantWeaver生成可仿真植物群",
      "sum": "LLM智能体从文本生成植物学可信、可直接仿真的植物种群。",
      "ta": "与植被工具方向强相关，重点看其物种参数化与仿真就绪资产的生成管线。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.36896v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "TOPFlow低模顶点生成",
      "sum": "TOPFlow用树状八叉树占用后验流生成低模网格顶点。",
      "ta": "低模顶点生成的稀疏八叉树表示，可参考其保持局部几何一致性的做法。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.37005v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Rattan结构化离散流生成网格",
      "sum": "Rattan用结构化离散流直接学习变基数顶点集与连通性的分布。",
      "ta": "免序列化的网格生成思路，关注其对拓扑连通性建模的方式。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.36991v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Edit2MeshGS场景编辑兼重建",
      "sum": "Edit2MeshGS用2D高斯泼溅桥接3D场景编辑与网格重建。",
      "ta": "编辑后仍能可靠重建网格，关注其避免几何退化与残留结构的策略。",
      "src": "arXiv · cs.GR · 11-26",
      "url": "https://arxiv.org/abs/2611.36186v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "MeshAxiom可编程世界3D栈",
      "sum": "MeshAxiom提出面向智能体的可编程世界3D基础栈。",
      "ta": "程序化世界生成的基础设施思路，可速览其资产与场景的组织范式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.36484"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "MaLiang从数字绘制可玩游戏世界",
      "sum": "MaLiang从数值输入绘制出可交互的游戏世界。",
      "ta": "程序化世界生成方向，关注其从抽象输入到可玩场景的映射方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35782"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "MemoRenderer几何对齐记忆渲染",
      "sum": "MemoRenderer用几何对齐记忆做代码驱动的生成式世界渲染。",
      "ta": "生成式世界渲染中的几何一致性保持，值得看其记忆机制设计。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.37359"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "FiatLux视频重打光",
      "sum": "FiatLux用光图与互易光照学习实现视频重打光。",
      "ta": "视频重打光方案，可关注其对光照一致性与互易性的建模。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35735"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "交互视频世界持久外观",
      "sum": "A Mesh to Remember为交互式视频世界提供持久外观的网格表示。",
      "ta": "交互视频世界的时序外观一致性，速览其网格承载外观的思路。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.32445"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "ICAD网格反推CAD程序",
      "sum": "ICAD用搜索式算法从三角网格重建CAD程序，可在桌面CPU运行。",
      "ta": "逆向重建管线，关注其基元检测与多阶段流程的精度效率平衡。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.37246v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "胶片风格迁移自动化",
      "sum": "Film Look Transfer研究将新素材匹配到既定调色风格的方法。",
      "ta": "调色风格迁移，可速览其色板、色调与质感匹配的建模。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.37237v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "曲线空间补全矢量图",
      "sum": "Underdraw在曲线空间补全被遮挡内容，实现非模态图像矢量化。",
      "ta": "矢量化中的遮挡补全，速览其曲线空间补全思路。",
      "src": "arXiv · cs.GR · 11-26",
      "url": "https://arxiv.org/abs/2611.36075v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "体积肌肉驱动全身运动",
      "sum": "VolMusCo用体积肌肉与骨架双向耦合实现全身运动控制。",
      "ta": "角色运动仿真，关注肌肉-骨架双向耦合的物理建模。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.36883v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "共旋弹性奇异性分析",
      "sum": "论文分析共旋弹性Hessian中分母消失对应的真实能量奇异性。",
      "ta": "物理仿真数值稳定性，速览其对奇异性判定的数学结论。",
      "src": "arXiv · cs.GR · 11-27",
      "url": "https://arxiv.org/abs/2611.37613v1"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "EA取消星战项目实机泄露",
      "sum": "EA被取消的代号Orca星战项目三分钟实机片段流出。",
      "ta": "行业动态，速览即可，无直接技术信息。",
      "src": "80 Level · 11-30",
      "url": "https://80.lv/articles/gameplay-from-ea-s-canceled-star-wars-game-codenamed-orca-surfaced-online/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Romero称Quake需更多关注",
      "sum": "id联合创始人John Romero表示Quake系列应获更多重视。",
      "ta": "行业言论，速览即可。",
      "src": "80 Level · 11-30",
      "url": "https://80.lv/articles/id-software-co-founder-john-romero-says-quake-needs-more-attention/"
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
