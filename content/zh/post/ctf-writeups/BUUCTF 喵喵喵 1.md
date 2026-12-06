---
title: "BUUCTF 喵喵喵 1"
description: "BUUCTF 喵喵喵 1 Writeup：文件无法查看，使用010Editor打开flag.png文件，可以看到PNG文件头有多余的字符。"
date: 2024-10-04 20:23:28
category: "BUUCTF MISC"
categories: 
  - "CTF"
tags:
- "BUUCTF"
- "网络安全"
- "CTF"
- "MISC"
- "逆向"
- "隐写"
---

![题目配图：蓝发动漫少女，配文「刷题嘛~？一起呀」](/images/blog/blog-073f6c8f928d.webp)

**BUUCTF: [https://buuoj.cn/challenges](https://buuoj.cn/challenges)** 

---

相关阅读

- [CTF Wiki](https://ctf-wiki.org/)


 ![BUUCTF 题目「喵喵喵 1」页面，含附件下载与 Flag 提交框](/images/blog/blog-808cacf2dda7.webp)

### 题目描述：

喵喵喵，扫一扫 注意：得到的 flag 请包上 flag{} 提交

### 密文：

下载附件，解压得到一张.png图片。
 ![下载得到的附件：一只橘白小猫的照片](/images/blog/blog-94e53029de02.webp)

---

### 解题思路：

1、使用StegSolve工具，在RGB的0通道发现异常，猜测存在LSB隐写。

 ![StegSolve 查看 Red plane 0，图片顶部出现异常条纹](/images/blog/blog-d7de11ed4abe.webp)

 ![StegSolve 查看 Green plane 0，顶部同样有异常条纹](/images/blog/blog-c2e60c75e2e7.webp)

 ![StegSolve 查看 Blue plane 0，顶部同样有异常条纹](/images/blog/blog-d10f1012b7d1.webp)

打开Analyse（分析）选项卡，使用DataExtract（数据提取）选项，进行分析。

 ![StegSolve 的 Extract Preview：勾选 RGB 的 0 位、BGR 顺序，右侧可见 PNG 文件头](/images/blog/blog-78617fa8fa21.webp)

由PNG文件头可以看出隐写内容为PNG文件，按save Bin键保存为flag.png文件。

 ![保存出的 flag.png 文件图标](/images/blog/blog-522e816662fa.webp)

2、文件无法查看，使用010Editor打开flag.png文件，可以看到PNG文件头有多余的字符。

```bash
PNG (png) 　　 文件头：89 50 4E 47
```

 ![打开 flag.png 提示「似乎不支持此文件格式」](/images/blog/blog-fc31ec360c03.webp)

 ![010 Editor 查看文件头：开头是 FFFE 而非 PNG 标识](/images/blog/blog-602da41ae555.webp)

将多余的字符删除，保存文件查看，得到半张二维码。

 ![删除多余字节后，文件以 89 50 4E 47（PNG 头）开头](/images/blog/blog-94541e6049ec.webp)

 ![修复后得到的半张二维码](/images/blog/blog-d557e0f6fc0e.webp)

3、使用010 Editor打开，提示CRC校验错误，认为图片被修改了宽高。

 ![010 Editor 报错：CRC Mismatch @ chunk［0］](/images/blog/blog-98d3251bf6e1.webp)

通过爆破宽高，得到正确的宽高，然后修改图片的宽高数据，得到正确的图片。爆破所用代码如下。

```python
import os
import binascii
import struct

crcbp = open("repair.png", "rb").read()    #打开图片（修改图片路径）
for i in range(2000):
    for j in range(2000):
        data = crcbp[12:16] + \
            struct.pack('>i', i)+struct.pack('>i', j)+crcbp[24:29]
        crc32 = binascii.crc32(data) & 0xffffffff
        if(crc32 == 0x9BF1293B):    #图片当前CRC（修改CRC）
            print(i, j)
            print('hex:', hex(i), hex(j))
```

得到正确的宽高值。

 ![计算得到的宽高：280 × 280（0x118）](/images/blog/blog-babfe0c8f2df.webp)

修改图片中的宽高参数，然后保存图片查看。（从左到右依次是宽度、高度、CRC校验参数）

 ![十六进制中高亮的宽高字段 0x118，以及 CRC 校验值](/images/blog/blog-0601657cfa81.webp)

 ![补全宽高后得到的完整二维码](/images/blog/blog-d1b14805db9c.webp)

4、使用QR research扫码，得到一个网址，下载一个压缩包flag.rar。

```bash
https://pan.baidu.com/s/1pLT2J4f
```

 ![二维码解码结果：一个百度网盘链接](/images/blog/blog-8076f96f0c4c.webp)

 ![网盘下载的压缩包，大小 766B](/images/blog/blog-a05f17c37c4d.webp)

解压得到flag.txt文件，打开如下。

 ![解压后的 flag.txt，内容为「flag不在这里哦 你猜猜flag在哪里呢？ 找找看吧」](/images/blog/blog-05e4b7ec214f.webp)

5、猜测存在NTFS文件流隐写，使用工具NtfsStreamsEditor或AlternateStreamView扫描文件所在的文件夹，发现隐藏文件。（这里使用NtfsStreamsEditor演示 ）
[AlternateStreamView(跳转页面后，向下滑动，下载对应的32或64位软件)](https://www.nirsoft.net/utils/alternate_data_streams.html) 

 ![NtfsStreamsEditor 在 flag.txt 中搜到附加数据流 flag.pyc](/images/blog/blog-a686eb76ec0f.webp)

导出flag.pyc文件（pyc文件是由Python文件经过编译后所生成的文件），使用在线网站进行pyc文件的反编译。
[据说这个网站可以，但我没有成功](https://tool.lu/pyc/) 

得到的Python代码如下。（加入注释方便理解）

```python
#!/usr/bin/env python
# visit http://tool.lu/pyc/ for more information
import base64

# 定义一个名为encode的函数，它没有任何输入参数  
def encode():  
    # 明文，被'*'符号遮盖，实际内容未知  
    flag = '*************'  
    # 创建一个空的列表ciphertext，用于存储加密后的字符  
    ciphertext = []  
    # 对明文字符串flag中的每个字符进行遍历，字符的索引从0开始到flag长度-1  
    for i in range(len(flag)):  
        # 对当前字符进行异或操作，将字符的ASCII码与i进行异或  
        s = chr(i ^ ord(flag[i]))  
        # 如果当前字符的索引是偶数  
        if i % 2 == 0:  
            # 对字符的ASCII码加10，转化为数字后存储在s中  
            s = ord(s) + 10  
        # 如果当前字符的索引是奇数  
        else:  
            # 对字符的ASCII码减10，转化为数字后存储在s中  
            s = ord(s) - 10  
        # 将转化后的字符添加到ciphertext列表中  
        ciphertext.append(str(s))  
    # 返回ciphertext列表的反向排列  
    return ciphertext[::-1]  
  

ciphertext = [  
    '96',  
    '65', 
    '93',  
    '123',
    '91',
    '97',
    '22',
    '93',
    '70',
    '102',
    '94',
    '132',
    '46',
    '112',
    '64',
    '97',
    '88',
    '80',
    '82',
    '137',
    '90',
    '109',
    '99',
    '112']
```

手工编写解密脚本，代码如下。

```python
ciphertext = [
    '96',
    '65',
    '93',
    '123',
    '91',
    '97',
    '22',
    '93',
    '70',
    '102',
    '94',
    '132',
    '46',
    '112',
    '64',
    '97',
    '88',
    '80',
    '82',
    '137',
    '90',
    '109',
    '99',
    '112']

ciphertext = ciphertext[::-1]  # 反转字符串
flag = ''

for i in range(len(ciphertext)):  # 遍历数组
    if i % 2 == 0:  # 偶数位减10，奇数位加10
        s = int(ciphertext[i]) - 10
    else:
        s = int(ciphertext[i]) + 10
        
    s = s ^ i  # 将s对i进行异或操作
    flag += chr(s)  # 连接字符
    
print(flag)
```

运行解密脚本，得到flag。

 ![运行解密脚本后输出 flag{Y@e_Cl3veR_C1Ever!}](/images/blog/blog-a6d01b3c40dd.webp)

### flag：

```bash
flag{Y@e_Cl3veR_C1Ever!}
```