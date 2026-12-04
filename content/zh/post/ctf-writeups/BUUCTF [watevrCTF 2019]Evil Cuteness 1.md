---
title: "BUUCTF [watevrCTF 2019]Evil Cuteness 1"
description: "BUUCTF [watevrCTF 2019]Evil Cuteness 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2025-06-16 08:30:00
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "BUUCTF"
- "CTF"
- "MISC"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「［watevrCTF 2019］Evil Cuteness 1」，附件 attachment.jpg](/images/blog/blog-14044078bac9.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。

### 密文：

保存附件，得到attachment.jpg

 ![一张虎斑小猫的照片](/images/blog/blog-47437907a0ea.webp)

---

### 解题思路：

1、习惯先在010Editor看一下，然后就发现“ `PK` ”头，隐藏ZIP压缩包。

 ![十六进制视图，高亮 FF D9 之后紧跟 50 4B 03 04](/images/blog/blog-168bddb33ea2.webp)

另存为ZIP压缩包，解压得到abc文件

 ![分离出一个名为 abc 的文件，大小 1 KB](/images/blog/blog-9af853368eb9.webp)

打开它，得到flag。

```python
watevr{7h475_4c7u4lly_r34lly_cu73_7h0u6h}
```

 ![记事本打开 abc：watevr{7h475_4c7u4lly_r34lly_cu73_7h0u6h}](/images/blog/blog-792a51353e07.webp)

 ![010 Editor 里同样是这行 flag，整行被选中](/images/blog/blog-c0ac70ce858f.webp)

### flag：

```bash
flag{7h475_4c7u4lly_r34lly_cu73_7h0u6h}
```