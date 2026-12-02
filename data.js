// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月3日 · 周四",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>Shader Model 6.10 正式落地</em> / <em>视频模型当生成式渲染器</em>。其余按重要性自动排序，红色优先。",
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
      "cat": "tech",
      "imp": "hi",
      "rank": 1,
      "title": "Shader Model 6.10 正式落地",
      "sum": "DX12 Agility SDK 1.621 将 SM 6.10 带入零售，含线性代数；DirectStorage 1.4 加入 Zstd 压缩。",
      "ta": "SM 6.10 的线性代数指令与 DirectStorage 1.4 的 Zstd 都直接影响 Shader 与资源加载管线，需核对目标 Radeon 卡与驱动支持。",
      "src": "AMD GPUOpen · 12-02",
      "url": "https://gpuopen.com/learn/amd-directx12-agility-sdk-december-2026/"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 2,
      "title": "视频模型当生成式渲染器",
      "sum": "论文系统梳理视频模型作为生成式渲染器的基础、接口与系统设计。",
      "ta": "若视频模型真能承担渲染职责，会牵动实时管线与材质/光照的表达方式，值得先读其接口与系统章节。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02428"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "图像提取带材质的四边形网格",
      "sum": "QUADify 从图像提取规则四边形主导网格并带像素级细节与材质，针对艺术家工作流。",
      "ta": "直面三角面过多难进美术流程的痛点，四边形+材质输出对植被/道具资产重建有参考价值。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2612.00535v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "3D 资产外观连续编辑滑块",
      "sum": "SteerSlider 用文本命名属性加单标量滑块，对生成 3D 资产做连续外观编辑。",
      "ta": "程序化资产生成的可控性方向，可关注其属性解耦方式能否迁移到材质变体批量生成。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.01602v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "神经 SDF 稀疏血管重建",
      "sum": "HTP 用 Hessian Tube 先验在神经 SDF 上重建稀疏标注的细分支血管结构。",
      "ta": "细长高分支结构的重建先验思路，对植被枝干、藤蔓类细几何的程序化建模有借鉴意义。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2612.00468v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "交互世界模型长程一致性",
      "sum": "CohereWorld 强化交互式世界模型的空间与长程一致性。",
      "ta": "世界模型的一致性问题是实时交互场景的硬门槛，可关注其评测与约束手段。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02452"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "免训练循环视觉几何变换器",
      "sum": "LoopVGGT 提出免训练的循环式视觉几何 Transformer 方案。",
      "ta": "免训练即插的几何估计思路，对扫描重建与场景几何预处理流程有潜在价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38227"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "扩散 Transformer 差分激活量化",
      "sum": "Diff4Diff 为扩散 Transformer 提出差分激活量化方法。",
      "ta": "量化推理优化，与实时渲染无直接关系，仅作模型部署侧速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.36272"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "Hopper 上无 FP4 的 4bit KV 解码",
      "sum": "在无 FP4 硬件的 Hopper GPU 上实现 4bit KV-Cache 解码加速。",
      "ta": "纯推理侧优化，与图形管线无关，速览即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.30027"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "扩散后训练的价值辅助 RL",
      "sum": "VaRL 用价值辅助强化学习做扩散模型后训练。",
      "ta": "训练方法层面，与 TA 日常管线距离较远。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40610"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "实时开放世界视觉智能体基准",
      "sum": "LiveCraft 面向实时开放世界中的长程视觉智能体做基准评测。",
      "ta": "偏智能体评测，非渲染技术，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40397"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "具身世界模型评测升级",
      "sum": "WorldOlympiad 2.0 用自进化智能体与连续动作评估具身世界模型。",
      "ta": "评测框架，与游戏渲染无直接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.41757"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "文本转动作指标不可执行",
      "sum": "研究指出脚滑、穿地等运动学指标无法预测仿真人形机器人能否执行生成动作。",
      "ta": "提醒动作质量指标与实际可执行性脱节，做角色动画验证时可留意。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2612.00551v1"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "浏览器程序化光照纹理工具",
      "sum": "SHAPER 是一款免费的浏览器端程序化光照与纹理工具包。",
      "ta": "零安装的程序化纹理/光照工具，适合快速做材质原型与植被贴图试验。",
      "src": "80 Level · 12-02",
      "url": "https://80.lv/articles/free-browser-based-procedural-toolkit-for-lighting-texturing/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "自写涂抹拖影运动模糊系统",
      "sum": "Theodore Daley 拆解 YMA Painterly 着色器下的风格化高速追车，含自写 smear/streak 运动模糊。",
      "ta": "自写运动模糊+风格化着色器的组合思路，对做风格化特效与后期拖影有直接参考。",
      "src": "80 Level · 12-02",
      "url": "https://80.lv/articles/breakdown-stylized-high-speed-car-chase-with-yma-painterly-shaders/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "游戏级剪刀手爱德华角色",
      "sum": "Spyridon Boviatsos 用 Depp  likeness 制作游戏级爱德华模型，拆解剪刀刃雕刻与皮革材质。",
      "ta": "硬表面精细雕刻与写实皮革材质的完整拆解，可作角色材质参考。",
      "src": "80 Level · 12-02",
      "url": "https://80.lv/articles/recreating-edward-scissorhands-as-a-game-ready-3d-character/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "可编辑矢量科学配图生成",
      "sum": "Agent2Figure 通过几何编译生成可编辑矢量的有据可依科学配图。",
      "ta": "矢量几何编译思路可作图表/UI 生成参考，与游戏管线关联弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02439"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Arkane Lyon 传被 Xbox 出售",
      "sum": "报道称 Xbox 接近敲定将 Arkane Lyon 出售给神秘买家，交易允许其完成 Marvel's Blade。",
      "ta": "工作室易主影响项目排期与外包合作，关注 Blade 后续技术走向。",
      "src": "Game Developer · 12-01",
      "url": "https://www.gamedeveloper.com/business/report-a-mysterious-buyer-is-set-to-acquire-arkane-lyon-from-xbox"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "State of Decay 3 换发行转抢先",
      "sum": "原 Xbox 第一方的 State of Decay 3 改由 Secret Mode 发行，明年三月抢先体验。",
      "ta": "发行结构变动，关注其 UE 项目在抢先阶段的性能与内容节奏。",
      "src": "Game Developer · 12-02",
      "url": "https://www.gamedeveloper.com/business/state-of-decay-3-links-up-with-star-wars-galactic-racer-publisher-secret-mode"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GTA6 原声带登顶公告牌",
      "sum": "GTA VI 原声带成为首个登顶 Billboard 200 的游戏原声专辑。",
      "ta": "行业里程碑，与 TA 技术工作无关，速览。",
      "src": "Game Developer · 12-01",
      "url": "https://www.gamedeveloper.com/audio/grand-theft-auto-vi-the-album-debuts-at-number-one-on-the-billboard-top-200-the-first-video-game-soundtrack-to-ever-do-so"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "上古卷轴OL 关闭官方论坛",
      "sum": "ZeniMax 旗下 ESO 将关闭官方论坛，此前工作室经历大规模裁员。",
      "ta": "社区运营变动，速览即可。",
      "src": "80 Level · 12-02",
      "url": "https://80.lv/articles/the-elder-scrolls-online-is-closing-its-official-forums/"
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
