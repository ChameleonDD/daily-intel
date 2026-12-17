// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月17日 · 周四",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>神经渲染学习纹理与动态光照</em> / <em>SDF 实时雕刻框架</em> / <em>复合织物真实感模拟</em>。其余按重要性自动排序，红色优先。",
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
      "title": "神经渲染学习纹理与动态光照",
      "sum": "Inferred Shading 用 GPU 引导的神经渲染学习场景纹理与动态光照，降低交互渲染开销。",
      "ta": "关注其如何把纹理与动态光照复杂度交给网络推断，对实时渲染管线的性能取舍有参考价值。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.25612v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "SDF 实时雕刻框架",
      "sum": "RT-Sculpt 用显式局部残差替代网络微调，实现神经隐式表面的实时交互雕刻。",
      "ta": "局部残差思路对程序化生成与 SDF 建模工具的实时编辑性能有借鉴意义。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.25433v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "复合织物真实感模拟",
      "sum": "针对被子、羽绒服等复合织物，同时模拟外壳与可压缩填充物的外观与形变。",
      "ta": "布料/填充物耦合模拟对角色服装与场景布料的真实感表现有参考价值。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.25751v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "按基因型生成 4D 植物",
      "sum": "PhenoGen 从重建的植物扫描生成逐基因型的 4D 植物生长序列。",
      "ta": "与植被程序化生成直接相关，可关注其从扫描到 4D 生长的重建与生成流程。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.25749v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "3D 编辑感知均匀滑块",
      "sum": "提出免训练的感知均匀滑块，让用户控制文本指令对 3D 资产的施加强度。",
      "ta": "对 3D 资产生成工具的可控性设计有启发，关注其免训练实现方式。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.27192v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "对齐变形空间复用形变",
      "sum": "AlignDeformer 学习对齐的变形空间，使一个形状上的形变可复用到其他形状。",
      "ta": "对 3D 资产变形与程序化编辑的跨资产复用有参考价值。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.26059v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "2D 表演可编程对象模型",
      "sum": "Vibe-Anime 用统一对象模型与同步空间计算，把 2D 表演组织为可保存修订的对象。",
      "ta": "对 2D 动画/表演工具的数据组织方式有速览价值。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.26712v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "物理化运动流形",
      "sum": "PMM 通过监督跟踪把运动生成器的输出物理化，减少不可执行的动作残差。",
      "ta": "对角色动画生成与物理约束结合的方向可速览。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.26671v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "形状空间上的谱标架场",
      "sum": "提出形状空间上的谱标架场，解决多参数形状空间特征函数交叉问题。",
      "ta": "偏几何处理理论，对形状分析与参数化方向可速览。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.26610v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "第一视角重建全身动作",
      "sum": "Comet 从第一视角观测逐步生长出全身动作，缓解手部与身体观测稀疏问题。",
      "ta": "对动捕与角色动画数据来源方向可速览。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.25656v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "编码智能体建 3D 世界基准",
      "sum": "3DSceneBench 用隐藏测试评估编码智能体构建的功能性、多用途 3D 世界。",
      "ta": "关注其评测维度，对程序化场景生成与智能体工具链评估有参考。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.25847v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "跨骨架动作迁移 BlendAnything",
      "sum": "BlendAnything 用扩散模型分离动作与骨骼结构，在不同角色骨架间混合与重定向动画。",
      "ta": "对动画重定向与角色管线自动化有直接参考价值。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/how-blendanything-transfers-motion-between-different-character-rigs/"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "姿态对齐多模态高斯泼溅",
      "sum": "PoseSpecGS 结合姿态对齐与光谱响应渲染的多模态高斯泼溅方法。",
      "ta": "对高斯泼溅与多模态渲染方向可速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.22300"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "数字世界模型预测基础设施物理",
      "sum": "Digital World Models 通过学习基础设施物理，在云端做前瞻预测。",
      "ta": "与游戏实时渲染关联弱，仅作世界模型方向速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.26213"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "GPU 加速 UV 打包插件",
      "sum": "UVPackmaster 4 同时调用 CPU 与全部 GPU，数秒内打包数千 UV 岛。",
      "ta": "对资产管线中的 UV 打包效率提升有直接价值，值得关注。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/pack-thousands-of-uv-islands-in-seconds-with-this-engine-accelerated-blender-add-on/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender 动画免费工具",
      "sum": "Animo for Maya 已移植到 Blender，另有免费工具简化 Blender 动画。",
      "ta": "对动画制作工具链可速览。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/make-blender-animation-easier-with-these-free-tools/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "EA 与 Savvy 合并成立新公司",
      "sum": "EA 与 Savvy Games Group 正式合并为 Savvy Entertainment，Andrew Wilson 任 CEO。",
      "ta": "行业格局变动，关注其对引擎与工具链生态的潜在影响。",
      "src": "Game Developer · 12-16",
      "url": "https://www.gamedeveloper.com/business/saudi-arabia-s-public-investment-fund-officially-merges-savvy-games-group-with-electronic-arts"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "任天堂整治 eShop 劣质克隆",
      "sum": "误导截图、复用资产、几乎不可玩的游戏可能被 Switch 与 Switch 2 eShop 下架。",
      "ta": "对资产合规与商店审核标准可速览。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/nintendo-is-cracking-down-on-eshop-slop-and-clones/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "1047 Games 复盘失败经历",
      "sum": "1047 Games 在裁员与 Empulse 失败后仍存续，公开复盘 Splitgate 与 Empulse 的困境。",
      "ta": "行业复盘案例，可速览。",
      "src": "Game Developer · 12-16",
      "url": "https://www.gamedeveloper.com/business/splitgate-developers-1047-games-reveal-they-are-still-around-in-postmortem-assessment"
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
