---
title: "BUUCTF [BJDCTF2020]认真你就输了 1"
description: "BUUCTF [BJDCTF2020]认真你就输了 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-10-18 22:48:54
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "BUUCTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「［BJDCTF2020］认真你就输了 1」，附 GitHub 来源与 attachment.rar](/images/blog/blog-c69315db6f8b.webp)

### 题目描述：

来源：https://github.com/BjdsecCA/BJDCTF2020

### 密文：

下载附件，解压得到一个.xls文件。
 ![解压出的 10.xls，20 KB，显示为 Microsoft Excel 97-…](/images/blog/blog-0dbb34a4cb80.webp)

---

### 解题思路：

1、双击文件，提示“10.xls”的文件格式和扩展名不匹配。
 ![Excel 弹窗「"10.xls"的文件格式和扩展名不匹配」](/images/blog/blog-d4abccf5fc13.webp)

在010Editor中打开10.xls文件，发现PK文件头，猜测为zip压缩包。
 ![十六进制开头是 50 4B 03 04，右侧可见 /charts/flag.txt 与 docProps/PK](/images/blog/blog-1e8c5938450e.webp)

2、将10.xls文件的后缀名改为.zip，修改后解压，得到很多文件夹。
 ![把 xls 当 zip 解开，得到 _rels、docProps、xl 目录与 ［Content_Types］.xml](/images/blog/blog-77fc623e7ba6.webp)

这一步之后不知道该如何分析本题，看了别人的题解，才知道原来flag就在xl文件夹下，只需要进入xl文件夹，在进入charts文件夹，就可以看到flag.txt文件。果然是“认真你就输了”！
 ![xl/charts 目录里有 chart1.xml、chart2.xml 与 flag.txt](/images/blog/blog-e5472cfb90e7.webp)

打开flag.txt文件，得到flag。
 ![记事本打开 flag.txt：flag{M9eVfi2Pcs#}](/images/blog/blog-5ce2b773678b.webp)

### flag：

```bash
flag{M9eVfi2Pcs#}
```