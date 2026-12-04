---
title: "BUUCTF [HBNIS2018]低个头 1"
description: "BUUCTF [HBNIS2018]低个头 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-08-28 22:57:43
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "CTF"
- "网络安全"
- "笔记"
- "BUUCTF"
- "MISC"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「［HBNIS2018］低个头 1」，附 GitHub 来源与 attachment.txt](/images/blog/blog-5c08453741c5.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。来源： [
https://github.com/hebtuerror404/CTF_competition_warehouse_2018](https://github.com/hebtuerror404/CTF_competition_warehouse_2018) 

### 密文：

下载附件，得到一个.txt文件。
 ![题目文字：密文 EWAZX RTY TGB IJN IO KL，要求提交大写明文](/images/blog/blog-c20b284e8ec5.webp)

---

### 解题思路：

1、低头看一下键盘，将描述中提到的字母连接起来，如下图，就得到了flag。

```bash
题目：低个头

描述：EWAZX RTY TGB IJN IO KL 请破解该密文 f

lag格式：XXX 明文

提交：直接提交明文（大写）
```

![键盘示意图，红线沿 QWERTY 与 ZXCV 行连出字母位置，提示看键盘下一行](/images/blog/blog-9ef2e426c40d.webp)

### flag：

```bash
flag{CTF}
```