---
title: "BUUCTF 被偷走的文件 1"
description: "BUUCTF 被偷走的文件 1 Writeup：一黑客入侵了某公司盗取了重要的机密文件，还好管理员记录了文件被盗走时的流量，请分析该流量，分析出该黑客盗走了什么文件。"
date: 2024-10-19 11:10:08
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "MISC"
- "BUUCTF"
- "Wireshark"
---

![题图同样是那位蓝发女孩](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)

 ![题目页「被偷走的文件 1」：黑客入侵盗取机密文件，需分析盗走了什么](/images/blog/blog-4e7decb85c92.webp)

### 题目描述：

一黑客入侵了某公司盗取了重要的机密文件，还好管理员记录了文件被盗走时的流量，请分析该流量，分析出该黑客盗走了什么文件。

### 密文：

下载附件，解压得到一个被偷走的文件.pcapng文件。
 ![被偷走的文件.pcapng，2015/8/3，34 KB](/images/blog/blog-8d9bb2a5c949.webp)

---

### 解题思路：

双击文件，打开wireshark。翻阅流量时找到ftp的流量，将ftp流量过滤下来。
 ![过滤 ftp：PASV、227 Entering Passive Mode、RETR flag.rar、226 Transfer complete](/images/blog/blog-29057bbf50ef.webp)

追踪ftp流量，发现流量中有flag.rar压缩包。
 ![追踪 TCP 流 eq 3，同样能看到 RETR flag.rar](/images/blog/blog-c612b4814d68.webp)

从这里开始有二种解题的方法：

**第一种方法：** 使用Kali中的foremost工具，将rar压缩包从pcapng文件中提取出来。（wireshark 截取的流量中，会截取文件传输对应的流量，也就是说，这个流量包将包括 flag.rar压缩包）
 ![foremost 这个 pcapng，tree ./output 得到 audit.txt 与 rar/00000011.rar](/images/blog/blog-3ea7f927c79c.webp)

**第二种方法：** ftp协议有个ftp-data是ftp的数据通道，过滤出ftp-data的流量。
 ![过滤 ftp-data，第 55 号包是 FTP Data: 164 bytes (RETR flag.rar)](/images/blog/blog-2ab84db5feae.webp)

追踪TCP流，将数据类型选择原始数据，另存为rar压缩包。
 ![追踪 tcp.stream eq 4，整段十六进制以 52 61 72 21 1A 07 00 开头，可另存为](/images/blog/blog-3d454949983b.webp)

得到压缩包后，尝试解压压缩包，但是需要密码。
 ![解压 00000011.rar 时提示输入密码](/images/blog/blog-d8097cdc3ccc.webp)

因为没有关于密码的提示，所以使用常用的4位纯数字进行破解。使用ARCHPR工具，选定参数，破解得到密码为5790。
 ![Advanced Archive Password Recovery 统计：总计口令 5,793、14s 502ms](/images/blog/blog-66cdc19b3c74.webp)

用密码解压rar压缩包，得到flag.txt文件，打开得到flag。
 ![记事本里 flag{6fe99a5d03fb01f833ec3caa80358fa3}](/images/blog/blog-a2868723b76e.webp)

### flag：

```bash
flag{6fe99a5d03fb01f833ec3caa80358fa3}
```