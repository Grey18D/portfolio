# 张博文 · 技术美术作品集（原型）

这是一个纯静态的单页作品集，没有构建步骤、没有外部依赖。直接打开 `index.html` 就能预览。

## 现在是什么状态

- 5 个项目：Unity 6 HDRP 数据潮汐 / UE 5.7 二次元角色渲染（课程项目）/ 留声机硬表面资产（课程项目）/ Still Evening & Rain Court / AIGC 贴图工作流。
- 另有 3 个 Code & Graphics 代码卡片（C#/Unity ×2、HLSL/UE5）和 4 个图形学专题。
- 代码展示现在集中在 C# / Unity 与 HLSL（C# 体素质量转移、Unity 角色移动、UE5 头发高光）。
- 顶部 `EVIDENCE` 是**证据清单按钮**，会显示当前已填/总数（现在为 17/20）；点开后能看到每个项目还缺什么、应该放到哪个路径。
- Unity 的案例封面和体素烟雾证据已改为视频位；卡片上使用 `poster` 静帧，进入案例页后播放视频。
- 虚线框是占位证据；`assets/images/...` 里现有的图片是**示例/当前工作图**，可以直接替换成最终版本。
- 右上角 `Resume` 指向 `assets/resume.pdf`，替换这个文件即可更新可下载简历。
- 简历右上角已预留 25×35 mm 照片位（虚线框）；在 Word 中删除框内“照片 / 25×35 mm”两行后插入证件照，或把照片发给我嵌进去。
- 简历中的“知乎”已指向你的主页 `https://www.zhihu.com/people/vimice`；作品集页面的 About 区也增加了知乎入口。

## 本地预览

直接双击 `index.html` 即可。

如果要用本地服务器预览（更接近部署后的行为）：

```powershell
cd <本 portfolio 文件夹>
python -m http.server 8000
# 打开 http://localhost:8000
```

## 往里面放证据

每个证据都有固定路径，页面会自动检测：文件存在就显示图片/视频，不存在就显示虚线占位框。**不需要改代码。**

具体路径见 [EVIDENCE.md](EVIDENCE.md)，也可以直接打开页面上的 `EVIDENCE` 清单查看。

- 图片建议：长边不超过 1600–2000 px，JPEG 质量 80–85；封面尽量用 16:9。
- 视频：6–12 秒、1080p 内、MP4；页面已经做了懒加载。Unity 封面视频的路径是 `assets/images/unity/data-tide.mp4`，卡片静帧使用 `data-tide.jpg`；体素烟雾视频是 `assets/images/unity/voxel-smoke.mp4`，静帧使用 `voxel-smoke.jpg`。
- 如果文件名不同，改 `portfolio-data.js` 里对应的 `file` 字段即可。
- 已填的示例图只是为了让版式可见，是否保留由你决定。

## 改文字、标签和代码

所有内容集中在 `portfolio-data.js`：

- `meta`：姓名、邮箱、知乎、GitHub（可选）、ArtStation、简历文件、是否显示证据清单。
- `hero`：首页标题、简介和标签。
- `projects`：项目标题、简介、标签、指标、说明、封面和证据路径。
- `codeSamples`：代码卡片里的代码和说明。
- `graphicsTopics`：图形学主题。
- `about`：关于、教育/方向卡片、外部链接。

改完后刷新页面。代码高亮会按 C# / HLSL 关键字自动处理。

## 完成后关闭原型工具

在 `portfolio-data.js` 里设置：

```js
showEvidenceStatus: false
```

这样 `EVIDENCE` 按钮和证据清单会隐藏。另外，`index.html` 里现在有：

```html
<meta name="robots" content="noindex, nofollow">
```

准备公开展示时，把这一行删掉，搜索引擎才会收录。

## 部署成作品集链接

推荐优先用 **GitHub Pages / Cloudflare Pages / Netlify** 等静态托管：

1. 把整个 `portfolio` 文件夹上传（保留 `index.html`、`assets` 和 `portfolio-data.js` 的相对路径）。
2. 开启 HTTPS，得到一个公开链接。
3. 用手机流量、无痕窗口、不登录、不挂梯子测试一次。
4. 把这个链接填到简历的 `作品集：[...]` 里。

如果目标 HR 主要在国内，可以同时准备一份 PDF 作品集，放到飞书/腾讯文档或同一个站点作兜底；不要把网盘当唯一入口。

## 发布前请确认

- **角色资产授权**：UE 5.7 角色和 Still Evening 里的角色模型来自第三方素材。公开作品集里建议标注“学习/研究项目”，不要上传模型文件；如果许可不允许公开传播，请换成可再分发的角色或只展示环境/材质技术部分。UE 5.7 项目中已经标注了“课程项目”。
- **课程项目标注**：UE 5.7 二次元角色渲染和留声机已经按“课程项目”标注，页面说明里也写了项目性质。如需要，可以再补充具体课程名或机构。
- **联系方式**：作品集页面没有放手机号，但 `assets/resume.pdf` 里有。公开发布前请确认你愿意公开简历中的联系方式。
- **示例数据**：`portfolio-data.js` 里的项目日期和描述来自现有工程记录；如果有不准确的地方直接改。
- **测试文件**：`.edge-*`、`capture_cdp.mjs`、`test_interactions.mjs` 等是制作过程的测试文件，不要上传到公开仓库。

## 还需要你补的东西

- 简历里的“作品集”链接（部署后填 GitHub 仓库地址；目前仍是占位符）。
- 简历头部照片。
- 可选的 GitHub 仓库链接（填 `meta.github` 后会在作品集 About 区显示）。
- UE 5.7 完整 Ramp/Emissive 输出节点截图（可选；当前材质图已截到 KK 核心段，完整公式见代码卡）。
- Unity Shader Graph、数据表面视频和体素烟雾视频。
