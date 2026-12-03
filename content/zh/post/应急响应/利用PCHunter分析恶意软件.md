---
title: "利用 PCHunter 分析恶意软件"
date: 2026-10-13T09:00:00+08:00
categories: ["应急响应"]
tags: ["Windows", "恶意软件", "PCHunter"]
description: "使用 PCHunter 查看进程、驱动、服务与网络连接，排查潜伏的病毒木马。"
---

## 【实验目的】

利用PCHunter工具数字校验功能分析排查webshell。

## 【知识点】

PCHunter工具
PCHunter是一款功能强大的Windows系统信息查看软件，同时也是一款强大的手工杀毒软件，用它不但可以查看各类系统信息，也可以揪出电脑中的潜伏的病毒木马。

### 1. PCHunter工具的功能和作用

（1）PCHunter的功能

- 进程、线程、进程模块、进程窗口、进程内存信息查看，杀进程、杀线程、卸载模块等功能；
- 内核驱动模块查看，支持内核驱动模块的内存拷贝；
- SSDT、Shadow SSDT、FSD、KBD、TCPIP、Classpnp、Atapi、Acpi、SCSI、IDT、GDT信息查看，并能检测和恢复ssdt hook和inline hook；
- CreateProcess、CreateThread、LoadImage、CmpCallback、BugCheckCallback、Shutdown、Lego等Notify Routine信息查看，并支持对这些Notify Routine的删除；
- 端口信息查看；
- 查看消息钩子；
- 内核模块的iat、eat、inline hook、patches检测和恢复；
- 磁盘、卷、键盘、网络层等过滤驱动检测，并支持删除；
- 注册表编辑；
- 进程iat、eat、inline hook、patches检测和恢复；
- 文件系统查看，支持基本的文件操作；
- 查看（编辑）IE插件、SPI、启动项、服务、Host文件、映像劫持、文件关联、系统防火墙规则、IME；
- ObjectType Hook检测和恢复；
- DPC定时器检测和删除；
- MBR Rootkit检测和修复；
- 内核对象劫持检测；
- WorkerThread枚举；
- Ndis中一些回调信息枚举；
- 硬件调试寄存器、调试相关API检测；
- 枚举SFilter/Fltmgr的回调；
- 系统用户名检测。

#### （2）颜色代表信息

同时，为了方便大家使用，还用不同的颜色表示不同的信息，如：

- 紫红色：没有数字签名的、可疑的、数字签名有问题的；
- 蓝色：不是微软数字签名的；
- 黑色：微软数字签名的。

## 【实验原理】

PCHunter是一款用于Windows系统的系统分析和反恶意软件工具，它的原理主要基于系统内核和进程监控。
PCHunter通过加载一个内核驱动程序到系统中，获得了对系统内核的访问权限。这使得PCHunter能够监控和分析系统的各个方面，包括进程、线程、模块、窗口、网络连接等。
本实验需要掌握PCHunter数字签名校验功能排查可疑进程及程序的方法和清除恶意远程控制软件。

## 【软件工具】

- 服务器：Windows server 2016一台；
- 软件：NjRat 0.7D.exe工具、PCHunter64.exe工具。

## 【实验目标】

利用PCHunter工具数字校验功能查找恶意进程并清除恶意远程控制软件。

## 【实验步骤】

### 1. 配置PCHunter并开启后门

（1） 打开Windows2016，在桌面双击【实验工具】文件夹，找到【njRAT】文件双击【njRAT v0.7d.exe】或双击桌面【njRAT v0.7d.exe】快捷图标，如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 1](/images/emergency/em-5fdc53c991a5.webp)

（2） 监听端口设定为5552，单击【start】，如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 2](/images/emergency/em-1824ba032c42.webp)

（3） 单击【Builder】，【Host】设定为环回地址10.0.0.50，【Port】与【njRAT v0.7d.exe】程序打开时设定的端口保持一致，为5552端口，勾选【Protect Process[BSOD]】开启进程保护功能。如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 3](/images/emergency/em-288588916867.webp)

（4） 单击【Build】生成shell后门【Server.exe】。保存后门程序，默认位置在C盘根目录。如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 4](/images/emergency/em-6f069b60580b.webp)

（5） 单击【保存】提示保存成功，在C盘根目录下找到后门程序【Server.exe】，双击【Server.exe】程序后，查看【njRAT v0.7d.exe】程序，发现被监听主机已上线。如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 5](/images/emergency/em-47ceba8acfee.webp)

（6） 打开PCHunter工具分析进程以及数字签名问题。桌面上双击【实验工具】文件夹内【PCHunter_free】文件夹，找到【PCHunter64.exe】程序或双击桌面PCHunter64.exe快捷方式，如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 6](/images/emergency/em-9378c08ebe91.webp)

（7） 双击【PCHunter64.exe】程序，打开程序主界面后单击【进程】模块，找到后门程序【Server.exe】，如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 7](/images/emergency/em-744cc66f4f5b.webp)

可以看到后门和后门程序在进程中显示为蓝色字体（PCHunter的功能中有一项为“不同颜色表示不同的信息”，其中“蓝色字体”代表不是微软数字签名），若蓝色字体不是微软数字签名，则证明程序是有问题的。
（8） 随后打开所有数字签名进行验证，可以右键选择任意一个蓝色字体的进程，单击【校验所有数字签名】。如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 8](/images/emergency/em-73a6faafe603.webp)

（9） 单击【校验所有数字签名】后，需要等待一段时间检测数字签名。如图所示。

![64a2a8a508ed1](/images/emergency/em-dce5d10a6bd5.webp)

（10） 在PCHunter的功能中有一项为不同颜色表示不同的信息，其中“紫红色”表示没有数字签名的、可疑的、数字签名有问题的程序。检测完毕后，已检测到【NjRat 0.7D.exe】、【Server.exe】两个程序文件，如图所示。

![利用 PCHunter 分析恶意软件：1. 配置PCHunter并开启后门 配图 10](/images/emergency/em-c74173a6cfd9.webp)

### 2. 利用PCHunter分析恶意程序

（1） 遇到很多可疑的程序，在此通过【PCHunter】分析查找shell后门程序【server.exe*32】，选中右键单击【定位到进程文件】，如图所示。注：此处可查看定位其他紫红色的可疑程序。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 11](/images/emergency/em-af24f7b14f1e.webp)

（2） 定位到【server.exe*32】文件存储在【C:\Users\Administrator\AppData\Local\Temp\1】目录下，如图所示。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 12](/images/emergency/em-356102a28fb1.webp)

（3） 在【PCHunter】中再右键【Server.exe*32】程序，单击【查看进程文件属性】，如图所示。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 13](/images/emergency/em-590f0b49ee59.webp)

（4） 查看到【Server.exe*32】程序属性如图所示。可以看到对程序的描述很详细并且可以排查到应用程序创建日期及文件大小来确定是否为后门文件，利用PCHunter能快速进行定位可疑进程或程序。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 14](/images/emergency/em-9949726c92cd.webp)

（5） 单击PCHunter【网络】按钮，可查看到此时计算机与外界通信连接信息。通过网络连接信息，可获知【server.exe】程序已与外部建立网络通信。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 15](/images/emergency/em-cfa822efff4f.webp)

根据以上通过PCHunter收集的信息，初步可判断【server.exe】正在运行的程序为可疑程序，原因如下：

> 1、 程序运行的目录为用户的临时目录，一般正常程序不会安装在临时目录。
> 2、 程序与外部通信的端口【49670】，非常用端口。
> 3、 校验所有进程数字签名时进程被标识为紫红色。

（6） 打开Windows系统自带任务管理器，找到server.exe32进程，由于前面的判断，该程序为可疑程序。首先，通过Windows任务管理对其结束进程，观察是否对系统有影响。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 16](/images/emergency/em-7b9bed07e226.webp)

（7） 对进程【server.exe】结束任务，系统会弹出警告对话框，说明结束此进程会导致系统不稳定，询问是否要继续结束。此时勾选【放弃未保存的数据并关闭】，单击【关闭】按钮。系统会崩溃蓝屏。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 17](/images/emergency/em-dd5533602c67.webp)

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 18](/images/emergency/em-b0ec21f8b304.webp)

（8） 以上操作说明，通过Windows的任务管理器对恶意进程操作是无效的，【环境释放】，重新【环境申请】，重复操作，生成【server.exe】并运行。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 19](/images/emergency/em-b9832e0afef2.webp)

（9） 打开PCHunter，【进程】选项，并执行【校验所有数字签名】，找到【server.exe】，选中程序，在右键菜单中选择【结束进程】。

![利用 PCHunter 分析恶意软件：2. 利用PCHunter分析恶意程序 配图 20](/images/emergency/em-04500b884549.webp)

（10） 此时，发现【server.exe】程序被结束，系统并没有再次发生蓝屏。同时删除【C:\Users\Administrator\AppData\Local\Temp\1\server.exe】文件。此时恶意远程控制软件被删除。

## 【实验结果】

通过使用PCHunter查找恶意远程控制软件进程，对软件运行环境分析，然后结束软件进程并删除软件程序，成功清理恶意远程控制软件。

## 【实验思考】

PCHunter是否可以保证100%清理恶意软件？
