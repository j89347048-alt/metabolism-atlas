# 代谢通路图谱（Metabolism Atlas）

一个纯静态的交互式网站：可搜索的生化词典 + 可点击、可高亮的代谢通路图。
数据与代码分离，你只需要编辑 `data/` 下的两个文件，就能扩充内容。

## 结构

```
metabolism-atlas/
├── index.html        词典页（搜索 + A-Z + 词条详情）
├── pathways.html     通路图页（Cytoscape 渲染的交互图）
├── css/style.css     样式
├── js/
│   ├── dictionary.js 词典页逻辑
│   └── pathway.js    通路图逻辑
└── data/
    ├── terms.js      词典数据（词条都加在这里）
    └── pathways.js   通路数据（通路列表 + 节点 + 连线）
```

## 怎么在本地看

直接双击 `index.html` 即可（数据是 `.js` 文件而非 `fetch` 加载的 JSON，
所以不需要本地服务器，也不会被浏览器 CORS 拦截）。

唯一需要联网的部分：通路图用了 CDN 上的 Cytoscape.js，所以看 `pathways.html`
要联网。离线时词典页仍完全可用。

## 怎么加内容

### 加一个词条

在 `data/terms.js` 的 `terms` 数组里加一个对象，字段说明见该文件顶部注释。
`pathways` 字段填 `data/pathways.js` 里的通路 `id`，`related` 填其他词条的 `id`。

### 加一个通路 / 一个节点

在 `data/pathways.js` 里：
- 新通路 → 加到 `pathways` 数组，给它一个 `id` 和一个颜色（颜色在 `js/pathway.js`
  顶部的 `COLORS` 映射里，按 `id` 对应）。
- 新节点 → 加到 `nodes`，`term` 一定要指向 `terms.js` 里已存在的词条 `id`，
  这样点击节点才能跳回词典。
- 新连线 → 加到 `edges`，`source`/`target` 是节点 `id`。

### 双向链接是怎么工作的

- 词典 → 通路图：词条详情里的通路 chip，或"在通路图中查看"按钮，
  会跳到 `pathways.html?focus=词条id`（高亮该节点及其邻居）
  或 `pathways.html?pathway=通路id`（高亮该通路所有节点）。
- 通路图 → 词典：点节点，右侧面板有"在词典中查看 →"，
  跳到 `index.html?term=词条id`。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，把这个文件夹里的内容 push 上去（`index.html` 要在仓库根目录）。
2. 仓库 **Settings → Pages → Build and deployment**，Source 选
   **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存。
3. 几分钟后，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。

> 因为站点没有任何后端，数据全在 `data/*.js` 里，所以永久免费、不需要维护服务器。

## 说明

当前演示只画了 **acetyl-CoA 枢纽** 及其直接上下游，用来展示"串联"的核心思想：
一个分子如何把糖酵解、β-氧化、氨基酸分解（来源）与 TCA、脂肪酸合成、酮体、
胆固醇（去向）接起来。后续可以把整条糖酵解、完整 TCA 循环等做成更细的图，
或另起多张分通路图。
