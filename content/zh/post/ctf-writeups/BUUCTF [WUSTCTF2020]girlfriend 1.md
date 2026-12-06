---
title: "BUUCTF [WUSTCTF2020]girlfriend 1"
description: "BUUCTF [WUSTCTF2020]girlfriend 1 Writeup：尝试听girlfriend.wav音频文件，刚开始没有听出是手机键盘拨号声。后面看题解，得知是DTMF拨号音识别。"
date: 2024-11-18 12:58:09
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "音频隐写"
- "CTF"
- "MISC"
- "BUUCTF"
- "Web安全"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)
- [BUUCTF：［WUSTCTF2020］girlfriend](https://blog.csdn.net/mochu7777777/article/details/105412940)


 ![题目页「［WUSTCTF2020］girlfriend 1」，附件 attachment.zip](/images/blog/blog-98284f0bebfb.webp)

### 题目描述：

得到的 flag 请包上 flag{} 提交。
感谢 Iven Huang 师傅供题。
比赛平台：https://ctfgame.w-ais.cn/

### 密文：

下载附件，得到attachment .zip压缩包，解压后得到girlfriend.zip压缩包。最后材料是girlfriend.wav和题目描述.txt。

题目描述.txt内容如下：
 ![题干：I want a girl friend !!! 将结果用 wctf2020{} 再提交](/images/blog/blog-524b92c37af2.webp)

---

### 解题思路：

1、尝试听girlfriend.wav音频文件，刚开始没有听出是手机键盘拨号声。后面看题解，得知是DTMF拨号音识别。
**Audacity显示** 
 ![一段蓝色波形条，就是 DTMF 拨号音的波形](/images/blog/blog-6473cd6e33d4.webp)

使用dtmf2num程序识别拨号内容
[dtmf2num下载地址](https://link.csdn.net/?from_id=105412940&target=http://aluigi.altervista.org/mytoolz/dtmf2num.zip) 

```shell
dtmf2num.exe ..\资料\girlfriend.wav
dtmf2num.exe 音频文件位置
```

 ![dtmf2num 解析 girlfriend.wav，输出 DTMF numbers: 999*666*88*2*777*33*6…](/images/blog/blog-1cedbf0aa671.webp)

得到如下的按键顺序、次数

```bash
999*666*88*2*777*33*6*999*4*4444*777*555*333*777*444*33*66*3*7777
```

2、对应手机上九宫格输入，得到最后的字符串为 `YOUAREMYGIRLFRIENDS` 

 ![手机九宫格键盘，红框圈出 1–9 键与各自对应的字母](/images/blog/blog-2956c9a45569.webp)

```bash
YOUAREMYGIRLFRIENDS

999     --->   y
666     --->   o
88      --->   u
2       --->   a
777     --->   r
33      --->   e
6       --->   m
999     --->   y
4       --->   g
4444    --->   i
777     --->   r
555     --->   l
333     --->   f
777     --->   r
444     --->   i
33      --->   e
66      --->   n
3       --->   d
7777    --->   s

youaremygirlfriends
```

### flag：

大写提交不成功，切换小写

```bash
flag{youaremygirlfriends}
```