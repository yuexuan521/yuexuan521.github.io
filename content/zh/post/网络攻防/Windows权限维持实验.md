---
title: "Windows 权限维持实验"
date: 2026-02-16T09:00:00+08:00
categories: ["网络攻防"]
tags: ["网络攻防", "权限维持"]
description: "利用Windows系统自带的net user、copy、attrib命令，通过搭配命令相关参数达到对Windows系统权限维持的目的。"
---

## 【实验目的】

利用Windows系统自带的net user、copy、attrib命令，通过搭配命令相关参数达到对Windows系统权限维持的目的。

## 【知识点】

掌握隐藏账户的创建与发现、shift后门实现及程序文件隐藏命令。

## 【实验原理】

通过Windows系统自带的命令及功能进行巧妙运用，进一步实现对Windows系统权限的维持。

## 【实验设备】

- 主机终端：Windows2008主机*1台。

## 【实验思路】

1. 隐藏系统用户。
2. Shift后门。
3. 隐藏文件。

## 【实验步骤】

### 1. 隐藏系统用户

#### （1） 登录操作机，用户名/密码：administrator/com.1234。单击桌面左下角的【开始】菜单，在搜索框内输入cmd，打开命令窗口，如图所示。创建用户账号并属于管理员组，执行命令如下：

```
net user hack$ 123456Pp. /add && net localgroup administrators hack$ /add
```

用户名后面加$时，说明该账户属于隐藏账户，执行命令net user，查看账户时并未显示出该账户，如图所示。

![Windows 权限维持实验：（1） 登录操作机，用户名/密码：administrator/com.1234。单击桌面…](/images/security/sec-e03d0e6ac3cf.webp)
![Windows 权限维持实验：（1） 登录操作机，用户名/密码：administrator/com.1234。单击桌面…](/images/security/sec-831462106448.webp)

#### （2） 查看通过命令创建的隐藏账户。右击桌面左侧的【计算机】，选择【管理(G)】选项，如图所示。依次双击【配置】→【本地用户和组】→【用户】，可以查看到hack$用户，如图所示。

![Windows 权限维持实验：（2） 查看通过命令创建的隐藏账户。右击桌面左侧的【计算机】，选择【管理(G)】选项，如…](/images/security/sec-6c68493ba18c.webp)
![Windows 权限维持实验：（2） 查看通过命令创建的隐藏账户。右击桌面左侧的【计算机】，选择【管理(G)】选项，如…](/images/security/sec-2250fdd96b2c.webp)

#### （3） 这时可通过注册表克隆用户，使用命令和服务器管理器查看都无法发现此类用户。在上述已经通过命令创建了hack隐藏用户的基础上，执行命令regedit.exe，打开注册表，如图所示。从注册表按照路径HKEY_LOCAL_MACHINE\SAM\SAM\Domains\Account\Users\Names\找到隐藏用户hack。其中000001F4是Administrator账户在系统中的权限值，000003E8是hack$账户在系统中的权限值，如图所示。

![Windows 权限维持实验：（3） 这时可通过注册表克隆用户，使用命令和服务器管理器查看都无法发现此类用户。在上述已…](/images/security/sec-59f5d6af16d2.webp)
![Windows 权限维持实验：（3） 这时可通过注册表克隆用户，使用命令和服务器管理器查看都无法发现此类用户。在上述已…](/images/security/sec-0563c53f1d96.webp)

#### （4） 分别右键000001F4、000003E8、hack$三项，选择【导出(E)】选项，如图所示。将对应值从注册表中导出到桌面上，为了区分导出的值，把对应的导出值命名与注册表一致，单击【保存】按钮，如图所示。

![Windows 权限维持实验：（4） 分别右键000001F4、000003E8、hack$三项，选择【导出(E)】选…](/images/security/sec-88b268ed48a9.webp)
![Windows 权限维持实验：（4） 分别右键000001F4、000003E8、hack$三项，选择【导出(E)】选…](/images/security/sec-d76fd7abb8c4.webp)

#### （5） 注册表三项值全部导出后，如图所示。(000001F4、000003E8、hack$)

![Windows 权限维持实验：（5） 注册表三项值全部导出后，如图所示。(000001F4、000003E8、hack…](/images/security/sec-f68f82ac0835.webp)

#### （6） 右击000001F4.reg文件，单击【编辑】选项打开该文件，如图所示。用同样方式打开文件，将000003E8.reg文件中“F”字段的值替换成000001F4.reg文件中“F”字段的值，进行保存,如图所示。

![Windows 权限维持实验：（6） 右击000001F4.reg文件，单击【编辑】选项打开该文件，如图所示。用同样方…](/images/security/sec-c7be6c432b16.webp)

#### （7） 使用net user hack$ /del命令删除hack$用户，如图所示。

![Windows 权限维持实验：（7） 使用net user hack$ /del命令删除hack$用户，如图所示。 配…](/images/security/sec-ca6fca391be7.webp)

#### （8） 分别双击导出的000003E8.reg和hack$.reg文件，单击【是(Y)】以及【确定】按钮进行创建用户，如图所示。

![Windows 权限维持实验：（8） 分别双击导出的000003E8.reg和hack$.reg文件，单击【是(Y)】…](/images/security/sec-b03930d033b0.webp)
![Windows 权限维持实验：（8） 分别双击导出的000003E8.reg和hack$.reg文件，单击【是(Y)】…](/images/security/sec-95de8da52b48.webp)
![Windows 权限维持实验：（8） 分别双击导出的000003E8.reg和hack$.reg文件，单击【是(Y)】…](/images/security/sec-9be3c2706088.webp)
![Windows 权限维持实验：（8） 分别双击导出的000003E8.reg和hack$.reg文件，单击【是(Y)】…](/images/security/sec-60f9e223b03c.webp)

#### （9） 通过这种方式创建的用户只能通过执行命令net user hack$以及查看注册表来进行发现隐藏账户。

### 2. shift后门

利用shift后门进行权限维持是一种比较经典的维权方法，按照C:\Windows\System32路径找到sethc.exe程序。通过执行DOS命令复制cmd.exe程序名称命名为sethc.exe并且把原来的sethc.exe替换掉。在登录界面的时候连续按下5次Shift键，系统就会以system权限运行cmd.exe。此时cmd.exe程序就具有了管理员权限了，如此一来，只要利用cmd加一个管理员用户就可以登录进去，实现隐藏后门。

#### （1） 运行命令窗口并执行命令copy C:\Windows\System32\cmd.exe C:\Windows\System32\sethc.exe，覆盖时输入yes，如图所示。

![Windows 权限维持实验：（1） 运行命令窗口并执行命令copy C:\Windows\System32\cmd.…](/images/security/sec-1a6589cf9ea6.webp)

#### （2） 在注销或重启系统在登录账号的时候，直接按5次Shift键，出现命令窗口，如图所示。

#### ![Windows 权限维持实验：（3) 以system权限创建一个hack管理员账号，执行命令net user hack…](/images/security/sec-0b64abe3769b.webp)（3) 以system权限创建一个hack管理员账号，执行命令net user hack 123456 /add和net localgroup administrators hack /add，并执行命令net localgroup administrators，查看hack账号所属组，如图所示。

![Windows 权限维持实验：（3) 以system权限创建一个hack管理员账号，执行命令net user hack…](/images/security/sec-4d543bd48e7a.webp)

#### （4） 创建hack账户后，关闭命令窗口，单击【取消】按钮，按CTRL+ALT+DELETE登录，登录页面显示出创建的hack账户，如图所示。

![Windows 权限维持实验：（4） 创建hack账户后，关闭命令窗口，单击【取消】按钮，按CTRL+ALT+DELE…](/images/security/sec-b5dae6053e3a.webp)

#### （5） 单击hack用户，输入密码123456进行登录，打开命令终端查看当前登录用户身份，如图所示。

![Windows 权限维持实验：（5） 单击hack用户，输入密码123456进行登录，打开命令终端查看当前登录用户身份…](/images/security/sec-f2b460a31e54.webp)

### 3. 隐藏文件

当攻击到目标主机后，需要上传木马文件进行提权，为避免上传的木马后门被发现，可以使用attrib命令将文件隐藏。attrib参数：+s设置系统属性，-s取消系统属性；+h设置隐藏属性，-h取消隐藏属性。

#### （1） 切换回administrator管理员用户，对C盘的test.exe文件进行操作演示，实现文件隐藏。进入C盘找到test.txt文件所属目录后输入cmd，如图所示。

![Windows 权限维持实验：（1） 切换回administrator管理员用户，对C盘的test.exe文件进行操作…](/images/security/sec-3b360d5cdc87.webp)

#### （2） 输入cmd后敲回车键，在命令窗口执行命令attrib test.txt +s +h，可发现test.txt文件将被隐藏，如图所示。

![Windows 权限维持实验：（2） 输入cmd后敲回车键，在命令窗口执行命令attrib test.txt +s +…](/images/security/sec-2250ec99d4ba.webp)

#### （3） 取消test.txt隐藏。执行命令attrib test.txt -s -h –r，进行取消隐藏，如图所示。

![Windows 权限维持实验：（3） 取消test.txt隐藏。执行命令attrib test.txt -s -h –…](/images/security/sec-c3119baf801f.webp)
