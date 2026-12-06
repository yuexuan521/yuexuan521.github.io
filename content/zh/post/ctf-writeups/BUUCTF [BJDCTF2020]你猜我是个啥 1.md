---
title: "BUUCTF [BJDCTF2020]你猜我是个啥 1"
description: "BUUCTF [BJDCTF2020]你猜我是个啥 1 Writeup：尝试解压压缩包，提示“attachment10.zip”不是压缩文件。结合题目，猜测更改了文件格式，放到010 Editor看一下，发现是png文件。"
date: 2024-09-22 11:05:33
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "MISC"
- "笔记"
- "CTF"
- "BUUCTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)

 ![题目页「［BJDCTF2020］你猜我是个啥 1」，附 GitHub 来源与 attachment.zip](/images/blog/blog-b5d42c004a2d.webp)

### 题目描述：

来源： [https://github.com/BjdsecCA/BJDCTF2020](https://github.com/BjdsecCA/BJDCTF2020) 

### 密文：

下载附件，得到一个zip压缩包。

![attachment_10.zip，大小 2 KB](/images/blog/blog-b6bd03675cb8.webp)

---

### 解题思路：

1、尝试解压压缩包，提示“attachment_10.zip”不是压缩文件。结合题目，猜测更改了文件格式，放到010 Editor看一下，发现是png文件。
 ![Bandizip 报错「attachment_10.zip 不是压缩文件」](/images/blog/blog-18631d9d03e6.webp)

![十六进制视图开头是 89 50 4E 47，红框标出 PNG 字样](/images/blog/blog-aab0784b35c9.webp)

2、将文件后缀修改为.png，再次打开文件，得到一张二维码图片。

![把后缀改成 png 后打开，是一张二维码](/images/blog/blog-3abc616011c4.webp)

使用QR research扫描二维码，得到提示“flag不在这”。
 ![二维码解码只得到一句「flag不在这」](/images/blog/blog-562b7e3dbf9c.webp)

3、我们返回010Editor中，在文件的最后找到了flag。（一开始得到的压缩包在010 Editor中也可以找到这个flag。）

 ![IEND 之后还跟着一段数据，红框里能看到 {i_am_fl@g}](/images/blog/blog-f4fb08b3bb8c.webp)

### flag：

```bash
flag{i_am_fl@g}
```