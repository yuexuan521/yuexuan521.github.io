---
title: "信息收集：获取真实 IP"
date: 2026-03-21T09:00:00+08:00
categories: ["网络攻防"]
tags: ["网络攻防", "信息收集"]
description: "利用ping、nslookup等命令以及工具判断是否使用了CDN技术，获取真实IP。"
---

## 【实验目的】

利用ping、nslookup等命令以及工具判断是否使用了CDN技术，获取真实IP。

## 【知识点】

- 站长工具：http://ping.chinaz.com/
- 爱站网：https://ping.aizhan.com/
- 国外ping探测：https://asm.ca.com/en/ping.php

## 【实验原理】

很多情况下，通过cmd命令可以快速查找到域名对应的IP，最常见的命令ping、nslookup，很多站点处于用户体验和安全的角度，使用CDN加速，将域名解析到CDN。CDN（内容分发网络），一些站点开启了CDN后就会隐藏掉自己真实IP，但在某些需要获取站点真实IP的工作中，这将是一个障碍。
可通过ping目标主域，观察域名的解析情况，查到站点的IP地址，如果ping的返回结果中IP地址不是相同的，基本上可以判定存在CDN。
也可通过nslookup命令，查看不同DNS域名解析情况进行对比，不同DNS解析结果若不一致，则很有可能存在CDN。
可使用工具利用全国多地区的ping服务操作，对比每个地区ping出的IP结果，查看这些IP是否一致，若一致，则极有可能不存在CDN。若IP大多不太一样或者规律性很强，可尝试查询这些IP的归属地，判断是否存在CDN。常用工具：Ping检测-站长工具(http://ping.chinaz.com/）、17CE（https://www.17ce.com/）、ipip（https://tools.ipip.net/newping.php），由于步骤类似，本实验只介绍Ping检测-站长工具。

> 注：由于本实验环境无法连接外部互联网，因此此实验文档只作学员参考使用。

## 【实验设备】

- 主机终端： windows7主机*1台

## 【实验思路】

1. 通过ping命令判断是否存在CDN。
2. 通过nslookup命令判断是否存在CDN。
3. 通过Ping检测-站长工具判断是否存在CDN。
4. 获取真实IP。

## 【实验步骤】

### 1. 通过ping命令判断是否存在CDN

#### （1） 登录操作机，用户名/密码：administrator/com.1234。单击桌面左下角【开始】菜单，在搜索框中输入cmd，输入完成后按下回车键，打开命令窗口，如图1示。命令窗口初始界面如图所示。

![信息收集：获取真实 IP：（1） 登录操作机，用户名/密码：administrator/com.1234。单击桌面左下…](/images/security/sec-018d9528cb41.webp)
![信息收集：获取真实 IP：（1） 登录操作机，用户名/密码：administrator/com.1234。单击桌面左下…](/images/security/sec-6d74c9016916.webp)

#### （2） 由于本实训环境网络限制，以下操作可直接在物理机上进行。执行命令ping www.jd.com、ping www.alibaba.com、ping dfle.com.cn，判断京东、阿里、某站点是否存在CDN。结果如图所示，观察域名解析情况，可看见京东与阿里都采用了CDN，而某站点未采用CDN。

![信息收集：获取真实 IP：（2） 由于本实训环境网络限制，以下操作可直接在物理机上进行。执行命令ping www.jd…](/images/security/sec-c3fe4fade569.webp)
![信息收集：获取真实 IP：（2） 由于本实训环境网络限制，以下操作可直接在物理机上进行。执行命令ping www.jd…](/images/security/sec-8d286b67b8f4.webp)

### 2. 通过nslookup命令判断是否存在CDN

#### （1） 使用nslookup查看不同DNS域名解析情况判断是否存在CDN。执行命令nslookup www.baidu.com 8.8.8.8、nslookup www.baidu.com 114.114.114.114，结果如图所示，不同的DNS解析baidu，Addresses的结果都不一致，所以可以判定baidu存在DNS。

![信息收集：获取真实 IP：（1） 使用nslookup查看不同DNS域名解析情况判断是否存在CDN。执行命令nsloo…](/images/security/sec-7f707500798b.webp)

#### （2） 再执行命令nslookup www.dfle.com.cn 8.8.8.8、nslookup www.dfle.com.cn 114.114.114.114，结果如图所示，不同的DNS解析某站点，Addresses的结果都一致，所以可以判定某站点不存在DNS。

![信息收集：获取真实 IP：（2） 再执行命令nslookup www.dfle.com.cn 8.8.8.8、nslo…](/images/security/sec-eea548247198.webp)

### 3. 通过Ping检测-站长工具判断是否存在CDN

#### （1） 除了命令方式，也可借助互联网中公开的服务进行多地ping，以此判断是否使用CDN。常见的有站长工具、爱站网、国外ping探索等工具。在物理机浏览器地址栏中输入http://ping.chinaz.com/，访问站长工具。在站长工具页面搜索栏中输入想要检测的域名，比如www.baidu.com，检测结果显示有独立IP17个且IP大多不一致，所以判定该网站存在CDN，如图所示。除了站长工具外，还有其他常用的工具都能进行查询，但工具只能作为辅助，有一定误报的概率，只能作为参考。

![信息收集：获取真实 IP：（1） 除了命令方式，也可借助互联网中公开的服务进行多地ping，以此判断是否使用CDN。常…](/images/security/sec-0424d2979434.webp)

### 4. 获取真实IP

#### （1） 非大陆访问。很多时候国内的CDN对国外覆盖的并不是很广或者加CDN仅仅是为了加速，故此可以利用此特点进行探测。通过国外代理访问就能查看真实IP了，或者通过国外的DNS解析，也有可能获得真实的IP。

#### （2） 查看是否有邮件系统。一般的邮件系统很多都是在内部，没有经过CDN的解析，通过利用目标网站的邮箱注册、找回密码或者RSS订阅等功能，查看邮件、寻找邮件头中的邮件服务器域名IP，ping这个邮件服务器的域名，就可能获取目标的真实IP。但需要注意，这里的邮件服务器必须是目标自己的邮件服务器，第三方或公共邮件服务器是没有用的。

#### （3） 通过查询域名历史信息。一般网站从部署到开始使用CDN都有一个过程，周期如果较长的话可以通过这类历史解析记录查询等方式获取源站IP，查看IP与域名绑定的历史记录，可能会存在使用CDN前的记录。可以使用在线网站查询（https://securitytrails.com/、https://x.threatbook.cn/），如图所示。

![信息收集：获取真实 IP：（3） 通过查询域名历史信息。一般网站从部署到开始使用CDN都有一个过程，周期如果较长的话可…](/images/security/sec-918b6fe3f823.webp)

#### （4） 目标网站APP应用。如果目标网站有自己的APP，可以尝试使用Fiddler或Burp Suite抓取APP的请求，找寻目标的真实IP。
