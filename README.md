# remotion-saas-video-factory

**一个 React 视频模板 + 一份数据 = N 条定制 MP4**

这是 AutoCut E03《Remotion — React 开发者的视频武器》视频里演示的最小 SaaS 视频工厂。
10 分钟上手，20 行核心代码，跑起来就能给每个客户出一条带他名字的视频。

---

## 10 分钟上手

```bash
git clone https://github.com/mlands66397/remotion-saas-video-factory
cd remotion-saas-video-factory
npm install
npm run studio    # 打开浏览器，预览模板
npm run batch     # 遍历 data/customers.json，出 10 条 mp4
```

产出在 `out/` 目录。

---

## 目录结构

```
remotion-saas-video-factory/
├── src/
│   ├── index.ts        # 入口（registerRoot）
│   ├── Root.tsx        # 注册 Composition
│   └── Template.tsx    # 核心模板（接 {name, city, product}）
├── data/
│   └── customers.json  # 10 条示例数据
├── scripts/
│   └── batch-render.mjs# 批量渲染脚本（遍历数据 → 逐条 render）
└── out/                # 生成的 mp4（gitignored）
```

---

## 改两行就能跑

**换视频内容**：改 `src/Template.tsx`，任何 React/CSS/Tailwind 你熟的写法都行。

**换数据**：
- 直接改 `data/customers.json`
- 或者把 `batch-render.mjs` 里读 JSON 换成读 CSV、读 Google Sheet、读数据库、读任何东西

**换配色/时长/分辨率**：改 `src/Root.tsx` 的 `<Composition>` 参数。

---

## 能做什么

✅ 定制化营销视频（千人千面抖音广告）
✅ 产品演示 / 品牌宣传片
✅ 前端团队批量出物料（OG image、社交卡片动效版）
✅ 数据可视化短片（图表、仪表盘动起来）

## 不能做什么

❌ 复杂 3D 物理动画 — 那是 Manim / Blender 的地盘
❌ 高精度数学可视化 — 用 Manim
❌ 手绘风 / 复杂转场艺术片 — 用 AE

---

## 云上扩展

`npm run batch` 是本地循环。量大了就换成 [Remotion Lambda](https://www.remotion.dev/docs/lambda)：
一个视频切 100 份 → 100 个 Lambda 同时渲 → 本地 30 分钟 → 云上 30 秒。
每条 mp4 成本 < $0.01。

---

## 来源

这个 repo 是 AutoCut 系列 E03 的配套代码。
视频里演示的全部来自这里，fork 走改两行就是你的。

- 视频系列：AutoCut
- 本集：E03 · Remotion — React 开发者的视频武器
- 作者：@mlands66397

**MIT 协议。** 商用随便用，出问题别找我，出钱可以商量。
