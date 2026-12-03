# 新游戏上线检查表

> 给任何接手的 agent：**做新游戏 wiki 或把一个已有 wiki 推上线，都按这份清单走。**
> 顺序不要跳：数据 → 媒体 → 页面 → SEO → 验收 → 上线。
> 相关文件：`AGENTS.md`（总规则）、`docs/game-template.md`（页面模板）、`docs/framework-v1.md`（数据契约与 URL 规则）。

---

## 0. 先搞清楚这个游戏处在哪一种状态

| 状态 | 含义 | 能否被收录 |
|---|---|---|
| `DRAFT` | 数据/页面还在做 | 否（`lib/seo-thresholds.ts` 会返回 indexable=false） |
| `LIVE` | 已完成，可公开 | 是，但还要过下面的门槛 |

收录门槛（已实现在 `lib/seo-thresholds.ts`，改之前先读它）：

- 实体数 ≥ **100**，**或** 攻略文章 ≥ **5**；
- 单页正文 ≥ **80** 词（`MIN_INDEXABLE_BODY_WORDS`）；
- 达不到就保持 `DRAFT`，不要硬上线。

---

## 1. 数据

- [ ] 数据文件：`public/data/<game>-<kind>-<version>.json`（版本号必须进文件名）
- [ ] 跑 `npm run validate:data` → **0 error**（warning 要逐条解释）
- [ ] 每条实体有 `id`、`slug`、`name`、`icon`、`provenance`
- [ ] 图标：`public/images/games/<game>/<kind>/<slug>.webp`

---

## 2. 媒体（**最容易漏，漏了线上就是断图**）

> `public/images` 和 `public/videos` 已经**不进 git**（见 `.gitignore`），线上由 Cloudflare R2 提供。
> 也就是说：**文件放在本地目录 ≠ 线上能看到**。

- [ ] 图片格式优先 **`.webp`**；非 webp 先转（旧 PNG 已全部转换，新图不要再放 PNG）
- [ ] 视频放 `public/videos/<game>/...`
- [ ] `npm run media:preview` 确认清单（只列新增/改动）
- [ ] `npm run media:upload` 真正上传
- [ ] 抽查 2 个直链：
  ```powershell
  curl.exe -I https://media.roguelikegame.org/images/games/<game>/<kind>/<slug>.webp
  ```
  应该是 `200` + `content-type: image/webp`

**缓存注意**：上传时带的是 `max-age=3600`。**覆盖同名文件**后，最多 1 小时内用户还可能看到旧图。要立刻生效就换个文件名（带版本或 hash）。

---

## 3. 首页卡片与封面

- [ ] 在 `lib/game-catalog.ts` 的 `gameLibraries` **数组最前面**加入新游戏（最新置前）
- [ ] 字段齐全：`slug` / `title` / `type` / `version` / `status` / `guideCount` / `categories` / `sourceHref`
- [ ] 封面：`public/images/home-prototype/<slug>.webp`，**460×215**，Steam Header Capsule 风格，图上有清晰英文游戏名
- [ ] 记得上传封面：`npm run media:upload`

首页规则（已定版，别改）：未搜索时固定展示前 **9** 张（`DEFAULT_VISIBLE_GAMES`），桌面 3×3、移动 2 列；标题栏右侧保留实时搜索，可跨全部已收录游戏过滤。

---

## 4. 页面

- [ ] 按 `docs/game-template.md`：写 `{game}-config.ts` + `{game}-hub.tsx`
- [ ] 外壳用 `components/game-wiki/` 的 `GameShell` / `GameHub` / `GameWikiConfig`，**不要重写外壳**
- [ ] URL 形状固定：
  ```
  /games/<game>
  /games/<game>/<kind>
  /games/<game>/<kind>/<slug>
  ```
- [ ] 若旧站有对应 URL，在 `next.config.ts` 的 `redirects()` 里补映射（不补就会 404，且被搜索引擎记很久）

---

## 5. SEO

- [ ] `app/sitemap.ts` 里**手工加**这个游戏的条目（Hub、各 kind 列表、实体详情）——它是手写的，不会自动包含新游戏
- [ ] 每页有唯一 `title` / `description` / `canonical`
- [ ] 详情页有 `ItemPage`（或其他对应类型）结构化数据 + `BreadcrumbList`
- [ ] `status: 'DRAFT'` 的游戏不出现在导航、首页、sitemap 里

---

## 6. 验收（缺一不可）

```bash
npm run validate:data     # 数据 0 error
npm run build             # 构建通过
npm run dev:native        # http://localhost:3100
```

逐页打开确认：

- [ ] 游戏 Hub 页
- [ ] 每个 kind 的列表页
- [ ] 至少 3 个详情页
- [ ] 手机宽度（浏览器缩到 390px）不出横向滚动
- [ ] **断图 0**（页面里每张图都显示，不是占位/裂图）
- [ ] 视频能播、能拖进度条

> `npm run lint` 目前有 ~30 个历史遗留错误（在 `tests/`、`scripts/` 里），**不是干净门槛**。你只需保证自己新增的文件不增加错误。

---

## 7. 上线

部署方式已定：**Cloudflare 连了 GitHub，push 到 `main` 就自动构建并部署，不需要手动 `wrangler deploy`。**

- [ ] 本地 `npm run build` 先通过（Cloudflare 上构建失败时，本地通常也能复现）
- [ ] **确认没有媒体文件进入 git**：`git status --short` 里不应出现 `.mp4` / `.png` / `.jpg` / `.webp`（媒体只走 R2）
- [ ] `git add -A` && `git commit`（信息写清楚加了哪个游戏）
- [ ] `git push` 到 `main`
- [ ] 去 Cloudflare 控制台 → **Workers & Pages** → 该项目 → **Deployments**，确认最新一次构建状态是成功
- [ ] 线上抽查：Hub 页 + 2 个详情页 + 1 个列表页，图片和视频正常
- [ ] Google Search Console 提交 `sitemap.xml`

> 构建失败时先看 Cloudflare 的构建日志；最常见原因是本地 `npm run build` 没跑就推了。
> 回滚：Deployments 里选上一个成功版本 → **Rollback**。

---

## 8. 常见坑

| 坑 | 后果 | 避免方式 |
|---|---|---|
| 图片放本地但没跑 `media:upload` | 线上断图，构建不报错 | 上线前必跑 `media:preview` / `media:upload` |
| 新图还是 PNG | 与现有引用（全 `.webp`）不一致 | 新图一律先转 webp |
| 覆盖同名图片 | 1 小时内仍是旧图 | 换文件名，或等缓存过期 |
| 忘了加 sitemap 条目 | 新页不被收录 | 手写进 `app/sitemap.ts` |
| catalog 放错位置 | 首页看不到新游戏 | 放数组最前面 |
| 实体数不足就切 LIVE | 整站质量分被拉低 | 守 ≥100 实体 / ≥5 攻略 |
| 改了 URL 没补 redirect | 404 且被搜索记住 | 同步 `next.config.ts` |

---

## 9. R2 密钥失效怎么办

现象：`npm run media:upload` 报 `401` 或 `403`，脚本提示「R2 密钥已失效或被撤销」；列表请求同样 401。

原因：`.dsh-secrets/r2.env` 里的 Access Key ID / Secret 被删除或轮换（删 Cloudflare 令牌时最容易误删）。

修复：

1. Cloudflare → **R2** → 右上 **Manage R2 API Tokens** → **Create API Token**
2. 类型选 **Account API token**（不是 User API token）
3. Permissions：**Object Read & Write**；桶范围只勾 `runback-media`
4. Client IP Address Filtering **留空**（家宽 IP 会变，填了会随机 401）
5. 创建后复制 **Access Key ID** 与 **Secret Access Key**
6. 写入 `.dsh-secrets/r2.env`：

```
CF_ACCOUNT_ID=<32位>
R2_BUCKET=runback-media
R2_ACCESS_KEY_ID=<32位>
R2_SECRET_ACCESS_KEY=<64位>
MEDIA_HOST=https://media.roguelikegame.org
```

7. 验证：`npm run media:preview` 应能正常列出待传文件（不报 401）
8. 补传：`npm run media:upload`

> 这两串密钥是上传的唯一入口，建议同时存一份到密码管理器。
> 注意：图片/视频**不在 git 里**，`git push` 永远不会把它们带到 R2，必须走 `media:upload`。
