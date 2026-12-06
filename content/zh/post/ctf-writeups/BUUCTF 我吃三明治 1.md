---
title: "BUUCTF 我吃三明治 1"
description: "BUUCTF 我吃三明治 1 Writeup：使用010Editor打开.jpg文件，在.jpg文件尾的位置发现了第二张图片，以及夹在两张jpg图片之间的一串Base32编码的字符。"
date: 2024-08-27 20:50:33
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


 ![题目页「我吃三明治 1」，附件 attachment.zip](/images/blog/blog-b1dbc35f2b89.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。

### 密文：

下载附件，解压得到一张.jpg图片。
 ![一张三明治的照片，作为隐写载体](/images/blog/blog-00e3e509d2cf.webp)

---

### 解题思路：

1、使用010Editor打开.jpg文件，在.jpg文件尾的位置发现了第二张图片，以及夹在两张jpg图片之间的一串Base32编码的字符。

```bash
MZWGCZ33GZTDCNZZG5SDIMBYGBRDEOLCGY2GIYJVHA4TONZYGA2DMM3FGMYH2
```

 ![十六进制视图，红框标出 FF D9 之后紧跟 MZWGCZ33GZTD…](/images/blog/blog-8ab25f3c6aa7.webp)

2、使用在线网站进行解密，得到flag。

[Base32编码解码](https://www.qqxiuzi.cn/bianma/base.php)  ![Base32 解码得到 flag{6f1797d4080b29b64da5897780463e30}](/images/blog/blog-93364b19de3f.webp)

```bash
"flag"经过Base32编码后是”MZWGCZY=”。
```

### flag：

```bash
flag{6f1797d4080b29b64da5897780463e30}
```