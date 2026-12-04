---
title: "BUUCTF [HBNIS2018]excel破解 1"
description: "BUUCTF [HBNIS2018]excel破解 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-08-22 20:35:18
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


 ![题目页「［HBNIS2018］excel破解 1」，附 GitHub 来源与 attachment.xls](/images/blog/blog-d82f70f7eda4.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。来源： [
https://github.com/hebtuerror404/CTF_competition_warehouse_2018](https://github.com/hebtuerror404/CTF_competition_warehouse_2018) 

### 密文：

下载附件，得到一个attachment.xls文件。
 ![attachment.xls 文件图标](/images/blog/blog-7396359a17cd.webp)

---

### 解题思路：

1、双击.xls文件，提示需要密码。

 ![Excel 打开时弹窗提示「attachment.xls 有密码保护」](/images/blog/blog-33d68f2cd072.webp)

2、使用010Editor查看该文件，查找文本“flag”，一条一条地看下来，找到flag。

 ![010 Editor 十六进制视图，右侧可见 flag is here CTF{office_easy_cracked}](/images/blog/blog-8102e4daed00.webp)

第一次做的时候没有仔细看，结果没找到flag，后面看别人的题解才发现自己错过了flag。

### flag：

```bash
flag{office_easy_cracked}
```