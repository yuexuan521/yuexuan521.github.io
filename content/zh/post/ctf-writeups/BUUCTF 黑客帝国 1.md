---
title: "BUUCTF 黑客帝国 1"
description: "BUUCTF 黑客帝国 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2024-10-08 22:58:48
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "网络安全"
- "CTF"
- "笔记"
- "BUUCTF"
- "MISC"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「黑客帝国 1」：Jack 上网时屏幕不受控、大量数据滚屏，留下一个神秘数据文件](/images/blog/blog-1a2163dec3b5.webp)

### 题目描述：

Jack很喜欢看黑客帝国电影，一天他正在上网时突然发现屏幕不受控制，出现了很多数据再滚屏，结束后留下了一份神秘的数据文件，难道这是另一个世界给Jack留下的信息？聪明的你能帮Jack破解这份数据的意义吗？ 注意：得到的 flag 请包上 flag{} 提交

### 密文：

下载附件，解压得到一个.txt文本，内容如下。
 ![记事本里是一整页没有空格的十六进制串](/images/blog/blog-76170c877eb5.webp)

---

### 解题思路：

1、查看.txt文本的内容，似乎全部是十六进制的数据，在010 Editor看一下。
在010Editor中，使用“文件”选项卡的“导入16进制文件”选项，导入刚才的txt文件。

![010 Editor 的「文件 → 导入十六进制」（红框）](/images/blog/blog-b93894cce50e.webp)

确认这是rar压缩包的文件头，保存文件为rar压缩包。

 ![导入后开头是 52 61 72 21 1A 07 00，Ascii 区显示 Rar!](/images/blog/blog-dca775a6a706.webp)

2、尝试解压得到的rar压缩包，需要密码。

 ![存成 rar 打开，提示输入密码](/images/blog/blog-c535709eb2e4.webp)

因为没有关于密码的提示，所以使用常用的4位纯数字进行破解。使用ARCHPR工具，选定参数，破解得到密码为3690。

 ![ARCHPR：总计口令 3,693、8s 995ms、口令 3690、十六进制 33 36 39 30](/images/blog/blog-fd377bd29c34.webp)

使用密码解压rar压缩包，得到.png文件，打开如下图。

 ![解出 729ec4d72da9599a308c64fe40156201.png，提示「似乎不支持此文件格式」](/images/blog/blog-c03f39df798a.webp)

3、使用010 Editor打开.png文件，弹出错误。观察到.png文件的文件头与文件尾不相符，可能被修改了文件头。（）

 ![010 Editor 报错：File is not a PNG image. Template stopped.](/images/blog/blog-012419e113a0.webp)

(PNG（png)文件头：89 50 4E 47　文件尾：AE 42 60 82）
(JPEG (jpg)文件头：FF D8 FF　　文件尾：FF D9　)

这是png文件头，但后面接的“JFIF”是jpg图片的文件头。

![开头是 89 50 4E 47 00 10 4A 46 49 46，PNG 头后面插了一段 JFIF](/images/blog/blog-2706498b0333.webp)

这是jpg文件尾

![尾部 2:A690h 处红框 FF D9，说明真正的结束符在这里](/images/blog/blog-c49c25e9847e.webp)

将文件头修改为jpg的文件头，保存文件。

 ![把 FF D9 改成 FF D8，开头就成了 FF D8 4E 47 00 10 4A 46 49 46](/images/blog/blog-59062c80b8a8.webp)

4、打开修改过的jpg图片，得到flag。

 ![图片正常了：路飞比大拇指，顶部写着 flag{57cd4cfd4e07505b98048ca106132125}](/images/blog/blog-e394bcc751db.webp)

### flag:

```bash
flag{57cd4cfd4e07505b98048ca106132125}
```