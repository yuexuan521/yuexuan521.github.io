---
title: "BUUCTF 一眼就解密 1"
description: "BUUCTF 一眼就解密 1 Writeup：观察发现，密文字符串末尾有“=”，猜测为Base32/64加密。又因为密文中含有小写字母，排除Base32，使用Base64在线解密工具解密，获得flag。"
date: 2023-06-05 13:46:02
category: "BUUCTF Crypto"
categories: 
  - "CTF"
tags:
- "CTF"
- "密码学"
- "网络安全"
---

```cobol
flag：ZmxhZ3tUSEVfRkxBR19PRl9USElTX1NUUklOR30= 
```

观察发现，密文字符串末尾有“=”，猜测为Base32/64加密。又因为密文中含有小写字母，排除Base32，使用Base64在线解密工具解密，获得flag。

```cobol
flag{THE_FLAG_OF_THIS_STRING}
```

<div style="text-align:center;"><img alt="Base64 解码页，输入 ZmxhZ3tUSEVfRkxBR19PRl9USElTX1NUUklOR30= 解出 flag{THE_FLAG_OF_THIS_STRING}" src="/images/blog/blog-027489b6994d.webp" loading="lazy" decoding="async" width="1537" height="703"></div>

**简述：** 

**base32的编码表是由（A-Z、2-7）32个可见字符构成，“=”符号用作后缀填充。** 

**base64的编码表是由（A-Z、a-z、0-9、+、/）64个可见字符构成，“=”符号用作后缀填充。** 

**在线解密工具： [https://www.qqxiuzi.cn/bianma/base64.htm](https://www.qqxiuzi.cn/bianma/base64.htm)** 