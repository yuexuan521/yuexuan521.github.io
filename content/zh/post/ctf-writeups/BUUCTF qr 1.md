---
title: "BUUCTF qr 1"
description: "BUUCTF qr 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-07-26 16:42:40
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "MISC"
- "隐写"
- "BUUCTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「qr 1」，提示「这是一个二维码」，附件 1abe854d-47…](/images/blog/blog-6b44fb7badf8.webp)

### 题目描述：

这是一个二维码，谁用谁知道！

### 密文：

下载附件，得到一张二维码图片。

![一张黑白的二维码图片](/images/blog/blog-f05e3d0d9426.webp)

### 解题思路：

1、这是一道签到题，扫描二维码得到flag。

![QR Research 解码结果：欢迎参加本次比赛，密码为 Flag{878865ce73370a4ce607d21ca01b5e59}](/images/blog/blog-78a8b943da96.webp)

### flag：

```bash
flag{878865ce73370a4ce607d21ca01b5e59}
```