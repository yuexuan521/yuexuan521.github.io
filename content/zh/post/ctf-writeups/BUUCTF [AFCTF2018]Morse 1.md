---
title: "BUUCTF [AFCTF2018]Morse 1"
description: "BUUCTF [AFCTF2018]Morse 1 Writeup：看字符长度，显然不是md5，尝试base32、64后，仍无法解出结果。最后，是通过Hex编码，得到明文。"
date: 2024-11-09 21:37:33
category: "BUUCTF Crypto"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "网络安全"
- "密码学"
- "CTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「［AFCTF2018］Morse 1」，附件 attachment.txt](/images/blog/blog-6378f26aaeca.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。

### 密文：

```
-..../.----/-..../-..../-..../...--/--.../....-/-..../-..../--.../-.../...--/.----/--.../...--/..---/--.../--.../....-/...../..-./--.../...--/...--/-----/...../..-./...--/...--/...--/....-/...--/...../--.../----./--.../-..
```

---

### 解题思路：

1、观察密文，我想大家不陌生，看一眼题目，直接确定摩斯密码。
[摩斯密码加解密](https://rumkin.com/tools/cipher/morse-code/) 

![摩尔斯解码工具：一长串点划解出 61666374667B31732…](/images/blog/blog-8ed1bdf38666.webp)

2、得到一次明显不是flag的东东，去除一下空格，看下字符串长度。

- [文本去除工具](http://www.esjson.com/delSpace.html)
- [字符串长度计算](https://www.toolbaba.cn/d/dev_str_count)


![文本去除空格工具，得到 61666374667B317327745F73305F333435797D](/images/blog/blog-dd0db534acfd.webp)

![字数统计：文本总长 38，其中数字 34 个](/images/blog/blog-03c0eed8e8e8.webp)

3、看字符长度，显然不是md5，尝试base32、64后，仍无法解出结果。最后，是通过Hex编码，得到明文。
[Hex编码/解码](https://www.107000.com/T-Hex) 

![Hex 解码工具：解出 afctf{1s't_s0_345y}](/images/blog/blog-327c41663185.webp)

---

### flag：

```python
afctf{1s't_s0_345y}
```

**提交的时候，记得把afctf换成要求的前缀名。** 