---
title: "BUUCTF RSA 1"
description: "BUUCTF RSA 1 Writeup，围绕密码学与解密整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-11-21 10:51:59
category: "BUUCTF Crypto"
categories: 
  - "CTF"
tags:
- "算法"
- "密码学"
- "CTF"
- "网络安全"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![BUUCTF「RSA 1」题目页，提示把 noxCTF 换成 flag，附件 70a2f2f0-d4…](/images/blog/blog-d8be201cebe6.webp)

### 题目描述：

注意：得到的 flag 请 将 noxCTF 替换为 flag ，格式为 flag{} 提交。

### 密文：

```python
在一次RSA密钥对生成中，假设p=473398607161，q=4511491，e=17
求解出d作为flga提交
```

---

### 解题思路：

Python代码求解。或用工具求解，参考这篇文章 [https://blog.csdn.net/MikeCoke/article/details/105967809](https://blog.csdn.net/MikeCoke/article/details/105967809) 

```python
import gmpy2
p = 473398607161
q = 4511491
e = 17
d = int(gmpy2.invert(e, (p-1)*(q-1)))
print(d)

```

### flag：

```python
125631357777427553
```