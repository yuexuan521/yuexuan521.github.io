---
title: "Trusted Service Paths 漏洞实验"
date: 2026-02-07T09:00:00+08:00
categories: ["网络攻防"]
tags: ["网络攻防"]
description: "利用信任服务路径（Trusted Service Paths）漏洞，劫持服务启动脚本文件进行提权。"
---

## 【实验目的】

利用信任服务路径（Trusted Service Paths）漏洞，劫持服务启动脚本文件进行提权。

## 【知识点】

Windows服务运行时，如果服务路径（存储在Windows注册表项中）和快捷方式路径具有一个或多个空格并且没有用引号括起来，Windows会对每一个空格尝试寻找名字与空格前的名字相匹配的程序执行，这样会很容易受到路径拦截，然后造成Trusted Service Paths漏洞利用。

## 【实验原理】

本实验利用Everything程序服务在Windows注册表中的路径没有引号括起来，提前用冰蝎获得靶机shell权限和C语言程序劫持Everything程序服务启动脚本文件，导致重启管理员用户添加成功。

## 【实验设备】

- 网络设备：交换机*1台。
- 主机终端：Windows server 2008主机*1台，Windows7主机*1台，kali2020主机*1台。

## 【软件工具】

冰蝎v2.0.1工具、MobaXterm、Everything

## 【实验拓扑】

实验拓扑如图所示。

![Trusted Service Paths 漏洞实验：【实验拓扑】 配图 1](/images/security/sec-ae958625c296.webp)

## 【实验思路】

1. 连接后门并信息收集。
2. 提权。

## 【实验步骤】

### 1. 连接后门并信息收集

#### （1） 登录拓扑图左侧的攻击端主机，用户名/密码：administrator/com.1234进行登录。双击桌面左侧的【实验工具】文件夹，进入文件夹后双击【冰蝎2.1】文件夹，如图所示。双击Behinder程序，打开冰蝎，如图所示。

![Trusted Service Paths 漏洞实验：（1） 登录拓扑图左侧的攻击端主机，用户名/密码：adminis…](/images/security/sec-e394bf51fa62.webp)

#### （2） 冰蝎启动后右击空白处，单击【新增】选项，如图所示。

![Trusted Service Paths 漏洞实验：（2） 冰蝎启动后右击空白处，单击【新增】选项，如图所示。 配图 3](/images/security/sec-2ced16f6d57e.webp)

#### （3） 在弹出的对话框添加服务器URL地址为http://192.168.1.10/shell.aspx，密码为pass,类型为aspx，单击【保存】按钮进行保存，如图所示。

![Trusted Service Paths 漏洞实验：（3） 在弹出的对话框添加服务器URL地址为http://192…](/images/security/sec-bf7b0cc95a73.webp)

#### （4） 完成连接项新增操作，如图所示。

![Trusted Service Paths 漏洞实验：（4） 完成连接项新增操作，如图所示。 配图 5](/images/security/sec-5dc4da8c68ab.webp)

#### （5） 右击新增记录选择【打开】选项或双击新增记录，可以连接到服务端，如图所示。

![Trusted Service Paths 漏洞实验：（5） 右击新增记录选择【打开】选项或双击新增记录，可以连接到服…](/images/security/sec-0c84a940a9e0.webp)

#### （6） 单击【命令执行】模块，使用以下wmic命令进行信息收集，拿到低权限Shell后运行下述命令查看是否存在加引号的服务路径，如图所示。

![Trusted Service Paths 漏洞实验：（6） 单击【命令执行】模块，使用以下wmic命令进行信息收集…](/images/security/sec-62f764f193b1.webp)

#### （7） 发现Everything服务的路径没有加引号，并且存在多个空格，那么则可以考虑是否可以通过在C:\目录下创建一个程序Program.exe，或者是在C:\Program Files\目录下创建一个程序Common.exe来劫持服务的启动提权。

接下来看下Everything的权限问题，虽然Windows服务大多数情况是以System权限运行，但为确保提权的顺利进行，需要确认服务器的启动权限，执行命令sc qc Everything，查看Everything服务详细配置，如图所示。

![Trusted Service Paths 漏洞实验：（7） 发现Everything服务的路径没有加引号，并且存在多…](/images/security/sec-1edadc69e0dd.webp)

#### （8） SERVICE_START_NAME是服务运行账号，START_TYPE为启动类型，发现启动方式是自启，并且是以System权限运行。确认服务是以System权限运行后，继续查看目录权限，判断是否可以在C:\目录下创建程序Program.exe或者是在C:\Program Files\目录下创建程序Common.exe。这里只需查看user用户是否有F和M的权限，F为完全访问权限，M为修改权限，运行命令icacls “C:\Program Files”，发现user用户对C:\Program Files\目录具有完全控制权。故可以在该目录下创建Common.exe，如图所示。

![Trusted Service Paths 漏洞实验：（8） SERVICESTARTNAME是服务运行账号，STAR…](/images/security/sec-5931da23d65a.webp)

### 2. 提权

#### （1） 远程SSH连接kali主机。在桌面的【实验工具】文件夹下双击MobaXtem程序，如图所示。工具打开之后单击上方菜单栏Session，弹出Session settings对话框。单击SSH菜单，在Remote host*文本框内输入kali主机IP地址为192.168.1.30，选中Specify username左侧的单选框，在文本框内输入root，单击下方OK按钮，完成设置，如图所示。

![Trusted Service Paths 漏洞实验：（1） 远程SSH连接kali主机。在桌面的【实验工具】文件夹下…](/images/security/sec-9fd9a211682a.webp)

![Trusted Service Paths 漏洞实验：（1） 远程SSH连接kali主机。在桌面的【实验工具】文件夹下…](/images/security/sec-e0ac1e60c65c.webp)

#### （2） 单击OK按钮后，切换至命令行界面，输入密码com.1234，按回车键后弹出对话框，单击No按钮不保存密码，如图所示。远程连接成功，如图所示。

![Trusted Service Paths 漏洞实验：（2） 单击OK按钮后，切换至命令行界面，输入密码com.123…](/images/security/sec-0dbacdee0b97.webp)
![Trusted Service Paths 漏洞实验：（2） 单击OK按钮后，切换至命令行界面，输入密码com.123…](/images/security/sec-547842e6ed71.webp)

#### （3） 编写C程序实现新建隐藏用户，并且将用户添加到管理组。执行命令cat exp.c，查看exp.c文件内容。执行命令i686-w64-mingw32-gcc exp.c -o Common.exe -mwindows，命令执行成功便会生成Common.exe程序，如图所示。

![Trusted Service Paths 漏洞实验：（3） 编写C程序实现新建隐藏用户，并且将用户添加到管理组。执行…](/images/security/sec-4677afcc47aa.webp)

#### （4） 接下来在左侧/root目录下，点击Refresh folder按钮，刷新之后，右击生成的Common.exe程序，选择Download选项，下载到本地桌面，如图所示。

![Trusted Service Paths 漏洞实验：（4） 接下来在左侧/root目录下，点击Refresh fol…](/images/security/sec-340b25cf82c3.webp)
![Trusted Service Paths 漏洞实验：（4） 接下来在左侧/root目录下，点击Refresh fol…](/images/security/sec-9469bebcf081.webp)

#### （5） 回到冰蝎中，单击【文件管理】模块，在左侧找到C:\Program Files\目录并双击，右击页面空白处，单击快捷菜单中的【上传】选项，如图所示。选择桌面上的Common.exe文件，单击下方的【打开(O)】按钮进行上传，如图所示。上传成功，如图所示。这样Everything服务启动时便会运行Common.exe，由于Everything服务是以System权限启动的，因此Common.exe程序也会以System权限启动。

![Trusted Service Paths 漏洞实验：（5） 回到冰蝎中，单击【文件管理】模块，在左侧找到C:\Pro…](/images/security/sec-07d1f9f6df3f.webp)
![Trusted Service Paths 漏洞实验：（5） 回到冰蝎中，单击【文件管理】模块，在左侧找到C:\Pro…](/images/security/sec-7890c2d8df82.webp)
![Trusted Service Paths 漏洞实验：（5） 回到冰蝎中，单击【文件管理】模块，在左侧找到C:\Pro…](/images/security/sec-851ace6ea202.webp)

#### （6） 通过冰蝎查看服务端主机上面的用户，单击【命令执行】模块，执行命令net user，查看用户，如图所示。由于权限比较低的情况下无法重启服务，所以需要等待服务重启或者系统重启执行Common.exe程序，这里为了提权效果，手动重启服务端主机，发现服务端主机自动添加了as用户，如图所示。

![Trusted Service Paths 漏洞实验：（6） 通过冰蝎查看服务端主机上面的用户，单击【命令执行】模块…](/images/security/sec-86da872ea9a0.webp)
![Trusted Service Paths 漏洞实验：（6） 通过冰蝎查看服务端主机上面的用户，单击【命令执行】模块…](/images/security/sec-f556e5ab305b.webp)

#### （7） 在服务端主机登录界面单击as，输入密码Admin@123.后登录成功，并查询当前登录用户，如图所示。

![Trusted Service Paths 漏洞实验：（7） 在服务端主机登录界面单击as，输入密码Admin@123…](/images/security/sec-0529d7e28e1c.webp)
