---
title: "BUUCTF 神秘龙卷风 1"
description: "BUUCTF 神秘龙卷风 1 Writeup：解压压缩包需要密码，根据题目得知密码为四位纯数字，在RARP中打开压缩包，选择字符范围和密码长度，点击开始破解。"
date: 2024-01-25 16:40:33
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "笔记"
- "网络安全"
- "MISC"
- "ZIP"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「神秘龙卷风 1」：科学家用四位数字命名，解密后是一串外星人代码](/images/blog/blog-e3321c8fb48d.webp)

### 题目描述：

神秘龙卷风转转转，科学家用四位数字为它命名，但是发现解密后居然是一串外星人代码！！好可怕！

### 密文：

下载附件，解压得到一个.rar压缩包。

![神秘龙卷风.rar，显示为 RAR 压缩文件](/images/blog/blog-dbe6a4fd6e41.webp)

---

### 解题思路：

1、解压压缩包需要密码，根据题目得知密码为四位纯数字，在RARP中打开压缩包，选择字符范围和密码长度，点击开始破解。

![RAR Password Unlocker 3.2：密码长度 4–4、字符集只勾 0-9，日志显示「恢复成功，密码是：5463」](/images/blog/blog-ce92f353ae65.webp)

得到压缩包密码为5463。

![弹窗「密码已恢复」，文件的密码是 5463](/images/blog/blog-85a4edf1912c.webp)

2、解压压缩包，得到神秘龙卷风.txt文件。打开后，显示内容如下：

![Brainfuck 代码排版成一只龙卷风的形状，整屏都是 +/-/./> 符号](/images/blog/blog-ffed4e23fa9a.webp)

内容由“+”、“.”、“>”三种符号组成，我刚开始认为这是一种密文，经过搜索，确认这是一种名为“Brainfuck”的计算机语言。
[Brainfuck](https://baike.baidu.com/item/Brainfuck) 

3、结合题目提示的“代码”，我找到一个brainfuck 在线工具可以运行brainfuck代码。将记事本中的代码复制到在线工具中，运行得到flag。
[Brainfuck 在线工具](https://www.w3cschool.cn/tryrun/runcode?lang=brainfuck) 

![brainfuck 在线工具执行，得到 flag{e4bbef8bdf9743f8f5b727a9f6332a8}](/images/blog/blog-627f890818c5.webp)

### flag：

```bash
flag{e4bbef8bdf9743f8bf5b727a9f6332a8}
```