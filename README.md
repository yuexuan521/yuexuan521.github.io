![夜色中的城市与站在山脊上的人影](https://cdn.jsdelivr.net/gh/yuexuan521/image/202512021211599.png)

<p align="center">
  <a href="https://yuexuan521.github.io/zh/"><img src="https://yuexuan521.github.io/apple-touch-icon.png" width="72" height="72" alt="YueXuan 站点 Logo"></a>
</p>

<p align="center">
  <sub><b>SECURITY · CTF · INFRA</b></sub>
</p>

<h1 align="center">YueXuan</h1>

<p align="center">
  <sub>网络安全 · CTF Writeup · 渗透测试与编程技术笔记</sub>
</p>

<p align="center">
  <a href="https://yuexuan521.github.io/zh/"><img alt="站点状态" src="https://img.shields.io/website?url=https%3A%2F%2Fyuexuan521.github.io&up_message=online&down_message=offline&style=flat-square&label=site&color=2ea44f"></a>
  <a href="https://github.com/yuexuan521/yuexuan521.github.io/actions/workflows/gh-pages.yml"><img alt="构建状态" src="https://img.shields.io/github/actions/workflow/status/yuexuan521/yuexuan521.github.io/gh-pages.yml?branch=master&style=flat-square&label=build"></a>
  <a href="https://yuexuan521.github.io/zh/index.xml"><img alt="RSS" src="https://img.shields.io/badge/RSS-subscribe-6e7781?style=flat-square&logo=rss&logoColor=white"></a>
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-GPLv3-6e7781?style=flat-square"></a>
</p>

> The days are long but the decades are short.

这里是我的个人博客源码。正文主要记录 CTF Writeup、渗透测试、专升本笔记，以及一些算法与编程的碎念。站点基于 Hugo + PaperMod，推送到 `master` 后由 GitHub Actions 自动构建并发布到 GitHub Pages。

目前站内有 **230+ 篇文章**，覆盖 CTF、渗透测试、上海电力大学专升本与算法编程。

```console
$ whoami
yuexuan

$ cat /etc/motd
知识带给我们自由。
```

## 内容

| 分区 | 写什么 | 入口 |
| :--- | :--- | :--- |
| **CTF Writeup** | BUUCTF、DVWA、赛事题解与杂项 | [浏览 →](https://yuexuan521.github.io/zh/categories/ctf/) |
| **渗透测试** | 内网、蜜罐、威胁情报与工具 | [浏览 →](https://yuexuan521.github.io/zh/categories/%E6%B8%97%E9%80%8F%E6%B5%8B%E8%AF%95/) |
| **专升本** | 上海电力大学真题、讲义与复盘 | [浏览 →](https://yuexuan521.github.io/zh/categories/%E4%B8%93%E5%8D%87%E6%9C%AC/) |
| **算法与编程** | 码蹄杯、牛客、C / Java / Python | [浏览 →](https://yuexuan521.github.io/zh/categories/yuexuan%E7%AE%97%E6%B3%95/) |

更多入口：[归档](https://yuexuan521.github.io/zh/archives/) · [标签](https://yuexuan521.github.io/zh/tags/) · [搜索](https://yuexuan521.github.io/zh/search/) · [RSS](https://yuexuan521.github.io/zh/index.xml)

## 技术栈

| 项目 | 选型 |
| :--- | :--- |
| 生成器 | [Hugo](https://gohugo.io/) 0.160.1 extended |
| 主题 | [PaperMod](https://github.com/adityatelange/hugo-PaperMod) |
| 部署 | GitHub Actions → GitHub Pages |
| 评论 | [Giscus](https://giscus.app/) |
| 搜索 | Fuse.js（读取 `/zh/index.json`） |

## 本地运行

需要 **Hugo extended ≥ 0.156**（`hugo.Data` 的最低版本）和 Git。

```bash
git clone --recursive https://github.com/yuexuan521/yuexuan521.github.io.git
cd yuexuan521.github.io
hugo server
```

打开 <http://localhost:1313/zh/>。主题是 Git submodule；如果克隆时漏了 `--recursive`：

```bash
git submodule update --init --recursive
```

## 写作约定

1. 新建文章：`hugo new content/zh/post/example.md`
2. 图片放在 `static/images/blog/`，正文用 `/images/blog/文件名` 引用，不要使用 `./assets/` 相对路径
3. 新增图片后重新生成 `data/images_meta.json`，让渲染钩子补上 `width` / `height`，避免布局跳动
4. 推送到 `master`，Actions 会自动构建并发布

## 目录结构

```text
content/zh/            文章与页面
└── post/              正文：ctf-writeups、电力专升本、渗透…
static/images/blog/    正文配图
layouts/               主题覆盖、渲染钩子、404
assets/css/extended/   自定义样式
data/                  images_meta.json、quotes.yaml
.github/workflows/     GitHub Pages 部署
```

## 许可与致谢

博客内容版权归 **YueXuan** 所有，代码以 [GPLv3](LICENSE) 发布。

主题 [PaperMod](https://github.com/adityatelange/hugo-PaperMod)；仓库最初 Fork 自 [ramsayleung](https://github.com/ramsayleung/ramsayleung.github.io)，感谢原作者的配置分享。

---

[GitHub](https://github.com/yuexuan521) · [Email](mailto:yuexuan521@gmail.com) · [PGP](https://yuexuan521.github.io/yuexuan_0x780098B1_public.asc)
