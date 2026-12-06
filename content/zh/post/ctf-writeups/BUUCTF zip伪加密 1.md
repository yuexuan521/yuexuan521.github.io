---
title: "BUUCTF zip伪加密 1"
description: "BUUCTF zip伪加密 1 Writeup：刚开始尝试解压，看到了flag.txt文件，但需要解压密码。结合题目，确认这是zip伪加密，不需要浪费时间寻找密码了。将文件在010 Editor中打开，分析它的文件格式，修改相关参数。"
date: 2024-09-01 22:48:07
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "笔记"
- "网络安全"
- "MISC"
- "CTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「zip伪加密 1」，附件 ee2f7f26-51…](/images/blog/blog-0abe6fb29156.webp)

### 题目描述：

下载附件，得到一个zip压缩包。

### 密文：

![ee2f7f26-…zip，大小 15 KB，显示为压缩(zipped)文件夹](/images/blog/blog-5591575d3460.webp)

### 解题思路：

1、刚开始尝试解压，看到了flag.txt文件，但需要解压密码。结合题目，确认这是zip伪加密，不需要浪费时间寻找密码了。将文件在010 Editor中打开，分析它的文件格式，修改相关参数。

![010 Editor 里压缩包头附近，红框标出 00 00](/images/blog/blog-aa2da72f01a2.webp)

[zip伪加密原理](https://blog.csdn.net/qq_26187985/article/details/83654197) 
2、通过修改压缩源文件数据区和目录区的全局方式位标记（下图红色标识），达到将伪压缩文件恢复到未加密的状态的目的。将下方的两个“09 00”修改为“00 00”，保存文件完成还原。

```bash
未加密：

文件头中的全局方式位标记为00 00

目录中源文件的全局方式位标记为00 00

伪加密：

文件头中的全局方式位标记为00 00

目录中源文件的全局方式位标记为09 00

真加密：

文件头中的全局方式位标记为09 00

目录中源文件的全局方式位标记为09 00

ps:也不一定要09 00或00 00，只要是奇数都视为加密，而偶数则视为未加密
```

![同一视图，两处加密标志位都被改成 00 00](/images/blog/blog-740671c62f3c.webp)

3、将修改后的压缩包解压，获得flag.txt文件，打开文件得到flag。

![解压得到 flag{Adm1N-B2G-kU-SZIP}](/images/blog/blog-a6af59de7aec.webp)

### flag：

```bash
flag{Adm1N-B2G-kU-SZIP}
```