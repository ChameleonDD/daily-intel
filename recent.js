// daily-intel 近期热点层 —— 由 run.py 自动累积，供「近期」入口翻阅。
// 与 data.js（仅今日新增）分离：data.js 是“今天有什么新的”，recent.js 是“近期攒了啥”。

window.INTEL_RECENT = {
  "updated": "2026-12-03 06:35",
  "cards": [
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
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Epic 11月免费学习内容上线",
      "sum": "涵盖AI工作流、风格化MetaHuman、跑酷玩法与MegaLights等UE教程。",
      "ta": "MegaLights与风格化MetaHuman教程值得一看，可直接对照自家光照与角色管线。",
      "src": "Unreal Engine · 11-30",
      "url": "https://www.unrealengine.com/learning/november-epic-learning-content-ai-workflows-stylized-metahumans-mover-and-more"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "FlowSplat 用归一化流分配高斯",
      "sum": "用归一化流做全局高斯分配，改善稀疏视角重建质量。",
      "ta": "稀疏视角重建的全局基元分配思路，可参考其初始化策略用于植被/场景扫描资产。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.41893v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "DiffNeuSim 可微神经肌肉仿真器",
      "sum": "GPU加速可微全身肌肉骨骼动力学仿真，含356块肌肉。",
      "ta": "与游戏实时管线距离较远，仅作生物力学仿真动向速览。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.41579v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "有理调和纹理表达高频外观",
      "sum": "用热核纹理的有理形式提升逐核表达力，还原高频表面外观。",
      "ta": "高频表面外观的纹理表示新思路，对材质细节压缩与还原有潜在参考价值。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40905v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Proteus 可扩展穿衣人体数据引擎",
      "sum": "面向模板对齐穿衣人体几何的可扩展数据引擎，资产可直接驱动动画。",
      "ta": "模板对齐+骨骼绑定的统一表示，对角色资产生成与批量绑定流程有参考意义。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40830v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "VMEdit 零样本视频动作编辑",
      "sum": "通过代理到真实的迁移，实现语言指令引导的视频人体动作编辑。",
      "ta": "动作编辑思路可关注，但与实时引擎工作流暂无直接接口。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40463v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯光线追踪支持广角重建",
      "sum": "提出面向广角镜头的高斯光线追踪方法，弥补光栅化在广角下的不足。",
      "ta": "广角/鱼眼相机下的3DGS重建，对扫描类资产与全景采集有实用价值。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40342v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Holosoma 人形全身动作追踪开源",
      "sum": "面向Unitree G1的开源可复现全身动作追踪器。",
      "ta": "机器人动捕方向，与游戏动画管线关联有限，速览即可。",
      "src": "arXiv · cs.GR · 11-30",
      "url": "https://arxiv.org/abs/2611.40248v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Warp-2DGS 可学习扭曲核",
      "sum": "为2D高斯泼溅引入可学习扭曲核，缓解边缘与细节过平滑。",
      "ta": "2DGS高频几何细节恢复的改进，对扫描植被/硬表面重建质量有参考。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.40152v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "批量增量势接触加速机器人",
      "sum": "共享结构而非决策的批量IPC，加速可变形操作轨迹求解。",
      "ta": "物理接触求解加速，与游戏布料/柔体有间接关联，速览。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39802v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "JADE 可编辑次表面散射",
      "sum": "在Radiant Foam上重建可编辑散射介质，实现半透明外观编辑。",
      "ta": "可编辑SSS对皮肤/植被叶片等半透明材质离线到实时迁移有启发。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39801v1"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Scribe3D 从VR草图直出3D",
      "sum": "免训练将VR草图坐标直接转为可编辑3D部件程序，不经2D中转。",
      "ta": "程序化建模的交互式输入路径，对关卡/道具快速原型有潜在价值。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39576v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "Hodge分解引导整数锥优化",
      "sum": "用Hodge分解分离平滑扇与纯旋涡，改进曲面参数化整数锥选择。",
      "ta": "参数化/UV展开的几何处理底层方法，偏学术，速览。",
      "src": "arXiv · cs.GR · 11-29",
      "url": "https://arxiv.org/abs/2611.39518v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "AAAWorld 单提示生成3A有多远",
      "sum": "评测单条提示词生成3A级游戏世界的当前能力边界。",
      "ta": "直接对标3A内容生成，值得看其评测维度与失败案例。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38800"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Eidetic Code World Model",
      "sum": "提出一种代码世界模型论文，摘要信息有限。",
      "ta": "信息不足，仅记录标题，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.28878"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Mundo 可定制世界模型",
      "sum": "面向可定制化的世界模型研究。",
      "ta": "世界模型方向，与程序化世界生成有潜在关联，值得关注。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.37932"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "GuaVAE 引导对齐VAE训练",
      "sum": "面向潜扩散的端到端引导对齐VAE训练方法。",
      "ta": "生成模型底层训练技巧，与TA日常无直接接口，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.41506"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "ZETA 面向3A游戏的实时AGI",
      "sum": "提出面向前沿3A游戏的零号具身任务智能体。",
      "ta": "标题直指3A游戏内智能体，值得看其任务框架与引擎集成方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.36517"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "ThinkerBell 先理解再生成",
      "sum": "面向轨迹条件视频动作编辑的先理解后生成框架。",
      "ta": "视频动作编辑，与实时动画管线关联弱，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40295"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "PAN 2 概念与感知联合建模",
      "sum": "联合概念与感知建模以支持世界模拟与推演推理。",
      "ta": "世界模拟推理方向，偏研究，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38268"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Ref-Renderer 超越几何代理",
      "sum": "用外观感知的视频世界替代几何代理进行渲染。",
      "ta": "外观感知渲染与世界模型结合，对实时渲染替代方案有探索价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.41277"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "IrisMix 分层扩散妆容迁移",
      "sum": "基于分层扩散的可组合妆容迁移与编辑。",
      "ta": "角色面部贴图/妆容方向，关联有限，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35956"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "对抗式程序化建模学建筑室内",
      "sum": "用对抗式方法学习生成建筑室内布局的程序。",
      "ta": "程序化生成室内布局，对关卡/场景PCG工具有直接参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40922"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "SE-JEPA 自演化潜世界模型",
      "sum": "提出自演化的潜空间世界模型。",
      "ta": "世界模型研究动向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.39434"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Blender 新增节点式多物理仿真",
      "sum": "Flo-Dynamics框架支持火水烟、布料与刚体的GPU节点式仿真。",
      "ta": "节点式多物理仿真，可作植被/流体特效的离线预演与资产制作参考。",
      "src": "80 Level · 12-01",
      "url": "https://80.lv/articles/blender-gets-new-node-based-multiphysics-simulation-framework/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Unity URP 全息效果Shader教程",
      "sum": "用Shader Graph在URP中制作两种程序化全息效果。",
      "ta": "程序化实时特效的可定制做法，跨引擎思路可迁移到Niagara/材质。",
      "src": "80 Level · 12-01",
      "url": "https://80.lv/articles/how-to-create-hologram-effects-in-unity-urp-with-shader-graph/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Valve取消明年2月Steam新品节",
      "sum": "因AI生成游戏涌入导致提交积压，Valve取消2月Next Fest并承诺改进。",
      "ta": "平台审核与AI内容洪流的行业信号，影响独立发行节奏。",
      "src": "Game Developer · 12-01",
      "url": "https://www.gamedeveloper.com/pc/valve-cancels-february-2027-steam-next-fest-to-make-improvements"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "腾讯旗下Yager申请破产",
      "sum": "德国工作室Yager在多年波折项目后向当局申请破产。",
      "ta": "行业动态，与本職工作无直接关联，速览。",
      "src": "Game Developer · 11-30",
      "url": "https://www.gamedeveloper.com/business/german-studio-yager-files-for-bankruptcy-after-a-quarter-century"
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
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "免初始化光束法平差新法",
      "sum": "InitFree-SfM 将免初始化 Bundle Adjustment 与学习式 Structure-from-Motion 结合。",
      "ta": "若涉及扫描重建资产或相机解算，可关注其免初值收敛思路。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.31516"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender 无绑定2D面部动画",
      "sum": "SouthernShotty 发布免费工具，无需绑定即可在 Blender 制作2D面部动画。",
      "ta": "快速面部表情预演的轻量方案，可作分镜参考。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/create-expressive-2d-face-animations-in-blender-with-ease/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "直升机起飞烟雾VFX拆解",
      "sum": "Oleg Mendelson 分享电影感镜头中烟雾模拟的幕后制作流程。",
      "ta": "烟雾模拟分层与镜头合成思路，对流体特效节奏控制有参考价值。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/check-out-this-awesome-vfx-breakdown-of-a-helicopter-taking-off/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "沿曲线在曲面雕刻工具",
      "sum": "新 Blender 工具支持沿3D表面曲线雕刻，曲线可随时编辑复用。",
      "ta": "曲线驱动雕刻对植被/地形细节的程序化笔刷思路有启发。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/this-blender-tool-lets-you-sculpt-directly-along-curves-on-3d-surfaces/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "VR苏联建筑模块化拆解",
      "sum": "Stanislav Petrushin 讲解 VR 游戏中苏联砖住宅的模块化系统、光照与优化。",
      "ta": "模块化建筑与可进入室内的优化实践，对场景工具链有参考。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/breakdown-designing-large-scale-soviet-era-architectural-system-for-vr-game/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "007 环境叙事设计解析",
      "sum": "Thomas Pulluelo 谈用 Glacier 引擎构建引导玩法的氛围环境与细节区域。",
      "ta": "看环境如何服务玩法引导，以及引擎内细节密度控制。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/designing-environments-that-tell-a-story-for-007-first-light/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Houdini Vellum 服装模拟",
      "sum": "用 Houdini Vellum 解算器模拟角色时尚服装，项目可免费下载研究。",
      "ta": "Vellum 布料参数与褶皱表现可直接对照学习。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/cute-girl-in-stylish-outfit-simulated-with-houdini-s-vellum-solver/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "SIGGRAPH Asia 12月吉隆坡首办",
      "sum": "第19届SIGGRAPH Asia于12月1-4日在吉隆坡会议中心举行。",
      "ta": "图形学前沿会议，可关注程序化生成与实时渲染相关议程。",
      "src": "80 Level · 11-27",
      "url": "https://80.lv/articles/siggraph-asia-2026-makes-its-malaysian-debut-this-december/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Houdini复刻手工模型微缩感",
      "sum": "Will Hoskin用Houdini程序化工具做棉花尘、铁丝树与塑料人偶的微缩模型质感。",
      "ta": "程序化做旧与风格化材质思路，可借鉴到植被/道具的微缩视觉。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/recreating-the-scale-model-look-of-a-rally-diorama-in-houdini/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "2D插画转3D场景全流程",
      "sum": "Pedro Silva分享把2D奇幻小镇做成3D场景，涵盖建模、贴图、植被与渲染。",
      "ta": "含植被环节的完整场景工作流，可看其植被与最终渲染处理。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/turning-whimsical-2d-town-into-cozy-3d-world/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "Unity实现写实断肢血腥效果",
      "sum": "THE IRONY团队拆解其Unity血腥系统与开发难点。",
      "ta": "特效向的肢解/血液实现参考，非本职核心但可速览。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/creating-realistic-dismemberment-gore-effects-in-unity/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "免费篮球动捕数据包发布",
      "sum": "Anderson Rohr放出4分钟动捕数据，可商用。",
      "ta": "免费动捕资源，动画/预览可用，速览即可。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/get-this-free-pack-of-motion-capture-data-for-creating-basketball-player-animations/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "世界模型细粒度投机流式生成",
      "sum": "ShowNow提出面向响应式世界模型的细粒度投机流式方法。",
      "ta": "世界模型实时生成加速，与实时渲染/程序化生成方向相关，值得关注。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.34693"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "动态场景逐帧重建网格新法",
      "sum": "MEMO 用多机位视频重建完整动态场景几何，并逐帧提取网格。",
      "ta": "动态高斯只能出外观，这里能出逐帧网格，值得关注其对植被/角色动态资产的可用性。",
      "src": "arXiv · cs.GR · 11-25",
      "url": "https://arxiv.org/abs/2611.34939v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "单图估 PBR 材质新思路",
      "sum": "ReMeDi 在金属与电介质假设间重参数化，从单图估计 PBR 材质。",
      "ta": "金属度判定是 albedo 估计的核心歧义，这套重参数化思路对材质生成工具有参考价值。",
      "src": "arXiv · cs.GR · 11-25",
      "url": "https://arxiv.org/abs/2611.34284v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无位姿图像前馈重建表面",
      "sum": "FoundSurface 从无相机位姿图像前馈式重建连续三维表面。",
      "ta": "点图方法输出稀疏离散，这里直接出表面，关注其对扫描转资产的流程简化。",
      "src": "arXiv · cs.GR · 11-25",
      "url": "https://arxiv.org/abs/2611.34128v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "视频推断可变形物体材质",
      "sum": "从单段落地视频前馈预测可变形物体的刚度与屈服应力。",
      "ta": "sim-to-real 材质参数估计，对布料/软体解算参数标定有潜在借鉴。",
      "src": "arXiv · cs.GR · 11-25",
      "url": "https://arxiv.org/abs/2611.34894v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "手机单目手持物体扫描",
      "sum": "重新审视单目视频手持物体扫描，给出数据集、位姿估计与表面重建。",
      "ta": "低成本 3D 数字化路线，关注其重建质量是否够做道具资产。",
      "src": "arXiv · cs.GR · 11-25",
      "url": "https://arxiv.org/abs/2611.33824v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "钢琴铰链实体非流形表示",
      "sum": "用非流形胞腔复形表示并动画化钢琴铰链式刚性连接结构。",
      "ta": "铰链类机械结构的几何表示思路，偏图形学趣味，速览即可。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.33505v1"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "无状态页面的多人浏览器游戏",
      "sum": "教程：用无状态网页与关系数据库构建持久世界多人浏览器游戏。",
      "ta": "与渲染无关的 Web 架构教程，仅作背景速览。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.33256v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "动态循环MoE扩散Transformer",
      "sum": "DyLoMo-DiT 提出动态循环混合专家扩散 Transformer 结构。",
      "ta": "纯生成模型架构，未见游戏/实时关联，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.30844"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "像素空间扩散做高保真抠图",
      "sum": "用像素空间扩散 Transformer 实现高保真图像抠图。",
      "ta": "抠图属贴图/素材处理环节，可留意其对植被卡片 alpha 制作的潜力。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.34929"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "几何引导注意力剪枝控相机",
      "sum": "SPARC 用几何引导的注意力剪枝做长时序相机可控视频生成。",
      "ta": "相机可控生成对预演/参考视频有用，关注其长时序稳定性。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.34064"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "生成渲染造机器人真实数据",
      "sum": "DemoFoundry 结合编码智能体与生成渲染，规模化产出逼真机器人数据。",
      "ta": "生成渲染管线搭数据工厂的思路，对程序化场景生成有旁证价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.34671"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "真实到仿真迁移统一平台",
      "sum": "Real2SimLab 提供真实到仿真迁移的统一平台。",
      "ta": "偏机器人仿真，与游戏引擎管线关联弱，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.34849"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "全景耦合的持久动态世界建模",
      "sum": "OmniPersist 通过耦合全景演化实现持久动态世界建模。",
      "ta": "世界模型方向，暂未见引擎落地路径，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.32473"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "智能体游戏开发的趣味性反馈",
      "sum": "把可玩性作为反馈信号用于智能体驱动的游戏开发。",
      "ta": "AI 辅助玩法迭代，与 TA 工具链关系不大，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.33457"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Niagara粒子做微观平台跳跃",
      "sum": "ProtoSeed 谈如何用 Niagara 粒子、顶点着色器动画与强次表面散射做微观题材平台游戏。",
      "ta": "Niagara + 顶点动画 + 极端 SSS 的实机组合案例，特效与材质方向可直接参考。",
      "src": "80 Level · 11-25",
      "url": "https://80.lv/articles/the-making-of-become-from-aaa-games-to-a-microscopic-platformer/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE5模块化资产搭中世纪小镇",
      "sum": "用自定义模块化资产、Substance 材质与 UE5 灯光搭建温暖中世纪小镇场景。",
      "ta": "模块化资产 + 材质 + 大气光照的完整 UE5 场景流程，可对照自己的植被/场景工具链。",
      "src": "80 Level · 11-25",
      "url": "https://80.lv/articles/building-a-cozy-sunny-medieval-town-scene-using-custom-modular-assets/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender 5.3新节点做卡通着色",
      "sum": "教程演示用 Blender 5.3 新增 Light Accumulation 节点制作彩色卡通着色器。",
      "ta": "新光照累积节点的用法，对非 UE 管线但可借鉴卡通光照思路。",
      "src": "80 Level · 11-25",
      "url": "https://80.lv/articles/learn-how-to-create-this-colorful-cel-shader-in-blender-5-3/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "自研引擎复刻复古渲染",
      "sum": "开发者谈自研 RetroEngine 及无图形背景下的复古渲染实现方式。",
      "ta": "复古渲染的取舍思路，速览即可。",
      "src": "80 Level · 11-25",
      "url": "https://80.lv/articles/inside-retroengine-the-custom-engine-behind-the-king-s-surveyor/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "《Exoprimal》将停服",
      "sum": "Capcom 恐龙合作射击游戏 Exoprimal 将在不到一年内关服。",
      "ta": "服务型游戏生命周期案例，速览。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/capcom-s-dinosaur-co-op-shooter-exoprimal-is-shutting-down/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "《神鬼寓言》对标巫师3",
      "sum": "Playground 称仅参考原三部曲无法满足现代玩家，以《巫师3》为 RPG 黄金标准。",
      "ta": "3A 品质基准的行业表态，速览。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/fable-devs-looked-to-the-witcher-3-the-gold-standard-for-rpgs/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "巫师4跨度对标GTA5到6",
      "sum": "CDPR 称《巫师3》到《巫师4》的跃升幅度类似 GTA5 到 GTA6。",
      "ta": "暗示画面与规模大幅升级，关注后续技术披露。",
      "src": "80 Level · 11-26",
      "url": "https://80.lv/articles/the-leap-between-the-witcher-3-the-witcher-4-will-be-similar-to-the-one-between-gta-5-and-gta-6/"
    },
    {
      "cat": "tech",
      "imp": "hi",
      "rank": 1,
      "title": "NVIDIA 游戏开发月度更新",
      "sum": "NVIDIA 发布本月游戏开发更新，涵盖 AI 动画、RTX 工具与本地 AI 能力接入引擎。",
      "ta": "关注 AI 动画与 RTX 工具链如何接入引擎，评估对植被/特效工作流的可用性。",
      "src": "NVIDIA · 11-24",
      "url": "https://developer.nvidia.com/blog/whats-new-for-game-developers-ai-animation-and-rtx-tools/"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 2,
      "title": "AMD 推出 RT-MLAS 扩展",
      "sum": "AMD 新 Vulkan 扩展 RT-MLAS 复用加速结构，降低大型动态场景光追内存与重建耗时。",
      "ta": "动态大世界光追的加速结构复用思路，对开放世界植被/地形光追有直接参考价值。",
      "src": "AMD GPUOpen · 11-24",
      "url": "https://gpuopen.com/learn/amd-rt-mlas-vulkan/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "HiGS 分层高斯泼溅加速",
      "sum": "提出分层分块架构，解决 3DGS 分块与光栅化单元冲突导致的帧时间瓶颈。",
      "ta": "3DGS 渲染分块策略优化，关注其对实时高斯渲染性能上限的影响。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.31918v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "SplatTok 压缩高斯泼溅",
      "sum": "用场景级 token 数据驱动压缩 3D Gaussian Splats，降低存储开销。",
      "ta": "高斯泼溅存储压缩方案，对大规模植被/场景扫描资产落地的体积问题有参考。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.32202v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Spectrify 高光谱图像生成",
      "sum": "用计算机图形学框架生成高光谱图像，为相机管线与重建提供训练数据。",
      "ta": "高光谱合成可服务材质/相机管线研究，与渲染色彩管线有间接关联。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.33042v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "视频模型即优秀运动模型",
      "sum": "论文主张视频基础模型已成为更强的运动先验生成器。",
      "ta": "运动先验若可用于角色/植被风动动画生成，值得关注其泛化能力。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.32432v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "MESSI 多专家足球技能控制",
      "sum": "多专家集成实现物理角色足球技能串联，解决顺序执行时的状态漂移。",
      "ta": "物理角色技能切换的稳定性思路，对复杂角色动画状态机有借鉴。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.33011v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "RoMo Hands 手部动作数据集",
      "sum": "发布大规模、细粒度文本标注的文本到手部动作数据集。",
      "ta": "手部动画数据补充，可关注其对精细角色动画生成的支撑。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.31766v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "Tornado4D 稀疏视频重建",
      "sum": "物理引导从稀疏单侧视频重建实验室龙卷风 4D 高斯。",
      "ta": "稀疏视角 4D 重建思路，对流体/烟雾类特效的参考重建有启发。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.31435v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "MYSTIQUE 少样本换脸",
      "sum": "少样本实现面部身份迁移并保留表情、光照、姿态与场景。",
      "ta": "VFX 身份迁移方法，关注其表演保留能力对数字人流程的意义。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.32232v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "FlowVecFont 矢量字体生成",
      "sum": "用潜空间流匹配实现可扩展矢量字体轮廓生成。",
      "ta": "矢量生成思路可类比程序化资产生成，速览即可。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.32327v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "PreferenceScene 个性化室内生成",
      "sum": "基于用户反馈的个性化室内场景合成方法。",
      "ta": "反馈驱动的场景生成，对程序化关卡/场景工具有间接参考。",
      "src": "arXiv · cs.GR · 11-24",
      "url": "https://arxiv.org/abs/2611.32099v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Cosmos 3 本地运行指南",
      "sum": "NVIDIA 介绍用 Hugging Face Diffusers 在本地设备运行 Cosmos 3 视频生成模型。",
      "ta": "世界模型本地部署与显存优化，关注其对引擎内 AI 生成内容的可行性。",
      "src": "NVIDIA · 11-24",
      "url": "https://developer.nvidia.com/blog/how-to-run-nvidia-cosmos-3-on-local-ai-devices-using-hugging-face-diffusers/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "S-Mind 内化多视图几何",
      "sum": "通过内化多视图几何提升模型空间智能。",
      "ta": "多视图几何内化对 3D 生成与场景理解有潜在价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.28649"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "PINE 一步扩散估计",
      "sum": "单步扩散模型同时估计点、实例与法线。",
      "ta": "一步法点云/法线估计，关注其对 3D 资产重建流程的提速。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.29389"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "实时交互视频生成引导",
      "sum": "提出残差引导方法用于实时交互式视频生成。",
      "ta": "实时视频生成引导，关注其延迟表现对交互式内容的潜力。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.32820"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "PhyCoVE 物理反事实视频",
      "sum": "跨多种材质动力学的物理反事实视频编辑基准。",
      "ta": "物理一致性评测基准，对特效物理可信度评估有参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.29184"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Coding4Games 智能体测试",
      "sum": "评测现代编码智能体能否游玩现代电子游戏。",
      "ta": "智能体与游戏交互评测，速览即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.31974"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Qwen-Image-HD 高清生成",
      "sum": "自回归扩散实现高分辨率图像生成。",
      "ta": "高清图像生成进展，与贴图/概念图生产有间接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.32736"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "CDPR 与索尼合作巫师4",
      "sum": "CD Projekt Red 与索尼达成合作，涵盖游戏登陆 PlayStation 及 Plus 服务。",
      "ta": "3A 发行格局变动，关注其对引擎技术选型与平台优化的影响。",
      "src": "80 Level · 11-25",
      "url": "https://80.lv/articles/cd-projekt-red-partners-with-sony-for-the-witcher-4/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "UE 可驾驶军车制作流程",
      "sum": "分享原创军车概念 3D 制作流程，含可拆卸炮塔与 UE 可驾驶搭建。",
      "ta": "载具资产与 UE 交互搭建流程，可速览参考。",
      "src": "80 Level · 11-24",
      "url": "https://80.lv/articles/creating-game-ready-fictional-military-vehicle-in-3d/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "PS1 风格角色建模教程",
      "sum": "演示 Blender 中 PS1 风格角色的建模与贴图设计取舍。",
      "ta": "低多边形风格化流程，速览即可。",
      "src": "80 Level · 11-24",
      "url": "https://80.lv/articles/how-to-model-texture-ps1-style-character-in-blender/"
    },
    {
      "cat": "biz",
      "imp": "hi",
      "rank": 1,
      "title": "UE6 弃用蓝图与 Actor 框架",
      "sum": "Epic 不再计划在 UE6 初期保留蓝图与 Actor Gameplay Framework，转向 AI 驱动工具。",
      "ta": "直接影响 TA 工具链与团队工作流设计，需提前评估程序化/工具脚本的迁移路径。",
      "src": "Game Developer · 11-23",
      "url": "https://www.gamedeveloper.com/programming/unreal-engine-6-to-remove-blueprints-and-actor-gameplay-framework-from-the-beginning"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 2,
      "title": "EVE 高端 AO 技术开放使用",
      "sum": "CORTAO 由 Fenris Creations 开发者个人项目开发，已用于 EVE: Frontier 并对外开放。",
      "ta": "可评估该 AO 方案在 UE 管线中的接入成本与性能收益。",
      "src": "Game Developer · 11-23",
      "url": "https://www.gamedeveloper.com/programming/devs-can-now-utilize-high-end-ambient-occlusion-technique-seen-in-eve-frontier"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "HoloSplat 实时人体重建流式传输",
      "sum": "面向实时自由视角人体视频流，需逐帧重建、带宽受限并在轻量客户端 GPU 解码。",
      "ta": "关注其带宽预算与客户端解码开销，对实时角色管线有参考价值。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.31140v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "DiffSimp 可微网格简化",
      "sum": "将网格简化纳入上游可微优化，减少后处理简化带来的误差。",
      "ta": "低模生成与 LOD 流程可借鉴其把简化误差纳入优化的思路。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.31018v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "LMnOP 剪枝 3D 高斯泼溅",
      "sum": "用 leave-many-out 重要性评分剪枝高斯，降低百万级高斯的存储与渲染成本。",
      "ta": "高斯泼溅剪枝直接影响实时渲染开销，可关注其重要性评分策略。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.30102v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "STAC++ 流式重建缓存压缩",
      "sum": "免训练即插即用框架，压缩并复用空间记忆以支持无界场景长期重建。",
      "ta": "流式重建的内存管理思路对大规模场景工具有参考。",
      "src": "arXiv · cs.GR · 11-21",
      "url": "https://arxiv.org/abs/2611.28793v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "RoomTokens 室内场景合成",
      "sum": "在结构化 token 上做掩码扩散，兼顾物体语义、朝向与房间几何约束。",
      "ta": "程序化场景生成的表示方法，可关注其碰撞与边界约束处理。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.30219v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "Tri-DNO 三维人物交互生成",
      "sum": "用三边扩散噪声优化生成 3D 人物物体交互，重点解决手部抓握真实性。",
      "ta": "角色动画与交互生成方向，速览即可。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.30607v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "CrownFusion 牙冠几何图像生成",
      "sum": "用几何图像加潜扩散生成 3D 牙冠，替代点云表示。",
      "ta": "几何图像编码思路可参考，但应用域偏医疗。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.31128v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "视觉扩散模型学习最优落子",
      "sum": "视觉扩散模型可在不显式搜索的情况下预测序列推理任务中的下一步。",
      "ta": "与图形管线关联弱，速览。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.30879v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "周期 B 样条插值节点优化",
      "sum": "针对偶数次周期 B 样条插值，提出公平优化的交错节点选择方法。",
      "ta": "CAGD 基础算法，曲线工具开发时可参考。",
      "src": "arXiv · cs.GR · 11-23",
      "url": "https://arxiv.org/abs/2611.30717v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "动画角色身体动态少样本推断",
      "sum": "仅凭首帧与动作指令，视觉世界模型可推断不同角色的身体动态差异。",
      "ta": "角色动画方向，速览。",
      "src": "arXiv · cs.GR · 11-21",
      "url": "https://arxiv.org/abs/2611.28842v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "3AGameFactory 智能绑定与动作生成",
      "sum": "面向多样 3D 资产的智能体绑定与可靠复杂动作生成。",
      "ta": "绑定与动作生成自动化，与 TA 资产管线强相关，值得关注。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.30013"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "GameAnything 从灵感生成可玩游戏",
      "sum": "从任意灵感出发生成可玩的游戏世界。",
      "ta": "程序化世界生成方向，关注其可玩性与生成管线。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.29238"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "GameDojo 实时交互智能体基准",
      "sum": "在电子游戏中评测实时交互智能体的基准。",
      "ta": "实时交互评测框架，可关注其与游戏引擎的对接方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.30771"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "AutoPILOT 实时游玩视觉智能体",
      "sum": "面向实时游玩的视觉智能体框架。",
      "ta": "实时游戏智能体方向，速览其延迟与推理开销。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.28202"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Motion Mamba 2.0 长程人形控制",
      "sum": "自回归扩散 Mamba 用于长程人形控制。",
      "ta": "角色控制方向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.29897"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Plan4D 可规划 4D 世界生成",
      "sum": "生成可规划的 4D 世界。",
      "ta": "世界模型方向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.26516"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "ViDiHand2 视频扩散重建手部",
      "sum": "融合视频扩散先验与手部几何，在野外场景重建 3D 手部动作。",
      "ta": "动作捕捉方向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.30597"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Fast-JEPA 潜空间世界模型",
      "sum": "推进潜空间世界模型的成功-延迟前沿。",
      "ta": "世界模型效率方向，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.25927"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "VRChat 星系着色器",
      "sum": "把身体部位渲染成星系，可在其中放置行星或黑洞。",
      "ta": "着色器创意实现，可参考其分层与遮罩思路。",
      "src": "80 Level · 11-23",
      "url": "https://80.lv/articles/this-vrchat-shader-turns-body-parts-into-beautiful-galaxies/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "25 款 UE 游戏获 TGA 提名",
      "sum": "超过 25 款虚幻引擎游戏获 2026 年 TGA 提名。",
      "ta": "行业风向参考，速览提名名单。",
      "src": "Unreal Engine · 11-23",
      "url": "https://www.unrealengine.com/news/over-25-unreal-engine-games-nominated-at-the-game-awards-2026"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "BioWare 关闭内幕披露",
      "sum": "前龙腾世纪主创称 EA 给出糟糕选项，工作室选了最不坏的一个。",
      "ta": "行业动态，速览。",
      "src": "80 Level · 11-24",
      "url": "https://80.lv/articles/ex-dragon-age-lead-on-what-led-to-bioware-s-closure/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "暗光3DGS改用非均匀光照建模",
      "sum": "VeilGS 用 Retinex 分解与 2D 基图表示暗部，替代单一色调曲线。",
      "ta": "低光照扫描重建植被或场景时，可参考其按光源位置建模暗部的方式。",
      "src": "arXiv · cs.GR · 11-20",
      "url": "https://arxiv.org/abs/2611.27719v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "消费级显卡可跑4K 3DGS训练",
      "sum": "PennyGS 优化各环节效率，在消费级 GPU 上实现全分辨率 4K 3DGS 训练。",
      "ta": "若用手机扫描做植被或道具资产，这条降低了高分辨率重建的硬件门槛。",
      "src": "arXiv · cs.GR · 11-20",
      "url": "https://arxiv.org/abs/2611.27525v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "非结构网格并行多重网格求解器",
      "sum": "ParaBMG 针对 GPU 几何处理中大规模演化稀疏线性系统提出并行块多重网格框架。",
      "ta": "属底层求解器优化，与几何处理管线性能相关，可速览。",
      "src": "arXiv · cs.GR · 11-20",
      "url": "https://arxiv.org/abs/2611.27396v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "全身网格恢复保手部细节",
      "sum": "CADENCE 做时序连贯的全身 SMPL-X 恢复，避免平滑时丢失手部动作。",
      "ta": "涉及动捕与角色动画数据，与植被/特效本职关联弱，速览即可。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.26783v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "小样本区域化参数化头部模型",
      "sum": "FACET 在有限身份数据下构建可 FACS 控制的区域化参数头部模型。",
      "ta": "面向面部生产管线，与植被/特效方向关联不大。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.26773v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "非穿透世界模型",
      "sum": "HuggingFace 收录论文 Non-penetrating World Models，摘要未提供。",
      "ta": "仅标题信息，无法判断与实时渲染关联，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.27963"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "视频编辑引入运动感知奖励",
      "sum": "面向指令引导视频编辑的运动感知奖励建模，摘要未提供。",
      "ta": "与游戏实时管线关联不明确，速览即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.22495"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "以交互为中心的世界模型做游戏",
      "sum": "GameWM 探索用交互中心的世界模型构建下一代视频游戏。",
      "ta": "关注世界模型如何服务游戏交互，与实时生成方向相关，值得一看。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.19247"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "CADQuader 测试版可转 CAD 为网格",
      "sum": "3DCoat 开发者推出 CADQuader 测试版，将 CAD 模型转换为多边形网格。",
      "ta": "处理工业 CAD 资产转游戏网格时可关注其拓扑与减面质量。",
      "src": "80 Level · 11-21",
      "url": "https://80.lv/articles/3dcoat-dev-launches-new-tool-to-convert-cad-models-into-polygon-meshes/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "流式世界模型验证转精炼",
      "sum": "SpecWM把验证环节转为精炼，用于流式世界模型生成。",
      "ta": "流式世界模型思路可关注其对实时生成与仿真场景的潜在影响。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.26211"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "程序化视频在线错误检测",
      "sum": "面向指令条件程序化视频的在线错误检测方法。",
      "ta": "程序化流程的错误检测思路可类比到程序化生成工具的自检。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.25567"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "视频扩散复用学潜在动作",
      "sum": "复用视频扩散Transformer做自监督潜在动作学习。",
      "ta": "潜在动作表征对动画/动作生成方向有潜在借鉴意义。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.26617"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "音频驱动流式虚拟形象",
      "sum": "AURA提出音频驱动的流式虚拟形象生成方案。",
      "ta": "实时虚拟形象方向，可关注其对角色表现管线的潜在影响。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.26540"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "育碧裁员166人",
      "sum": "育碧在《刺客信条：影》相关工作室裁员166人。",
      "ta": "行业收缩信号，速览即可。",
      "src": "80 Level · 11-20",
      "url": "https://80.lv/articles/ubisoft-lays-off-166-employees-across-studios-behind-assassin-s-creed-shadows/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Build a Rocket Boy陷债务",
      "sum": "MindsEye开发商试图通过起诉差评摆脱8098万美元债务。",
      "ta": "行业八卦速览。",
      "src": "80 Level · 11-20",
      "url": "https://80.lv/articles/mindseye-developers-build-a-rocket-boy-are-trying-to-get-out-of-their-usd80-98-million-debt/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GameStop批纯数字发行",
      "sum": "GameStop CEO称全数字发行损害消费者利益。",
      "ta": "发行渠道话题，速览即可。",
      "src": "80 Level · 11-20",
      "url": "https://80.lv/articles/gamestop-ceo-calls-out-digital-only-releases-amid-gta-6-hype/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Rockstar解释GTA6删飞镖",
      "sum": "Rockstar称宁可不做也不做不够好的飞镖小游戏。",
      "ta": "设计取舍观点，速览即可。",
      "src": "80 Level · 11-20",
      "url": "https://80.lv/articles/rockstar-explained-why-they-didn-t-add-the-darts-mini-game-in-gta-6/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯泼溅超分新方案AGSR",
      "sum": "通过收缩投影协方差缓解高斯光栅化的带宽限制，提升3DGS细节。",
      "ta": "3DGS渲染质量优化思路，可关注其对实时新视角合成的性能影响。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.25934v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "视频模型驱动交互游戏世界",
      "sum": "ContextRenderer用视频生成模型渲染引擎场景，应对持续游玩中的动态条件。",
      "ta": "生成式渲染与引擎场景表示结合的探索，值得关注交互式世界模型的渲染路径。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.25838v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "单视频重建可编辑网格场景",
      "sum": "SceneAnything用智能体从单视频重建大规模可编辑3D网格场景。",
      "ta": "程序化场景重建的agentic思路，对关卡/场景生成工具链有参考价值。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.25340v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "生成视频产出可重光照高斯",
      "sum": "VideoRNG从生成视频模型得到可重光照神经高斯，突破固定烘焙外观限制。",
      "ta": "可重光照高斯资产生成，对植被/道具资产的PBR与光照管线有潜在价值。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.25338v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "字形SVG转紧凑高斯资产",
      "sum": "FFGaussType将字形与SVG几何前馈转换为紧凑高斯资产，用于场景内3D文字。",
      "ta": "场景内3D文字/图标的高斯化方案，速览即可。",
      "src": "arXiv · cs.GR · 11-19",
      "url": "https://arxiv.org/abs/2611.26431v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "高斯分割的体积监督",
      "sum": "提出体积监督方法改进3D高斯分割，指出掩码不等于物体本身。",
      "ta": "3DGS分割精度相关，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.21383"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "多模态大模型变身世界模型",
      "sum": "WM^MLLM将多模态大模型改造为世界模型。",
      "ta": "世界模型方向，与实时渲染关联未明，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.24193"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "动作效果匹配提升世界模型",
      "sum": "通过动作效果匹配让世界模型更忠实于动态变化。",
      "ta": "世界模型动态保真度研究，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.25980"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "智能体游玩经验驱动游戏设计",
      "sum": "PlayCraft从智能体游玩经验出发设计有吸引力的游戏。",
      "ta": "AI辅助游戏设计探索，速览。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.26624"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "巧妙的权重绘制工具",
      "sum": "展示一款改善角色形变的权重绘制工具。",
      "ta": "角色绑定/权重工作流工具，值得看其交互设计思路。",
      "src": "80 Level · 11-19",
      "url": "https://80.lv/articles/clever-weight-painting-tool-for-better-character-deformations/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "蜘蛛侠黏墙模拟工作流",
      "sum": "展示蜘蛛侠黏墙玩具模拟并分享作者工作流。",
      "ta": "趣味模拟案例，速览。",
      "src": "80 Level · 11-19",
      "url": "https://80.lv/articles/this-spider-man-simulation-brings-back-memories-of-sticky-wall-crawler-toys/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "1-bit城市建造游戏美术解析",
      "sum": "四人独立团队谈1980年代Mac风格1-bit城市建造游戏的视觉与跨平台开发。",
      "ta": "风格化美术与独立开发经验，速览。",
      "src": "80 Level · 11-19",
      "url": "https://80.lv/articles/making-a-1980s-macintosh-style-1-bit-city-builder-set-on-a-stormy-northern-island/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "前Take-Two CEO看好游戏AI",
      "sum": "前Take-Two CEO称西方消费者对游戏AI的接受只差一个「玩具总动员时刻」。",
      "ta": "行业AI态度风向，速览。",
      "src": "80 Level · 11-19",
      "url": "https://80.lv/articles/former-take-two-ceo-believes-attitudes-toward-ai-in-video-games-will-improve/"
    },
    {
      "cat": "biz",
      "imp": "hi",
      "rank": 2,
      "title": "GTA6 为 NPC 做 60 万动画",
      "sum": "Rockstar 为 GTA6 的 NPC 制作了约 60 万段动画，团队称如同在珠峰上建金字塔。",
      "ta": "海量动画资产的生产管线与批量管理方式，对大规模程序化资产生成有参考价值。",
      "src": "80 Level · 11-18",
      "url": "https://80.lv/articles/rockstar-created-about-600-000-animations-for-npcs-in-gta-6/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "智能 NPC 数量致 GTA6 延期",
      "sum": "彭博社披露，海量智能 NPC 是 GTA6 延期的原因之一。",
      "ta": "了解大规模 AI 驱动 NPC 的性能与内容成本，可作为世界密度设计的参照。",
      "src": "80 Level · 11-18",
      "url": "https://80.lv/articles/enormous-number-of-smart-npcs-was-one-of-reasons-for-gta-6-delay/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "PSN 在 GTA6 发售前宕机",
      "sum": "PlayStation Network 在 GTA6 发售前数小时发生故障，部分玩家无法访问游戏与在线功能。",
      "ta": "与制作技术无关，仅作行业动态速览。",
      "src": "80 Level · 11-19",
      "url": "https://80.lv/articles/psn-is-down-for-thousands-just-hours-before-gta-6-launches-on-ps5/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Dan Houser 回顾经典开发",
      "sum": "Rockstar 联合创始人回忆 GTA3 盒图临时改动、Bully 开发困境等往事。",
      "ta": "行业历史向内容，与当前技术工作关联弱。",
      "src": "80 Level · 11-18",
      "url": "https://80.lv/articles/rockstar-co-founder-looks-back-at-making-gta-3-bully-other-classics/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "RTX Spark 紧凑工作站发布",
      "sum": "NVIDIA 联合华硕、戴尔、微星推出紧凑 RTX Spark 台式机，最高 128GB 统一内存，面向 3D、视频与本地 AI。",
      "ta": "统一内存大容量机型对本地跑 3D 生成与大型场景预览的 TA 有实际选型意义。",
      "src": "80 Level · 11-18",
      "url": "https://80.lv/articles/nvidia-expands-rtx-spark-lineup-with-compact-desktops-for-developers-creators-and-ai-enthusiasts/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Maya 接入 MCP 供 LLM 审计",
      "sum": "社区发布 mcp-for-maya，让 LLM 代理检查与审计 Maya 场景，而非盲目编辑。",
      "ta": "场景审计型 AI 代理是 DCC 工具链自动化的可行切入点，比直接生成更可控。",
      "src": "Tech-Artists · 11-18",
      "url": "https://www.tech-artists.org/t/mcp-for-maya-an-mcp-server-that-makes-llm-agents-inspect-audit-a-maya-scene-instead-of-editing-blind/18659"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "SkinLayer Studio 分层蒙皮发布",
      "sum": "SkinLayer Studio 发布，为 Maya（及 Max/Blender）提供分层式首轮蒙皮。",
      "ta": "分层蒙皮思路可加速角色首轮绑定，间接影响角色资产管线效率。",
      "src": "Tech-Artists · 11-18",
      "url": "https://www.tech-artists.org/t/released-skinlayer-studio-layered-first-pass-skinning-for-maya-also-max-blender/18656"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "开源 Maya 静态网格校验器",
      "sum": "开源 Maya 静态网格校验工具，基于 Python/PySide，覆盖 2024–2026。",
      "ta": "资产校验脚本是 TA 工具链常规件，可参考其检查项设计。",
      "src": "Tech-Artists · 11-18",
      "url": "https://www.tech-artists.org/t/open-source-maya-static-mesh-validator-python-pyside-2024-2026/18651"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "MIRACO 2 扫描仪支持高斯泼溅",
      "sum": "Revopoint MIRACO 2 便携 3D 扫描仪上线众筹，六种模式、精度 0.02mm、支持 3D 高斯泼溅与自动 Scan-to-CAD。",
      "ta": "扫描端直接输出高斯泼溅，对植被/场景实拍重建进引擎的流程值得关注。",
      "src": "80 Level · 11-18",
      "url": "https://80.lv/articles/revopoint-s-miraco-2-combines-portable-3d-scanning-with-automated-scan-to-cad/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯泼溅水下渲染新方法",
      "sum": "NIRJALA 用三路径光学与可逆物理，去除高斯泼溅中的水体干扰。",
      "ta": "水下/介质渲染的光学分解思路，对水体特效与泼溅场景重建有参考。",
      "src": "arXiv · cs.GR · 11-17",
      "url": "https://arxiv.org/abs/2611.23450v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "神经启发的纹理分析合成",
      "sum": "GramStatTexNet 提出高效可解释、受神经科学启发的纹理分析-合成方法。",
      "ta": "可解释纹理合成对程序化植被材质与贴图生成有潜在借鉴。",
      "src": "arXiv · cs.GR · 11-18",
      "url": "https://arxiv.org/abs/2611.23755v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "运动扩散模型物理性检验",
      "sum": "研究对比运动扩散模型激活与其自身干净样本估计，重新审视其物理属性探测结论。",
      "ta": "方法论纠偏，与实时管线距离较远。",
      "src": "arXiv · cs.GR · 11-18",
      "url": "https://arxiv.org/abs/2611.24423v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "Game2Player 环境与玩家协同",
      "sum": "Game2Player 通过环境与玩家协同开发，扩展视觉智能体的游戏体验规模。",
      "ta": "游戏环境作为智能体训练场，与 NPC/玩法 AI 方向相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.24154"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "WorldRuler 可配置规则世界建模",
      "sum": "WorldRuler 提出在可配置规则下进行交互式世界建模。",
      "ta": "规则约束的世界模型，对程序化生成与可交互场景构建有启发。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.24869"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "可控视频生成世界模型 2.0",
      "sum": "Code World Model 2.0 面向无限可控视频生成。",
      "ta": "可控视频生成若成熟，可用于材质/特效预演与参考生成。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.22925"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "电影改编游戏评测基准",
      "sum": "Movie2Game-Bench 提出超越可玩性的电影到游戏改编综合评测。",
      "ta": "评测基准类工作，与制作技术关联弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.24669"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Cosmos 双提示构建训练数据集",
      "sum": "NVIDIA Cosmos 用两个提示构建可直接训练的物理 AI 数据集，覆盖稀有缺陷与夜间场景。",
      "ta": "合成数据生成流程，与游戏实时渲染无直接关联。",
      "src": "NVIDIA · 11-18",
      "url": "https://developer.nvidia.com/blog/build-training-ready-physical-ai-datasets-with-two-prompts-in-nvidia-cosmos/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "《光与影》叙事主管谈融资",
      "sum": "《光与影：33号远征队》叙事主管 Jennifer Svedberg-Yen 希望改变游戏融资的优先级叙事。",
      "ta": "行业融资话题，与 TA 工作无直接关系。",
      "src": "Game Developer · 11-18",
      "url": "https://www.gamedeveloper.com/design/clair-obscur-expedition-33-s-narrative-lead-wants-to-change-game-funding"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE驱动Coachella广播级AR演出",
      "sum": "虚幻引擎结合MetaHuman、广播AR与蜘蛛摄像机，将Anyma演出扩展为线上直播视觉。",
      "ta": "可参考其MetaHuman+广播AR的实时管线组织方式，看大型直播场景下引擎侧如何撑住画面。",
      "src": "Unreal Engine · 11-17",
      "url": "https://www.unrealengine.com/spotlights/expanding-anymas-coachella-performance-into-broadcast-ar-with-unreal-engine"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "B-Rep图预训练统一CAD理解生成",
      "sum": "BRepA用图结构对CAD边界表示做预训练，统一支撑分割与新形状生成任务。",
      "ta": "程序化资产生成若涉及CAD来源模型，可关注其图表示如何兼顾理解与生成。",
      "src": "arXiv · cs.GR · 11-17",
      "url": "https://arxiv.org/abs/2611.22903v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "title": "大规模高斯泼溅外存优化训练",
      "sum": "DOOM-GS提出动态外存优化，突破图元超出显存时3DGS无法训练的限制。",
      "ta": "大场景植被/地形级3DGS训练受显存卡脖子，这条直接给出外存方案，值得精读。",
      "src": "arXiv · cs.GR · 11-17",
      "url": "https://arxiv.org/abs/2611.22805v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "抗锯齿三角泼溅精确积分",
      "sum": "ATS用逐图元精确积分解决三角泼溅的像素中心采样走样与小三角形剔除问题。",
      "ta": "泼溅类表示的走样是实时渲染痛点，其积分式抗锯齿思路对splat管线有借鉴价值。",
      "src": "arXiv · cs.GR · 11-17",
      "url": "https://arxiv.org/abs/2611.22512v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Vulkan统一3DGS训练至移动端",
      "sum": "Cross3DGS基于Vulkan实现从工作站到移动设备的统一3DGS训练。",
      "ta": "跨GPU/驱动差异的Vulkan实现细节，对想把3DGS训练搬到非CUDA设备的人有参考。",
      "src": "arXiv · cs.GR · 11-17",
      "url": "https://arxiv.org/abs/2611.22240v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "动画渲染引导高效Avatar重建",
      "sum": "ARG-Avatar用动画-渲染引导，减少对模型容量与数据的依赖，实现快速前馈Avatar重建。",
      "ta": "原文明确面向游戏与AR，数字人资产快速生成路线可关注其效率取舍。",
      "src": "arXiv · cs.GR · 11-17",
      "url": "https://arxiv.org/abs/2611.22207v1"
    }
  ]
};
