---
title: "BUUCTF 摩丝 1"
description: "BUUCTF 摩丝 1 Writeup：摩尔斯电码(Morse Code)是由美国人萨缪尔·摩尔斯在1836年发明的一种时通时断的且通过不同的排列顺序来表达不同英文字母、数字和标点符号的信号代码，摩尔斯电码主要由以下5种它的代码组成。"
date: 2024-11-23 10:56:02
category: "BUUCTF Crypto"
categories: 
  - "CTF"
tags:
- "CTF"
- "密码学"
- "BUUCTF"
- "网络安全"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「摩丝 1」，附件 1bb81ad9-8d…](/images/blog/blog-10c28d55be34.webp)

### 密文：

```python
.. .-.. --- ...- . -.-- --- ..-
```

###  摩尔斯电码简述：

 摩尔斯电码(Morse Code)是由美国人萨缪尔·摩尔斯在1836年发明的一种时通时断的且通过不同的排列顺序来表达不同英文字母、数字和标点符号的信号代码，摩尔斯电码主要由以下5种它的代码组成：

1、点（.）
2、划（-）
3、每个字符间短的停顿（通常用空格表示停顿）
4、每个词之间中等的停顿（通常用 / 划分）
5、以及句子之间长的停顿

![摩尔斯电码表，列出各字符与对应的点划符号](/images/blog/blog-ce70f63e4162.webp)

观察密文特征，以及提示，确定为莫尔斯编码。用在线工具直接解码，得到flag。

### flag：

```python
ILOVEYOU
```

![摩尔斯解码工具，一长串点划解出 ILOVEYOU](/images/blog/blog-23160ffa7cb8.webp)

**在线工具：** [在线摩斯密码翻译器](https://www.lddgo.net/encrypt/morse) 