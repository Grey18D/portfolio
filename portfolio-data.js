/* ------------------------------------------------------------------
   PORTFOLIO DATA
   Edit titles, descriptions, tags, links and code snippets here.
   Evidence images are loaded automatically from the paths below:
   drop a file at the path and it replaces the dashed placeholder.
   ------------------------------------------------------------------ */

window.PORTFOLIO_DATA = {
  meta: {
    name: "张博文",
    nameEn: "ZHANG BOWEN",
    role: "Technical Artist / 技术美术",
    email: "1979730578@qq.com",
    availability: "可短期实习 · 5 天/周，2 个月",
    resumeFile: "assets/resume.pdf",
    github: "",
    zhihu: "https://www.zhihu.com/people/vimice",
    artstation: "",
    showEvidenceStatus: true,
  },

  hero: {
    eyebrow: "ZHANG BOWEN / TECHNICAL ARTIST",
    title: ["用代码与 Shader", "构建实时画面。"],
    lead: "软件工程背景，关注实时渲染、NPR 与 3D 资产流程。这里是我的项目、技术拆解，以及可以复核的制作过程。",
    note: "当前：Unity 6 HDRP 数据潮汐设施 / UE 5.7 二次元角色渲染",
    tags: ["C# / Unity", "HLSL / Shader Graph", "Unity 6 HDRP", "UE 5.7", "Blender × Substance"],
  },

  projects: [
    {
      id: "unity-data-tide",
      index: "01",
      title: "数据潮汐研究设施",
      kicker: "Unity 6 HDRP / 实时渲染",
      year: "2026.10 — 至今",
      status: "进行中",
      summary:
        "数据潮汐表面、HDRP 灯光与 CPU 体素烟雾。用固定机位对照、数值检查和 Profiler 记录推动每一次迭代。",
      cover: {
        type: "video",
        label: "数据表面 / 当前测试画面",
        hint: "替换为 6–12 秒数据表面/数据流视频（16:9 MP4；卡片静帧使用 data-tide.jpg）",
        file: "assets/images/unity/data-tide.mp4",
        poster: "assets/images/unity/data-tide.jpg",
        alt: "Unity HDRP 数据潮汐材质的当前测试画面",
      },
      tags: ["Unity 6", "HDRP", "C#", "Shader Graph", "体素烟雾"],
      metrics: [
        ["48×28×24", "体素场分辨率"],
        ["24 Hz", "固定模拟步长"],
        ["13 px", "烟雾边缘过渡（960×540 对照）"],
        ["255→0→94→255", "射线孔洞与回填采样值"],
      ],
      notes: [
        "用 Shader Graph 做程序化数据表面、流动脉冲与接触环形节点。",
        "以 DDXY + Smoothstep 解决远距离网格线的屏幕空间抗锯齿。",
        "有限 CPU 体素烟雾接入 HDRP Local Volumetric Fog，验证总量守恒、绕障与开孔回填。",
      ],
      evidence: [
        {
          label: "Shader Graph / 数据网格",
          hint: "Shader Graph、DDXY 抗锯齿或接触环节点",
          file: "assets/images/unity/03-shadergraph.png",
          alt: "Shader Graph 数据表面节点截图",
        },
        {
          type: "video",
          label: "体素烟雾 / 开孔回填",
          hint: "6–12 秒烟雾开孔/回填视频（MP4，1080p 内；静帧使用 voxel-smoke.jpg）",
          file: "assets/images/unity/voxel-smoke.mp4",
          poster: "assets/images/unity/voxel-smoke.jpg",
          alt: "Unity HDRP 体素烟雾原型视频",
        },
      ],
    },
    {
      id: "ue5-character",
      index: "02",
      title: "UE 5.7 二次元角色渲染",
      kicker: "Unlit / NPR / Material Graph",
      year: "2026.05 — 2026.08",
      status: "课程项目",
      summary:
        "课程练习：在 UE 5.7 中拆解二次元角色材质——头发 KK 高光、面部、眼睛、皮肤、布料与描边；用 MPC 和蓝图点光源控制整体受光。",
      cover: {
        label: "最终角色渲染",
        hint: "16:9 或 4:5 的最终角色截图",
        file: "assets/images/ue5/01-hero.jpg",
        alt: "UE 5.7 二次元角色最终渲染",
      },
      tags: ["UE 5.7", "Material Graph", "Unlit NPR", "HLSL", "MPC"],
      metrics: [
        ["UE 5.7", "渲染工程"],
        ["8 类", "角色材质族"],
        ["KK", "头发各向异性高光"],
        ["Custom Depth", "轮廓与后处理高亮"],
      ],
      notes: [
        "以 Custom Depth/Stencil、后处理材质和 MPC 参数集组织角色受光与轮廓。",
        "阅读材质生成的 HLSL，核对 KK 高光的方向、遮罩、Ramp 与 Emissive 叠加。",
        "项目性质：课程练习；角色资产来自课程/原作，仅用于学习与作品集展示。",
      ],
      evidence: [
        {
          label: "头发高光 / 3/4 特写",
          hint: "侧向 3/4 机位；观察 Kajiya-Kay 高光、发丝层次与脸部轮廓",
          file: "assets/images/ue5/hair-closeup.png",
          alt: "UE 5.7 头发 KK 高光 3/4 特写",
        },
        {
          label: "头发材质图 / KK 核心节点",
          hint: "KK 方向/半角 H、Dot/Pow(KK_Power) 与 SmoothStep 核心节点；Ramp / Emissive 输出见代码卡",
          file: "assets/images/ue5/02-hair-material.png",
          alt: "UE 5.7 头发材质图 KK 核心节点",
        },
        {
          label: "面部 / 眼睛 / 描边",
          hint: "面部 SDF、眼睛或轮廓材质截图",
          file: "assets/images/ue5/03-face-eye.jpg",
          alt: "UE 5.7 面部、眼睛或描边材质",
        },
      ],
    },
    {
      id: "gramophone",
      index: "03",
      title: "硬表面资产：留声机",
      kicker: "Blender × Substance 3D Painter",
      year: "2026.03 — 2026.04",
      status: "课程项目",
      summary:
        "课程练习：从硬表面建模、UV 到 8 套材质和 28 张 4K PBR 贴图的完整流程。主体 54,468 顶点 / 53,529 面。",
      cover: {
        label: "留声机最终渲染",
        hint: "完整的留声机 beauty render",
        file: "assets/images/gramophone/01-final.jpg",
        alt: "Blender 与 Substance 3D Painter 制作的留声机最终渲染",
      },
      tags: ["Blender", "Substance 3D Painter", "PBR", "4K", "Cycles"],
      metrics: [
        ["54,468", "主体顶点"],
        ["53,529", "主体面数"],
        ["8", "材质分区"],
        ["28 × 4096²", "PBR 贴图"],
      ],
      notes: [
        "底座、唱盘、唱臂、喇叭、手摇柄等部件分材质管理。",
        "BaseColor / Normal / Roughness / Metallic 在 Substance 3D Painter 中制作并导出。",
        "项目性质：课程练习；重点为硬表面建模、UV、PBR 贴图与渲染流程。",
      ],
      evidence: [
        {
          label: "PBR 材质 / 贴图板",
          hint: "当前为 Main Box 的 BaseColor / Normal / Roughness / Metallic 拼图",
          file: "assets/images/gramophone/material-maps.jpg",
          alt: "留声机 Main Box 的四张 PBR 贴图拼图",
        },
        {
          label: "Cycles 工作视图",
          hint: "近景工作视图，观察喇叭与铭牌细节",
          file: "assets/images/gramophone/working-view.png",
          alt: "留声机的 Cycles 工作视图",
        },
        {
          label: "线框 / 拓扑",
          hint: "主体 54,468 顶点 / 53,529 面，线框与倒角布线",
          file: "assets/images/gramophone/02-wireframe.png",
          alt: "留声机线框和拓扑",
        },
        {
          label: "UV / 材质分区",
          hint: "UV 展开与对应 3D 材质区域",
          file: "assets/images/gramophone/03-uv.png",
          alt: "留声机 UV 展开与材质区域",
        },
      ],
    },
    {
      id: "still-evening",
      index: "04",
      title: "Still Evening / Rain Court",
      kicker: "Blender / 场景与角色渲染",
      year: "2026.12",
      status: "个人项目",
      summary:
        "从 AI 参考图到 Blender 场景：写实室内、雨夜庭院、PBR/NPR 混合着色与程序化动画。",
      cover: {
        label: "Still Evening / 室内暮色",
        hint: "无角色的场景静帧",
        file: "assets/images/scene/still-evening.jpg",
        alt: "Still Evening 现代室内暮色场景",
      },
      tags: ["Blender", "Cycles", "PBR/NPR", "程序化动画", "AI 参考图"],
      metrics: [
        ["2K", "最终静帧"],
        ["10s", "动画序列"],
        ["PBR + NPR", "混合着色"],
        ["3s", "雨夜预览"],
      ],
      notes: [
        "AI 参考图 → 布景、灯光、材质、相机与资源控制。",
        "程序化动画包括开窗、窗帘、灯光、雨滴、涟漪与枝叶。",
        "角色部分做了 PBR/NPR 混合着色与穿模修复；公开版本需要注意角色模型授权。",
      ],
      evidence: [
        {
          label: "Rain Court / 雨夜庭院",
          hint: "雨夜庭院最终静帧，与旁边的同机位灯光/氛围对照比较",
          file: "assets/images/scene/rain-court.jpg",
          alt: "雨夜中式庭院 Blender 渲染",
        },
        {
          label: "灯光 / 氛围对照",
          hint: "Rain Court 同机位的薄雾 / 空气透视对照",
          file: "assets/images/scene/03-lighting.jpg",
          alt: "Rain Court 同机位的薄雾与空气透视对照",
        },
        {
          label: "程序化动画 / 片段",
          hint: "Evening Breeze 5s + Rain Court 3s，合并为 8s，1080p / 24fps",
          file: "assets/images/scene/04-motion.mp4",
          alt: "Still Evening 与 Rain Court 的程序化动画片段",
          poster: "assets/images/scene/still-evening.jpg",
          type: "video",
        },
        {
          span: 12,
          label: "PBR / NPR 角色着色",
          hint: "角色整体渲染，头发分层、眼睛高光与混合着色",
          file: "assets/images/scene/05-pbr-npr.jpg",
          alt: "Still Evening 角色 PBR 与 NPR 混合着色",
        },
      ],
    },
    {
      id: "aigc-workflow",
      layout: "wide",
      index: "05",
      title: "AIGC 无缝贴图工作流",
      kicker: "ComfyUI / Z-Image / DeepBump",
      year: "2026",
      status: "个人探索",
      summary:
        "搭建可平铺游戏资产贴图流程：用 ComfyUI 生成湿土贴图，并用 PeriodicShiftBlend 与 DeepBump 修复周期边缘和法线。重点不在“生成”，而在判断生成结果是否可用。",
      cover: {
        label: "无缝贴图输出",
        hint: "修复后的 2K 湿土 BaseColor",
        file: "assets/images/aigc/seamless-soil.jpg",
        alt: "修复后的无缝湿土 BaseColor 贴图",
      },
      tags: ["ComfyUI", "Z-Image", "DeepBump", "PeriodicShiftBlend"],
      metrics: [
        ["ComfyUI", "贴图工作流"],
        ["2K", "BaseColor / Normal / Height"],
        ["Shift-Blend", "周期边缘修复"],
        ["2×2", "拼缝检查"],
      ],
      notes: [
        "Z-Image 生成湿土贴图，再用 PeriodicShiftBlend 做半幅交叉融合；BaseColor、Normal、Height 均通过 2×2 拼接检查。",
        "DeepBump 从基色估计法线，分析固定分块与输入亮度造成的伪影；Normal 再做一次 shift-blend 并归一化。",
        "检查重点是周期边缘与拼接效果：记录接缝指标、对比修复前后，再决定是否进入资产流程。",
      ],
      evidence: [
        {
          label: "无缝贴图 / Normal 对照",
          hint: "同一组湿土资产的 Normal 估计输出；2×2 拼接检查通过",
          file: "assets/images/aigc/seamless-soil-normal.jpg",
          alt: "修复后的无缝湿土 Normal 贴图",
        },
        {
          label: "ComfyUI 工作流",
          hint: "修复后的 PeriodicShiftBlend 与 Normal 2×2 检查",
          file: "assets/images/aigc/02-comfyui-graph.png",
          alt: "修复后的 ComfyUI 无缝贴图工作流节点图",
        },

      ],
    },
  ],

  codeSamples: [
    {
      language: "C# / Unity",
      title: "Bounded voxel mass transfer",
      description:
        "Unity 6 HDRP 体素烟雾原型中的守恒转移：SpreadFraction 用上一帧占有率限制侧向扩散；Transfer 再用 next 缓冲中目标格的剩余容量截断请求，避免多个源格向同一目标超发。",
      code: `private float SpreadFraction(int target, float mass)
{
    return IsOpen(target)
        ? Mathf.Max(0f, 1f - current[target] / mass)
        : 0f;
}

private void Transfer(int source, int target, float requested)
{
    if (requested <= 0f || !IsOpen(target))
        return;

    float amount = Mathf.Min(requested,
        Mathf.Max(0f, 1f - next[target]));
    next[source] -= amount;
    next[target] += amount;
}`,
    },
    {
      language: "C# / Unity",
      title: "Frame-rate independent movement",
      description:
        "角色移动、重力与相机控制的脚本摘录。把输入向量归一化、用 deltaTime 更新位移，并在接地时处理竖直速度。",
      code: `Vector2 input = moveAction.action.ReadValue<Vector2>();
Vector3 direction = transform.right * input.x + transform.forward * input.y;

if (direction.sqrMagnitude > 1f)
    direction = direction.normalized;

if (characterController.isGrounded && verticalSpeed < 0f)
    verticalSpeed = -2f;

verticalSpeed += gravity * Time.deltaTime;

Vector3 velocity = direction * moveSpeed;
velocity.y = verticalSpeed;
characterController.Move(velocity * Time.deltaTime);`,
    },
    {
      language: "HLSL / UE5",
      title: "Kajiya-Kay hair lobe",
      description:
        "头发高光的核心：用视线与光源构造半角方向 H，再用发束响应方向 D 与 H 的点积生成 sin(θ)^p 的亮带；最后经遮罩、Ramp 与总强度叠加到 Emissive。",
      code: `float3 H = normalize(CameraVector + lightDir);
float  d = dot(D_ws, H);
float  kkBase = sqrt(saturate(1.0 - d * d));
float  kkLobe = pow(kkBase, KK_Power);

float  mask = (1.0 - P.r) * specMask
             * pow(highlightMask, KK_Spec_Mask_Power);
float  ramp = saturate(kkLobe * mask);
float3 kkColor = CurveAtlas(CB_KK_Ramp_01, ramp) * KK_Strengh;

EmissiveColor += kkColor;`,
    },
  ],

  graphicsTopics: [
    {
      label: "GAMES101",
      text: "渲染管线、变换、光栅化、几何、光线追踪与着色基础。",
    },
    {
      label: "PBR / Shading",
      text: "金属度/粗糙度流程、法线贴图、基础光照与材质一致性检查。",
    },
    {
      label: "Data fields",
      text: "有限高度网格、固定步长通量输运、守恒、插值与数据驱动的表面响应。",
    },
    {
      label: "Anime / NPR",
      text: "Kajiya-Kay 头发高光、面部 SDF、Unlit 手写光照、描边与后处理。",
    },
  ],

  about: {
    headline: "软件工程 × 图形学 × 3D。",
    paragraphs: [
      "我在中国石油大学（北京）读软件工程，目前大三。专业排名前 30%，CET-6 540+。",
      "我习惯把视觉目标拆成可以验证的步骤：先固定机位、曝光和参数，再比较截图、数值与性能记录。最近在补实时渲染、NPR 角色材质和 3D 资产管线，同时继续打牢 C#、Shader 与 Unity/UE 的代码基础。",
      "当前在找短期实习机会（5 天/周，2 个月），也欢迎讨论技术美术、图形学与 3D 数据相关的工作。",
    ],
    facts: [
      ["教育", "中国石油大学（北京） · 软件工程本科（大三）"],
      ["基础", "专业前 30% · CET-6 540+ · GAMES101"],
      ["方向", "实时渲染 / NPR / 3D 管线 / AIGC 3D"],
      ["可实习", "5 天/周，2 个月 · 可短期实习"],
    ],
    links: [
      { label: "Email", url: "mailto:1979730578@qq.com" },
      { label: "Resume / PDF", url: "assets/resume.pdf" },
    ],
  },
};
