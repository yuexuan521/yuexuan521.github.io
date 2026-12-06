---
title: "BUUCTF 被劫持的神秘礼物 1"
description: "BUUCTF 被劫持的神秘礼物 1 Writeup：某天小明收到了一件很特别的礼物，有奇怪的后缀，奇怪的名字和格式。小明找到了知心姐姐度娘，度娘好像知道这是啥，但是度娘也不知道里面是啥。。。你帮帮小明？找到帐号密码，串在一起，用32位小写MD5哈希一下得到的就是答案。"
date: 2024-10-20 22:49:54
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "MISC"
- "笔记"
- "Wireshark"
- "流量分析"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「被劫持的神秘礼物 1」：找出账号密码串起来做 32 位小写 MD5，附网盘链接与提取码 31vk](/images/blog/blog-6f525dc98ca4.webp)

### 题目描述：

某天小明收到了一件很特别的礼物，有奇怪的后缀，奇怪的名字和格式。小明找到了知心姐姐度娘，度娘好像知道这是啥，但是度娘也不知道里面是啥。。。你帮帮小明？找到帐号密码，串在一起，用32位小写MD5哈希一下得到的就是答案。 链接: [https://pan.baidu.com/s/1pwVVpA5_WWY8Og6dhCcWRw](https://pan.baidu.com/s/1pwVVpA5_WWY8Og6dhCcWRw) 提取码: 31vk

### 密文：

下载附件，得到一个名为gift.pcapng的wireshark流量包。

![gift.pcapng，30.4 KB，显示为 Wireshark capture](/images/blog/blog-934fd851cc1d.webp)

---

### 解题思路：

1、双击gift.pcapng文件，进入Wireshark中。

![Wireshark 包列表，可见 POST /index.php?r=member/index/login HTTP/1.1](/images/blog/blog-8a60cd444173.webp)

题目要求找到帐号密码，我们先将HTTP流量过滤出来看一下。
 ![过滤 http 后共 5 条请求，登录 POST 之后紧跟 302 Found](/images/blog/blog-d35631d1a114.webp)

看到一个POST方法和两个GET方法，直奔POST方法的那条流量，追踪它的HTTP流，找到账号和密码。

![请求详情里红框标出 name=admin&word=adminb&cookie…&checkcode=5129](/images/blog/blog-ec9fe2b5e9d8.webp)

```bash
name=admina&word=adminb
```

2、将帐号密码串在一起，使用在线网站对字符串进行32位小写MD5哈希加密，得到flag值。
[MD5加密解密工具](https://www.sojson.com/md5/) 
 ![MD5 工具：adminaadminb → 1d240aafe21a86afc11f38a45b541a49](/images/blog/blog-20b64b4edd53.webp)

### flag：

```bash
flag{1d240aafe21a86afc11f38a45b541a49}
```