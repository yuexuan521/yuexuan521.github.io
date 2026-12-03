---
title: "利用 Linux 计划任务提权"
date: 2026-08-26T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "提权", "Linux提权", "计划任务"]
description: "通过查看计划任务发现每分钟使用root权限执行一次/tmp目录下的delfile.py脚本文件，通过修改计划任务中的文件进行提权。"
---

## 【实验目的】

通过查看计划任务发现每分钟使用root权限执行一次/tmp目录下的del_file.py脚本文件，通过修改计划任务中的文件进行提权。

## 【知识点】

计划任务

## 【实验原理】

定时任务（cron job）可以用来设置周期执行的命令，提权的原理为计划任务以root权限运行，计划任务中的脚本其他用户有写入的权限，或者脚本所属组为其他用户，则可以进行计划任务提权。

## 【软件工具】

- 服务器：Centos7 1台；防火墙 1台；Kali Linux台；
- 交换机/路由：路由器 1台；
- 软件：ssh

## 【实验拓扑】

![利用 Linux 计划任务提权：【实验拓扑】 配图 1](/images/security/sec-a708a900fd2a.webp)

## 【实验预期】

能够通过Linux计划任务对目标网站服务器进行权限提升。

## 【实验思路】

1.查看Linux计划任务

2.利用Linux计划任务进行提权

## 【实验步骤】

#### 1.查看Linux计划任务

登录实验拓扑图左上方的【攻击机1-kali Linux】，用户名/密码：root/com.1234。右键单击虚拟机桌面空白处，在所弹出的快捷菜单中选择【Open Terminal Here】选项，在【攻击机1-kali Linux】中打开终端窗口，如下图所示。

![利用 Linux 计划任务提权：1.查看Linux计划任务 配图 2](/images/security/sec-6beac2af503f.webp)

在攻击机1-kali Linux终端中以下命令并按下回车，远程连接目标服务器的SSH，202.1.10.57服务器ssh用户名为【admin】，密码为【admin@123】。如下图所示。

```
ssh admin@202.1.10.57
```

![利用 Linux 计划任务提权：1.查看Linux计划任务 配图 3](/images/security/sec-7669787e38b0.webp)

> 注：由单元4中的子任务4.2.2实验中得知202.1.10.57服务器ssh用户名为【admin】，密码为【admin@123】。

#### （3）查看Linux计划任务

输入以下命令并按回车，查看目标服务器计划任务信息。包含一个计划任务每分钟使用root权限执行一次/tmp目录下的del_file.py脚本文件，如下图所示。

```
cat /etc/crontab
```

![利用 Linux 计划任务提权：（3）查看Linux计划任务 配图 4](/images/security/sec-6513128d2d05.webp)

输入以下命令并按回车，查看/tmp/del_file.py文件权限，发现当前脚本文件无SUID权限，但拥有777权限，任何人都可以对其进行编辑修改，如下图所示。

```
ls -al /tmp/del_file.py
```

![利用 Linux 计划任务提权：（3）查看Linux计划任务 配图 5](/images/security/sec-b98ed63fef8d.webp)

#### 2.利用Linux计划任务进行提权

使用cat命令查看/tmp/del_file.py文件，发现会调用rm系统指令，删除/home/backups_old目录下的所有文件，如下图所示。

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 6](/images/security/sec-6f373c254ead.webp)

输入以下命令并按回车，使用vim命令编辑/tmp/del_file.py文件，如下图所示。

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 7](/images/security/sec-508219a31d2b.webp)

按【i】键启用编辑模式，并将【os.system('rm -r /home/backups_old ')】代码中修改为【os.system(‘chmod u+s /bin/bash’)】，如下图所示。

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 8](/images/security/sec-8695075dffe0.webp)

编辑完成后，按下【Esc】键，退出编辑模式，输入 【:wq!】 命令并按下回车键，保存并退出文件编辑模式，如下图所示。

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 9](/images/security/sec-89653d65c43f.webp)

完成计划任务内容变更，等待1分钟后，变更后的del_file.py脚本程序被执行，/bin/bash目录拥有SUID权限。输入以下命令并按回车，验证计划任务运行状态，可以发现修改后的脚本程序被成功执行，如下图所示。

```
ls -al /bin/bash
```

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 10](/images/security/sec-768c9e89ea92.webp)

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 11](/images/security/sec-8b16dad904bc.webp)

输入以下命令并按回车，输入admin用户密码“admin@123”，即可以root权限打开一个bash shell，在新开的Shell中执行whoami，发现当前用户权限为root，，如下图所示。

```
sudo bash -p
```

![利用 Linux 计划任务提权：2.利用Linux计划任务进行提权 配图 12](/images/security/sec-74d10b8177fe.webp)

## 【实验结论】

通过上述实验操作，查看计划任务发现每分钟使用root权限执行一次/tmp目录下的del_file.py脚本文件，通过修改计划任务中的文件进行提权，满足实验预期。
