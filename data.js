// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月7日 · 周一",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>从文本视频反推特效树</em>。其余按重要性自动排序，红色优先。",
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
      "title": "无UV接缝的热核纹理改进",
      "sum": "CutTex用可学习切割与高度改进热核纹理，抑制锐利边界处的颜色渗漏。",
      "ta": "关注其消除UV接缝与参数化畸变的思路，或可启发植被/硬表面材质在无UV流程下的表面外观表达。",
      "src": "arXiv · cs.GR · 12-04",
      "url": "https://arxiv.org/abs/2612.07945v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "单图非模态场景重建新法",
      "sum": "ReGIC用互惠几何引导与图像层耦合，实现物理稳定的单图非模态场景重建。",
      "ta": "关注其解决独立生成形状几何不兼容的思路，对程序化场景/资产拼装的几何一致性有参考价值。",
      "src": "arXiv · cs.GR · 12-04",
      "url": "https://arxiv.org/abs/2612.07983v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "极值轮廓参数化人体运动跟踪",
      "sum": "用五条关节链与曲面体元描述人体，基于极值轮廓做多序列运动跟踪。",
      "ta": "速览即可，属传统几何视觉方法，与实时管线关联有限。",
      "src": "arXiv · cs.GR · 12-04",
      "url": "https://arxiv.org/abs/2612.07108v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "眼动裸眼3D相位感知渲染",
      "sum": "分离预测光学相位与残余不确定性，用有限子像素可见性评估串扰与信号失效。",
      "ta": "速览即可，面向裸眼立体显示，与常规游戏渲染管线距离较远。",
      "src": "arXiv · cs.GR · 12-04",
      "url": "https://arxiv.org/abs/2612.06718v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "可玩电影世界的社会世界模型",
      "sum": "提出社会世界模型方向，探索涌现故事与可玩电影化世界。",
      "ta": "关注其“可玩世界”生成范式，对程序化世界与叙事驱动内容生成有启发。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35062"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "数小时RPG的视频世界模型",
      "sum": "PokéWorld训练视频世界模型以支撑数小时长的角色扮演游戏。",
      "ta": "关注长时程一致性的视频世界模型，对实时可玩内容生成的长时稳定性有参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.07628"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "title": "从文本视频反推特效树",
      "sum": "Inverse VFX从文本与视频中恢复可执行的特效效果树。",
      "ta": "与特效本职强相关：关注其把视频特效逆向为可执行结构的方式，或可启发Niagara效果的程序化重建与复用。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03822"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "长时程流式虚拟人参考切换",
      "sum": "EasySwitch实现长时程一致流式虚拟人的灵活参考切换。",
      "ta": "速览即可，偏虚拟人直播方向，与游戏TA工作流关联有限。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05000"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "流式文本到动作生成",
      "sum": "GC-Motion用粒度感知条件与接触引导解码实现流式文本到动作生成。",
      "ta": "关注流式动作生成与接触引导，对角色动画与程序化动作系统有潜在参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38624"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "流式交互共语动作生成",
      "sum": "InterMo通过语音-动作交错实现流式交互式共语动作生成。",
      "ta": "速览即可，偏虚拟人对话动画，与游戏TA日常关联较弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38824"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "去噪预测编码生成世界模型",
      "sum": "提出去噪预测编码，构建端到端生成式世界模型。",
      "ta": "速览即可，属通用世界模型方法，原文未涉及游戏/实时渲染关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.07941"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "扩散推演匹配数据分布",
      "sum": "提出让扩散模型推演结果匹配数据分布的训练思路。",
      "ta": "速览即可，属通用扩散训练方法，与游戏管线无直接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05783"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "机器人可执行人体动作恢复",
      "sum": "ExecHMR用双向对齐与过渡感知恢复机器人可执行的人体动作。",
      "ta": "速览即可，偏机器人动作重定向，与游戏角色动画关联有限。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38651"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "半透明色键素材合成三角抠像",
      "sum": "提出合成三角抠像方法，用于半透明色键素材的提取。",
      "ta": "关注半透明素材的抠像与合成，对特效素材制作与半透明层合成有参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02063"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "视觉潜动态助力动作学习",
      "sum": "超越生成建模，利用视觉潜动态进行动作学习。",
      "ta": "速览即可，偏具身动作学习，与游戏TA关联较弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.07087"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "《Dispatch》第二季早期开发",
      "sum": "AdHoc宣布《Dispatch》第二季进入早期开发，第一季选择将影响续作。",
      "ta": "速览即可，纯行业动态，无技术信息。",
      "src": "80 Level · 12-07",
      "url": "https://80.lv/articles/dispatch-season-2-is-in-early-development-adhoc-announced/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "下一部《真人快打》非重启",
      "sum": "Ed Boon称下一部《真人快打》不是重启，或于下周TGA公布。",
      "ta": "速览即可，纯行业动态，无技术信息。",
      "src": "80 Level · 12-07",
      "url": "https://80.lv/articles/next-mortal-kombat-won-t-be-a-reboot-says-ed-boon/"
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
