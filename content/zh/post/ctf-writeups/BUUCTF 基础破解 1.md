---
title: "BUUCTF 基础破解 1"
description: "BUUCTF 基础破解 1 Writeup：尝试解压rar压缩包，找到flag.txt文件，似乎flag就在里面，但需要解压密码。"
date: 2024-03-24 22:43:42
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "密码学"
- "CTF"
- "BUUCTF"
- "笔记"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「基础破解 1」：给一个压缩包，四位数字加密](/images/blog/blog-62f864d7b69b.webp)

### 题目描述：

给你一个压缩包，你并不能获得什么，因为他是四位数字加密的哈哈哈哈哈哈哈。。。不对= =我说了什么了不得的东西。。

### 密文：

下载附件解压，发现一个rar压缩包。

![基础破解.rar，大小 1 KB](/images/blog/blog-c44bf8a73c39.webp)

### 解题思路：

1、尝试解压rar压缩包，找到flag.txt文件，似乎flag就在里面，但需要解压密码。

![Bandizip 打开提示输入密码，压缩包里是 flag.txt](/images/blog/blog-aad44d8e5602.webp)

2、根据题目的提示，密码是四位数字。我们使用RARP来暴力破解这个rar压缩包，选择密码长度和字符集，可以大大减少破解所需要的时间。

![RAR Password Unlocker：长度 4–4、只勾 0-9，日志「恢复成功，密码是: 2563」](/images/blog/blog-29cfbbea533b.webp)

![弹窗「密码已恢复」，文件的密码是 2563](/images/blog/blog-02e698cc39b6.webp)

3、破解出的压缩包密码为2563，使用密码解压flag.txt，得到一串经过base64加密的字符串。

![flag.txt 里是一串 base64：ZmxhZ3s3MDM1NDMwMGE1MTAwYmE3ODA2ODgxNTY2MWI5M2E1Y30=](/images/blog/blog-19f965990daf.webp)

4、使用在线工具解码base64字符串，得到flag。
[在线工具](https://base64.supfree.net/) 

![BASE64 解密得到 flag{70354300a5100ba78068805661b93a5c}](/images/blog/blog-b59300ff328e.webp)

### flag：

```bash
flag{70354300a5100ba78068805661b93a5c}
```