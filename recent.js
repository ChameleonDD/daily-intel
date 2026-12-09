// daily-intel 近期热点层 —— 由 run.py 自动累积，供「近期」入口翻阅。
// 与 data.js（仅今日新增）分离：data.js 是“今天有什么新的”，recent.js 是“近期攒了啥”。

window.INTEL_RECENT = {
  "updated": "2026-12-09 20:33",
  "cards": [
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
      "title": "逐射线深度增强前馈3DGS",
      "sum": "用逐射线深度分布改进前馈式3D高斯泼溅渲染质量。",
      "ta": "前馈3DGS的渲染质量提升，与程序化植被的泼溅表达路线相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.13496"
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
      "imp": "mid",
      "title": "3D场景可迁移编辑方向",
      "sum": "TAG-Edit3D 用自适应几何引导学习可迁移的3D场景编辑方向。",
      "ta": "单参考图跨视角编辑，关注其如何保持几何与无关内容不变。",
      "src": "arXiv · cs.GR · 12-08",
      "url": "https://arxiv.org/abs/2612.13320v1"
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
      "cat": "flow",
      "imp": "lo",
      "title": "UE 助力叙事设计师作品集",
      "sum": "案例讲述叙事设计师如何借虚幻引擎扩展技能、打造作品集。",
      "ta": "偏职业成长向，可速览了解 UE 在非技术岗的用法。",
      "src": "Game Developer · 12-08",
      "url": "https://www.gamedeveloper.com/programming/how-unreal-engine-helped-this-narrative-designer-build-a-strong-portfolio-piece"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "育碧开发者暗藏反AI信息",
      "sum": "《雷曼》新作内含隐藏代码，触发抗议用AI取代人类开发者的文本。",
      "ta": "反映一线开发者对AI的态度，值得留意团队协作与工具引入的舆情。",
      "src": "Game Developer · 12-08",
      "url": "https://www.gamedeveloper.com/pc/ubisoft-developers-sneak-anti-ai-message-into-new-rayman-title"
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
      "imp": "mid",
      "title": "视频转可编辑参数化 CAD",
      "sum": "VidCADeau 结合人类相机运动，从视频生成可执行的 CadQuery 程序。",
      "ta": "关注其从观测推断建模操作的能力，对硬表面资产参数化重建流程有启发。",
      "src": "arXiv · cs.GR · 12-07",
      "url": "https://arxiv.org/abs/2612.10776v1"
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
    },
    {
      "cat": "gfx",
      "imp": "hi",
      "rank": 1,
      "title": "GenSS用生成模型做超采样",
      "sum": "SIGGRAPH Asia 2026论文：从场景几何而非噪声起步，以追踪光引导，0.25spp出清晰路径追踪帧。",
      "ta": "实时路径追踪的超低采样方案，值得评估能否替代或补充现有降噪/超分链路。",
      "src": "AMD GPUOpen · 12-04",
      "url": "https://gpuopen.com/learn/genss-generative-supersampling-research/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "Nodevember 2026程序化作品集",
      "sum": "年度程序化艺术挑战赛作品精选合集发布。",
      "ta": "程序化植被/材质工具的直接灵感来源，可看节点思路与构图手法。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/nodevember-2026-highlights-from-annual-procedural-art-challenge/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Blender实体建模插件Solidia",
      "sum": "NKZ Solidia把Blender变成CAD式实体建模工作区，可输出生产级四边面网格。",
      "ta": "硬表面资产流程的潜在补充，关注其四边面重拓扑质量。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/making-solidia-a-solid-modeling-blender-add-on-for-hard-surface-design/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Godot主机移植工具免费开放",
      "sum": "W4 Games将主机移植中间件捐给Godot基金会，开发者可免费使用。",
      "ta": "引擎生态变化，若团队评估Godot需知移植门槛已降低。",
      "src": "Game Developer · 12-04",
      "url": "https://www.gamedeveloper.com/programming/godot-foundation-can-now-do-console-porting-without-going-through-w4"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "PUBG之父工作室破产",
      "sum": "Brendan Greene的PlayerUnknown Productions被荷兰法院宣告破产，地球级沙盒与Melba引擎搁置。",
      "ta": "自研引擎项目的高风险案例，关注其地球级场景技术是否流出。",
      "src": "80 Level · 12-05",
      "url": "https://80.lv/articles/pubg-creator-s-studio-goes-bankrupt-leaving-its-earth-scale-sandbox-in-limbo/"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "视频扩散重做新视角合成",
      "sum": "重新审视视频扩散模型的新视角合成适配，避免显式几何依赖与侵入式条件注入。",
      "ta": "与3D生成/场景重建相关，可看其如何保留骨干原生表示。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06207v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "USD-ECS运行时令牌化虚拟人",
      "sum": "在USD-ECS运行时中用令牌化方式组合模块化虚拟人资产，支持实时定制与生成更新。",
      "ta": "与UE的USD/资产管线思路相通，值得看其模块化组合与实时更新机制。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05985v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "TopoRefine修原生3D网格",
      "sum": "几何引导的拓扑精修，修复直接生成网格的细节缺失与表面缝隙。",
      "ta": "3D生成资产进引擎前的清理环节，关注其对顶点分布的修正效果。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05606v1"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "EditableWorlds免训练编辑世界",
      "sum": "无需重训练，用自然语言对扩散生成世界做局部持久编辑。",
      "ta": "程序化世界生成的可编辑性方向，关注局部编辑的持久一致性。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05581v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "MetaHuman口型可读性微调",
      "sum": "用自动唇读器作损失微调LatentSync 1.6，让游戏引擎MetaHuman角色口型可读。",
      "ta": "数字人面部动画流程参考，注意其针对引擎角色的落地方式。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.05183v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "USDCraft v2物理类型建模",
      "sum": "面向仿真的自改进物理类型程序化建模，生成日常物体。",
      "ta": "程序化资产生成+物理属性标注，可关注其USD输出结构。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03411"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "SpecWAM单卡一小时实时世界模型",
      "sum": "用草稿-校正解码，在一张GPU一小时内训练出实时世界动作模型。",
      "ta": "实时世界模型训练成本参考，与游戏内动态世界生成思路相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05210"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "WBench-Long长时交互世界模型基准",
      "sum": "提出从分钟到小时级的交互式世界模型评测基准。",
      "ta": "若关注世界模型做场景生成，可看其长时一致性评测维度。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05396"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Lumine 2通玩3A游戏智能体",
      "sum": "开源通用智能体，可完成全长3A游戏流程。",
      "ta": "自动化测试/QA智能体的潜在方向，与渲染管线无直接关系。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02332"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "LiteCa省显存扩散缓存",
      "sum": "面向扩散加速的内存高效特征缓存方法。",
      "ta": "扩散推理优化通用技巧，可留意其缓存策略是否可迁移到实时管线。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.06318"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "TensorLean形式化验证GPU内核",
      "sum": "对生产级GPU内核做形式化验证。",
      "ta": "Shader/计算内核正确性验证思路，硬核但离日常较远。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.05654"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "ANARI自动拆分并行渲染",
      "sum": "ANARI自动拆分实现数据并行渲染，绕开单GPU显存上限。",
      "ta": "科学可视化方向，超大场景分块渲染思路可参考。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06267v1"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "QAPT面向VLM的路径追踪",
      "sum": "为视觉语言模型设计问题感知路径追踪，平衡保真度与开销。",
      "ta": "渲染作为AI训练/评测数据源，与游戏渲染管线关联较弱。",
      "src": "arXiv · cs.GR · 12-03",
      "url": "https://arxiv.org/abs/2612.06237v1"
    },
    {
      "cat": "tech",
      "imp": "hi",
      "rank": 1,
      "title": "UEFN 打通 UE 技能与 UE6",
      "sum": "UEFN 更新让 UE 开发者用现有工具触达 Fortnite 海量玩家，并为 UE6 铺路。",
      "ta": "关注 UEFN 与 UE6 的衔接方式，判断团队工具链是否需要提前适配。",
      "src": "Unreal Engine · 12-03",
      "url": "https://www.unrealengine.com/news/uefn-for-unreal-engine-developers-your-ue-skills-a-whole-new-audience"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "CUDA Tile 混合 SIMT 内核",
      "sum": "CUDA Tile 允许在同一内核中按 tile 编程并调用 SIMT 库函数。",
      "ta": "若自研 GPU 程序化/流体求解器，这种 tile 抽象可简化内核编写。",
      "src": "NVIDIA · 12-03",
      "url": "https://developer.nvidia.com/blog/combine-tile-code-and-simt-library-calls-in-one-kernel-with-nvidia-cuda-tile/"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "无 GPU 验证 AI 工厂栈",
      "sum": "用 Mokka 在无 GPU 硬件时测试 GPU 栈，再上 DSX Air 仿真平台运行。",
      "ta": "与游戏实时渲染无关，仅作基础设施速览。",
      "src": "NVIDIA · 12-03",
      "url": "https://developer.nvidia.com/blog/how-to-validate-an-ai-factory-software-stack-ahead-of-hardware-delivery/"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Alpamayo 推理式机器人导航",
      "sum": "NVIDIA 用推理模型依据任务意图引导机器人移动。",
      "ta": "机器人导航方向，与 TA 本职关联弱，速览即可。",
      "src": "NVIDIA · 12-03",
      "url": "https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/"
    },
    {
      "cat": "gfx",
      "imp": "lo",
      "title": "v-Means 可解释聚类",
      "sum": "提出可见且可解释的聚类算法，缓解 k-means 选 k 的困难。",
      "ta": "通用聚类方法，与图形管线关联有限。",
      "src": "arXiv · cs.GR · 12-02",
      "url": "https://arxiv.org/abs/2612.02951v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "无人机重建田间植物表型",
      "sum": "对比神经 3D 重建的几何质量而非渲染质量，用于田间植物性状测量。",
      "ta": "植被方向可参考其以几何质量评估重建的思路。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.02831v1"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "HoliLight 统一光照理解与重打光",
      "sum": "将光照理解、环境贴图估计与图像重打光整合为一个框架。",
      "ta": "环境光照估计与重打光对材质/HDRI 工作流有参考价值。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.02776v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "VISTA-CAD 文本生成参数化 CAD",
      "sum": "用视觉信息约束文本到参数化 CAD 生成，并做确定性验证减少几何错误。",
      "ta": "偏 CAD 生成，与游戏资产管线关联间接。",
      "src": "arXiv · cs.GR · 12-01",
      "url": "https://arxiv.org/abs/2612.02631v1"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "DiffusionPOND 少步扩散在线 RL",
      "sum": "面向少步扩散模型的可扩展在线强化学习方法。",
      "ta": "通用扩散训练方法，未涉及游戏或实时渲染。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03900"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "MLLM 提升 4D 运动理解",
      "sum": "用问题对齐的相对轨迹改进多模态大模型的 4D 理解。",
      "ta": "偏多模态理解，与 TA 工作流关联弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.04349"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "3AGameFactory 评测 LLM 做游戏",
      "sum": "提出评估 LLM 真实游戏开发能力的基准 GameBench。",
      "ta": "可了解 LLM 在游戏开发任务上的能力边界。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.01413"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "fwDiT 跨步特征前传加速",
      "sum": "通过跨步特征前传增强扩散 Transformer。",
      "ta": "扩散模型加速方向，未提实时渲染应用。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02632"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Synchro 视频世界模型",
      "sum": "以视角-时间自回归学习统一视频世界模型。",
      "ta": "世界模型方向，与引擎实时管线暂无直接关联。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.04228"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Game408 长线叙事推理基准",
      "sum": "评估在长时程叙事游戏世界中从线索推理到行动的能力。",
      "ta": "偏游戏 AI 推理评测，与 TA 关联弱。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.35460"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "GameSWE 实时游戏运行时评测",
      "sum": "在真实游戏运行时中评估编码智能体。",
      "ta": "关注智能体与游戏运行时交互的评测方式即可。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.39516"
    },
    {
      "cat": "gfx",
      "imp": "mid",
      "title": "STLoD-GS 时空 LOD 4D 高斯",
      "sum": "按需测试时致密化的时空 LOD 4D 高斯泼溅方法。",
      "ta": "LOD 与 4D 高斯结合，对动态场景表示与性能有参考意义。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.03230"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "AgentAssemble 自改进装配 3D 资产",
      "sum": "用自改进智能体完成铰接式 3D 资产的装配。",
      "ta": "程序化资产装配方向，可留意其对铰接结构的处理。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2611.40798"
    },
    {
      "cat": "ai",
      "imp": "mid",
      "title": "UnboundRun 实时无限跑酷世界",
      "sum": "用 3D 可见性引导记忆生成实时无限跑酷世界。",
      "ta": "实时程序化世界生成，与植被/场景程序化思路相关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.02942"
    },
    {
      "cat": "ai",
      "imp": "lo",
      "title": "Crashtral 整车碰撞仿真基础模型",
      "sum": "面向整车碰撞仿真的基础模型。",
      "ta": "工业仿真方向，与游戏实时渲染无关。",
      "src": "HuggingFace",
      "url": "https://huggingface.co/papers/2612.04257"
    },
    {
      "cat": "tech",
      "imp": "mid",
      "title": "育碧用 Snowdrop 重制雷曼 3D",
      "sum": "Rayman Legends Retold 在 Snowdrop 中重建 2D 平台跳跃，Maya 绑定并手工制作 7000+ 动画片段。",
      "ta": "可看其绑定与海量手工动画在引擎内的组织方式。",
      "src": "80 Level · 12-04",
      "url": "https://80.lv/articles/how-ubisoft-rebuilt-rayman-legends-in-3d-with-over-7-000-handcrafted-animations/"
    },
    {
      "cat": "biz",
      "imp": "mid",
      "title": "Steam 八成新作难过 10 人",
      "sum": "研究称超 80% Steam 新作同时在线未破 10 人，生成式 AI 与市场饱和加剧曝光难题。",
      "ta": "行业环境信息，了解独立发行难度即可。",
      "src": "80 Level · 12-03",
      "url": "https://80.lv/articles/steam-discoverability-crisis-over-80-of-new-releases-never-pass-10-concurrent-players/"
    },
    {
      "cat": "flow",
      "imp": "mid",
      "title": "HydroFX 2.0 GPU 水体求解进 Houdini",
      "sum": "GPU 驱动的水体求解器 HydroFX 2.0 登陆 Houdini。",
      "ta": "流体特效方向可关注其 GPU 求解性能与 Houdini 集成方式。",
      "src": "80 Level · 12-03",
      "url": "https://80.lv/articles/this-gpu-powered-water-solver-comes-to-houdini/"
    },
    {
      "cat": "flow",
      "imp": "lo",
      "title": "Octoputs 模块化拖拽移动工具",
      "sum": "Unity 拖拽交互工具，提供 40+ 可调修饰器构建移动系统。",
      "ta": "偏玩法原型工具，与 TA 管线关联有限。",
      "src": "80 Level · 12-03",
      "url": "https://80.lv/articles/octoputs-modular-movement-drag-and-drop-toolkit-for-unity/"
    },
    {
      "cat": "biz",
      "imp": "lo",
      "title": "Google 推 AI 游戏工具 Pillowfort",
      "sum": "Google 实验性工具 Pillowfort 号称数分钟内塑造可玩 2D 或 3D 游戏。",
      "ta": "AI 生成游戏原型方向，可速览其能力边界。",
      "src": "Game Developer · 12-03",
      "url": "https://www.gamedeveloper.com/pc/google-unveils-another-experimental-ai-game-dev-tool-called-pillowfort"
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
    }
  ]
};
