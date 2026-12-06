---
title: "BUUCTF 二维码 1（求求了！别让我再拼二维码啦！！！(╯°□°）╯︵ ┻━┻）"
description: "BUUCTF 二维码 1（求求了！别让我再拼二维码啦！！！(╯°□°）╯︵ ┻━┻） Writeup：保存附件，得到860c6e1a-a433-4a70-bfd0-5a318e758705.jpg。"
date: 2025-03-25 08:30:00
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "BUUCTF"
- "CTF"
- "MISC"
- "隐写"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)
- [CTF-Misc-二维码（二）撕破的二维码](https://blog.csdn.net/qq_45163122/article/details/106124042)


 ![题目页「二维码 1」，说明二维码被撕碎，附件 860c6e1a-a4…](/images/blog/blog-d6facd0461c5.webp)

### 题目描述：

一不小心把存放flag的二维码给撕破了，各位大侠帮忙想想办法吧 注意：得到的 flag 请包上 flag{} 提交

### 密文：

保存附件，得到860c6e1a-a433-4a70-bfd0-5a318e758705.jpg

 ![桌上摆着 9 块撕碎的二维码碎片，按 3×3 排布](/images/blog/blog-f580eab511a4.webp)

---

### 解题思路：

1、所见即所得，开始拼二维码吧。

首先，将所有二维码碎片截取出来。

 ![拼图界面里把九块碎片拖成 3×3](/images/blog/blog-274b2af80da3.webp)

最后，用PS拼在一起。（糟糕的手艺活）

 ![九块碎片拼合后恢复成完整二维码](/images/blog/blog-c03e9dff0a7f.webp)

2、得到二维码后，用QR_Research一直扫不出来，转用手机夸克扫出来，flag: `flag{7bf116c8ec2545708781fd4a0dda44e5}` 

 ![搜索结果页，红框圈出 flag{7bf116c8ec2545708781fd4a0dda44e5}](/images/blog/blog-08d23839b6f7.webp)

发现我拼的二维码，用什么在线网站都扫不出来，真是我拼的差吗？(╯°□°）╯︵ ┻━┻）

### flag：

```bash
flag{7bf116c8ec2545708781fd4a0dda44e5}
```