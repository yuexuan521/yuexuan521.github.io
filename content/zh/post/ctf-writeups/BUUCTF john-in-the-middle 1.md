---
title: "BUUCTF john-in-the-middle 1"
description: "BUUCTF john-in-the-middle 1 Writeup：将图片放到StegSolve中，在logo.png文件的多个通道发现flag，大多数不是很清晰，有一个通道比较清晰，得到flag。"
date: 2024-06-22 20:46:52
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "CTF"
- "笔记"
- "BUUCTF"
- "网络安全"
- "MISC"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「john-in-the-middle 1」，附件 e307bf8b-1c…](/images/blog/blog-8f531ba77763.webp)

### 题目描述：

注意：得到的 flag 请包上 flag{} 提交

### 密文：

下载附件，解压得到john-in-the-middle.pcap文件。
 ![john-in-the-middle.pcap，图标上印着 010101](/images/blog/blog-534411627720.webp)

---

### 解题思路：

1、双击文件，打开wireshark。

 ![包列表里源和目的都是 192.30.252.154，GET / 与 GET /css/bootstrap.min.css](/images/blog/blog-d36614d2c0a0.webp)

看到很多http流量，导出文件看一下。

 ![文件 → 导出对象 → HTTP...](/images/blog/blog-e3cb1cd6f7c7.webp)

导出得文件如下。

 ![导出列表里一堆资源：bootstrap.min.css、cini.png、codef_3d.js、logo.png、repy_cv.png、scanlines.png、texture.png](/images/blog/blog-88aa1be2168a.webp)

2、将图片放到StegSolve中，在logo.png文件的多个通道发现flag，大多数不是很清晰，有一个通道比较清晰，得到flag。

 ![把 logo.png 放大，左下角显出 flag{J0hn_th3_Sn1ff3r}](/images/blog/blog-d1c2c37689da.webp)

还有一个方法：
观察发现logo.png图片中间有条缺口
 ![logo.png 原图只是黑三角加一面蓝旗](/images/blog/blog-c2e04b6b5978.webp)

而使用stegslove打开scanlines.png，在很多通道都可以发现有一条线

 ![scanlines.png 打开是全黑，中间一条细横线](/images/blog/blog-27fe4b189ab0.webp)

将两张图片在stegslove进行ImageCombiner对比（条件比较苛刻，需要先用stegslove打开scanlines.png文件，在此基础上与logo.png进行Image Combiner）

 ![StegSolve 里看 logo.png，红绿蓝平面各留残影，左下还是 flag{J0hn_th3_Sn1ff3r}](/images/blog/blog-32ad387cf156.webp)

### flag：

```bash
flag{J0hn_th3_Sn1ff3r}
```