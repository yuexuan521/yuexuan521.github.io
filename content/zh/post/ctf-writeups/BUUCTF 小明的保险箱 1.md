---
title: "BUUCTF 小明的保险箱 1"
description: "BUUCTF 小明的保险箱 1 Writeup：我没有直接在Kali平台下直接分离文件，而是在Windows下，通过修改图片文件后缀名为.rar来实现。解压压缩包果然需要密码。"
date: 2024-11-01 11:37:26
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "笔记"
- "网络安全"
- "MISC"
- "隐写"
- "CTF"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)
- [Hello CTF](https://hello-ctf.com/HC_Start/)
- [NewStar CTF](https://ns.openctf.net/learn/)


![题目页「小明的保险箱 1」：四位纯数字密码](/images/blog/blog-cd96ff765a99.webp)

### 题目描述：

小明有一个保险箱，里面珍藏了小明的日记本，他记录了什么秘密呢？。。。告诉你，其实保险箱的密码四位纯数字密码。

### 密文：

下载附件，得到一张.jpg图片。

![3D 小人站在保险箱旁提公文包，是这道题的配图素材](/images/blog/blog-2a765f6da965.webp)

---

### 解题思路：

1、读完题目，感觉这是一道图片隐藏文件的题目，另外还需要用到压缩包密码破解的知识。先使用010 Editor查看图片，没有找到PK（zip文件的标志），反而被一个域名和一些HTML源代码扰乱方向，StegSolve上也没有什么帮助。转换方向，使用Kali的binwalk工具，看到图片中隐藏了一个rar压缩包，确定目标。
[Windows平台参考思路](https://blog.csdn.net/weixin_45728231/article/details/120988424) 

![binwalk 该 jpg：JPEG、TIFF，还有 RAR archive data（version 4.x）](/images/blog/blog-a571a96f902b.webp)

2、我没有直接在Kali平台下直接分离文件，而是在Windows下，通过修改图片文件后缀名为.rar来实现。解压压缩包果然需要密码。

![分离出的 4a81409d-…rar，大小 70 KB](/images/blog/blog-9600c70848dd.webp)

3、根据题目的提示，密码为四位纯数字。使用RARP工具暴力破解密码，选定合适的约束条件可以大幅减少破解所需要的时间。破解得到的密码为7869。

![RAR Password Unlocker：4 位、0-9，日志「恢复成功，密码是: 7869」](/images/blog/blog-040e7795ec3d.webp)

![弹窗「密码已恢复」，文件的密码是 7869](/images/blog/blog-21ac7ee436d2.webp)

3、使用密码来解压压缩包，得到2.txt文件，打开得到flag。

![2.txt 内容 flag{75a3d68bf071ee188c418ea6cf0bb043}](/images/blog/blog-044919d3797a.webp)

### flag：

```bash
flag{75a3d68bf071ee188c418ea6cf0bb043}
```