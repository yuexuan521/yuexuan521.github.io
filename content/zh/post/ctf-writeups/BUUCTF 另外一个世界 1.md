---
title: "BUUCTF 另外一个世界 1"
description: "BUUCTF 另外一个世界 1 Writeup：这道题我尝试了很多方法，知道看了别人的wp才知道flag在我忽略的地方。将图片在010 Editor中打开，从上到下浏览一遍，发现最后的数据有些异常，由“0”和“1”组成。"
date: 2024-02-24 16:37:44
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "笔记"
- "网络安全"
- "MISC"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「另外一个世界 1」，附件 31c48bab-cf…](/images/blog/blog-e8e1e2b5c8bb.webp)

### 题目描述：

下载附件，解压得到一个.jpg图片。

### 密文：

![一张蓝色毛绒怪兽（甜饼怪）的图片](/images/blog/blog-17a9442aed80.webp)

---

### 解题思路：

1、这道题我尝试了很多方法，知道看了别人的wp才知道flag在我忽略的地方。将图片在010 Editor中打开，从上到下浏览一遍，发现最后的数据有些异常，由“0”和“1”组成。

![十六进制视图，红框圈出 31 30 31 31… 以及右侧的二进制 01101011…](/images/blog/blog-f0afc3e232ee.webp)

```bash
01101011011011110110010101101011011010100011001101110011
字符共计：56 个
数量为8的倍数
```

2、将这串字符分成8个字符一组，先转成十进制数字，再转成ASCII码，就可以得到flag值。这里使用工具直接完成。（我感觉这个flag没什么规律）
[转换工具](https://www.rapidtables.org/zh-CN/convert/number/ascii-hex-bin-dec-converter.html) 

![ASCII、十六进制、二进制互转工具，三栏分别是 koekj3s、6B 6F 65 6B 6A 33 73、01101011…](/images/blog/blog-7fd3721bd24a.webp)

### flag：

```bash
flag{koekj3s}
```