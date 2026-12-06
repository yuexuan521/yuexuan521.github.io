---
title: "BUUCTF [BJDCTF2020]纳尼 1"
description: "BUUCTF [BJDCTF2020]纳尼 1 Writeup：查看题目.txt文件，得到提示“咦！这个文件怎么打不开？”，再看6.gif文件，果然无法打开。"
date: 2024-07-23 10:54:24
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

 ![题目页「［BJDCTF2020］纳尼 1」，附 GitHub 来源与 attachment.rar](/images/blog/blog-1a94510ce8cd.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。来源： [https://github.com/BjdsecCA/BJDCTF2020](https://github.com/BjdsecCA/BJDCTF2020) 

### 密文：

下载附件，解压得到6.gif和题目.txt文件。
 ![解压出 6.gif 与 题目.txt 两个文件](/images/blog/blog-96c1543905ca.webp)

---

### 解题思路：

1、查看题目.txt文件，得到提示“咦！这个文件怎么打不开？”，再看6.gif文件，果然无法打开。

 [原题提供的损坏 GIF（缺少文件头）](/files/20251228190723032.gif)

用010Editor或WinHex打开，可以发现gif文件缺少相应的gif文件头。

 ![010 Editor 打开 6.gif，开头是 39 61 80 04 88 02 F7 00，明显不是正常文件头](/images/blog/blog-61a80091ecf6.webp)

```bash
gif的文件头: 47 49 46 38
```

2、使用WinHex给gif文件加上gif的文件头，复制gif的文件头: “47 49 46 38“，将光标移动到数据最前端粘贴即可，然后保存文件。

![把开头改成 47 49 46 38 39 61 之后，后面的数据就对上了](/images/blog/blog-50a8ae10663f.webp)

查看6.gif文件，已经可以正常打开啦。

 ![图片能打开了，中间一行 Q1RGe3d](/images/blog/blog-5a0fbfe669e4.webp)

3、可以看到正常的gif图片不断闪动某些字符（疑似Base64加密过的密文），可以使用StegSolve或者Photoshop查看，我的StegSolve无法显示，这里使用Photoshop为例。
[StegSolve的使用方法可以看这篇文章](https://blog.csdn.net/YueXuan_521/article/details/133816746?spm=1001.2014.3001.5502) 

 ![Photoshop 打开，图层 1–4 各显示一部分，拼起来是 Q1RGe3d](/images/blog/blog-94c0c52c8964.webp)

查看不同图层的字符，记录下来，得到完整的密文。（是Base编码）

```bash
Q1RGe3dhbmdfYmFvX3FpYW5nX2lzX3NhZH0=
```

 ![完整内容 Q1RGe3dhbmdfYmFvX3FpYW5nX21zX3NhZH0=](/images/blog/blog-b96ce4dc7347.webp)

使用在线工具对密文进行解密，得到flag。
[BASE64加密解密](https://base64.supfree.net/) 
 ![Base64 解密得到 CTF{wang_bao_qiang_is_sad}](/images/blog/blog-b088f885199d.webp)

### flag：

```bash
flag{wang_bao_qiang_is_sad}
```