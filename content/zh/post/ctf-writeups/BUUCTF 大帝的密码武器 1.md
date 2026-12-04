---
title: "BUUCTF 大帝的密码武器 1"
description: "BUUCTF 大帝的密码武器 1 Writeup，围绕密码学与解密整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-11-17 10:44:17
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


 ![题目页「大帝的密码武器 1」，附件 zip](/images/blog/blog-5db7f17c2c19.webp)

### 题目描述：

（下载题目，然后修改后缀名为.zip打开：）

公元前一百年，在罗马出生了一位对世界影响巨大的人物，他生前是罗马三巨头之一。他率先使用了一种简单的加密函，因此这种加密方法以他的名字命名。
以下密文被解开后可以获得一个有意义的单词：FRPHEVGL
你可以用这个相同的加密向量加密附件中的密文，作为答案进行提交。

### 密文：

```
ComeChina
```

---

### 解题步骤：

1、对题目中给出的密文进行凯撒解密（可以使用在线网站），执行以下Python代码
在线网站： [凯撒密码加密解密](https://www.qqxiuzi.cn/bianma/kaisamima.php) 

```python
def decrypt(ciphertext, shift):
    """移位解密函数"""
    plaintext = ''
    for char in ciphertext:
        if char.isalpha(): # 如果是字母，进行移位解密
            if char.isupper():
                plaintext += chr((ord(char) - shift - 65) % 26 + 65) # 大写字母移位解密
            else:
                plaintext += chr((ord(char) - shift - 97) % 26 + 97) # 小写字母移位解密
        else: # 如果不是字母，直接输出
            plaintext += char
    return plaintext

# 加密密文和移位数
ciphertext = 'FRPHEVGL'
shift = 3
ciphertext = ciphertext.lower()
# 枚举所有可能的移位数，输出所有解密结果
for i in range(26):
    plaintext = decrypt(ciphertext, i)
    print("%d %s"% (i, plaintext))
```

2、得到26个结果。

![凯撒偏移 0 到 25 的结果，第 13 行高亮 security](/images/blog/blog-e6bd93b6e7ca.webp)

3、寻找有意义的单词，发现偏移量为13的结果为有意义的单词。可以通过翻译软件，快速找到有意义的单词。

![Google 翻译界面，左侧列表里的 security 被译成「保安」](/images/blog/blog-75efa61371e5.webp)

4、对密文进行偏移量为13的凯撒解密，得到flag。

![另一种偏移列表，第 0 行是 ComeChina](/images/blog/blog-94265e81b6ef.webp)

### flag：

```
PbzrPuvan
```

**结束** 