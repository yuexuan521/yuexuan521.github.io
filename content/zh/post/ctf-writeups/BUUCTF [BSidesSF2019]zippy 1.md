---
title: "BUUCTF [BSidesSF2019]zippy 1"
description: "BUUCTF [BSidesSF2019]zippy 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2025-10-20 08:00:00
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "CTF"
- "MISC"
- "流量分析"
- "ZIP"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「［BSidesSF2019］zippy 1」，附件 attachment.p…](/images/blog/blog-818a34aff393.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。

### 密文：

下载附件，得到attachment.pcapng文件

 ![attachment.pcapng，大小 4 KB，显示为 Wireshark capture](/images/blog/blog-40fbaf0b2eba.webp)

---

### 解题思路：

1、打开attachment.pcapng文件，流量很少，简单浏览发现执行了两条命令。

```bash
nc -l -p 4445 > flag.zip
使用 netcat 工具监听端口 4445 并将接收到的数据重定向到 flag.zip 文件。
unzip -P supercomplexpassword flag.zip
使用 unzip 工具来解压 flag.zip 文件。-P 选项后面跟的是解压密码 supercomplexpassword。
```

 ![跟踪 TCP 流，可见 nc -lp 4445 > flag.zip 与 unzip -P supercomplexpassword flag.zip，inflating: flag.txt](/images/blog/blog-59b41d774088.webp)

其中，保存下来的flag.zip文件是解题的关键，解压密码 `supercomplexpassword` 也有用。

2、在Kali中，使用foremost工具分离流量包中的flag.zip文件

 ![kali 里跑 foremost attachment.pcapng，输出 |foundat=flag.txtUT](/images/blog/blog-abf3f2103af2.webp)

 ![cd output/zip 后 ls，得到 00000002.zip](/images/blog/blog-4785bb81321d.webp)

使用解压密码 `supercomplexpassword` 解压flag.zip文件，得到flag.txt文件，得到flag

 ![记事本打开 flag.txt，内容是 CTF{this flag is your flag}](/images/blog/blog-d692f94fde92.webp)

### flag：

```bash
CTF{this_flag_is_your_flag}
flag{this_flag_is_your_flag}
```