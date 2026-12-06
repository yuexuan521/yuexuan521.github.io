---
title: "BUUCTF [SWPU2019]伟大的侦探 1"
description: "BUUCTF [SWPU2019]伟大的侦探 1 Writeup：使用010Editor打开密码.txt文件，选择编辑方式为EBCDIC(B)，找到明文密码。（不明白这里的原理）。"
date: 2024-10-09 23:00:05
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "笔记"
- "BUUCTF"
- "MISC"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「［SWPU2019］伟大的侦探 1」，签到 flag{buu_ctf}，附 QQ 频道与群链接](/images/blog/blog-5a23d1bb6752.webp)

### 题目描述：

下载附件，解压提示需要密码，但解压出一个密码.txt文件。

### 密文：

 ![资源管理器里的 misc 文件夹与 密码.txt（1 KB）](/images/blog/blog-5ef520b667f5.webp)

---

### 解题思路：

1、打开密码.txt文件，提示如下。

```bash
压缩包密码:摂m墷m卪倕ⅲm仈Z
呜呜呜,我忘记了压缩包密码的编码了,大家帮我解一哈。
```

 ![Notepad++ 打开密码.txt，压缩包密码是一串乱码，并写着「我忘记了压缩包密码的编码了」](/images/blog/blog-22cfb72eacac.webp)

2、使用010Editor打开密码.txt文件，选择编辑方式为EBCDIC(B)，找到明文密码。（不明白这里的原理）

```bash
wllm_is_the_best_team!
```

 ![把编码切成 EBCDIC 后，同一行显示出 wllm is the best team! 等可读字符](/images/blog/blog-3c250a8086ba.webp)

3、使用密码解压压缩包，得到18个.jpg图片，图片为跳舞的小人图形密码（出自于《福尔摩斯探案集》跳舞的小人），使用如下密码对照表，可以获得明文。

 ![18 张 1.jpg–18.jpg 缩略图，每张都是一个跳舞的小人剪影](/images/blog/blog-348f155ca267.webp)

![w](/images/blog/blog-2f633338d62d.webp)

4、对照密码表解密，得到flag值。

```bash
iloveholmesandwllm
```

### flag：

```bash
flag{iloveholmesandwllm}
```