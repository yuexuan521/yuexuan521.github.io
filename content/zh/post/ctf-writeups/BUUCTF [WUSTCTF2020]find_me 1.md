---
title: "BUUCTF [WUSTCTF2020]find_me 1"
description: "BUUCTF [WUSTCTF2020]find_me 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-10-11 20:27:15
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "MISC"
- "网络安全"
- "笔记"
- "CTF"
- "BUUCTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「［WUSTCTF2020］find_me 1」，附件 attachment.jpg](/images/blog/blog-f3732a506957.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。
感谢 Iven Huang 师傅供题。
比赛平台： [https://ctfgame.w-ais.cn/](https://ctfgame.w-ais.cn/) 

### 密文：

下载附件，得到一个.jpg图片。

![圆形蓝色徽标，写着「西安科技大学信息安全协会 Information Security Association」](/images/blog/blog-78e639dcc439.webp)

---

### 解题思路：

1、得到一张图片，先查看它的属性。

 ![文件属性 → 详细信息，备注栏是一串盲文点阵，作者 52HeRtz](/images/blog/blog-4ece0604baa8.webp)

```bash
⡇⡓⡄⡖⠂⠀⠂⠀⡋⡉⠔⠀⠔⡅⡯⡖⠔⠁⠔⡞⠔⡔⠔⡯⡽⠔⡕⠔⡕⠔⡕⠔⡕⠔⡕⡍=
```

2、在备注发现一串字符，似乎是盲文，使用在线网站进行解密，得到flag。
[盲文加解密在线网站](https://www.qqxiuzi.cn/bianma/wenbenjiami.php?s=mangwen) 

 ![文本转盲文工具解码，得到 wctf2020{y$0$u_f$1$n$d$_M$e$e$e$e$e}](/images/blog/blog-8706ce924ac8.webp)

### flag：

```bash
flag{y$0$u_f$1$n$d$_M$e$e$e$e$e}
```