---
title: "BUUCTF wireshark 1"
description: "BUUCTF wireshark 1 Writeup：分析题目，需要找到管理员登陆网站的流量，并从中找到登录密码。使用“http.request.method==POST”语句过滤流量包，得到一条登录流量。"
date: 2024-08-31 22:42:44
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "1024程序员节"
- "笔记"
- "密码学"
- "网络安全"
- "BUUCTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「wireshark 1」，要求从抓到的流量包里找出管理员密码](/images/blog/blog-0df7a56cb94d.webp)

### 题目描述：

黑客通过wireshark抓到管理员登陆网站的一段流量包（管理员的密码即是答案)

### 密文：

下载附件，解压后得到一个.pcap文件。

![dianli_jbctf_MISC_T10075_20150707_wires… 文件，Wireshark capture，63 KB](/images/blog/blog-61cb73634c58.webp)

### 解题思路：

1、双击文件，在wireshark打开。

![Wireshark 包列表经 HTTP 过滤，可见 POST /user.php?action=login&do=login 等请求](/images/blog/blog-ea275c8cb6b5.webp)

2、分析题目，需要找到管理员登陆网站的流量，并从中找到登录密码。使用“http.request.method==POST”语句过滤流量包，得到一条登录流量。

![过滤 http.request.method==POST 后只剩 No.20 这一条 POST](/images/blog/blog-5ec653b6ce7a.webp)

3、分析这条流量，在数据包详细信息中找到登陆密码“password”，得到flag。

![展开 HTML Form URL Encoded：email=flag、password=ffb7567a1d4f4abdffdb54e022f8facd、captcha=BYUG](/images/blog/blog-6887e44b911a.webp)

### flag：

```bash
flag{ffb7567a1d4f4abdffdb54e022f8facd}
```