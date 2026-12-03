---
title: "利用 Windows 计划任务进行提权"
date: 2026-09-08T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "提权", "计划任务"]
description: "通过利用通过由第五单元的DedeCMS漏洞利用，上传aspx文件，利用Windows任务计划进行提权，了解并掌握Windows任务计划进行提权原理。"
---

## 【实验目的】

通过利用通过由第五单元的DedeCMS漏洞利用，上传aspx文件，利用Windows任务计划进行提权，了解并掌握Windows任务计划进行提权原理。

## 【知识点】

Windows计划任务

## 【实验原理】

Windows 计划任务（Windows Task Scheduler）是Windows操作系统中的一种内置工具，允许用户或系统管理员在指定的时间或特定条件下自动运行程序、脚本、批处理文件、命令等。这种自动化的任务调度系统可以帮助用户管理和执行一系列重复的任务，提高系统效率和自动化程度。

1. Windows计划任务主要可以分为用户定义的任务和系统定义的任务这两种类型。其中，用户定义的任务是指任务与特定用户关联，仅对该用户可见，并且仅在该用户登录时运行；系统定义的任务则是任务由系统或系统管理员创建的，通常在系统启动或无论用户是否登录时都会运行。
2. 每个计划任务具有一些基本属性，包括任务名称、描述、触发器（何时启动任务）、操作（要执行的命令或程序）、条件（启动任务的特定条件）和设置（任务的高级配置选项）。
3. 任务操作指定任务要执行的操作，可以是运行程序、运行脚本、发送电子邮件等，并且可以每一个任务配置多个操作。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Kali Linux台；
- 交换机/路由：交换机 1台；路由器 1台；
- 软件：火狐浏览器，蚁剑

## 【实验拓扑】

![利用 Windows 计划任务进行提权：【实验拓扑】 配图 1](/images/security/sec-bfbd41febc1a.webp)

## 【实验预期】

1.上传aspx木马文件

2.利用Windows计划任务进行提权

## 【实验步骤】

### 1.上传aspx木马文件

#### （1）登录攻击机2-Windows

登录实验拓扑图左下方的【攻击机2-Windows】，选择并打开虚拟机桌面中的火狐浏览器，在地址栏中输入URL地址：`http://202.1.10.34/dede`，访问DedeCms管理后台登录页面，如下图所示。

![利用 Windows 计划任务进行提权：（1）登录攻击机2-Windows 配图 2](/images/security/sec-cb66dc9ad6e1.webp)

输入用户名【admin】，密码【12345678】，以及填写验证码，最后单击【登录】按钮，如下图所示。

![利用 Windows 计划任务进行提权：（1）登录攻击机2-Windows 配图 3](/images/security/sec-06c354990283.webp)

> 注：通过由第五单元的DedeCMS漏洞利用，修改了admin的密码。

依次单击菜单【系统】→【系统基本参数】，进入【Dede系统配置参数】配置页面，如下图所示。

![利用 Windows 计划任务进行提权：（1）登录攻击机2-Windows 配图 4](/images/security/sec-dda2528d0121.webp)

#### （2）更改上传文件类型

单击【Dede系统配置参数】配置页面的【附件设置】菜单按钮，在【允许上传的软件类型】，填写【|aspx】，添加aspx文件上传类型，如下图所示。

![利用 Windows 计划任务进行提权：（2）更改上传文件类型 配图 5](/images/security/sec-bef14fed1a6e.webp)

完成之后下拉页面，单击【确定】按钮，如下图所示。

![利用 Windows 计划任务进行提权：（2）更改上传文件类型 配图 6](/images/security/sec-fac77fc029fa.webp)

跳转页面提示【成功更改站点配置】，如下图所示。

![利用 Windows 计划任务进行提权：（2）更改上传文件类型 配图 7](/images/security/sec-a2d43b60da6b.webp)

#### （3）上传aspx木马文件

回到浏览器依次单击【核心】→【上传新文件】，进入上传新文件配置页面，在【说明标题】内容框中填入“aspx_file”，然后点击下方的【浏览…】按钮，选择攻击机本地“C:\Users\Administrator\Desktop\工具\Behinder\server”路径下名为“shell.aspx”的木马文件，最后点击【打开】按钮，完成所上传文件选择，如下图所示。

![利用 Windows 计划任务进行提权：（3）上传aspx木马文件 配图 8](/images/security/sec-1915d580074d.webp)

![利用 Windows 计划任务进行提权：（3）上传aspx木马文件 配图 9](/images/security/sec-d3d4595d5781.webp)

选择所需上传的木马文件后，点击【保存】按钮提交文件上传请求，如下图所示。

![利用 Windows 计划任务进行提权：（3）上传aspx木马文件 配图 10](/images/security/sec-6b0975be4ef8.webp)

当木马文件被成功上传时，网站页面发生跳转，页面内容中显示【成功上传了1个文件！】，如下图所示。

![利用 Windows 计划任务进行提权：（3）上传aspx木马文件 配图 11](/images/security/sec-958d3990e6b0.webp)

跳转页面进入附近数据管理配置页面，单击【更改】按钮，

进入更改媒体页面，在【原文件】显示上传文件的相对路径，复制下图红框处的URL，如下图所示。

如下图所示。

![利用 Windows 计划任务进行提权：（3）上传aspx木马文件 配图 12](/images/security/sec-28a187f29246.webp)

![利用 Windows 计划任务进行提权：（3）上传aspx木马文件 配图 13](/images/security/sec-169617105cd5.webp)

> 注：此处的URL以实际上传的为准。

### 2.利用Windows计划任务进行提权

双击攻击机本地“C:\Users\Administrator\Desktop\工具\Behinder”路径下的“Behinder.bat”文件，打开冰蝎工具，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 14](/images/security/sec-29aae4acb5e3.webp)

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 15](/images/security/sec-b64fac41712d.webp)

在冰蝎工具窗口中，右键单击空白处，在所弹出快捷菜单中选择【新增】选项，创建一条URL地址为“http://202.1.10.34/uploads/soft/231010/1_1048211511.aspx”，密码为“pass”，类型为“aspx”的Shell链接。如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 16](/images/security/sec-1f517ede9b40.webp)

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 17](/images/security/sec-8da880bf1284.webp)

完成Shell链接创建后，即可在工具窗口中查看到相关Shell链接条目，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 18](/images/security/sec-5e131203bb2c.webp)

双击已创建的Shell链接条目，即可对目标服务器进行Shell连接。连接成功后，工具会自动跳转至【环境变量】模块，详细列出目标服务器的环境变量信息，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 19](/images/security/sec-ea4c945c9541.webp)

由于本实验主要依靠任务计划进行普通用户权限提升，所示首先需要对目标服务器所配置的任务计划信息进行查询。点击【虚拟终端】按钮，切换至【虚拟终端】模块，然后继续点击模块窗口右上方的【启动】按钮，打开命令提示符窗口，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 20](/images/security/sec-2cd83f9a88b1.webp)

执行下方所给出命令，查看目标服务器计划任务详情。执行命令后，得知当前目标信息查询可能存在编码问题，系统提示“错误：无法加载列资源信息”。如下图所示。

```
schtasks /query /fo LIST
```

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 21](/images/security/sec-bbc30cb35c6b.webp)

此处可以通过chcp命令调整编码格式，执行命令：`chcp 437`，将编码格式修改为437，也就是美国英语，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 22](/images/security/sec-68c3e258388c.webp)

再次执行下述查询命令，查看目标服务器计划任务详情，在回显结果中可以发现目标服务器网站根目录下存在一个名为“restart”的任务计划，如下图所示。

```
schtasks /query /fo LIST
```

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 23](/images/security/sec-d827a28a2eb5.webp)

接下来尝试在目标网站根目录中查找与“restart”任务计划相关的可执行文件。点击【文件管理】按钮，切换至【文件管理】模块，单击模块窗口右上方的【打开路径】按钮，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 24](/images/security/sec-c98f06777dde.webp)

通过不断查找，发现在“C:/inetpub/wwwroot/”路径下存在一个名为“restart.bat”的可执行程序，该执行程序大概率为“restart”任务计划所调用执行程序，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 25](/images/security/sec-caff43c2236b.webp)

选择并右键单击“restart.bat”文件，在所弹出快捷菜单中选择【打开】选项，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 26](/images/security/sec-54236259a87b.webp)

打开执行程序后，直接单击【保存】按钮，测试目标文件是否拥有编辑权限。根据操作结果可以发现【保存成功】字样，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 27](/images/security/sec-3f0a0a756cd5.webp)

执行下方所给出命令，在目标服务器中创建一个名称为“test”，密码为“Admin@123.”的用户，并将该用户加入本地administrators管理员组中。完成修改后，单击【保存】按钮，如下图所示。

```
net user test Admin@123. /add & net localgroup administrators test /add
```

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 28](/images/security/sec-bb1d39c6be9b.webp)

切换至【虚拟终端】模块，在命令提示符窗口中执行命令：net user，查询目标服务器中所存在的用户，发现test用户已被成功创建，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 29](/images/security/sec-5608a5d1a8f4.webp)

> 注：任务计划执行程序内容修改完成后，需要等待该任务计划再次执行。等待一分钟后，任务计划重新执行，修改后程序语句生效。

继续执行命令：net localgroup administrators，查询所创建的test用户是否成功被加入administrators管理组中。根据执行结果可以发现，test用户已被成功加入管理员组中，如下图所示。

![利用 Windows 计划任务进行提权：2.利用Windows计划任务进行提权 配图 30](/images/security/sec-477bc6c51729.webp)

## 【实验结论】

通过上述实验操作，利用通过由第五单元的DedeCMS漏洞利用，上传aspx文件，利用Windows任务计划进行提权，了解并掌握Windows任务计划进行提权原理，符合实验预期。
