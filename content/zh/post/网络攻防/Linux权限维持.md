---
title: "Linux 权限维持（实训）"
date: 2026-01-11T09:00:00+08:00
categories: ["网络攻防"]
tags: ["网络攻防", "权限维持"]
description: "通过建立软链接方式，实现使用root身份任意密码ssh连接目标主机。"
---

## 【实验目的】

通过建立软链接方式，实现使用root身份任意密码ssh连接目标主机。

## 【知识点】

sshd软链接、pam_rootok.so模块。

## 【实验原理】

sshd软链接是linux下很经典的一种权限维持方法，其中涉及了一个比较重要的模块pam_rootok.so模块，此模块的功能是：如果用户的UID是0，则返回成功，当/etc/pam.d/ssh文件配置了suth sufficient pam_rootok.so时可以不需要密码登录。
当在目标主机执行ln -sf /usr/sbin/sshd /tmp/su;/tmp/su -oPort=1234命令，建立sshd的软链接后门，PAM认证时会根据软链接的名字到/etc/pam.d目录中寻找对应到PAM认证的文件。由于软链接到文件su，所以ssh的认证文件就被替换成了/etc/pam.s/su，而su文件中默认配置了suth sufficient pam_rootok.so，从而导致ssh可以不需要密码登录。

## 【实验设备】

- 网络设备：交换机*1
- 主机终端： kali2020主机*1台、CentOS7主机*1台

## 【实验拓扑】

实验拓扑如下图所示。

![Linux 权限维持（实训）：【实验拓扑】 配图 1](/images/security/sec-4e4f4785d360.webp)

## 【实验思路】

1. 为目标主机创建软链接。
2. 攻击端ssh连接目标主机。

## 【实验步骤】

### 1. 创建目标主机sshd软链接后门（此为获取目标主机权限后，通过远程等方式操作目标主机的步骤）

#### （1） 登录拓扑图右侧的目标主机，用户名/密码：root /com.1234 。通常ssh服务默认使用PAM进行身份验证，执行命令cat /etc/ssh/sshd_config | grep UsePAM，查看/etc/ssh/sshd_config是否开启PAM认证，如图所示，处于开启状态。

![Linux 权限维持（实训）：（1） 登录拓扑图右侧的目标主机，用户名/密码：root /com.1234 。通常ss…](/images/security/sec-7940a450b745.webp)

#### （2） 执行命令mkdir /run/sshd，创建目录。执行命令ln -sf /usr/sbin/sshd /tmp/su;/tmp/su -oPort=1234，建立sshd的软链接后门，运行成功后便可以用root身份使用任意密码进行登录，如图所示。

> ```
> ln -sf /usr/sbin/sshd /tmp/su;/tmp/su -oPort=1234
> ```
>
> 这条命令包含两个主要部分，它们通过分号`;`连接在一起，表示在shell中顺序执行这两个命令。我们逐个解析：
>
> ### 第一部分：`ln -sf /usr/sbin/sshd /tmp/su`
>
> - **`ln`**：这是“link”的缩写，用于创建链接。在这个命令中，`ln`用于创建硬链接或符号链接，具体取决于提供的选项。
> - **`-s`**：这个选项指示`ln`创建一个符号链接（也称为软链接），而不是硬链接。符号链接类似于Windows系统中的快捷方式，它包含指向另一个文件或目录的引用。
> - **`-f`**：这个选项是“force”的缩写，用于强制覆盖已存在的目标链接，如果没有这个选项，`ln`会在目标链接已存在时停止并报错。
> - **`/usr/sbin/sshd`**：这是原始文件的路径，也就是链接指向的目标。`sshd`是SSH守护进程的可执行文件，通常用于接受SSH连接。
> - **`/tmp/su`**：这是新创建的符号链接的路径。在这个例子中，`su`将作为一个指向`sshd`的符号链接存在于`/tmp`目录下。
>
> ### 第二部分：`/tmp/su -oPort=1234`
>
> - **`/tmp/su`**：这是第一部分中创建的符号链接，现在它将被当作一个可执行文件运行。
> - **`-oPort=1234`**：这是`sshd`守护进程的启动选项。`-o`选项用于指定配置选项，`Port=1234`指示`sshd`在非标准端口1234上监听SSH连接。默认情况下，`sshd`通常在端口22上监听。

![Linux 权限维持（实训）：（2） 执行命令mkdir /run/sshd，创建目录。执行命令ln -sf /usr…](/images/security/sec-d558c33caa9b.webp)

### 2. 登录攻击端，进行ssh连接目标主机

#### （1） 登录拓扑图左侧的攻击端主机，用户名/密码：root/com.1234 。右击桌面空白处，选择Open Terminal Here选项，打开终端，如图所示。执行命令ssh root@192.168.1.2 -p 1234，输入指令yes，确认进行连接，待系统提示输入密码时输入任意字符按下回车键即可。执行命令ifconfig，验证ip，如图所示，IP地址为目标主机的IP地址192.168.1.2。使用root用户ssh连接目标主机成功。

![Linux 权限维持（实训）：（1） 登录拓扑图左侧的攻击端主机，用户名/密码：root/com.1234 。右击桌面…](/images/security/sec-6beac2af503f.webp)
![Linux 权限维持（实训）：（1） 登录拓扑图左侧的攻击端主机，用户名/密码：root/com.1234 。右击桌面…](/images/security/sec-4cba77472162.webp)
