---
title: "BUUCTF [GKCTF 2021]excel 骚操作 1"
description: "BUUCTF [GKCTF 2021]excel 骚操作 1 Writeup，围绕数据处理与隐写分析整理题目分析、关键步骤、工具使用与 flag 获取过程，便于复盘。"
date: 2025-06-23 08:30:00
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "Office"
- "网络安全"
- "BUUCTF"
- "CTF"
- "MISC"
---

![题图：蓝发动漫女孩，配字「刷题嘛~？」「一起吖~」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)
- [2021GKCTF Misc excel骚操作–详解](https://blog.csdn.net/qq_43871179/article/details/118310357)
- [中国编码APP下载](http://appserver.gs1cn.org/ancc2020h/)


 ![题目页「［GKCTF 2021］excel 骚操作 1」：你真的了解 excel 吗，附件 flag.xlsx](/images/blog/blog-7c5bf97ccb8c.webp)

### 题目描述：

你真的了解excel吗（flag由flag头包裹

### 密文：

下载附件，得到flag.xlsx文件

 ![flag.xlsx，13 KB，显示为 Microsoft Excel 工作表](/images/blog/blog-5d4da45c1bbf.webp)

---

### 解题思路：

1、打开文件，hint： `我看见flag了，你呢？` 

 ![Excel 打开，A1 单元格里写着「我看见flag了，你呢？」](/images/blog/blog-787bc90b2b89.webp)

随便点击几个地方，发现有的单元格有数字 `1` ，而且不是均匀分布的。

 ![选中 E6，编辑栏显示 1，可单元格本身是空白](/images/blog/blog-4ad4d08897da.webp)

在这里，可以全选单元格，设置单元格格式中的数字类型为 `G/通用格式` ，就可以直观看到所有含数字 `1` 的单元格。

 ![设置单元格格式 → 数字 → 自定义，红框标出「自定义」与类型框里的 G/通用格式](/images/blog/blog-e3160a3d7f4c.webp)

 ![视图缩到 10%，满屏的 1 拼成一张二维码](/images/blog/blog-fb282dd027f8.webp)

再通过单元格 `条件格式` ，将单元格中所有数字等于 `1` 的单元格标黑，看它的图案。

 ![条件格式 → 突出显示单元格规则 → 等于(E)...](/images/blog/blog-0b26836305fc.webp)

 ![「等于」对话框里填 1，格式选「自定义格式...」](/images/blog/blog-fe5ce7677fc0.webp)

最后调整单元格行高为27，可以发现这是个“码”。

 ![设好之后 1 变成黑块，二维码清晰浮现](/images/blog/blog-9caefccec094.webp)

2、这其实是一个叫 **汉信码** 的二维码，需要使用中国编码网的中国编码APP，扫码得到flag。

下载地址： [http://appserver.gs1cn.org/ancc2020h/](http://appserver.gs1cn.org/ancc2020h/) 

 ![手机扫码结果：smsto:1351100000:flag{9ee0cb62-f443-4a72-e9a3-43c0b910757e}，码制 HANXIN](/images/blog/blog-c6710269db0b.webp)

要想实现文中的隐藏效果，可以采取以下步骤：
1、单元格输入数字
2、单元格格式，数字选择自定义
3、类型中输入；；；

### flag：

```bash
flag{9ee0cb62-f443-4a72-e9a3-43c0b910757e}
```