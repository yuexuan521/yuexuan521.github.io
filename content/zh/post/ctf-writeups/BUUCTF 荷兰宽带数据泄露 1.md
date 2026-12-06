---
title: "BUUCTF 荷兰宽带数据泄露 1"
description: "BUUCTF 荷兰宽带数据泄露 1 Writeup：刚开始没什么思路，看了别人的题解，了解到一个新工具RouterPassView。大多数现代路由器都可以让您备份一个文件路由器的配置文件，该软件可以读取这个路由配置文件。联系题目，conf.bin文件可能为一个路由器的配置文件。"
date: 2024-10-22 22:54:27
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "MISC"
- "智能路由器"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「荷兰宽带数据泄露 1」，附件 200fd993-69…](/images/blog/blog-71859c1682b2.webp)

### 题目描述：

下载附件，解压得到一个.bin文件。

### 密文：

![解压出的 conf.bin，大小 15 KB](/images/blog/blog-4305ddd7c3d9.webp)

---

### 解题思路：

1、刚开始没什么思路，看了别人的题解，了解到一个新工具RouterPassView。大多数现代路由器都可以让您备份一个文件路由器的配置文件，该软件可以读取这个路由配置文件。联系题目，conf.bin文件可能为一个路由器的配置文件。我们用RouterPassView打开conf.bin文件，如下：

![RouterPassView 打开 conf.bin，XML 里一行 AdminPwd val=123456789](/images/blog/blog-5713013e6bdf.webp)

2、查看文件没有发现什么特殊信息，题目也没有提示。我们尝试将用户名（Username）和密码（Password）作为flag值提交，最后确认用户名为flag值。（如果找不到Username、Password，可以使用Ctrl+f查找）

![在文件里查找 username，定位到 <Username val=053700357621 />](/images/blog/blog-876ce80c0709.webp)

### flag：

```bash
flag{053700357621}
```