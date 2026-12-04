---
title: "BUUCTF [UTCTF2020]File Carving 1"
description: "BUUCTF [UTCTF2020]File Carving 1 Writeup，围绕逆向分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2025-06-24 08:30:00
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "BUUCTF"
- "CTF"
- "MISC"
- "逆向"
- "隐写"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)
- [BUUCTF：［UTCTF2020］File Carving](https://blog.csdn.net/mochu7777777/article/details/109855105)
- [BUUCTF之misc ［UTCTF2020］File Carving](https://blog.csdn.net/m0_62107966/article/details/126806622)


 ![题目页「［UTCTF2020］File Carving 1」，附件 attachment.p…](/images/blog/blog-45c4ab4389f3.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。

### 密文：

保存附件，一张attachment.png图片

 ![格里菲斯天文台的昼景照片](/images/blog/blog-baa1b404b4f4.webp)

---

### 解题思路：

1、根据题目，似乎和文件有关，先在010Editor看一下，然后发现ZIP压缩包。

 ![十六进制 1:F300h，红框 50 4B 03 04，右侧可见 hidden_binaryUT](/images/blog/blog-03fd34f4bf25.webp)

另存为zip文件，解压得到hidden_binary文件。

 ![分离出的 hidden_binary 文件，大小 17 KB](/images/blog/blog-5b5bed39bba4.webp)

2、用kali中的file命令确定hidden_binary的文件格式为ELF文件，在kali中执行得到flag： `utflag{2fbe9adc2ad89c71da48cabe90a121c0}` 。

> `hidden_binary` 是一个 ELF（Executable and Linkable Format）格式的 64 位可执行文件。ELF 是 Linux 和 Unix 系统中常用的可执行文件格式。

```python
file hidden_binary 
./hidden_binary  
```

 ![kali 里 file hidden_binary：ELF 64-bit LSB pie executable, x86-64, dynamically linked](/images/blog/blog-b58cf7117a3f.webp)

 ![直接运行 ./hidden_binary，输出 Ah, you found me! 与 utflag{2fbe9adc2ad89c71da48cabe90a121c0}](/images/blog/blog-040003a37f97.webp)

另一种方法：使用 `strings` 命令来查看文件中包含的所有可打印字符串。

```shell
strings hidden_binary | grep "flag"
strings hidden_binary 
```

```python
utflag{2H
fbe9adc2H
ad89c71dH
a48cabe9H
0a121c0}H
```

 ![strings hidden_binary | grep "flag" 命中 utflag{2H…，全量 strings 里能看到它被拆成多行](/images/blog/blog-57b01344d3db.webp)

另一种方法：直接在010 Editor中搜索flag，找到后再进行处理。
 ![十六进制 1180h 处给出完整 utflag{2fbe9adc2ad89c71da48cabe90a121c0}](/images/blog/blog-d56a2ae38e72.webp)

### flag：

```bash
flag{2fbe9adc2ad89c71da48cabe90a121c0}
```