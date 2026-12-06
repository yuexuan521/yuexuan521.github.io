---
title: "BUUCTF 变异凯撒 1"
description: "BUUCTF 变异凯撒 1 Writeup：结合题目，直接给出加密类型为变异凯撒，只是我们不知道加密规则是什么。但是结合凯撒加密的加密原理（文章末尾有凯撒加密原理），我们根据给出的加密密文和格式，找出它们的ASCII码值。"
date: 2024-11-08 21:34:48
category: "BUUCTF Crypto"
categories: 
  - "CTF"
tags:
- "密码学"
- "网络安全"
- "CTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「变异凯撒 1」，附件 e072b2d9-7…](/images/blog/blog-8f21623ddf13.webp)

### 题目描述：

注意：得到的 flag 请包上 flag{} 提交

### 密文：

```
加密密文：afZ_r9VYfScOeO_UL^RWUc
格式：flag{ }

```

### 解题思路：

1、结合题目，直接给出加密类型为变异凯撒，只是我们不知道加密规则是什么。但是结合凯撒加密的加密原理（文章末尾有凯撒加密原理），我们根据给出的加密密文和格式，找出它们的ASCII码值。

![ASCII 码对照表，列出 0 到 127 的控制字符与可见字符](/images/blog/blog-b7b8c77594dd.webp)

```python
ASCII码值
a-->97
f-->102
Z-->90
_-->95
```

```python
ASCII码值
f-->102
l-->108
a-->97
g-->103
```

2、找出它们的对应关系，结合凯撒加密原理，得出：从第一个字母开始，每对一位字母进行加密，偏移量依次增加1（偏移量从5开始）。这就是本道题的加密规则。

```python
a-->97+5-->102-->f
f-->102+6-->108-->l
Z-->90+7-->97-->a
_-->95+8-->103-->g
```

3、在得到加密规则后，动手编写Python代码。

```python
txt = 'afZ_r9VYfScOeO_UL^RWUc'
j = 5
for i in txt:
    print(chr(ord(i)+j), end='')
    j += 1
```

4、执行代码，得到flag。

![程序输出 flag{Caesar_variation}，进程已结束，退出代码 0](/images/blog/blog-5d850dba861c.webp)

### flag：

```
flag{Caesar_variation}
```

### 凯撒加密原理：

凯撒加密，也叫移位加密，是一种简单的加密方法。它的原理是将明文中的每个字母按照固定的偏移量向后（或向前）移动，得到密文。偏移量称为密钥，只有知道密钥的人才能解密。

例如，假设密钥是3，明文为“hello”，则加密后的密文为“khoor”。

凯撒加密是一种古老的加密方法，在历史上经常被用于保护军事、政治和商业机密。但是，由于它太过简单，容易被破解，现在已不再被广泛使用。