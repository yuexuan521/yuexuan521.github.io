---
title: "BUUCTF 爱因斯坦 1"
description: "BUUCTF 爱因斯坦 1 Writeup：因为题目没有什么提示，我们就一一尝试。将图片放到StegSolve中，在查看图片的File Format时，先看到一条有意义的文本，然后找到隐藏zip文件的信息。"
date: 2024-10-26 23:00:50
category: "BUUCTF Crypto"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "MISC"
- "隐写"
- "BUUCTF"
---

![题图同样是那位蓝发女孩](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「爱因斯坦 1」，附件 dafbd663-37…](/images/blog/blog-1b9a41b98156.webp)

### 题目描述：

下载附件，解压得到一张.jpg图片。

### 密文：

![爱因斯坦吐舌头的黑白照片](/images/blog/blog-51d4a9f6f6dc.webp)

---

### 解题思路：

1、因为题目没有什么提示，我们就一一尝试。将图片放到StegSolve中，在查看图片的File Format时，先看到一条有意义的文本，然后找到隐藏zip文件的信息。
[参考思路](https://blog.csdn.net/YueXuan_521/article/details/133822506?spm=1001.2014.3001.5502) 

![图上只零星打出几个字母，拼起来是 this is not password](/images/blog/blog-6ded194e3358.webp)

![十六进制里 Ascii 区能看到 PK 开头与 flag.txt](/images/blog/blog-e39f0db22644.webp)

2、使用Kali中的binwalk工具进行检测，确认存在zip压缩包和flag.txt文件。使用Kali中的foremost工具，分离出misc.jpg中的压缩文件，使用ls命令查看，得到一个output目录，查看output目录下的文件，找到zip文件（如果提示错误尝试删除原有的output目录，再执行foremost）。

![binwalk misc2.jpg：JPEG JFIF 1.01、TIFF，0x109B3 起是 Zip archive data, encrypted，name: flag.txt](/images/blog/blog-dfa79499fcb7.webp)

![foremost misc2.jpg，输出 foundat=flag.txt](/images/blog/blog-6a7b58d2eea9.webp)

3、尝试解压zip压缩文件，需要密码，但是题目中没有关于密码的提示。寻找无果后，我使用fcrackzip进行暴力破解，在暴力破解的同时继续寻找密码。我开始在图片中寻找密码，在使用cat命令查看图片时，想起了在第一步中看到的文本“this_is_not_password”，尝试之后我惊奇的发现，解压成功了。

![fcrackzip -b -u ./output/zip/00000132.zip](/images/blog/blog-d6f46392dab8.webp)

![cat misc2.jpg 时在 Exif 里看到 Pthis_is_not_password](/images/blog/blog-2f509041e859.webp)

![unzip 输错密码，提示 skipping: flag.txt](/images/blog/blog-b147552dcf8b.webp)

4、查看flag.txt文件，得到flag。

![cat flag.txt → flag{dd22a92bf2cceb6c0cd0d6b83ff51606}](/images/blog/blog-81d9763331b2.webp)

### flag：

```bash
flag{dd22a92bf2cceb6c0cd0d6b83ff51606}
```