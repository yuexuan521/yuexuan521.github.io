<p><sub><b>SECURITY · CTF · INFRA</b></sub></p>

<h1><a href="https://yuexuan521.github.io/zh/" title="访问 YueXuan 博客"><img src="https://yuexuan521.github.io/apple-touch-icon.png" width="30" height="30" alt="YueXuan 博客"></a> YueXuan</h1>

> 知识带给我们自由

这里是我的个人博客源码，目前有 330 余篇文章。内容覆盖 CTF、渗透测试、网络攻防、应急响应、数字取证、入侵检测，以及专升本与算法笔记。站点用 Hugo 与 PaperMod 构建，推送到 `master` 后自动发布到 GitHub Pages。

### 写作

- **[CTF Writeup](https://yuexuan521.github.io/zh/categories/ctf/)** — BUUCTF、DVWA 与赛事题解。
- **[渗透测试](https://yuexuan521.github.io/zh/categories/%E6%B8%97%E9%80%8F%E6%B5%8B%E8%AF%95/) / [网络攻防](https://yuexuan521.github.io/zh/categories/%E7%BD%91%E7%BB%9C%E6%94%BB%E9%98%B2/)** — 漏洞利用、权限维持与内网渗透。
- **[应急响应](https://yuexuan521.github.io/zh/categories/%E5%BA%94%E6%80%A5%E5%93%8D%E5%BA%94/) / [入侵检测技术](https://yuexuan521.github.io/zh/categories/%E5%85%A5%E4%BE%B5%E6%A3%80%E6%B5%8B%E6%8A%80%E6%9C%AF/)** — 主机排查、日志分析与 Snort 流量检测。
- **[数字取证](https://yuexuan521.github.io/zh/categories/%E6%95%B0%E5%AD%97%E5%8F%96%E8%AF%81/)** — 易失性数据、注册表与浏览器取证。
- **[专升本](https://yuexuan521.github.io/zh/categories/%E4%B8%93%E5%8D%87%E6%9C%AC/) / [算法与编程](https://yuexuan521.github.io/zh/categories/yuexuan%E7%AE%97%E6%B3%95/)** — 上海电力大学真题、码蹄杯与牛客。

<sub><a href="https://yuexuan521.github.io/zh/archives/">全部文章</a> · <a href="https://yuexuan521.github.io/zh/tags/">标签</a> · <a href="https://yuexuan521.github.io/zh/search/">搜索</a> · <a href="https://yuexuan521.github.io/zh/index.xml">RSS</a></sub>

<details>
<summary>构建与维护</summary>

Hugo 0.160.1 extended，主题 [PaperMod](https://github.com/adityatelange/hugo-PaperMod)，GitHub Actions 部署到 GitHub Pages；评论用 [Giscus](https://giscus.app/)，站内搜索用 Fuse.js。

需要 Hugo extended ≥ 0.156 与 Git。

```bash
git clone --recursive https://github.com/yuexuan521/yuexuan521.github.io.git
cd yuexuan521.github.io
hugo server
```

打开 <http://localhost:1313/zh/>。图片放在 `static/images/`（按系列分子目录），正文用 `/images/...` 根路径引用；新增图片后更新 `data/images_meta.json`。推送到 `master` 即自动发布。

</details>

### 许可

- **原创文字与原创图片**：除特别注明外采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)，版权归 **YueXuan** 所有；第三方截图、题目原图与引用素材不适用本站许可。
- **代码片段**：除特别注明外按 MIT 使用。
- **站点源代码**：以 [GPLv3](LICENSE) 发布。
- 完整说明与署名格式见 [版权与许可](https://yuexuan521.github.io/zh/copyright/)。

主题 [PaperMod](https://github.com/adityatelange/hugo-PaperMod)；仓库最初 Fork 自 [ramsayleung](https://github.com/ramsayleung/ramsayleung.github.io)，感谢原作者的配置分享。

<sub><a href="https://github.com/yuexuan521">GitHub</a> · <a href="mailto:yuexuan521@gmail.com">Email</a> · <a href="https://yuexuan521.github.io/yuexuan_0x780098B1_public.asc">PGP</a></sub>
