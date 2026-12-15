// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月16日 · 周三",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>DX着色器模型6.10与RTX几何</em>。其余按重要性自动排序，红色优先。",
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
      "title": "DX着色器模型6.10与RTX几何",
      "sum": "NVIDIA汇总DirectX Agility SDK 1.621、SM 6.10与RTX Mega Geometry三项游戏开发更新。",
      "ta": "SM 6.10与Mega Geometry直接关系着色器与几何管线，值得评估对UE5渲染路径的影响。",
      "src": "NVIDIA · 12-15",
      "url": "https://developer.nvidia.com/blog/whats-new-for-game-developers-directx-shader-model-6-10-and-rtx-mega-geometry/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE面部绑定工作坊免费开放",
      "sum": "Epic开发者社区免费开放五天Face Rig Workshop，含项目文件可自建面部绑定。",
      "ta": "面部绑定流程与项目文件可直接参考，适合角色管线搭建时对照学习。",
      "src": "Unreal Engine · 12-15",
      "url": "https://www.unrealengine.com/learning/learn-face-rigging-in-unreal-engine-with-the-face-rig-workshop"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "各向异性反射神经表面渲染",
      "sum": "ShinySDF提出神经表面渲染方法，重建各向异性反射材质的外观。",
      "ta": "各向异性高光与切线框架的联合建模，对材质表现与重建管线有参考价值。",
      "src": "arXiv · cs.GR · 12-14",
      "url": "https://arxiv.org/abs/2612.22592v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "解耦外观与运动的动态高斯",
      "sum": "DAMN-GS将运动围绕场景结构组织，让细节图元共享紧凑变形场，降低逐帧计算。",
      "ta": "动态GS的运动计算与外观密度解耦，对实时动态场景的性能优化思路有启发。",
      "src": "arXiv · cs.GR · 12-14",
      "url": "https://arxiv.org/abs/2612.22321v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "小模型以代码生成3D资产",
      "sum": "Dust提出Sand3D建模语言与结构化训练数据，让小开源模型写出3D资产程序。",
      "ta": "程序化生成3D资产的代码化路线，与植被/场景工具链的自动化方向相关。",
      "src": "arXiv · cs.GR · 12-13",
      "url": "https://arxiv.org/abs/2612.20963v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "3D程序反馈基准评测",
      "sum": "论文基准化编码代理生成3D程序时的反馈机制，区分代理所见与验证器所验。",
      "ta": "3D生成代理的验证闭环设计，对程序化资产生成工具的可控性有参考。",
      "src": "arXiv · cs.GR · 12-13",
      "url": "https://arxiv.org/abs/2612.20801v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "可微参数曲面水密网格重建",
      "sum": "VoxWeave通过可微参数曲面从多视角图像重建水密网格。",
      "ta": "水密网格对物理模拟与下游管线关键，重建质量值得关注。",
      "src": "arXiv · cs.GR · 12-13",
      "url": "https://arxiv.org/abs/2612.20533v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "插画角色自动绑定动画",
      "sum": "Waifu2D以代理系统为插画角色生成可响应输入的动画，替代手工分层绑定。",
      "ta": "2D角色绑定自动化，对VTuber与2D游戏角色动画管线有直接参考。",
      "src": "arXiv · cs.GR · 12-12",
      "url": "https://arxiv.org/abs/2612.20310v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "无流体模拟的冲浪平衡控制",
      "sum": "论文提出不依赖水体模拟的冲浪式平衡控制方法，降低流体环境控制成本。",
      "ta": "流体环境角色控制的低成本替代方案，对水体交互玩法有参考。",
      "src": "arXiv · cs.GR · 12-12",
      "url": "https://arxiv.org/abs/2612.20106v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "文本驱动人形动作扩散",
      "sum": "论文将文本驱动人形控制建模为动作扩散，减少对独立跟踪器的依赖。",
      "ta": "动作生成与跟踪解耦的思路，对角色动画管线有参考价值。",
      "src": "arXiv · cs.GR · 12-14",
      "url": "https://arxiv.org/abs/2612.22772v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "矢量插画笔画区域耦合生成",
      "sum": "CelVec提出耦合笔画与色区的矢量插画生成方法，输出可编辑矢量图。",
      "ta": "可编辑矢量资产生成，对2D美术与UI资产流程有潜在参考。",
      "src": "arXiv · cs.GR · 12-14",
      "url": "https://arxiv.org/abs/2612.21794v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "声学浮雕神经逆向设计",
      "sum": "论文用神经逆向设计生成声学扩散浮雕，兼顾散射效果与视觉外观。",
      "ta": "几何与声学性能联合优化，对场景装饰几何的程序化设计有启发。",
      "src": "arXiv · cs.GR · 12-13",
      "url": "https://arxiv.org/abs/2612.20825v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "掌上全身动作导演系统",
      "sum": "PocketTAKE支持用中英文描述与定时姿态或关键帧来导演全身动作。",
      "ta": "关键帧+文本的动作导演方式，对动画预演与动作生成工具设计有参考。",
      "src": "arXiv · cs.GR · 12-13",
      "url": "https://arxiv.org/abs/2612.20783v1"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "Unity浅水模拟实现教程",
      "sum": "Jan Mróz分享Unity中实现简单高效浅水模拟的分步教程。",
      "ta": "浅水模拟的轻量实现思路，对水体特效与性能取舍有直接参考。",
      "src": "80 Level · 12-15",
      "url": "https://80.lv/articles/how-to-implement-basic-shallow-water-simulation-in-unity/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "UE5巫师风奇幻集市城镇",
      "sum": "Julian Cutrone展示UE5奇幻集市城镇环境并附详细拆解。",
      "ta": "环境搭建与材质拆解，可参考其场景组织与氛围处理。",
      "src": "80 Level · 12-15",
      "url": "https://80.lv/articles/explore-this-beautiful-the-witcher-inspired-fantasy-market-town-in-ue5/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "指环王剧集VFX拆解",
      "sum": "DNEG发布《指环王：力量之戒》第三季VFX拆解，含CG环境、熔岩特效与军队模拟。",
      "ta": "熔岩FX与大规模模拟的拆解，对流体特效与群集模拟有参考。",
      "src": "80 Level · 12-15",
      "url": "https://80.lv/articles/dneg-released-a-vfx-breakdown-for-season-3-of-the-lord-of-the-rings-the-rings-of-power/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "流放之路2触手动画手K",
      "sum": "《流放之路2》动画师展示全手工制作的触手动画作品。",
      "ta": "手工触手动画的节奏与形变处理，对生物类动画有参考。",
      "src": "80 Level · 12-15",
      "url": "https://80.lv/articles/path-of-exile-2-animator-shows-his-tentacle-animation-work/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "日本手机法半年开发者现状",
      "sum": "调查显示日本手机法实施半年后，九成应用公司仍未使用新支付通道。",
      "ta": "平台支付政策变化影响发行与商业化，速览即可。",
      "src": "80 Level · 12-15",
      "url": "https://80.lv/articles/six-months-under-japan-s-smartphone-act-what-developers-actually-did/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "nWay宣布关闭工作室",
      "sum": "《恐龙战队》开发商nWay在下架两款作品后宣布全面关闭。",
      "ta": "行业动态速览，与TA工作无直接关联。",
      "src": "Game Developer · 12-14",
      "url": "https://www.gamedeveloper.com/business/power-rangers-battle-for-the-grid-developer-nway-shutting-down"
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
