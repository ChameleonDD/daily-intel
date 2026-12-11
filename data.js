// daily-intel 数据层 —— 由 run.py 自动生成，请勿手改。
// 骨架 index.html 永不动；此文件每天重写。
// 排序：渲染引擎按 imp(hi>mid>lo) + rank + 日期 自动排，cards 顺序无所谓。

window.INTEL_DATA = {
  "date": "2026年12月12日 · 周六",
  "tagline": "为留存而读，不为刷新而读",
  "todayHtml": "今天值得停下精读的有：<em>虚幻引擎5.9正式发布</em> / <em>MetaHuman 5.9随引擎更新</em> / <em>神经纹理压缩支持各向异性过滤</em>。其余按重要性自动排序，红色优先。",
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
      "title": "虚幻引擎5.9正式发布",
      "sum": "UE5.9将更多工作流搬进编辑器，扩展Python脚本、Unreal Assistant与MCP、Unreal Canvas资产生成。",
      "ta": "重点看Python自动化与MCP/Assistant接入，植被工具与程序化流程可考虑迁移到编辑器内脚本链路。",
      "src": "Unreal Engine · 12-10",
      "url": "https://forums.unrealengine.com/t/unreal-engine-5-9-released/2880274"
    },
    {
      "cat": "tech",
      "imp": "hi",
      "rank": 2,
      "title": "MetaHuman 5.9随引擎更新",
      "sum": "UE5.9同步带来MetaHuman工具链的多项更新与改进。",
      "ta": "角色相关流程需核对MetaHuman版本兼容性，与5.9项目升级一并评估。",
      "src": "Unreal Engine · 12-10",
      "url": "https://forums.unrealengine.com/t/metahuman-5-9-released/2880278"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "UE5.9启用新EULA",
      "sum": "5.9附带新版最终用户许可协议，目标是更易使用、修改与分享引擎改动。",
      "ta": "涉及引擎源码改动与分发的工作室需确认新条款对自定义分支的影响。",
      "src": "Unreal Engine · 12-10",
      "url": "https://www.unrealengine.com/news/whats-changing-in-the-unreal-engine-eula-with-5-9"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "title": "神经纹理压缩支持各向异性过滤",
      "sum": "SIGGRAPH Asia 2026的AF-NTC用像素足迹尺寸形状方向，每次解码返回单个无噪滤波值。",
      "ta": "纹理压缩与采样质量直接相关，值得评估NTC在开放世界地表/植被贴图上的可行性。",
      "src": "AMD GPUOpen · 12-10",
      "url": "https://gpuopen.com/learn/af-ntc-anisotropic-filtering-research/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "EEVEE新增材质光照节点",
      "sum": "EEVEE引入新特性，为NPR工作流提供对着色的完全艺术控制。",
      "ta": "做卡通/风格化植被或特效时可参考其光照节点拆分思路。",
      "src": "Blender 开发博客 · 12-11",
      "url": "https://code.blender.org/2026/12/material-lighting-nodes-eevee/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "3DGS视角效用场建模",
      "sum": "Splat2View将视角效用建模为连续场，结合渲染可靠性与物体代表性。",
      "ta": "做3DGS场景采集与展示时，可关注其视角质量评估对重建管线的启发。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.16209v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "4K前馈3DGS重建",
      "sum": "4K4World实现4K分辨率的前馈式逼真3D高斯泼溅。",
      "ta": "前馈重建分辨率提升，对扫描类资产与场景快速原型有潜在价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.01299"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "流式3DGS加Token记忆检索",
      "sum": "提出带Token记忆检索的前馈长序列流式3DGS方法。",
      "ta": "长序列流式重建思路可关注，与大规模场景增量重建相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17335"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯光线追踪提取折射容器内物体",
      "sum": "VITRO用高斯光线追踪提取封闭在折射容器中的物体。",
      "ta": "折射与高斯渲染结合，对玻璃/液体类特效的离线参考有启发。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17345"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "神经布料模拟自交早期预防",
      "sum": "EPIC在神经布料模拟中通过早期预防处理自交，避免小穿插演变为深层缠结。",
      "ta": "布料自交是角色与植被交互常见问题，可关注其早期检测策略。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.16189v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "多物体神经刚体组合仿真",
      "sum": "PhysDuo用点云组合式神经模拟器，兼顾自接触与成对接触动力学。",
      "ta": "组合式神经仿真对破碎/道具物理有参考价值。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.16958v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "3D编码综述发布",
      "sum": "综述将3D内容表示为可执行程序，覆盖表示、方法、基准与应用。",
      "ta": "想了解程序化3D生成结构化路线可速览。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.17181v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "B-Rep转CAD序列重建",
      "sum": "VeriReconFormer以图元特征解耦与显式拓扑长度，从B-Rep重建可编辑CAD序列。",
      "ta": "与程序化建模/资产参数化相关，速览即可。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.16564v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "结构化SVG生成方法",
      "sum": "StruC通过轮廓潜变量流，从栅格图恢复形状、着色与绘制顺序的可编辑SVG。",
      "ta": "矢量化思路对UI/贴图流程有边缘参考价值。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15910v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "动态截面重建4D神经SDF",
      "sum": "DynaSlice从动态平面截面重建多类4D神经SDF表面。",
      "ta": "偏科学可视化，速览。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15779v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "生成式视频渲染的物体锚定",
      "sum": "Object Anchor提出以实例为中心的生成式视频渲染扩展方法。",
      "ta": "实例级可控生成对资产预览与镜头预演有潜在用途。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14777"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "指令引导角色动画",
      "sum": "Beyond Motion Copying用指令对比实现指令引导的角色动画。",
      "ta": "角色动画生成可控性提升，值得关注与动捕管线的结合点。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.15464"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "点轨迹驱动的视频运动编辑",
      "sum": "提出基于点轨迹的智能体式视频运动编辑方法。",
      "ta": "运动编辑思路可速览，与特效参考视频制作弱相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17336"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "多人世界模型生成世界状态",
      "sum": "DONK用生成式世界状态构建多人世界模型。",
      "ta": "偏研究向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17162"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "代码即像素的图像扩散",
      "sum": "Code as Pixels用语言模型程序改进图像扩散生成。",
      "ta": "与TA日常关联弱，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17346"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE中制作二战飞行员模型",
      "sum": "Anton Komarov讲解用Marvelous Designer做救生衣与降落伞布料压力，并在UE混合新旧帆布质感。",
      "ta": "布料压力与磨损材质混合的具体做法，可借鉴到服装类资产流程。",
      "src": "80 Level · 12-11",
      "url": "https://80.lv/articles/how-to-build-game-ready-3d-model-of-wwii-raf-pilot-in-unreal-engine/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE复刻Arcane手绘环境",
      "sum": "Juyeon Lee用手绘漫反射贴图还原Arcane画风，并用太阳角度驱动昼夜到日落的光照变化。",
      "ta": "手绘贴图加光照角度驱动的风格化场景，对风格化植被与场景打光有参考。",
      "src": "80 Level · 12-11",
      "url": "https://80.lv/articles/recreating-a-painterly-arcane-environment-in-unreal-engine/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender风格化Shader工具包",
      "sum": "MANI NPR工具包用于制作动漫、卡通、漫画与手绘风格。",
      "ta": "NPR着色参考，速览。",
      "src": "80 Level · 12-11",
      "url": "https://80.lv/articles/ultimate-stylized-shader-lookdev-toolkit-for-blender/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "ESA呼吁美国游戏税收抵免",
      "sum": "ESA发公开信游说国会，为游戏业争取与好莱坞同类的税收抵免。",
      "ta": "行业政策动向，速览。",
      "src": "Game Developer · 12-10",
      "url": "https://www.gamedeveloper.com/business/the-esa-seeks-a-u-s-video-game-tax-credit"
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
