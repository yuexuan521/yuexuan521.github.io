---
title: "BUUCTF [WUSTCTF2020]爬 1"
description: "BUUCTF [WUSTCTF2020]爬 1 Writeup：提示flag在图片的后面，但PDF文件是无法修改的。使用电脑上的Word打开PDF文件，转换为word文件进行编辑。"
date: 2024-11-24 11:40:18
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "CTF"
- "网络安全"
- "笔记"
- "BUUCTF"
- "MISC"
- "Office"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)
- [Hello CTF](https://hello-ctf.com/HC_Start/)
- [NewStar CTF](https://ns.openctf.net/learn/)


 ![题目页「［WUSTCTF2020］爬 1」，感谢 Iven Huang 师傅供题，附 ctfgame 链接与 attachment.zip](/images/blog/blog-bbbc7afc6715.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。

### 密文：

下载附件，得到一个没有后缀的文件。
 ![解压出的文件就叫「爬」，没有扩展名](/images/blog/blog-c7d548b3c407.webp)

---

### 解题思路：

1、文件没有后缀，用010Editor看一下文件类型，是PDF文件。

```bash
Adobe Acrobat (pdf)， 文件头：25 50 44 46 2D 31 2E
```

 ![十六进制开头是 %PDF-1.7，可见 /Type/Catalog/Pages、/StructTreeRoot](/images/blog/blog-dc932745e3d7.webp)

修改文件后缀为.pdf，打开如下图所示。

 ![PDF 里的图片是一块金色「爬」字标志牌，页脚写着「Flag 被图片覆盖住了」](/images/blog/blog-0fb4b2482b64.webp)

2、提示flag在图片的后面，但PDF文件是无法修改的。使用电脑上的Word打开PDF文件，转换为word文件进行编辑。

 ![用 Word 打开该 PDF，红框标出左侧「打开」与「这台电脑」](/images/blog/blog-fed36b0cddc2.webp)

删除图片，得到一串十六进制的数据图片。

```bash
0x77637466323032307b746831735f31735f405f7064665f616e645f7930755f63616e5f7573655f70686f7430736830707d
```

 ![图片上层还压着一行 0x7763746632303230…70686f7430736830707d](/images/blog/blog-ed29ca4418c5.webp)

3、将这串十六进制数据转换为ASCII字符串，得到flag。

 ![十六进制转 ASCII：wctf2020{th1s_1s_@_pdf_and_y0u_can_use_phot0sh0p}](/images/blog/blog-479dc2e8bf87.webp)

### flag：

```bash
flag{th1s_1s_@_pdf_and_y0u_can_use_phot0sh0p}
```