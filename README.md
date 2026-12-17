# 张博文 · 技术美术作品集

**Technical Artist / 技术美术**  
中国石油大学（北京）· 软件工程本科（大三）  
可短期实习 · 5 天/周，2 个月

软件工程背景，专注于实时渲染、Shader、NPR 与 3D 资产管线。  
这份作品集收录 5 个项目案例、3 段代码拆解与 4 个图形学专题，包含 Shader Graph、HLSL、HDRP 灯光、程序化内容与完整制作过程。

[Email](mailto:1979730578@qq.com) · [知乎](https://www.zhihu.com/people/vimice) · [简历 PDF](assets/resume.pdf)

## 项目

### 01 · 数据潮汐研究设施

**Unity 6 HDRP / C# / Shader Graph** · 2026.10 — 至今 · 进行中

数据表面、HDRP 灯光与 CPU 体素烟雾的实时渲染实验。

- 用 Shader Graph 实现程序化数据网格、正弦波高度场、流动脉冲与接触环形节点。
- 以 DDXY + Smoothstep 处理远距离网格线的屏幕空间抗锯齿，并通过遮罩与节点淡出控制接触区域的发光层次。
- 在 Unity 中实现 48×28×24、24 Hz 固定步长的 CPU 体素质量转移，接入 HDRP Local Volumetric Fog，验证总量守恒、绕障与开孔回填。

### 02 · UE 5.7 二次元角色渲染

**Unreal Engine 5.7 / Material Graph / HLSL / MPC** · 2026.05 — 2026.08 · 课程项目

- 拆解二次元角色材质：Kajiya-Kay 头发高光、面部、眼睛、皮肤、布料与描边。
- 使用 Custom Depth/Stencil、后处理材质与 MPC/蓝图点光源控制角色受光与轮廓。
- 阅读材质生成的 HLSL，核对头发高光方向、遮罩、Ramp 与 Emissive 叠加。

### 03 · 硬表面资产：留声机

**Blender × Substance 3D Painter / Cycles** · 2026.03 — 2026.04 · 课程项目

- 完成硬表面建模、UV、材质分区、PBR 贴图与渲染。
- 主体 54,468 顶点 / 53,529 面；8 套材质与 28 张 4K PBR 贴图。

### 04 · Still Evening / Rain Court

**Blender / Cycles / PBR + NPR / 程序化动画** · 2026.12 · 个人项目

- 从 AI 参考图到完整场景，完成室内与雨夜庭院的布景、灯光、材质、相机与资源控制。
- 程序化动画包含开窗、窗帘、灯光变化、雨滴、涟漪与枝叶。
- 角色部分采用 PBR/NPR 混合着色，并处理穿模问题。

### 05 · AIGC 无缝贴图工作流

**ComfyUI / Z-Image / DeepBump / PeriodicShiftBlend** · 2026 · 个人探索

- 搭建可平铺游戏资产贴图流程：ComfyUI 生成湿土贴图，PeriodicShiftBlend 修复周期边缘。
- DeepBump 从 BaseColor 估计法线；BaseColor / Normal / Height 均通过 2×2 拼接检查。

## 技术栈

| 方向 | 工具 / 技术 |
| --- | --- |
| 实时渲染 | Unity 6 HDRP、Unreal Engine 5.7 |
| Shader | Shader Graph、Material Graph、HLSL、Unlit / NPR、后处理 |
| 3D 与资产 | Blender、Substance 3D Painter、PBR、UV、4K 贴图 |
| 程序化与工具 | C#、ComfyUI、Z-Image、DeepBump、PeriodicShiftBlend |
| 基础 | GAMES101、CET-6 540+、专业排名前 30% |

## 代码与图形学

作品集中提供 3 段代码拆解：

- **Bounded voxel mass transfer**（C# / Unity）：用上一帧占有率限制侧向扩散，再以 next 缓冲的剩余容量截断请求，保证体素质量转移守恒。
- **Frame-rate independent movement**（C# / Unity）：输入归一化、基于 deltaTime 的位移、重力与接地处理。
- **Kajiya-Kay hair lobe**（HLSL / UE5）：由半角方向 H 和发束方向 D 计算 sin(θ)^p 高光，经遮罩、Ramp 与强度叠加到 Emissive。

图形学专题：GAMES101、PBR / Shading、Data fields、Anime / NPR。

## 作品集

这是一个纯静态单页作品集，入口为 `index.html`，无构建步骤。仓库包含完整的前端源码、项目图片、视频、Shader Graph 截图与简历，可直接在浏览器中浏览。

## 联系方式

- Email: 1979730578@qq.com
- 知乎: https://www.zhihu.com/people/vimice
- 简历: [assets/resume.pdf](assets/resume.pdf)

## 说明

- UE 5.7 二次元角色渲染与留声机为课程练习；Still Evening / Rain Court 中的角色资产来自第三方。相关角色、模型等素材版权归原课程或原作者所有，仅用于学习与作品展示，仓库不包含可再分发的模型源文件。
- 作品集中的项目文案、渲染图、视频与简历等展示内容版权归作者所有。
