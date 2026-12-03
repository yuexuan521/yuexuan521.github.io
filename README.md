<p><sub><b>SECURITY · CTF · INFRA</b></sub></p>

<h1><picture><source media="(prefers-color-scheme: dark)" srcset="https://yuexuan521.github.io/logo-mark-dark.svg"><img src="https://yuexuan521.github.io/logo-mark.svg" width="28" height="28" alt="YueXuan 终端标记"></picture> YueXuan</h1>

> 知识带给我们自由。

这里是我的个人博客源码。目前有 230+ 篇文章，写 CTF Writeup、渗透测试、专升本，也写一些算法与编程的碎念。站点用 Hugo 与 PaperMod 构建，推送到 `master` 后自动发布到 GitHub Pages。

### 写作

- **[CTF Writeup](https://yuexuan521.github.io/zh/categories/ctf/)** — BUUCTF、DVWA 与赛事题解。
- **[渗透测试](https://yuexuan521.github.io/zh/categories/%E6%B8%97%E9%80%8F%E6%B5%8B%E8%AF%95/)** — 内网、蜜罐、威胁情报与工具。
- **[专升本](https://yuexuan521.github.io/zh/categories/%E4%B8%93%E5%8D%87%E6%9C%AC/)** — 上海电力大学真题、讲义与复盘。
- **[算法与编程](https://yuexuan521.github.io/zh/categories/yuexuan%E7%AE%97%E6%B3%95/)** — 码蹄杯、牛客、C / Java / Python。

<sub><a href="https://yuexuan521.github.io/zh/archives/">全部文章</a> · <a href="https://yuexuan521.github.io/zh/tags/">标签</a> · <a href="https://yuexuan521.github.io/zh/search/">搜索</a> · <a href="https://yuexuan521.github.io/zh/index.xml">RSS</a></sub>

<details>
<summary>构建与本地运行</summary>

Hugo 0.160.1 extended，主题 [PaperMod](https://github.com/adityatelange/hugo-PaperMod)，GitHub Actions 部署到 GitHub Pages；评论用 [Giscus](https://giscus.app/)，站内搜索用 Fuse.js。

需要 Hugo extended ≥ 0.156 与 Git。

```bash
git clone --recursive https://github.com/yuexuan521/yuexuan521.github.io.git
cd yuexuan521.github.io
hugo server
```

打开 <http://localhost:1313/zh/>。图片放在 `static/images/blog/`，正文用 `/images/blog/文件名` 引用；新增图片后更新 `data/images_meta.json`。推送到 `master` 即自动发布。

</details>

### 许可

博客内容版权归 **YueXuan** 所有，代码以 [GPLv3](LICENSE) 发布。主题 [PaperMod](https://github.com/adityatelange/hugo-PaperMod)；仓库最初 Fork 自 [ramsayleung](https://github.com/ramsayleung/ramsayleung.github.io)，感谢原作者的配置分享。

<sub><a href="https://github.com/yuexuan521">GitHub</a> · <a href="mailto:yuexuan521@gmail.com">Email</a> · <a href="https://yuexuan521.github.io/yuexuan_0x780098B1_public.asc">PGP</a></sub>
