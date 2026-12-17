# 证据清单

把文件放到“路径”列对应的位置即可。页面刷新后会自动显示，不再需要改 HTML。

> 项目性质：UE 5.7 二次元角色渲染和留声机为课程项目，页面卡片与项目说明中已标注“课程项目”。角色与课程资产的公开使用范围请以原许可为准。

状态：`示例` = 当前已有示例/工作图；`待补` = 目前是虚线占位框。

## 01 · Unity 6 HDRP 数据潮汐设施

| 内容 | 路径 | 建议 / 当前状态 |
|---|---|---|
| 封面：数据表面/走廊 | `assets/images/unity/data-tide.mp4` | 待补；6–12 秒、16:9 MP4，卡片静帧用 `data-tide.jpg` |
| Shader Graph / 数据网格 | `assets/images/unity/03-shadergraph.png` | 待补；DDXY、抗锯齿或接触环节点截图 |
| 体素烟雾 / 开孔回填 | `assets/images/unity/voxel-smoke.mp4` | 待补；6–12 秒开孔/回填视频，静帧用 `voxel-smoke.jpg` |

> 封面视频在案例页播放；项目卡片使用同目录的静帧作为 poster。

## 02 · UE 5.7 二次元角色渲染

| 内容 | 路径 | 建议 / 当前状态 |
|---|---|---|
| 封面：最终角色渲染 | `assets/images/ue5/01-hero.jpg` | 已填；1920×1080 最终角色画面 |
| 头发高光 / 3/4 特写 | `assets/images/ue5/hair-closeup.png` | 已填；侧向 3/4 机位的高光与发丝层次 |
| 头发材质图 / KK 核心节点 | `assets/images/ue5/02-hair-material.png` | 已填；方向/半角 H、Dot/Pow、SmoothStep 核心段；Ramp/Emissive 输出见代码卡 |
| 面部 / 眼睛 / 描边 | `assets/images/ue5/03-face-eye.jpg` | 已填；正面面部、眼睛与描边 |

## 03 · 硬表面资产：留声机

| 内容 | 路径 | 建议 / 当前状态 |
|---|---|---|
| 封面：最终渲染 | `assets/images/gramophone/01-final.jpg` | 已填；完整留声机 16:10 渲染 |
| PBR 材质 / 贴图板 | `assets/images/gramophone/material-maps.jpg` | 示例；Main Box 的四张贴图拼图 |
| Cycles 工作视图 | `assets/images/gramophone/working-view.png` | 示例；近景工作视图 |
| 线框 / 拓扑 | `assets/images/gramophone/02-wireframe.png` | 已填；主体 54,468 顶点 / 53,529 面与倒角布线 |
| UV / 材质分区 | `assets/images/gramophone/03-uv.png` | 已填；UV 展开与对应 3D 材质区域 |

## 04 · Still Evening / Rain Court

| 内容 | 路径 | 建议 / 当前状态 |
|---|---|---|
| 封面：Still Evening / 室内暮色 | `assets/images/scene/still-evening.jpg` | 示例；无角色的场景静帧 |
| Rain Court / 雨夜庭院 | `assets/images/scene/rain-court.jpg` | 示例；与下一行同机位对照 |
| 灯光 / 氛围对照 | `assets/images/scene/03-lighting.jpg` | 已填；Rain Court 同机位薄雾 / 空气透视对照 |
| 程序化动画 / 片段 | `assets/images/scene/04-motion.mp4` | 已填；Evening Breeze 5s + Rain Court 3s，合并 8s / 1080p |
| PBR / NPR 角色着色 | `assets/images/scene/05-pbr-npr.jpg` | 已填；角色整体渲染，头发分层、眼睛高光与混合着色；全宽展示 |

> 角色模型来自第三方素材，公开前请确认授权，或替换为可再分发的模型。只展示环境与材质技术也可以。

## 05 · AIGC 贴图工作流

| 内容 | 路径 | 建议 / 当前状态 |
|---|---|---|
| 封面：无缝贴图 | `assets/images/aigc/seamless-soil.jpg` | 已填；修复后的 2K 湿土 BaseColor，2×2 拼接通过 |
| Normal 贴图 | `assets/images/aigc/seamless-soil-normal.jpg` | 已填；湿土 Normal，2×2 拼接通过 |
| ComfyUI 工作流 | `assets/images/aigc/02-comfyui-graph.png` | 已填；PeriodicShiftBlend + Normal 2×2 检查节点图 |

## 代码与图形学

代码卡片不需要图片，代码在 `portfolio-data.js` 的 `codeSamples` 里。当前已经放入：

- C# / Unity：体素烟雾中的守恒质量转移（SpreadFraction / Transfer）。
- C# / Unity：角色移动与帧率无关位移。
- HLSL / UE5：Kajiya-Kay 头发高光核心。

可以把它们换成你更愿意展示的代码，但请确保自己能解释每一行。
