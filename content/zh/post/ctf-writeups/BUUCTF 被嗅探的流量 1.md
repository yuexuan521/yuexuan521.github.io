---
title: "BUUCTF 被嗅探的流量 1"
description: "BUUCTF 被嗅探的流量 1 Writeup：双击.pcapng文件，在Wireshark中打开，开始分析流量。我首先大致浏览了一下流量，发现HTTP协议的流量有上传文件的痕迹。（upload上传）。"
date: 2024-10-31 22:49:00
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "笔记"
- "网络安全"
- "BUUCTF"
- "CTF"
- "MISC"
- "Wireshark"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「被嗅探的流量 1」：分析抓到的到底是什么文件](/images/blog/blog-e2903666e6f5.webp)

### 题目描述：

某黑客潜入到某公司内网通过嗅探抓取了一段文件传输的数据，该数据也被该公司截获，你能帮该公司分析他抓取的到底是什么文件的数据吗？

### 密文：

下载附件，解压得到一个.pcapng文件。

![被嗅探的流量.pcapng，207 KB，显示为 Wireshark capture](/images/blog/blog-2c72017f1f75.webp)

### 解题思路：

1、双击.pcapng文件，在Wireshark中打开，开始分析流量。我首先大致浏览了一下流量，发现HTTP协议的流量有上传文件的痕迹。（upload上传）

![过滤 http，No.54 是 POST /upload.php，响应 864 HTTP/1.1 200 OK](/images/blog/blog-245d9a6ed0a6.webp)

2、通过在顶部过滤器输入“http”语句，将HTTP流量过滤出来。（也可以使用“http.request.method==POST”语句实现更精确的过滤）

![过滤 http 后的完整列表，含 GET/POST /upload.php 与一条 JPEG JFIF image](/images/blog/blog-fde902b41ccc.webp)

3、我是将每一条上传的流量都追踪HTTP流，最后找到有flag的报文。其实，可以查看流量的提示信息更快的定位目标流量。

![同一列表，Info 列被红框整体圈出](/images/blog/blog-bcaef055c67b.webp)

4、在这条流量的提示信息中，我们看到包含JPEG图像，追踪这条流量的HTTP流，看到很多的数据，在数据的最下面找到flag。

![放大那一条：233 POST /upload.php (JPEG JFIF image)](/images/blog/blog-b991b84aafac.webp)

![跟踪流，正文里能看到 flag{da73d88936010da1eeeb36e945ec4b97}](/images/blog/blog-9c6374622b80.webp)

### flag：

```bash
flag{da73d88936010da1eeeb36e945ec4b97}
```