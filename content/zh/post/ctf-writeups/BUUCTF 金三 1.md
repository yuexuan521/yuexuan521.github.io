---
title: "BUUCTF 金三 1"
description: "BUUCTF 金三 1 Writeup：找到三张带有flag的图片，拼在一起得到flag。(中间的那张图片“he11o”，中间是两个数字1)。"
date: 2024-10-28 22:36:19
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "笔记"
- "密码学"
- "BUUCTF"
- "CTF"
- "网络安全"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![一张「图片违规！」的占位图，笑脸 X 眼配一个对话框](/images/blog/blog-d8a367c26b51.webp)

### 题目描述：

只有一个附件，下载下来有一张GIF图片。

### 解题思路：

本题一共有2种解法（本人找到的）

#### 方法一：

1、打开这张GIF图片，观察到不正常闪动，似乎有东西藏在图片中。
2、使用StegSolve工具，对图片进行逐帧查看。

在StegSolve中打开GIF图片

![Stegsolve 主界面，红框标出 File → Open](/images/blog/blog-faeb380a3727.webp)

打开逐帧查看

![StegSolve 1.4 的 Analyse 菜单，红框标出 Frame Browser](/images/blog/blog-73842b89c97a.webp)

在这里可以逐帧查看图片（理论上可以在这里看到逐帧的图片，但我这显示不出来）

![Frame Browser 窗口显示「Frame : 1 of 89」，底部是 < > 与 Save](/images/blog/blog-26eba88249f3.webp)

3、找到三张带有flag的图片，拼在一起得到flag。(中间的那张图片“he11o”，中间是两个数字1)

![红底黑字的一帧：flag{](/images/blog/blog-342bfaa5fa70.webp)

![另一帧：he11o](/images/blog/blog-065af98cc27c.webp)

![再一帧：hongke}](/images/blog/blog-5cb071eedda2.webp)

#### 方法二：

1、使用Photoshop打开GIF图片，也可以逐帧查看图片。

![Photoshop 里图层 1 到 26，其中图层 21 显示红方块与 flag{](/images/blog/blog-c979b28f6a58.webp)

### flag：

```bash
flag{he11ohongke}
```