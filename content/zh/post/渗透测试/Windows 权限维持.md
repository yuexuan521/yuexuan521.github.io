---
title: "Windows 权限维持"
date: 2026-06-10T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "权限维持"]
description: "通过 shift 后门、克隆影子账户等方式维持 Windows 主机权限，掌握常见的权限维持手法。"
---

## 【实验目的】

通过使用shift后门和克隆影子账户进行权限维持，了解掌握如何对windows进行权限维持。

## 【知识点】

windows权限维持

## 【实验原理】

沾滞键的目的是为了帮助那些按键有困难的人设计的，在Windows系统下连续按5次shift键后，系统就会执行system32下的sethc.exe，也就是启用了沾滞键。了解该方法的目的在于在完成渗透后能留下后门让攻击者一直拥有主机的管理员权限。

在C盘C:\Windows\System32目录下存在sethc.exe文件，正常情况下会执行sethc.exe文件，但是当我们将cmd.exe文件把sethc.exe文件通过更改名称给覆盖掉，当连续按下5次shift后执行的就是“cmd.exe”文件了。

HKEY_CURRENT_USER管理系统当前的用户信息。在这个根键中保存了本地计算机中存放的当前登录的用户信息，包括用户登录用户名和暂存的密码。在用户登录Windows时，其信息从HKEY_USERS（另一个根键）中相应的项拷贝到HKEY_CURRENT_USER中。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Kali Linux台；
- 交换机/路由：交换机 2台；路由器 1台；
- 软件：cmd

## 【实验拓扑】

![Windows 权限维持：【实验拓扑】 配图 1](/images/security/sec-efc93227313d.webp)

## 【实验预期】

能够分别利用shift粘滞键后门和克隆账户对目标服务器进行权限维持。

## 【实验思路】

1.添加shift后门

2.创建克隆影子账户

## 【实验步骤】

### 1.添加shift后门

#### （1）登录攻击机1-kali Linux

单击上方菜单栏中的【环境申请】按钮启动实验拓扑，选择拓扑图中左上方的【攻击机1-kali Linux】，按右键，在弹出的菜单中选择【控制台】，输入用户名密码root/com.1234，登录【攻击机1-kali Linux】界面，如下图所示。

![Windows 权限维持：（1）登录攻击机1-kali Linux 配图 2](/images/security/sec-efc93227313d.webp)

#### （2）进入目标网站的远程桌面

右键桌面，弹出的菜单栏中选择【Open Terminal Here】，打开操作机终端，如下图所示。

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 3](/images/security/sec-6beac2af503f.webp)

输入以下命令并按回车，使用rdesktop命令远程目标服务器，最后使用800x600的分辨率，如下图所示。

```
rdesktop -u hacker -p Admin@123. 202.1.10.34 -g 800x600
```

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 4](/images/security/sec-7d04ad16193e.webp)

> 注：由第六单元的子任务利用系统配置错误进行提权对其添加用户，用户名为【hacker】，密码为【Admin@123.】。

当显示【Do you trust this certificate （yes/no）?】，输入yes并按回车，弹出目标服务器的远程桌面窗口，等待用户相关配置，至到进入桌面，如下图所示。

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 5](/images/security/sec-41bc7556ff2a.webp)

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 6](/images/security/sec-a2955245791f.webp)

单击开始菜单按钮，在输入框中输入【cmd】，在图上方显示【cmd】图标，右键弹出菜单单击选择【以管理员身份运行】，如下图所示。

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 7](/images/security/sec-2fc01abbf28f.webp)

弹出【用户账户控制】窗口，单击选择【是（y）】按钮，如下图所示。

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 8](/images/security/sec-4c6a9cc5d6ff.webp)

在命令提示符窗口中，输入以下命令并回车，shift启动程序在C盘的Windows/system32目录下为sethc.exe，所以可定位注册表路径`HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options`，需在该路径下添加【sethc.exe】项，如下图所示。

```
reg add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\sethc.exe"
```

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 9](/images/security/sec-c9d34b7bd224.webp)

在命令提示符窗口中，输入以下命令并回车，添加【sethc.exe】项的键为【debugger】，值为【C:\Users\Public\shell.exe】，如下图所示。

```
reg add "HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\sethc.exe" /v debugger /t REG_SZ /d  C:\Windows\System32\cmd.exe
```

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 10](/images/security/sec-fe30c05ef380.webp)

关闭远程窗口，输入以下命令并按回车，使用rdesktop命令远程目标服务器，最后使用800x600的分辨率，如下图所示。

```
rdesktop -u administrator 202.1.10.34 -g 800x600
```

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 11](/images/security/sec-eeea2e7c6d2f.webp)

按5次shift键，弹出命令提示符窗口，并输入whoami回车，显示当前用户为system权限。

![Windows 权限维持：（2）进入目标网站的远程桌面 配图 12](/images/security/sec-fd3e9da84214.webp)

### 2.创建克隆影子账户

#### （1）添加影子账户

单击开始菜单按钮，在输入框中输入【cmd】，在图上方显示【cmd】图标，右键弹出菜单单击选择【以管理员身份运行】，如下图所示。

![Windows 权限维持：（1）添加影子账户 配图 13](/images/security/sec-2fc01abbf28f.webp)

弹出【用户账户控制】窗口，单击选择【是（y）】按钮，如下图所示。

![Windows 权限维持：（1）添加影子账户 配图 14](/images/security/sec-4c6a9cc5d6ff.webp)

在命令提示符窗口中，输入以下命令并回车，添加影子账户【hack$】，密码为【Admin@123】，如下图所示。

```
net user hack$ Admin@123 /add
```

![Windows 权限维持：（1）添加影子账户 配图 15](/images/security/sec-2f94986678ba.webp)

使用【net user】命令查看用户是查看不到【hack$】用户，如下图所示。

![Windows 权限维持：（1）添加影子账户 配图 16](/images/security/sec-abbf7a2c8c8c.webp)

单击下图红框处的图标，打开服务器管理器窗口，如下图所示。

![Windows 权限维持：（1）添加影子账户 配图 17](/images/security/sec-6ad1e371baaf.webp)

打开服务器管理器窗口，依次双击【配置】→【本地用户和组】→【用户】，可看到添加后的【hack$】账户，如下图所示。

![Windows 权限维持：（1）添加影子账户 配图 18](/images/security/sec-532bd2326164.webp)

#### （2）修改注册表权限

单击开始菜单按钮，在输入框中输入【regedit】，在图上方显示【regedit】图标，如下图所示。

![Windows 权限维持：（2）修改注册表权限 配图 19](/images/security/sec-b1ea99bcb720.webp)

弹出【用户账户控制】窗口，单击选择【是（y）】按钮，如下图所示。

![Windows 权限维持：（2）修改注册表权限 配图 20](/images/security/sec-33ae056d42c2.webp)

进入注册表窗口后，依次双击展开【HKEY_LOCAL_MACHINE】→【SAM】→【SAM】，右键【SAM】弹出菜单后，选择【权限】选项，如下图所示。

![Windows 权限维持：（2）修改注册表权限 配图 21](/images/security/sec-9f2ed0732046.webp)

在【安全】选项卡中，单击【Administrators】选项，勾选【Administrators的权限（P）】的完全控制那一列，最后单击【确定】按钮，如下图所示。

![Windows 权限维持：（2）修改注册表权限 配图 22](/images/security/sec-4560c7a26e00.webp)

#### （3）克隆影子账户

在注册表窗口中，按F5刷新，可看到由【SAM】变【+ SAM】，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 23](/images/security/sec-56dd0533355e.webp)

依次双击展开【SAM】→【Domains】→【Account】→【User】→【Names】，可看到该服务器的所有用户，如下图所示

![Windows 权限维持：（3）克隆影子账户 配图 24](/images/security/sec-173b7f515a50.webp)

依次双击展开【SAM】→【Domains】→【Account】→【User】→【Names】→【hack$】，可看到在类型那一列显示【0x3ea】，与在【SAM】→【Domains】→【Account】→【User】→【Names】→【000003EA】类型的值相对应，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 25](/images/security/sec-95685eec461e.webp)

依次双击展开【SAM】→【Domains】→【Account】→【User】→【Names】→【Administrator】，可看到在类型那一列显示【0x1f4】，与在【SAM】→【Domains】→【Account】→【User】→【Names】→【000001F4】类型的值相对应，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 26](/images/security/sec-4e44f7be52d1.webp)

单击【SAM】→【Domains】→【Account】→【User】→【Names】→【000001F4】，在右侧窗口中，双击下图红箭头处的【F】，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 27](/images/security/sec-1d49ad2e4b33.webp)

全选并复制下图红框中的内容，并单击【确定】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 28](/images/security/sec-c878ba0f25c1.webp)

单击【SAM】→【Domains】→【Account】→【User】→【Names】→【000003EA】，在右侧窗口中，双击【F】键值，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 29](/images/security/sec-3e068b2a7ea2.webp)

全选并粘贴替换内容，并单击【确定】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 30](/images/security/sec-a9fb328a002c.webp)
![Windows 权限维持：（3）克隆影子账户 配图 31](/images/security/sec-c80c62e174bc.webp)

右键单击【hack$】选项，弹出菜单后选择【导出】，导出该键值的注册表，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 32](/images/security/sec-2b845f22c16f.webp)

选择保存【hack$】，并保存至桌面，最后单击【保存】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 33](/images/security/sec-ef8f0949b88d.webp)

右键单击【000003EA】选项，弹出菜单后选择【导出】，导出该键值的注册表，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 34](/images/security/sec-d4c9d9445007.webp)

选择保存【3EA】，并保存至桌面，最后单击【保存】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 35](/images/security/sec-7ed85b4e3406.webp)

两者导出桌面，分别为两个文件3EA和hack$，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 36](/images/security/sec-ada510624724.webp)

回到命令提示符窗口中，输入以下命令，分别删除hack$和hacker用户，如下图所示。

```
net user hack$ /del
net user hacker /del
```

![Windows 权限维持：（3）克隆影子账户 配图 37](/images/security/sec-5a52040d8a82.webp)

输入【net user】并按回车键，只看到了三个用户，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 38](/images/security/sec-dac6e5b84824.webp)

双击下图【3EA】文件，导入【3EA】文件到注册表中，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 39](/images/security/sec-5d3d1293d058.webp)

弹出【用户账户控制】窗口，单击选择【是（y）】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 40](/images/security/sec-c784ab79e91d.webp)

弹出注册表编辑器窗口，单击选择【是（y）】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 41](/images/security/sec-68576ed70adc.webp)再次弹出注册表编辑器窗口，单击选择【确定】按钮，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 42](/images/security/sec-b37096aee0e5.webp)

同样导入hack注册表也按此进行导入。 两个注册表文件导入完毕后，按F5刷新，在注册表即可看到，hack用户，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 43](/images/security/sec-7c3c3b974d51.webp)

回到服务器管理器窗口中，可看到hack$和hacker用户已经不显示在此窗口中，同样也只看到了三个用户，如下图所示。

![Windows 权限维持：（3）克隆影子账户 配图 44](/images/security/sec-88fcafa1ee64.webp)

关闭远程窗口，回到Linux终端，输入以下命令并按回车，使用hack$登录远程目标服务器，可发现可以正常登录，如下图所示。

```
rdesktop -u hack$ -p Admin@123 202.1.10.34 -g 1200x600
```

![Windows 权限维持：（3）克隆影子账户 配图 45](/images/security/sec-e761921d19b0.webp)

## 【实验结论】

通过上述实验操作，能够分别利用Shift后门和克隆影子账户方式对目标网站进行权限维持，满足实验预期。
