---
title: "利用 Linux SUID 特性提权"
date: 2026-08-21T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "提权", "Linux提权"]
description: "通过使用查看具有SUID并可执行的文件，可是具有SUID权限的cp命令通过修改/etc/passwd文件，成功添加test用户具有root权限，了解并掌握SUID权限进行提权。"
---

## 【实验目的】

通过使用查看具有SUID并可执行的文件，可是具有SUID权限的cp命令通过修改/etc/passwd文件，成功添加test用户具有root权限，了解并掌握SUID权限进行提权。

## 【知识点】

SUID权限

## 【实验原理】

SUID（Set User ID）是一种在Linux和Unix系统中用于授权程序执行特权操作的机制。通常，当用户运行程序时，该程序以运行用户的权限来执行。但是，对于某些系统工具或需要特权操作的应用程序，为了确保其正常运行，可以设置SUID位，从而让程序在执行时以文件所有者的权限来运行，而不是运行它的用户的权限。

## 【软件工具】

- 服务器：Centos7 1台；防火墙 1台；Kali Linux台；
- 交换机/路由：路由器 1台；
- 软件：ssh

## 【实验拓扑】

![利用 Linux SUID 特性提权：【实验拓扑】 配图 1](/images/security/sec-a708a900fd2a.webp)

## 【实验预期】

1.查找具有SUID权限可执行的文件
2.利用具有SUID权限可执行的文件进行提权

## 【实验步骤】

### 1.查找具有SUID权限可执行的文件

#### （1）登录攻击机1-kali Linux

单击上方菜单栏中的【环境申请】按钮启动实验拓扑，选择拓扑图中左上方的【攻击机1-kali Linux】，按右键，在弹出的菜单中选择【控制台】，输入用户名密码root/com.1234，登录【攻击机1-kali Linux】界面，如下图所示。

![利用 Linux SUID 特性提权：（1）登录攻击机1-kali Linux 配图 2](/images/security/sec-a708a900fd2a.webp)

#### （2）ssh远程连接目标服务器

登录实验拓扑中的【攻击机1-kali Linux】，用户名/密码：root/com.1234。右键单击虚拟机桌面空白处，在所弹出的快捷菜单中选择【Open Terminal Here】选项，在【攻击机1-kali Linux】中打开终端窗口，如下图所示。

![利用 Linux SUID 特性提权：（2）ssh远程连接目标服务器 配图 3](/images/security/sec-6beac2af503f.webp)

在攻击机1-kali Linux终端中以下命令并按下回车，远程连接目标服务器的SSH，202.1.10.57服务器ssh用户名为“admin”，密码为“admin@123”，如下图所示。

```
ssh admin@202.1.10.57
```

![利用 Linux SUID 特性提权：（2）ssh远程连接目标服务器 配图 4](/images/security/sec-7669787e38b0.webp)

> 注：由单元4中的子任务4.2.2实验中得知202.1.10.57服务器ssh用户名为【admin】，密码为【admin@123】。

#### （3）查找具有SUID权限可执行的文件

输入以下命令并按回车，查看/etc/shadow文件内容，发现访问权限被限制，如下图所示。

```
cat /etc/shadow
```

![利用 Linux SUID 特性提权：（3）查找具有SUID权限可执行的文件 配图 5](/images/security/sec-bcb1351fe070.webp)

输入以下命令并按回车，命令查找拥有SUID权限的程序，可看到cp命令具有【-rwsr-xr-x】，即目标服务器/usr/bin/cp目录包含SUID权限，cp命令所利用的权限为root权限，如下图所示。

```
find / -user root -perm -4000 -exec ls -ldb {} \;
```

![利用 Linux SUID 特性提权：（3）查找具有SUID权限可执行的文件 配图 6](/images/security/sec-fdc8c20e4a1a.webp)

> 注：以下为find命令参数详解：
>
> -user=指定用户为root；
>
> -perm=指定权限；
>
> -4000=指定查询具有SUID的权限；
>
> -exec ls -ldb=指定可执行的权限。

执行下述所给命令，详细查询cp命令是否具备SUID权限。可以确定cp命令确实拥有SUID权限，如下图所示。

```
ls -al /usr/bin/cp
```

![利用 Linux SUID 特性提权：（3）查找具有SUID权限可执行的文件 配图 7](/images/security/sec-ce90e44adf52.webp)

### 2.利用具有SUID权限可执行的文件进行提权

#### （1）使用openssl生成新密码

返回【攻击机1-kali Linux】虚拟机桌面，右键单击桌面空白处，再次打开一个新的终端窗口，如下图所示。

![利用 Linux SUID 特性提权：（1）使用openssl生成新密码 配图 8](/images/security/sec-6beac2af503f.webp)

由于实验操作需要在目标服务器中加入一项用户信息，因此首先需要借助openssl工具生成一个临时用户密码。在终端窗口中执行下述所给命令，使用openssl程序临时生成一个新密码，并将所生成密码进行复制，如下图所示。

```
openssl passwd -1 -salt 1!1@1# Com.1234
```

![利用 Linux SUID 特性提权：（1）使用openssl生成新密码 配图 9](/images/security/sec-df1e274436f6.webp)

> 注：此处密码为随机密码，以实际为准。
>
> 以下为openssl命令参数详解：
>
> passwd参数代表生成一个密码；
>
> -1代表使用MD5方式加密；
>
> -salt包含指定字符串附加加密后密文的密码。

#### （2）修改/etc/passwd文件并成功提权

执行下述所给出的命令，将目标服务器中/etc/passwd文件复制到当前admin用户目录下，并且使用ls命令验证是否成功复制到当前目录，如下图所示。

```
cp  /etc/passwd ./
ls
```

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 10](/images/security/sec-c718bbdef110.webp)

将目标文件拷贝至本地后，需要对其进行编辑，添加恶意用户信息。执行下述所给命令，使用vim命令编辑admin用户当前的passwd文件，如下图所示。

```
vim ./passwd
```

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 11](/images/security/sec-3d4d535271f9.webp)

对/etc/passwd进行编辑添加相应的代码，按【i】键启用编辑模式，并在文件末尾处输入以下内容，其中`xxx`需替换为使用openssl生成的随机密码，如下图所示。

```
test:xxx:0:0:root:/root:/bin/bash
```

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 12](/images/security/sec-1dc357f2f225.webp)

编辑完成后，按下【Esc】键，退出编辑模式，输入 【:wq!】 命令并按下回车键，保存并退出文件编辑模式，如下图所示。

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 13](/images/security/sec-4db8829df27f.webp)

输入以下命令并按回车，使用cp命令将修改后文件复制到/etc/passwd，以及tail /etc/passwd命令查看并验证文件恶意用户名信息添加状态，发现恶意用户名信息被成功添加，如下图所示。

```
cp   ./passwd /etc/passwd
tail /etc/passwd
```

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 14](/images/security/sec-17ee72ed7b73.webp)

使用su命令切换为test用户，输入密码Com.1234，如下图所示。

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 15](/images/security/sec-e285e0fe1a21.webp)

输入以下命令并按回车，查看/etc/shadow文件内容，发现此时的用户身份变成了root用户，并且可以利用该用户身份权限查看/etc/passwd文件信息，如下图所示。

```
cat /etc/shadow
```

![利用 Linux SUID 特性提权：（2）修改/etc/passwd文件并成功提权 配图 16](/images/security/sec-bab1d6beb3b6.webp)

## 【实验结论】

通过上述实验操作，使用查看具有SUID并可执行的文件，可是具有SUID权限的cp命令通过修改/etc/passwd文件，成功添加test用户具有root权限，了解并掌握SUID权限进行提权，符合实验预期。
