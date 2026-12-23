// daily-intel 近期热点层 —— 由 run.py 自动累积，供「近期」入口翻阅。
// 与 data.js（仅今日新增）分离：data.js 是“今天有什么新的”，recent.js 是“近期攒了啥”。

window.INTEL_RECENT = {
  "updated": "2026-12-23 15:00",
  "cards": [
    {
      "cat": "gfx",
      "imp": "hi",
      "title": "无贴图游戏神经渲染",
      "sum": "RenderWeave用逐物体参考图加引擎深度、物体ID与场景信息做神经渲染，探索免贴图游戏。",
      "ta": "直接对接引擎G-Buffer与物体ID，值得看它如何绕开贴图/材质制作流程。",
      "src": "arXiv · cs.GR · 12-21",
      "url": "https://arxiv.org/abs/2612.35623v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "蓝噪声AO遮挡点复用",
      "sum": "针对遮挡点复用导致的块状伪影，提出蓝噪声采样与分组联合优化，伪影可穿透降噪残留。",
      "ta": "光追AO降噪链路的伪影来源，做实时GI/AO时值得对照采样策略。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.36645v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "可微隐式几何内核",
      "sum": "TorchCAD提供可微分的隐式几何CAD内核，支持干涉检查、装配约束与网格导出。",
      "ta": "程序化建模与几何约束求解的可微方案，可关注其对网格导出的兼容性。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37246v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "缺陷网格水密化",
      "sum": "面向孔洞、自交与朝向不一致的缺陷网格，用体素内外标签优化重建水密实体。",
      "ta": "扫描/生成资产进引擎前的清理环节，可参考其朝向无关的鲁棒思路。",
      "src": "arXiv · cs.GR · 12-21",
      "url": "https://arxiv.org/abs/2612.34364v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无数据切割降阶仿真",
      "sum": "NeuralCut用无数据学习框架做可变形3D物体的降阶切割仿真，处理位移不连续。",
      "ta": "破坏/切割类特效的实时仿真方向，关注其免训练数据的降阶思路。",
      "src": "arXiv · cs.GR · 12-21",
      "url": "https://arxiv.org/abs/2612.34570v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "多关节可变形接触仿真",
      "sum": "EnJade模拟多关节与可变形物体的耦合接触动力学，兼顾每步成本与多碰撞求解。",
      "ta": "布料/软体与角色接触的物理方案，可看其截断策略对实时性的取舍。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.36140v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "毫米波雷达全景点泼溅",
      "sum": "用旋转毫米波雷达孔径采集360度视图，做全景点泼溅重建几何与新视角。",
      "ta": "恶劣天气下的采集重建路线，与常规摄影测量互补，速览即可。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37699v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "物理仿真驱动文生视频",
      "sum": "提出先做智能体物理仿真再合成的文生视频框架，强调几何支持交互与运动符合物理。",
      "ta": "关注其把物理约束前置到生成流程的做法，对程序化内容生成有参考。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37228v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "多智能体接触交互学习",
      "sum": "去中心化多智能体策略学习，解决接触丰富交互中的主动接触与防穿透协调。",
      "ta": "与角色/物理交互相关但偏机器人，速览其接触约束建模。",
      "src": "arXiv · cs.GR · 12-22",
      "url": "https://arxiv.org/abs/2612.37736v1"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Unity写实草地着色器",
      "sum": "AA Foliage Studio Pro可在Unity中绘制蕨类、草甸与野花，支持摇摆与被踩踏。",
      "ta": "植被工具方向直接相关，值得看其踩踏交互与着色器实现方式。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/create-realistic-grass-in-unity-that-sways-gets-trampled/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender磨砂透明塑料材质",
      "sum": "PrimePoly分享在Blender中制作写实磨砂透明塑料道具的材质教程。",
      "ta": "材质基础功速览，可参考其透明与粗糙度的平衡手法。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/how-to-create-a-matte-transparent-plastic-material-in-blender/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Arcane动画分解分享",
      "sum": "Fortiche前高级角色动画师Claudia Coviello拆解《Arcane》关键镜头的动画做法。",
      "ta": "角色动画参考，速览其关键帧与表演处理。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/fortiche-animator-shares-arcane-animation-breakdowns/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "影视级VFX挑战赛揭晓",
      "sum": "CG Lounge公布Production VFX Challenge获奖作品，要求做出可进大片的镜头。",
      "ta": "特效作品集参考，速览获奖镜头的合成与特效思路。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/cg-lounge-reveals-winners-of-its-production-vfx-challenge/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "独立游戏发行失败复盘",
      "sum": "12年从业者转发行后复盘：Steam愿望单未转化为销量，以及什么游戏值得再给机会。",
      "ta": "了解发行侧真实数据与预期落差，对工具/内容立项判断有参考。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/you-can-do-everything-right-and-your-indie-game-can-still-fail/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Destiny手游将停服",
      "sum": "Destiny: Rising上线不到18个月即宣布关停，此前曾获TGA最佳手游提名。",
      "ta": "手游生命周期速览，关注其停服节奏即可。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/destiny-mobile-game-shutting-down-less-than-18-months-after-launch/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "塞尔达真人电影首曝",
      "sum": "《塞尔达传说》真人电影首支预告公布，导演Wes Ball与《猩球崛起》视效团队再合作。",
      "ta": "影视视效团队动向速览，与实时渲染关联有限。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/the-first-legend-of-zelda-movie-trailer-takes-us-to-live-action-hyrule/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "BVH优先的面片网格生成",
      "sum": "BVHMesh在包围体层次上直接生成紧凑可编辑网格，避免稠密网格与顺序解码。",
      "ta": "关注其连续几何与不规则拓扑的生成方式，对程序化建模与资产管线有参考价值。",
      "src": "arXiv · cs.GR · 12-20",
      "url": "https://arxiv.org/abs/2612.33031v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "SH纹理在视角缺口中的表现",
      "sum": "论文留出连续相机扇区，测试逐texel球谐纹理在覆盖缺口内是否仍优于漫反射纹理。",
      "ta": "做捕获资产与光照贴图时，可参考其视角覆盖与正则化对SH纹理鲁棒性的结论。",
      "src": "arXiv · cs.GR · 12-20",
      "url": "https://arxiv.org/abs/2612.32675v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Caladan多模态3D世界生成",
      "sum": "Caladan统一3D生成与原生传感器渲染，在无界环境中生成粗粒度场景表示。",
      "ta": "关注其几何与传感器联合生成思路，对程序化场景与仿真环境构建有借鉴意义。",
      "src": "arXiv · cs.GR · 12-19",
      "url": "https://arxiv.org/abs/2612.32502v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "从体数据与语言学习传递函数",
      "sum": "VLTF用智能体系统从体数据和语言描述中学习传递函数，自动平衡可见性与遮挡。",
      "ta": "体渲染传递函数设计可自动化，对体积特效与可视化工具链有参考价值。",
      "src": "arXiv · cs.GR · 12-19",
      "url": "https://arxiv.org/abs/2612.32013v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "StrandLift实时头发仿真",
      "sum": "StrandLift用18,608参数的循环模型预测稀疏位移残差并修正发丝与身体接触。",
      "ta": "极轻量神经预测加接触修正，对实时头发/植被类细丝仿真的性能预算有参考。",
      "src": "arXiv · cs.GR · 12-19",
      "url": "https://arxiv.org/abs/2612.31944v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "编码智能体动画生成基准",
      "sum": "FrontierAnimation是首个面向2D/3D动画任务的编码智能体综合基准。",
      "ta": "关注代码-渲染-检查循环在动画任务上的能力边界，对程序化动画工具评估有参考。",
      "src": "arXiv · cs.GR · 12-20",
      "url": "https://arxiv.org/abs/2612.33372v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "扩散强化学习视觉生成配方",
      "sum": "论文总结扩散模型强化学习在视觉生成上的扩展观察、洞见与配方。",
      "ta": "若关注生成式资产训练，可速览其扩展经验与配方结论。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.26994"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Pixel Perceiver像素空间生成",
      "sum": "Pixel Perceiver将潜空间视频扩散Transformer转为像素空间生成器。",
      "ta": "关注潜空间到像素空间的转换思路，对视频生成管线细节有参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.32684"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "代码渲染AI视频的检测局限",
      "sum": "论文指出代码渲染的AI视频难以靠像素伪影检测与标注。",
      "ta": "了解生成内容检测的边界，对资产溯源与合规流程有参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.32296"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Substance Designer罗马墙面材质",
      "sum": "Elena Holysheva分享在Substance 3D Designer中制作写实罗马砌体材质的流程。",
      "ta": "可参考其风化石块、黏土砖与卵石砂浆的分层与做旧思路。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/making-a-realistic-roman-wall-material-in-substance-3d-designer/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Nanite中模工作流建城堡村落",
      "sum": "Xinrun Liu用Nanite中模工作流搭建山地中世纪城堡村落，并以单张可平铺木材材质覆盖所有房屋。",
      "ta": "关注Nanite中模流程与单材质复用策略，对场景搭建效率与材质预算有参考。",
      "src": "80 Level · 12-22",
      "url": "https://80.lv/articles/shaping-an-atmospheric-medieval-castle-village-in-the-mountains-using-a-mid-poly-workflow/"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "可破坏地形与敌人寻路设计",
      "sum": "Deep Rock Galactic: Survivor导演讲解如何生成可破坏环境并在不断变化的地形上处理敌人寻路。",
      "ta": "关注动态地形下的寻路与关卡生成方案，对程序化关卡工具设计有参考。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/how-deep-rock-galactic-survivor-s-levels-were-designed-around-mining/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "2026年3D与实时软件更新盘点",
      "sum": "盘点2026年3D、动画与实时软件的新功能、集成与模型。",
      "ta": "速览年度工具更新清单，便于排查可纳入管线的功能。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/software-updates-and-launches-that-caught-our-eye-in-2026/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "S.T.A.L.K.E.R. 2主机模组支持",
      "sum": "S.T.A.L.K.E.R. 2在PS5通过游戏内Mod Browser上线官方模组支持。",
      "ta": "关注主机端模组分发方式，对内容管线与资产兼容性有参考。",
      "src": "PlayStation Blog · 12-21",
      "url": "https://blog.playstation.com/2026/12/21/s-t-a-l-k-e-r-2-mods-arrive-on-ps5-ready-to-install-today/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Injustice 3预告片动捕流程",
      "sum": "Plastic Wax分享Injustice 3预告片中DC角色的动捕拍摄幕后。",
      "ta": "速览过场动画动捕流程，对角色动画管线有参考。",
      "src": "80 Level · 12-21",
      "url": "https://80.lv/articles/animators-behind-the-injustice-3-trailer-showed-the-mocap-filming-process-for-dc-characters/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "浏览器端摄影测量管线",
      "sum": "WebSfM 开源，全流程在浏览器内完成 SfM 与稠密点云重建。",
      "ta": "无需安装桌面端或上传服务器，可参考其浏览器内重建流程做资产采集工具。",
      "src": "arXiv · cs.GR · 12-18",
      "url": "https://arxiv.org/abs/2612.31255v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "SVG 标量矢量场可视化库",
      "sum": "slisvg 用 Fortran 直接从二维切片数据生成 SVG 矢量图。",
      "ta": "偏科学可视化，与游戏渲染管线关联弱，速览即可。",
      "src": "arXiv · cs.GR · 12-18",
      "url": "https://arxiv.org/abs/2612.30335v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "光度立体法法线积分加速",
      "sum": "粗到细网格化加速光度立体的法线积分，缓解自适应网格瓶颈。",
      "ta": "法线积分提速对扫描类资产重建有参考价值，可关注网格自适应策略。",
      "src": "arXiv · cs.GR · 12-18",
      "url": "https://arxiv.org/abs/2612.30313v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "4D 高斯泼溅提速压缩",
      "sum": "Flash4DGS 按高斯贡献非均匀分配角向与时间基，实现快速紧凑动态渲染。",
      "ta": "动态场景 4DGS 的基函数分配思路，对实时动态重建与显存优化有借鉴。",
      "src": "arXiv · cs.GR · 12-18",
      "url": "https://arxiv.org/abs/2612.30011v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "稀疏视角世界时序生成",
      "sum": "Generative World Chronology 从稀疏视角建模演化场景，解耦时间变化。",
      "ta": "偏生成式世界建模，与当前植被/特效工作流关联有限，速览。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29737v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "title": "3DGS 亚秒级训练",
      "sum": "InstantGS 无需预训练模型，重构 3DGS 优化实现亚秒级单场景训练。",
      "ta": "交互式重建的关键突破，值得精读其优化重设计以评估实时采集工作流。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29510v1"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE5.9 高斯泼溅学习内容上线",
      "sum": "Epic 十二月免费课程涵盖 UE5.9 的 Unreal Canvas、WebAssembly 与高斯泼溅。",
      "ta": "高斯泼溅在 UE 内的落地路径值得关注，可评估其用于植被/场景扫描资产的可行性。",
      "src": "Unreal Engine · 12-18",
      "url": "https://www.unrealengine.com/learning/december-epic-learning-content-unreal-canvas-gaussian-splats-and-more"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "全流程 UE 动画管线案例",
      "sum": "Brown Bag Films 的《Dasher》全片在 UE 内完成，含关键帧动画。",
      "ta": "实时管线对评审与协作流程的影响，可参考其非游戏项目的 UE 生产组织方式。",
      "src": "Unreal Engine · 12-18",
      "url": "https://www.unrealengine.com/spotlights/on-dasher-inside-brown-bag-films-all-in-unreal-engine-pipeline"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Dynamo 推理引擎容器化",
      "sum": "NVIDIA Dynamo 支持将 vLLM、SGLang、TensorRT-LLM 各自放入独立容器运行。",
      "ta": "与游戏渲染无关，仅作推理部署侧速览。",
      "src": "NVIDIA · 12-18",
      "url": "https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "高分辨率像素扩散预览方案",
      "sum": "PixelPrism 提出高效高分辨率像素扩散，并提供高保真预览。",
      "ta": "像素级扩散若可用于贴图/纹理生成，值得留意其预览与效率取舍。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.27478"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "几何节点复刻斑点人",
      "sum": "Cartesian Caramel 用 Blender 几何节点复刻《蜘蛛侠：平行宇宙》的 The Spot。",
      "ta": "程序化几何节点做角色特效的案例，可借鉴其节点化建模思路。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/cartesian-caramel-recreates-spider-verse-s-the-spot-with-geometry-nodes/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "DokeV 放出实机预告",
      "sum": "Pearl Abyss 时隔多年发布《DokeV》实机预告片。",
      "ta": "开放世界宝可梦风格项目的画面表现可作速览参考。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/studio-behind-crimson-desert-released-gameplay-trailer-for-its-pok-mon-style-open-world-adventure/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "雷曼角色表情测试",
      "sum": "育碧动画师 Lucas Pico 在 Maya 中分享《Rayman Legends Retold》表情测试。",
      "ta": "角色表情动画测试流程速览，与植被/特效本职关联较弱。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/ubisoft-animator-shares-expression-test-for-rayman-legends-retold/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "《漫漫长夜2》实机预告",
      "sum": "Hinterland 公布《BLACKFROST: The Long Dark 2》实机预告，强调生火玩法。",
      "ta": "雪地森林场景与篝火特效表现可作速览参考。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/hinterland-revealed-the-blackfrost-the-long-dark-2-gameplay-trailer/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "Houdini 程序化森林精灵",
      "sum": "Loïc Frimat 用 Houdini 与 Karma 制作森林精灵，并将 SpeedTree 基础转为程序化树。",
      "ta": "SpeedTree 资产接入 Houdini 程序化流程的做法，直接对应植被工具链。",
      "src": "80 Level · 12-18",
      "url": "https://80.lv/articles/princess-mononoke-inspired-forest-spirit-made-in-houdini-karma/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "RGG 负责人谈女性玩家",
      "sum": "RGG 工作室负责人横山昌义在直播中称不迎合性别，并单独提及女性玩家群体。",
      "ta": "行业言论类新闻，与 TA 工作无直接关联。",
      "src": "Game Developer · 12-18",
      "url": "https://www.gamedeveloper.com/marketing/-it-s-fine-if-they-all-leave-rgg-studio-head-dismisses-growing-female-fanbase-in-livestream-appearance"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GDC 反作弊报告发布",
      "sum": "GDC 新报告汇总工作室与发行商在对抗作弊者方面的经验。",
      "ta": "安全侧速览，与渲染/工具链无直接关系。",
      "src": "Game Developer · 12-18",
      "url": "https://www.gamedeveloper.com/programming/give-yourself-a-game-security-primer-with-gdc-s-anti-cheat-report"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Halo 工作室负责人离职",
      "sum": "Halo Studios 负责人 Pierre Hintze 离职，由 Damon Conn 与 Angela Hession 接任。",
      "ta": "人事变动类新闻，速览即可。",
      "src": "Game Developer · 12-17",
      "url": "https://www.gamedeveloper.com/console/report-head-of-halo-studios-pierre-hintze-is-departing-the-company"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "UE Fest 西雅图2027征稿",
      "sum": "Unreal Fest 西雅图2027演讲征集开启，可提交分享议题。",
      "ta": "想对外分享植被工具或渲染管线经验，这是官方投稿入口。",
      "src": "Unreal Engine · 12-17",
      "url": "https://www.unrealengine.com/events/apply-to-present-at-unreal-fest-seattle-2027"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "CCCL 浮点精度可调",
      "sum": "NVIDIA CCCL 支持灵活选择浮点精度并做数值分析。",
      "ta": "Shader/工具链里精度与性能的权衡，可参考其精度分析思路。",
      "src": "NVIDIA · 12-17",
      "url": "https://developer.nvidia.com/blog/flexible-floating-point-precision-and-analysis-in-cccl/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "RTX 扩散模型降延迟",
      "sum": "Torch-TensorRT-RTX 可降低 RTX GPU 上扩散模型推理延迟。",
      "ta": "若用扩散模型做贴图/视频生成，这是本地推理加速的现成路径。",
      "src": "NVIDIA · 12-17",
      "url": "https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx/"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "FSR 4.1.2 接入 UE 实践",
      "sum": "IllFonic 分享在 UE 插件中集成 FSR 超分与帧生成的经验。",
      "ta": "FSR 超分+帧生成在 UE 里的实际接入细节，值得对照自家管线。",
      "src": "AMD GPUOpen · 12-17",
      "url": "https://gpuopen.com/learn/illfonic-halloween-the-game-threadripper-fsr/"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "野外视频重建马匹运动",
      "sum": "PhysPony 从单目野外视频做物理感知的四足全局运动重建。",
      "ta": "四足动画重建思路，对生物运动与物理约束结合有参考价值。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29285v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无界3D高斯场景生成",
      "sum": "SceneRoll 用 Diffusion Forcing 生成稳定无界的室内3D高斯场景。",
      "ta": "程序化大场景生成的新路线，关注其误差累积控制方式。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29054v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "GPU 无矩阵曲面参数化",
      "sum": "NePO 用无矩阵多层预条件与学习优化实现 GPU 曲面参数化。",
      "ta": "替代 CPU 稀疏分解的 GPU 参数化方案，对 UV 展开工具有启发。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29053v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "可动部件三平面高斯建模",
      "sum": "多部件三平面高斯泼溅实现可关节化物体的部件级建模。",
      "ta": "可动资产的高斯表示，对数字孪生与交互式资产管线有参考。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.29009v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "无载波光栅神经全息",
      "sum": "边缘端通用神经全息方法，去除载波光栅与空间滤波依赖。",
      "ta": "AR/VR 光场重建方向，关注其高频相位伪影的处理。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.28516v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "移动机位动态城市场景重建",
      "sum": "RigiTree 无需相机位姿，从移动机位视频重建动态城市场景。",
      "ta": "实景采集转资产的免位姿重建思路，可用于场景扫描流程。",
      "src": "arXiv · cs.GR · 12-17",
      "url": "https://arxiv.org/abs/2612.27727v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "LLM 驱动参数化建模",
      "sum": "PromptMorph 用 LLM+Python+Grasshopper 生成建筑参数化模型。",
      "ta": "自然语言到参数化资产的流程探索，可类比植被程序化生成。",
      "src": "arXiv · cs.GR · 12-16",
      "url": "https://arxiv.org/abs/2612.27304v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "开放世界具身仿真器",
      "sum": "Pelican-Sim 2.0 提出统一世界模型仿真器用于具身交互。",
      "ta": "仿真环境与世界模型结合，关注其场景交互建模方式。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.28983"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "流式动作条件世界模型",
      "sum": "RoboForcing 实现跨形态的流式动作条件世界模型。",
      "ta": "流式世界模型推理架构，对实时仿真有参考意义。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.28590"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "3D 制作 Steam 胶囊图",
      "sum": "Godot 开发者用 3D 流程制作 Steam 胶囊图，称优于 PS。",
      "ta": "宣传图走 3D 管线的实操案例，可复用其渲染与合成思路。",
      "src": "80 Level · 12-17",
      "url": "https://80.lv/articles/godot-game-developer-creates-steam-capsule-art-using-3d/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GameMaker 裁员重组",
      "sum": "GameMaker 因商业模式调整进行重组并裁减未披露人数员工。",
      "ta": "引擎生态变动，关注其对小型项目工具链选择的长期影响。",
      "src": "Game Developer · 12-17",
      "url": "https://www.gamedeveloper.com/business/gamemaker-restructures-lays-off-undisclosed-number-of-staff"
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
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "扩散模型蒸馏实时虚拟人",
      "sum": "将音频驱动说话头扩散模型蒸馏为6.6M参数自回归虚拟人，实现实时交互。",
      "ta": "关注其蒸馏配方能否迁移到游戏内实时面部动画与虚拟人管线。",
      "src": "arXiv · cs.GR · 12-11",
      "url": "https://arxiv.org/abs/2612.18661v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "FLAME加入肌肉物理驱动",
      "sum": "MyoFLAME为FLAME统计人脸模型引入逆物理肌肉激活，解释面部形变成因。",
      "ta": "参数化人脸模型增加解剖层，可用于更可信的面部动画与表演捕捉。",
      "src": "arXiv · cs.GR · 12-11",
      "url": "https://arxiv.org/abs/2612.18467v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "6G沉浸通信几何令牌传输",
      "sum": "VGTT以前馈视觉几何令牌传输，同步3D物理世界与数字孪生。",
      "ta": "实时几何属性传输思路，可留意其对远程渲染/数字孪生同步的启发。",
      "src": "arXiv · cs.GR · 12-11",
      "url": "https://arxiv.org/abs/2612.18012v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "图像自动转刺绣针迹文件",
      "sum": "EmbroiderAnything从自然图像生成机器可读刺绣针迹文件，免手工数字化。",
      "ta": "图像到结构化工艺数据的生成思路，可类比程序化纹理/图案生成流程。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.17744v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "帧感知稀疏注意力加速视频扩散",
      "sum": "Frame Attention提出帧感知稀疏注意力，提升视频扩散生成效率。",
      "ta": "视频扩散推理加速方案，对实时视频生成与特效管线有参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.16349"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "视频生成管线评估诊断框架",
      "sum": "Vibrics用于评估、诊断并改进视频生成管线。",
      "ta": "可作为评估视频生成工具链质量的参考框架。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.12662"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "实时直播角色替换",
      "sum": "Loxi-Edit实现实时参考引导的角色替换，面向直播视频流。",
      "ta": "实时视频角色替换技术，可关注其在虚拟主播/实时特效中的应用潜力。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.12697"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "度量代理几何估计",
      "sum": "MAGE利用偶然标尺进行度量级代理几何估计。",
      "ta": "度量级几何估计对场景重建与资产制作有潜在参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.17342"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "巨手神游戏原型技术解析",
      "sum": "80 Level介绍Osuika巨手神游戏原型的概念与技术细节。",
      "ta": "可速览其原型实现思路，寻找交互与视觉表现灵感。",
      "src": "80 Level · 12-14",
      "url": "https://80.lv/articles/this-weird-god-game-lets-you-play-as-giant-hand/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Wētā FX融合定格与数字VFX",
      "sum": "Wētā FX与LAIKA分享在定格动画《Wildwood》中融合数字VFX的细节。",
      "ta": "数字VFX与定格实拍融合的流程细节，对混合管线与材质匹配有参考。",
      "src": "80 Level · 12-14",
      "url": "https://80.lv/articles/how-w-t-fx-brought-digital-vfx-to-laika-s-stop-motion-film-wildwood/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "生化奇兵重制扩展销魂城",
      "sum": "艺术总监透露重制版将扩展销魂城、现代化战斗，并用新技术呈现场景。",
      "ta": "关注其用现代技术重建经典场景的美术与渲染方向。",
      "src": "80 Level · 12-14",
      "url": "https://80.lv/articles/bioshock-remake-will-expand-rapture-modernize-combat-more/"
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
      "title": "B-Rep转CAD序列重建",
      "sum": "VeriReconFormer以图元特征解耦与显式拓扑长度，从B-Rep重建可编辑CAD序列。",
      "ta": "与程序化建模/资产参数化相关，速览即可。",
      "src": "arXiv · cs.GR · 12-10",
      "url": "https://arxiv.org/abs/2612.16564v1"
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
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 1,
      "title": "AMD开源四面体笼渲染",
      "sum": "AMD WorldMotion TetCageAPI 源码上线 GPUOpen，含两个笼构建器与五个光追示例。",
      "ta": "动画几何的四面体笼包裹可用于形变代理与碰撞，DX/Vulkan 光追示例可直接对照实现。",
      "src": "AMD GPUOpen · 12-09",
      "url": "https://gpuopen.com/learn/amd-worldmotion-tetcageapi/"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "rank": 2,
      "title": "智能体闭环做Real2Sim",
      "sum": "AHa-3D 让编码智能体写 Blender 程序，渲染比对后迭代修正，实现照片视频重建场景。",
      "ta": "程序化场景生成的新范式：渲染-比对-编辑闭环，可借鉴到工具链自动搭建与验证。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15487v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 3,
      "title": "生成网格自动重拓扑",
      "sum": "LCQRemesh 为动画做环线约束的四边面重网格，把稠密三角网格转成可动画拓扑。",
      "ta": "直击生成资产落地痛点：边环约束的四边化是绑定与形变的前置，值得评估接入管线。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14255v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "紧凑高斯体可视化",
      "sum": "VolGauss 学习紧凑高斯表示，相机导航高效渲染且快速响应传输函数编辑。",
      "ta": "体渲染的表示与传输函数交互思路，可参考其自适应分配策略。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.15337v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "辐射度求解新解法",
      "sum": "提出两种确定性辐射度求解方法，含可证明收敛的负光遮挡处理。",
      "ta": "全局光照离线/预计算方向的数学进展，关注负光遮挡收敛性对漫反射 GI 的意义。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14693v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "高斯子空间形变重建",
      "sum": "Evolving Gaussian Subspace 用自适应蒙皮权重做基于物理的形变重建逆仿真。",
      "ta": "低维子空间加速逆仿真，蒙皮权重自适应思路对形变代理有参考价值。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14247v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "高斯头部风格化编辑",
      "sum": "Editability Map 引导 4D 高斯头部替身形变，保留身份与表情动作做风格迁移。",
      "ta": "风格化与动作保真的解耦手段，对角色资产风格化流程有借鉴。",
      "src": "arXiv · cs.GR · 12-09",
      "url": "https://arxiv.org/abs/2612.14733v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "高斯泼溅不确定性校准",
      "sum": "为 3D 高斯泼溅做保形不确定性校准，量化重建结果的置信度。",
      "ta": "扫描资产质量评估可用置信度做筛选，减少人工挑拣。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.15426"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "参考图驱动仿真渲染",
      "sum": "RobotDLSS 从参考图像做 sim-to-real 渲染迁移。",
      "ta": "仿真到真实的渲染域迁移思路，与实时渲染降噪/超分命名相近但目标不同，注意区分。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14021"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "具身仿真200倍加速",
      "sum": "SpatialRT 为照片级具身仿真提供超 200 倍加速。",
      "ta": "大规模仿真吞吐优化思路，可关注其加速结构设计。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14607"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "掩码几何世界模型",
      "sum": "MaskWM 以掩码派生几何做物体中心的世界建模。",
      "ta": "物体级几何表示对场景程序化搭建与可编辑性有启发。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.07627"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "场景图引导视频扩散",
      "sum": "用场景图引导视频扩散模型生成。",
      "ta": "结构化条件控制生成的思路，速览即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.37241"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "文生图扩散蒸馏新法",
      "sum": "条件吸引与边缘排斥的扩散蒸馏方法。",
      "ta": "蒸馏加速方向，与实时生成相关但非直接管线技术。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.14481"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "迪士尼机器人步态框架",
      "sum": "StyleWarp 用少量动画师手作步态循环生成可控速度的风格化运动。",
      "ta": "少量动画样本驱动程序化运动，与动画/程序化生成工具链思路相通。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/disney-research-develops-new-framework-for-more-controllable-robot-movement/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "18K三角面榴弹发射器",
      "sum": "作者详解 18,000 三角面 M79 道具建模，用高度细节在 Painter 做旧油污。",
      "ta": "武器道具的做旧与面数控制参考，Substance 高度细节流程可复用。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/3d-modeling-weathering-18k-triangle-m79-grenade-launcher-prop/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "沙特基金拟合并EA",
      "sum": "报道称沙特私人投资基金寻求将 EA 与 Savvy Games Group 合并。",
      "ta": "行业格局级变动，关注对引擎与工具链生态的潜在影响。",
      "src": "Game Developer · 12-09",
      "url": "https://www.gamedeveloper.com/business/report-saudi-private-investment-fund-seeks-to-merge-electronic-arts-with-savvy-games-group"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Paradox用AI做测试",
      "sum": "Paradox Tinto 工作室经理称用 AI 做崩溃调试、测试与内容写作。",
      "ta": "AI 进入 QA 与内容生产环节的实例，速览。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/apparently-paradox-uses-ai-to-debug-crashes-write-content-perform-testing-much-more/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "KOTOR重制预告泄露",
      "sum": "Xbox 商店早期列表出现《星球大战 KOTOR》重制预告，Saber 开发。",
      "ta": "行业动态速览。",
      "src": "80 Level · 12-10",
      "url": "https://80.lv/articles/star-wars-kotor-remake-trailer-has-reportedly-surfaced-online/"
    },
    {
      "cat": "tech",
      "imp": "lo",
      "title": "NCCL运行时诊断",
      "sum": "NVIDIA 发布 NCCL 运行时诊断，加速排查多卡多节点通信问题。",
      "ta": "分布式训练/渲染集群排障工具，速览备用。",
      "src": "NVIDIA · 12-09",
      "url": "https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 1,
      "title": "GS-Filter 抗锯齿高斯泼溅",
      "sum": "提出神经滤波方案，抑制3DGS在焦距或距离变化时的针状伪影。",
      "ta": "3DGS实时渲染的锯齿伪影是落地痛点，滤波思路可直接借鉴到你的植被泼溅管线。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.12680v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 2,
      "title": "神经纹理压缩可字节压缩",
      "sum": "提出可字节压缩的特征网格，降低游戏高分辨率纹理包体。",
      "ta": "直击游戏包体与纹理内存，NTC在引擎内的两种部署方式值得细读。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.12666v1"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 3,
      "title": "单图自动场景布光",
      "sum": "用图像模型给未打光渲染视图打光，再反解出可复现的灯光。",
      "ta": "把布光从手工迭代变成反解问题，对场景灯光工具链有直接启发。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.12511v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "实时生成式渲染新框架",
      "sum": "EdenLive 支持从任意视觉参考做实时生成式渲染。",
      "ta": "实时生成式渲染若成立，会重塑材质与后处理的表现边界，值得跟踪。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.11880"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "稀疏化实现实时视频编辑",
      "sum": "面向 Minimax-H3 的稀疏化方案，推动实时视频编辑。",
      "ta": "稀疏化是实时化的通用杠杆，可对照你 Niagara 与后处理的性能取舍。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13358"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "稀疏航拍生成城市网格",
      "sum": "MetroMesh 通过几何锚定的掩码体素补全，从稀疏航拍生成城市网格。",
      "ta": "城市级程序化生成与体素补全，对大规模场景搭建工具有参考价值。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13005"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "真实捕捉转可交互世界",
      "sum": "SimNet++ 从真实场景重建几何与物理结构，生成可交互世界。",
      "ta": "几何加物理结构的联合重建，是程序化场景与物理交互的交叉点。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.13621v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "任意亏格网格多立方体分割",
      "sum": "提出面向任意亏格网格的鲁棒多立方体分割流水线。",
      "ta": "多立方体映射是硬表面重拓扑基础，工具链层面可速览。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.12154v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "频谱追踪加速扩散采样",
      "sum": "用频谱追踪替代手工选频，加速扩散模型渐进分辨率采样。",
      "ta": "扩散加速偏AI生成侧，与实时渲染管线关联有限，速览即可。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.12113v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "视觉程序统一视频生成控制",
      "sum": "Program2Video 用视觉程序作为统一词汇，实现可控视频生成。",
      "ta": "程序化控制思路与你的程序化生成工作流同源，可看其控制粒度。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.13678v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "端侧高效图像生成编辑",
      "sum": "DreamLite2 用混合扩散Transformer实现端侧图像生成与编辑。",
      "ta": "端侧效率优化思路可参考，但与引擎渲染无直接关系。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.12225"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "世界模型需要多少记忆",
      "sum": "探讨世界模型所需记忆容量的问题。",
      "ta": "世界模型记忆机制偏研究，暂与实时渲染管线距离较远。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13504"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "单步扩散动态高斯混合",
      "sum": "GauBlend 用单步扩散构建动态高斯混合，实现单样本可动头部头像。",
      "ta": "高斯混合加扩散的组合，对角色类泼溅表达有间接参考。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.38753"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Blender 复刻旗帜VFX",
      "sum": "分享快速制作发光飘动旗帜动画的 Blender 教程。",
      "ta": "发光飘动旗帜的做法可直接迁移到植被风动与发光特效的快速原型。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/learn-to-recreate-elreda-s-flag-vfx-from-the-zenless-zone-zero-prophecy-music-video/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "免费蜘蛛侠漫画着色器",
      "sum": "作者免费发布受蜘蛛侠宇宙启发的 Blender 漫画着色器。",
      "ta": "风格化着色器是材质表现的好样本，可拆解其描边与色阶实现。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/grab-this-free-spider-verse-inspired-comic-shader-for-blender/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Clip Studio 可画3D头部",
      "sum": "Clip Studio Paint 更新支持直接在3D头部模型上绘制。",
      "ta": "3D贴图绘制流程改进，对角色纹理工作流有小幅参考。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/clip-studio-paint-s-latest-update-lets-you-paint-on-3d-head-models/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Pardo 工作室上线即关停",
      "sum": "Rob Pardo 创立的 Bonfire Studios 在首作发售11天后宣布关闭。",
      "ta": "十年老将工作室速亡，提醒关注项目风险与团队稳定性。",
      "src": "Game Developer · 12-08",
      "url": "https://www.gamedeveloper.com/pc/blizzard-vet-rob-pardo-s-studio-announces-shutdown-eleven-days-after-game-launch"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "索尼设定光盘订单终期",
      "sum": "据报道索尼为新 PlayStation 光盘订单设定最终日期。",
      "ta": "实体媒介退场影响包体与资产分发策略，可速览。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/sony-reportedly-sets-final-date-for-new-playstation-disc-orders/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "GTA6 领跑 BAFTA 提名",
      "sum": "GTA6 获 BAFTA 游戏奖17个奖项中11项提名。",
      "ta": "行业风向标，速览即可，无技术信息。",
      "src": "80 Level · 12-09",
      "url": "https://80.lv/articles/gta-6-gets-nominated-in-11-out-of-17-bafta-games-awards-2027-categories/"
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 1,
      "title": "冻结扩散模型变可控渲染器",
      "sum": "AMD GPUOpen 介绍 SIGGRAPH Asia 2026 的 DAGS，将冻结图像扩散模型转为可控渲染器。",
      "ta": "关注它如何从噪声路径追踪输入独立操控几何与外观，与实时降噪/生成式渲染管线思路直接相关。",
      "src": "AMD GPUOpen · 12-07",
      "url": "https://gpuopen.com/learn/dags-generative-rendering-research/"
    },
    {
      "cat": "ai",
      "imp": "hi",
      "rank": 2,
      "title": "Vidu S3 主打实时交互与游戏",
      "sum": "Vidu S3 论文标题强调实时交互、编辑与代码驱动的游戏生成。",
      "ta": "标题直接点名实时与游戏，值得看其交互延迟与编辑方式是否能接入引擎侧工作流。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05429"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "单图重建视觉物理一致场景",
      "sum": "VibeShaping 从单视图图像重建兼顾视觉对齐与物理稳定性的组合式 3D 场景。",
      "ta": "可关注其如何平衡外观拟合与物理约束，对程序化场景摆放与碰撞合理性有参考价值。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11034v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "动物毛发基于发丝重建新法",
      "sum": "PatchLocks 用几何条件化的 patch 扩散先验重建动物毛发发丝，避开人类头发共享头皮图限制。",
      "ta": "毛发/植被类发丝重建思路可借鉴，关注其多视角优化成本是否比逐只数小时优化更低。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10527v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "蒙皮权重姿态插值平滑优化",
      "sum": "PIS 提出姿态插值平滑性指标，用于精修自动绑定产生的蒙皮权重。",
      "ta": "针对 LBS 糖纸伪影的权重精修，对角色/植被骨骼动画质量与自动绑定流程有实用价值。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10443v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "可微半空间基元紧凑 CSG 抽象",
      "sum": "用可微半空间基元做 3D 形状 CSG 抽象，在紧凑参数与精度间取平衡。",
      "ta": "程序化建模与形状抽象思路可速览，关注其参数规模是否适合运行时生成。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10607v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "单图化身建模为神经动力系统",
      "sum": "将单图 3D 化身建模为神经动力系统，使服装随运动与环境自然响应。",
      "ta": "服装动态响应思路可速览，与角色布料模拟方向相关但偏离线重建。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10476v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "统一几何与运动的服装重建",
      "sum": "DressFlow 联合恢复服装细节几何与稠密跨帧运动，弥补现有采集数据缺失。",
      "ta": "布料动态数据采集与重建，可速览其对物理参数估计的潜在用途。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10442v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "扁平点云 Transformer 主干",
      "sum": "JPT 用固定空间分辨率与通道宽度的标准注意力构建扁平点云 Transformer。",
      "ta": "点云处理去专用结构的思路可速览，与 3D 资产理解后端相关。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11389v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "连续域条带切割图像缩放",
      "sum": "书法切割在连续图像域用条带切割替代像素缝，实现内容感知缩放。",
      "ta": "纹理/贴图内容感知缩放思路可速览，与 TA 日常贴图处理关联较弱。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.11431v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "先规划物体运动再生成像素",
      "sum": "提出在像素生成前先规划物体运动的图生视频方法。",
      "ta": "运动先验对可控视频生成有意义，可关注其是否利于引擎内预演或特效参考生成。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.10531"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "多模态多保真世界建模数据集",
      "sum": "WorldRender 提供面向代理条件世界建模的多模态多保真数据集。",
      "ta": "世界模型数据构建可速览，关注其代理条件是否可用于引擎内场景模拟。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.11702"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "多主体视频运动轨迹身份解耦",
      "sum": "MoTIF 对多主体视频生成中的运动、轨迹与身份进行分解。",
      "ta": "多主体可控生成可速览，与特效/角色参考视频制作有间接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.10066"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Substance 复刻经典灰塑料质感",
      "sum": "教程分享在 Substance 3D Painter 中还原经典 PlayStation 灰色塑料材质的方法。",
      "ta": "硬表面塑料材质制作细节可作材质库参考，关注其粗糙度与磨损层搭建思路。",
      "src": "80 Level · 12-08",
      "url": "https://80.lv/articles/how-to-make-realistic-gray-plastic-texture-of-the-classic-playstation-console-in-substance-3d-painter/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Aseprite 获类 Blender 3D 编辑器",
      "sum": "新工具为 Aseprite 加入类 Blender 的 3D 编辑器，支持模型绘制与展开。",
      "ta": "像素工作流接入 3D 绘制/UV 展开，对贴图与低模资产流程有工具链参考价值。",
      "src": "80 Level · 12-07",
      "url": "https://80.lv/articles/aseprite-gets-blender-like-3d-editor-with-this-new-tool/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "RuneScape 升级画面并测 Vulkan",
      "sum": "Jagex 谈在保留经典风格前提下更新 Gielinor 视觉，并测试 Vulkan 支持。",
      "ta": "老项目渲染后端迁移到 Vulkan 的实践，对管线兼容与视觉保真取舍有参考。",
      "src": "80 Level · 12-08",
      "url": "https://80.lv/articles/how-jagex-is-updating-runescape-without-losing-its-old-school-charm/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "2026 游戏业忠诚度创新低",
      "sum": "InGame Job 报告显示欧洲游戏业在持续裁员下从业者忠诚度创纪录走低。",
      "ta": "行业环境速览，涉及薪资、AI 采用与工作条件，与个人职业判断相关。",
      "src": "80 Level · 12-07",
      "url": "https://80.lv/articles/in-2026-games-industry-loyalty-hits-record-low-amid-ongoing-layoffs/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Ananta 定档 2027 年 1 月",
      "sum": "都市开放世界 RPG Ananta 将于 2027 年 1 月 15 日登陆 PS5，公布新实机。",
      "ta": "开放世界新作动态速览，可留意其都市场景与动作系统的呈现水准。",
      "src": "PlayStation Blog · 12-08",
      "url": "https://blog.playstation.com/2026/12/07/ananta-launches-on-ps5-january-15-2027-new-gameplay-revealed/"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无UV接缝的热核纹理改进",
      "sum": "CutTex用可学习切割与高度改进热核纹理，抑制锐利边界处的颜色渗漏。",
      "ta": "关注其消除UV接缝与参数化畸变的思路，或可启发植被/硬表面材质在无UV流程下的表面外观表达。",
      "src": "arXiv · cs.GR · 12-04",
      "url": "https://arxiv.org/abs/2612.07945v1"
    }
  ]
};
