// daily-intel 近期热点层 —— 由 run.py 自动累积，供「近期」入口翻阅。
// 与 data.js（仅今日新增）分离：data.js 是“今天有什么新的”，recent.js 是“近期攒了啥”。

window.INTEL_RECENT = {
  "updated": "2026-12-16 04:08",
  "cards": [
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
      "imp": "lo",
      "title": "任天堂eShop封杀低质山寨",
      "sum": "任天堂更新eShop指南，禁止缺乏审核与质量控制的低质山寨游戏。",
      "ta": "平台质量门槛收紧，对独立团队上线策略有影响。",
      "src": "Game Developer · 12-14",
      "url": "https://www.gamedeveloper.com/console/nintendo-appears-to-update-eshop-guidelines-to-bar-extremely-low-effort-games"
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
      "cat": "biz",
      "imp": "lo",
      "title": "直到黎明2配乐与作曲公布",
      "sum": "PlayStation公布Until Dawn 2作曲与原声细节，并展示新实机。",
      "ta": "音频向资讯，与TA渲染/特效方向关联弱，速览。",
      "src": "PlayStation Blog · 12-12",
      "url": "https://blog.playstation.com/2026/12/11/the-music-of-until-dawn-2-composer-revealed-soundtrack-detailed/"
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
    }
  ]
};
