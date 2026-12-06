---
title: "BUUCTF 来首歌吧 1"
description: "BUUCTF 来首歌吧 1 Writeup：得到一个音频文件，放到Audacity看看。看到有两条音轨，放大上面的那条音轨，看到这一串音频，有很多分组，分组内由粗的音块和细的音块组成，类似莫尔斯电码的“-”和“.”。"
date: 2024-10-23 22:56:49
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "MISC"
- "音频隐写"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


![题目页「来首歌吧 1」，附件 a29f98b8-e5…](/images/blog/blog-2909207f2166.webp)

### 题目描述：

注意：得到的 flag 请包上 flag{} 提交

### 密文：

下载附件，解压得到一个.wav音频文件。

![stego100.wav，显示为 WAV 文件](/images/blog/blog-e3df9d146b11.webp)

---

### 解题思路：

1、得到一个音频文件，放到Audacity看看。看到有两条音轨，放大上面的那条音轨，看到这一串音频，有很多分组，分组内由粗的音块和细的音块组成，类似莫尔斯电码的“-”和“.”。

![Audacity 打开 stego100.wav，1:15 之后上方声道出现一段方波状信号](/images/blog/blog-aee4f7703e5b.webp)

![放大到 1:23–1:38，能看出规律的通断块](/images/blog/blog-0109d73725c5.webp)

2、举例如下图。按照这样的对应将音轨上的分组全部转译为莫尔斯电码，转换为“… -… -.-. ----. …— … -… …- ----. -.-. -… ----- .---- —… —… …-. … …— . -… .---- --… -… --… ----- ----. …— ----. .---- ----. .---- -.-. ”。

![再放大，红框圈出短点与长划的宽度差异](/images/blog/blog-697e2d0b657e.webp)

```bash
第一个红框代表“-.”，第二个红框代表“ ”（空格）。
..... -... -.-. ----. ..--- ..... -.... ....- ----. -.-. -... ----- .---- ---.. ---.. ..-. ..... ..--- . -.... .---- --... -.. --... ----- ----. ..--- ----. .---- ----. .---- -.-. 
```

3、使用在线网站，将莫尔斯电码转换为明文字符，得到flag值。
[在线网站](https://rumkin.com/tools/cipher/morse-code/) 

![摩尔斯在线解码（Decrypt 模式），解出 5BC925649CB0188F52E617D70929191C](/images/blog/blog-7b02f23c428d.webp)

### flag：

```bash
flag{5BC925649CB0188F52E617D70929191C}
```