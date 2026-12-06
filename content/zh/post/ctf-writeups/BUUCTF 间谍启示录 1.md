---
title: "BUUCTF 间谍启示录 1"
description: "BUUCTF 间谍启示录 1 Writeup：用Bandzip打开.iso文件，看到内部有很多文件。（010Editor也可以看到）。"
date: 2024-10-05 20:39:36
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "MISC"
- "网络安全"
- "CTF"
- "笔记"
- "BUUCTF"
- "ZIP"
---

![文章头图：蓝发少女插画，手写「刷题嘛~？」「一起听~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![题目页「间谍启示录 1」：从残破 U 盘的镜像里找出秘密](/images/blog/blog-adf0806a94fa.webp)

### 题目描述：

在城际公路的小道上，罪犯G正在被警方追赶。警官X眼看他正要逃脱，于是不得已开枪击中了罪犯G。罪犯G情急之下将一个物体抛到了前方湍急的河流中，便头一歪突然倒地。警官X接近一看，目标服毒身亡。数分钟后，警方找到了罪犯遗失物体，是一个U盘，可惜警方只来得及复制镜像，U盘便报废了。警方现在拜托你在这个镜像中找到罪犯似乎想隐藏的秘密。 注意：得到的 flag 请包上 flag{} 提交

### 密文：

下载附件，得到一个.iso文件。
 ![38f7b8b3-de57-4f93-a23e-f17ecf97835c.iso](/images/blog/blog-16219afa556a.webp)

---

### 解题思路：

1、用Bandzip打开.iso文件，看到内部有很多文件。（010Editor也可以看到）

 ![Bandizip 打开 iso，「间谍的秘籍」下有 autorun.inf、systemzx.exe、XXX无马.rar（20 字节）、某国军事力量部署.doc、某组织特工名单.xls 等](/images/blog/blog-019ad6513880.webp)

使用foremost分离文件，在output目录中找到四个文件。（可以直接解压.iso文件，会得到很多文件）

 ![foremost 之后 tree ./output：exe/00000112.exe、ole/00000680.ole、rar/00000517.rar、xls/00000708.xls](/images/blog/blog-19b8a78187b4.webp)

而在rar压缩包中，我们找到flag.exe文件。（解压systemzx.exe文件也可以得到flag.exe文件，使用WinRAR）

 ![WinRAR 打开 00000517.rar，右侧 SelfExtract 脚本写着 Path=D:\机密文件、Setup=文件已被销毁.exe、License=获取机密](/images/blog/blog-d9df0d848af2.webp)

2、解压压缩包，运行flag.exe，得到机密文件.txt文件，打开得到flag。（注意：获得的机密文件.txt，是隐藏文件，需要开启查看隐藏项目选项）

 ![解压出 flag.exe、文件已被销毁.exe、文件已被销毁.ico 与 机密文件.txt](/images/blog/blog-49b76aa193d9.webp)

 ![机密文件.txt 内容 Flag{379:7b758:g7dfe7f19:9464f:4g9231}](/images/blog/blog-7b0946124252.webp)

---

开启查看隐藏项目选项

 ![资源管理器「查看」菜单，勾选「隐藏的项目」](/images/blog/blog-1385a35386fb.webp)

### flag：

```bash
flag{379:7b758:g7dfe7f19:9464f:4g9231}
```