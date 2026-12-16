// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月16日 · 周三",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>高斯表面重建引入投影法线场</em> / <em>CAD装配生成引入机械关系评测</em> / <em>全合一图像复原保真优先训练</em>。其余按重要性自动排序，红色优先。",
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
      "title": "高斯表面重建引入投影法线场",
      "sum": "PNFSurf用投影法线场引导多视角重建，缓解弱纹理与遮挡下的几何歧义。",
      "ta": "3DGS场景重建的几何质量提升，可关注其对弱纹理植被/地形表面的处理。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.24706v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "CAD装配生成引入机械关系评测",
      "sum": "MATE-CAD基准同时评估零件几何与机械连接关系，含411个完整装配体。",
      "ta": "程序化生成资产若涉及装配结构，可参考其评测维度而非只看外观。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.24648v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "全合一图像复原保真优先训练",
      "sum": "FF-AdaIR面向LoViF挑战赛，在未知退化类型下统一处理模糊、低光、雾雨雪。",
      "ta": "离线素材修复与贴图清理可参考其无标签退化处理思路。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.24556v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "视频扩散模型可控合成流体运动",
      "sum": "用视频扩散模型为风景图生成可控流体运动，应对复杂多样的流态。",
      "ta": "与Niagara流体特效的参考素材生成相关，可关注其运动可控性。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.24213v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "LargeGS支持大规模无人机场景训练",
      "sum": "针对数千张重叠航拍图，突破单卡显存限制训练3DGS大场景。",
      "ta": "大世界植被/地形重建的显存瓶颈方案，值得看其分块与调度策略。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.23870v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "稀疏视角断层重建加几何约束",
      "sum": "Tomori用保几何高斯细化约束稀疏视角CT重建，缓解欠定问题。",
      "ta": "非RGB模态的高斯重建思路，可作几何约束方法的旁证参考。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.23843v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "跨机器人运动重定向新方法",
      "sum": "XRetarget迁移连杆朝向与足部接触时序，适配不同体型与运动学结构。",
      "ta": "角色动画重定向的接触时序约束思路，可迁移到不同体型角色。",
      "src": "arXiv · cs.GR · 12-15",
      "url": "https://arxiv.org/abs/2612.23821v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "图生3D生成器隐含相机位姿",
      "sum": "CamTrace发现TRELLIS类生成器的交叉注意力已编码相机位姿，可用于场景摆放。",
      "ta": "AI生成资产入场景的自动对齐问题，这条给出免额外求解的线索。",
      "src": "arXiv · cs.GR · 12-14",
      "url": "https://arxiv.org/abs/2612.22282v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "按需生长的智能体世界模型",
      "sum": "Just-in-Time Worlds提出随探索路径按需生成的世界模型。",
      "ta": "程序化世界生成的新范式，可关注其增量生成的组织方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.22951"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "单世界模型输出手姿与相机轨迹",
      "sum": "Anneal从第一人称视频的单世界模型同时输出手部姿态、相机轨迹与动作语言。",
      "ta": "第一人称动画与相机轨迹生成的联合建模，可作动捕替代思路参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.24835"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "龙卷风摧毁特效基于真实航拍",
      "sum": "Alvaro Cavero的Pyro模拟参考真实无人机素材，呈现龙卷风破坏场景。",
      "ta": "Pyro大尺度破坏特效的参考案例，值得看其尺度感与碎片处理。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/take-a-look-at-this-insanely-realistic-tornado-destruction-vfx-scene/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "骑士归城场景的复杂布光解析",
      "sum": "作者分享用眼神传递矛盾情绪、以布光突出场景二元性，并坚持用Blender 3.6。",
      "ta": "布光与情绪表达的案例拆解，可看其灯光分层与版本取舍理由。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/making-an-intricately-lit-painterly-scene-of-a-knight-returning-to-her-castle/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "s&box转为免费游玩",
      "sum": "Facepunch宣布Garry's Mod继任者s&box免费开放，并移除香肠人。",
      "ta": "UGC平台生态变动，关注其对创作者工具链与脚本生态的影响。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/garry-s-mod-successor-s-box-is-now-free-to-play/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Epic高管称AI数月可造GTA6级游戏",
      "sum": "Epic COO认为AI可承担大部分开发流程，人类负责打磨乐趣，Sweeney表示认同。",
      "ta": "引擎方对AI生产流程的公开表态，可留意其对工具链路线的影响。",
      "src": "80 Level · 12-16",
      "url": "https://80.lv/articles/epic-coo-says-ai-could-build-a-game-like-gta-6-game-in-months/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "布娃娃物理游戏做成百万创作者经济",
      "sum": "Melon Sandbox从2D布娃娃游戏发展为含Lua脚本、多人物理与创作者商店的平台。",
      "ta": "物理沙盒加脚本扩展的UGC模式，可看其物理与脚本接口设计。",
      "src": "80 Level · 12-15",
      "url": "https://80.lv/articles/how-melon-sandbox-went-from-ragdoll-physics-to-a-usd1-37-million-creator-economy/"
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
