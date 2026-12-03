---
title: "IIS 解析漏洞利用"
date: 2026-05-10T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "IIS"]
description: "了解IIS7解析漏洞产生原因，以及理解和掌握IIS7解析漏洞针对恶意木马文件实现解析加载的方法。"
---

## 【实验目的】

了解IIS7解析漏洞产生原因，以及理解和掌握IIS7解析漏洞针对恶意木马文件实现解析加载的方法。

## 【知识点】

IIS7解析漏洞

## 【实验原理】

IIS7.5的漏洞与Nginx的类似，都是由于PHP配置文件中，开启了cgi.fix_pathinfo，而这并不是Nginx或者IIS7.5本身的漏洞。和Nginx解析漏洞一样，要在php.ini cgi.fix_pathinfo=1开启的情况才会产生。可以配合操作系统文件命名规则，上传不符合windows文件命名规则的文件名。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Kali Linux台；
- 交换机/路由：交换机 2台；路由器 1台；
- 软件：火狐浏览器，中国蚁剑

## 【实验拓扑】

![IIS 解析漏洞利用：【实验拓扑】 配图 1](/images/security/sec-ce16ce6dbff7.webp)

> 注：为展现拓扑完整性，拓扑中为实验的拓扑启动的是子任务实验（中灰色部分表示为未启动状态，蓝色部分表示为启动状态）。

## 【实验预期】

能够通过IIS7解析漏洞对目标网站中已有或上传的木马文件进行执行，并利用中国蚁剑工具获取目标网站shell连接。

## 【实验思路】

1. 上传一句话木马文件至目标服务器
2. 通过IIS7.x解析漏洞执行所上传的木马文件
3. 利用中国蚁剑工具对目标网站进行getshell

## 【实验步骤】

#### 1. 上传一句话木马文件至目标服务器

登录实验拓扑图左上方的【攻击机1-kali Linux】，用户名/密码：root/com.1234。右键单击虚拟机桌面空白处，选择【Open Terminal Here】选项，在【攻击机1-kali Linux】中打开终端窗口，如下图所示。

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 2](/images/security/sec-83e370e07888.webp)

使用cat命令查看`/tools/Others/test.jpg`，其中shell连接密码为【a】，如下图所示。

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 3](/images/security/sec-4215a8857860.webp)

在【攻击机1-kali Linux】界面中，单击攻击机1-kali Linux左上角的菜单栏图标，在右侧找到【Web Browser】，单击【Web Browser】打开浏览器，如下图所示。

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 4](/images/security/sec-91cc2d715180.webp)

打开浏览器后，访问URL地址：http://202.1.10.34/dede，利用任务5.1.1中已修改后的admin账号进行恶意木马文件上传。在网站后台管理登录页面中，输入用户名/密码:admin/12345678，然后点击【登录】按钮，如下图所示。

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 5](/images/security/sec-86b338288273.webp)

上传木马文件

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 6](/images/security/sec-d0aac27f157d.webp)

查看木马文件存储路径，如下图所示。

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 7](/images/security/sec-64fb20e8a498.webp)

![IIS 解析漏洞利用：1. 上传一句话木马文件至目标服务器 配图 8](/images/security/sec-10d684a124ae.webp)

> 注：实验操作中恶意木马文件上传后的存储路径是随机的，在木马文件访问解析过程中需根据所查询的木马文件存储路径定义URL地址。

#### 2.通过IIS7.x解析漏洞执行所上传的木马文件

首先在正常情况下访问所上传的木马文件，观察未利用IIS解析漏洞进行恶意解析前显示结果。在【Kali Linux攻击机】浏览器地址栏中输入并访问URL地址：`http://202.1.10.34/uploads/allimg/240131/1_1131146081.jpg`，页面显示【The image “`http://202.1.10.34/uploads/allimg/240131/1_1131146081.jpg`” cannot be displayed because it contains errors.】字样，木马文件解析失败，如下图所示。

![IIS 解析漏洞利用：2.通过IIS7.x解析漏洞执行所上传的木马文件 配图 9](/images/security/sec-2ce8bf28100a.webp)

接下来可通过IIS解析漏洞对所上传的恶意木马文件进行解析加载，并查看其加载结果。在【Kali Linux攻击机】浏览器地址栏中输入并访问URL地址：`http://202.1.10.34/uploads/allimg/240131/1_1131146081.jpg/.php`，可以发现目标网站会因IIS解析漏洞将所上传.jpg格式的木马文件解析为php文件，所上传恶意木马文件被成功解析在浏览器页面中网站返回响应结果为空，如下图所示。

![IIS 解析漏洞利用：2.通过IIS7.x解析漏洞执行所上传的木马文件 配图 10](/images/security/sec-7540fad8990e.webp)

> 注：目标网站正常情况是无法正常解析一个包含php代码的错误图片请求。但可通过IIS解析漏洞使其木马文件被正常解析为PHP文件。

#### 3. 利用中国蚁剑工具对目标网站进行getshell

在kali linux攻击机终端窗口中，输入并执行下述命令，进入中国蚁剑webshell工具存储目录路径，如下图所示。

```
cd  /tools/AntSowrd-Loader-v4.0.3-linux-x64
```

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 11](/images/security/sec-a20dde750344.webp)

进入中国蚁剑工具存储路径后，输入并执行下述命令，打开蚁剑webshell工具图形化窗口，如下图所示。

```
./AntSword
```

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 12](/images/security/sec-c35e7c8d2e77.webp)

在新打开的中国蚁剑工具窗口中需要创建所需要的互联链接。右键单击工具界面空白处，在快捷菜单中选择“Add”选项，添加一个新的Shell链接，如下图所示。

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 13](/images/security/sec-69e742e61c4e.webp)

弹出Add shell配置shell窗口，设置【Shell url】内容为`http://202.1.10.34/uploads/allimg/240131/1_1131146081.jpg/.php`，【Shell pwd】内容为‘a’，最后单击【Add】按钮完成添加，如下图所示。

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 14](/images/security/sec-b53917bae45b.webp)

添加完成后，窗口右下角，显示【Add shell success!】，添加成功，如下图所示。

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 15](/images/security/sec-3a409c7be3a2.webp)

完成Shell链接创建，工具首页的Shell列表中生成相关条目，双击下图红框所创建的Shell链接，如下图所示。

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 16](/images/security/sec-15bc41518216.webp)

Shell连接建立，中国蚁剑工具界面显示目标网站文件资源等相关信息，如下图所示。

![IIS 解析漏洞利用：3. 利用中国蚁剑工具对目标网站进行getshell 配图 17](/images/security/sec-668a8ce3dd05.webp)

## 【实验结论】

通过上述实验操作，能够通过IIS7解析漏洞对目标网站中所上传的木马文件进行执行，并且可以使用中国蚁剑工具获取目标网站shell连接，满足实验预期。
