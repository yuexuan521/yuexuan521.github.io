---
title: "使用 Cobalt Strike 维持权限"
date: 2026-03-01T09:00:00+08:00
categories: ["网络攻防"]
tags: ["网络攻防", "权限维持", "C2框架"]
description: "通过学习Cobalt Strike工具实现使用Cobalt Strike创建服务器维持权限。"
---

## 【实验目的】

通过学习Cobalt Strike工具实现使用Cobalt Strike创建服务器维持权限。

## 【知识点】

Cobalt Strike。

## 【实验原理】

Cobalt Strike是一款用于模拟红队攻击的软件，其目标是致力于缩小渗透测试工具和高级威胁恶意软件之间的差距。
Cobalt Strike作为一款后渗透工具，可以完成侦查、鱼叉式钓鱼、浏览器代理等攻击。Cobalt Strike分为客户端与服务器两部分，服务器端被称之为Team Server，Team Server既是Beacon payload的控制器，也是Cobalt Strike提供社工功能的主机，Team Server还存储了Cobalt Strike收集的数据以及日志记录。

## 【实验设备】

- 主机终端：kali2020主机*1台、windows2008主机*1台、windows7主机*1台
- 网络设备：交换机*1台

## 【软件工具】

Cobalt Strike 3.1.4

> 注：Cobalt Strike需学员自行上传，上传后相继完成解压缩操作。上传时需在CS服务器中上传Cobalt Strike服务端（Linux版本）；CS客户端中上传Cobalt Strike客户端（Windows版本）。

## 【实验拓扑】

实验拓扑如下图所示。

![使用 Cobalt Strike 维持权限：【实验拓扑】 配图 1](/images/security/sec-fa4b9b2f785c.webp)

## 【实验思路】

1. 获取shell。
2. 利用扩展脚本维持权限。

## 【实验步骤】

### 1. 使用Cobalt Strike获取shell

#### （1） 登录拓扑图中CS服务器主机，用户名/密码：root/com.1234。右击桌面空白处，选中Open Terminal Here选项，打开终端，如图所示。

![使用 Cobalt Strike 维持权限：（1） 登录拓扑图中CS服务器主机，用户名/密码：root/com.123…](/images/security/sec-6beac2af503f.webp)

（2） 打开主机终端后，对事先上传的Cobalt Strike压缩文件进行解压缩操作，例如可以使用tar cs_server.tar。完成解压缩后，切换路径至解压后Cobalt Strike目录中（此处路径以桌面下的cobaltstrike3.14目录为例），执行命令./teamserver 192.168.2.10 123456，启动CS服务器，如图所示。

![使用 Cobalt Strike 维持权限：（1） 登录拓扑图中CS服务器主机，用户名/密码：root/com.123…](/images/security/sec-109928b86efb.webp)

#### （3） 登录拓扑图左侧下方的CS客户端主机，用户名/密码：administrator/com.1234。进入所上传cs客户端文件夹下，双击cobaltstrike.bat程序（出现的黑色弹窗不要关闭），启动客户端，如图所示。进入Connect对话框，设置主机为192.168.2.10，端口为默认50050，用户名为随意输入，这里输入neo，密码为teamserver预设的密码123456，设置完毕后单击【连接】按钮，如图所示。

![使用 Cobalt Strike 维持权限：（3） 登录拓扑图左侧下方的CS客户端主机，用户名/密码：administ…](/images/security/sec-d0fa2c8f2c5e.webp)
![使用 Cobalt Strike 维持权限：（3） 登录拓扑图左侧下方的CS客户端主机，用户名/密码：administ…](/images/security/sec-2ee29fb530e6.webp)

#### （4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows Executable选项，制作exe木马，如图所示。弹出Windows Executable对话框，由于目标系统为64位，所以需将【使用x64 payload】前的复选框选中。再单击Add按钮，添加监听器，如图所示。在New Listener对话框中，输入名字test，端口4444，单击Save按钮，如图所示。弹出【输入】对话框，单击【确定】按钮，如图所示。设置完毕后，单击Generate按钮，如图所示。将文件保存至桌面即可，如图所示。

![使用 Cobalt Strike 维持权限：（4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows …](/images/security/sec-42ae0d81c9a7.webp)
![使用 Cobalt Strike 维持权限：（4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows …](/images/security/sec-9ffbdd8a9765.webp)
![使用 Cobalt Strike 维持权限：（4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows …](/images/security/sec-734e98545e4f.webp)
![使用 Cobalt Strike 维持权限：（4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows …](/images/security/sec-3fbff7283e2e.webp)
![使用 Cobalt Strike 维持权限：（4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows …](/images/security/sec-e49d470644de.webp)
![使用 Cobalt Strike 维持权限：（4） 制作木马文件。单击菜单栏中【攻击】→【生成后门】→Windows …](/images/security/sec-a359e02fd7a0.webp)

#### （5） 单击桌面左下角【开始】菜单，在搜索框内输入cmd，按下回车，打开命令窗口，如图所示。

![使用 Cobalt Strike 维持权限：（5） 单击桌面左下角【开始】菜单，在搜索框内输入cmd，按下回车，打开命…](/images/security/sec-be39b9fe950d.webp)

#### （6） 执行命令cd Desktop，将目录切换至木马文件所在目录。再执行 命令python -m SimpleHTTPServer 8080，使用Python开启一个简单的web服务，端口为8080，如图所示。

![使用 Cobalt Strike 维持权限：（6） 执行命令cd Desktop，将目录切换至木马文件所在目录。再执行…](/images/security/sec-29a19183af77.webp)

#### （7） 诱骗目标主机下载木马文件。登录拓扑图右侧的目标主机，用户名/密码：Administrator/com.1234。双击桌面左侧的Google Chrome图标，打开浏览器，访问CS客户端的web服务192.168.2.5:8080，单击页面中的artifact.exe文件，将其下载到本地，如图所示。打开下载文件夹，双击下载的artifact.exe文件，单击【打开文件-安全警告】对话框中的【运行】按钮，运行木马程序，如图所示。

![使用 Cobalt Strike 维持权限：（7） 诱骗目标主机下载木马文件。登录拓扑图右侧的目标主机，用户名/密码…](/images/security/sec-68ef185d5604.webp)
![使用 Cobalt Strike 维持权限：（7） 诱骗目标主机下载木马文件。登录拓扑图右侧的目标主机，用户名/密码…](/images/security/sec-880d76bbea45.webp)
![使用 Cobalt Strike 维持权限：（7） 诱骗目标主机下载木马文件。登录拓扑图右侧的目标主机，用户名/密码…](/images/security/sec-23d65131c47c.webp)

#### （8） 进入CS客户端，可以看见目标主机会话已上线，如图所示。

![使用 Cobalt Strike 维持权限：（8） 进入CS客户端，可以看见目标主机会话已上线，如图所示。 配图 17](/images/security/sec-e81376a4a06f.webp)

#### （9） 由于后续操作需要使用system权限，因此要进行提权。右击会话，选择【执行】→【提权】选项，如图所示。在弹出的Elevate对话框中单击【开始】按钮，如图所示。等待几分钟，就能获取system权限，如图所示。

![使用 Cobalt Strike 维持权限：（9） 由于后续操作需要使用system权限，因此要进行提权。右击会话，选…](/images/security/sec-dad40042ee2e.webp)
![使用 Cobalt Strike 维持权限：（9） 由于后续操作需要使用system权限，因此要进行提权。右击会话，选…](/images/security/sec-5f7f969be515.webp)
![使用 Cobalt Strike 维持权限：（9） 由于后续操作需要使用system权限，因此要进行提权。右击会话，选…](/images/security/sec-ae759976da91.webp)

### 2. 利用扩展脚本维持权限

#### （1） 网上有很多公开的Cobalt Strike权限维持脚本，下面通过实例介绍如何使用脚本进行权限维持。从github上搜索脚本下载，再通过Cobalt Strike中的脚本管理器导入脚本。本实验脚本已放入桌面，只需将PrivilegeHelper.cna文件导入Cobalt Strike即可，如图所示。

![使用 Cobalt Strike 维持权限：（1） 网上有很多公开的Cobalt Strike权限维持脚本，下面通过实…](/images/security/sec-39018ffc054b.webp)

#### （2） 单击Cobalt Strike菜单栏中Cobalt Strike→【脚本管理器】，如图所示。单击页面下方Load按钮，选中桌面的PrivilegeHelper.cna文件，再单击【打开】按钮，如图所示。导入成功，如图所示。

![使用 Cobalt Strike 维持权限：（2） 单击Cobalt Strike菜单栏中Cobalt Strike→…](/images/security/sec-39668d3079ec.webp)
![使用 Cobalt Strike 维持权限：（2） 单击Cobalt Strike菜单栏中Cobalt Strike→…](/images/security/sec-5b40eefb8107.webp)
![使用 Cobalt Strike 维持权限：（2） 单击Cobalt Strike菜单栏中Cobalt Strike→…](/images/security/sec-ad87e9115441.webp)

#### （3） 由于之前目标主机下载的远控木马存放路径复杂，不好猜测，所以直接通过CS的文件管理功能上传远控木马。右击目标会话，选择【目标】→【文件管理】，如图所示。出现文件管理界面，选中C盘，单击Upload按钮，出现Upload…对话框，选中需要上传的远控木马文件artifact.exe文件，再单击【打开】按钮，进行上传，如图所示。

![使用 Cobalt Strike 维持权限：（3） 由于之前目标主机下载的远控木马存放路径复杂，不好猜测，所以直接通过…](/images/security/sec-899e14f3a4f3.webp)
![使用 Cobalt Strike 维持权限：（3） 由于之前目标主机下载的远控木马存放路径复杂，不好猜测，所以直接通过…](/images/security/sec-7e8a8b03bbf6.webp)

#### （4） 稍过一分多钟，在文件管理界面能看见上传的artifact.exe文件，如图所示。为进一步验证木马程序是否上传成功，进入目标主机C盘，的确存在artifact.exe文件，如图所示。

![使用 Cobalt Strike 维持权限：（4） 稍过一分多钟，在文件管理界面能看见上传的artifact.exe文…](/images/security/sec-e56146260a02.webp)
![使用 Cobalt Strike 维持权限：（4） 稍过一分多钟，在文件管理界面能看见上传的artifact.exe文…](/images/security/sec-6ee4ecf934ec.webp)

#### （5） 返回CS客户端，此处导入的是汉化过的脚本，所以新增了【权限维持】的选项。此脚本使用前需要设置上传的远控木马的路径（目标主机下载的artifact.exe文件）。右击目标会话，单击【权限维持】→【设置路径】选项，如图所示。在【输入】对话框的文本框内写入木马文件的路径C:\artifact.exe，再单击【确定】按钮，如图所示。

![使用 Cobalt Strike 维持权限：（5） 返回CS客户端，此处导入的是汉化过的脚本，所以新增了【权限维持】的…](/images/security/sec-30505dc6d0de.webp)
![使用 Cobalt Strike 维持权限：（5） 返回CS客户端，此处导入的是汉化过的脚本，所以新增了【权限维持】的…](/images/security/sec-d3b48a4f5156.webp)

#### （6） 再根据需要选择对应的权限维持方式即可，此实验选择SC服务，通过注册服务进行权限维持。右击目标会话，选择【权限维持】→【SC服务】，如图所示。

![使用 Cobalt Strike 维持权限：（6） 再根据需要选择对应的权限维持方式即可，此实验选择SC服务，通过注册…](/images/security/sec-e4d675eb094b.webp)

#### （7） 重启目标主机，再次在CS客户端查看测试效果，发现每次目标主机重启都会新增会话。
