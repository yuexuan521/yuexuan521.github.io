---
title: "使用 Hydra 工具扫描目标网站弱口令破解"
date: 2026-06-28T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "弱口令"]
description: "介绍弱口令漏洞的危害与常见成因，并使用 Hydra 对目标网站进行口令破解。"
---

## 【实验目的】

理解和掌握Hydra基本参数含义和使用方法。

## 【知识点】

Hydra

## 【实验原理】

**（1）弱口令漏洞**
弱口令漏洞的危害性很高，恶意攻击者可以通过猜测或破解口令来获取系统或应用程序的完全控制权，并可能导致数据泄露、系统崩溃、服务拒绝等严重后果。弱口令漏洞的产生往往是由于用户对口令安全性的重视不够，或者系统管理员没有对口令策略进行严格限制。例如，一个使用弱口令的情况是用户在创建账户时设置了过于简单的口令，如“123456”、“password”、“qwerty”等，或者直接使用了自己的用户名作为口令，这些口令很容易被攻击者使用简单的暴力破解工具或字典进行技术破解。
在渗透测试生命周期中，渗透测试人员必须要重点关注弱口令漏洞，例如简单口令、默认口令、重复使用口令、不正确的口令策略等。

**（2）Hydra**
Hydra是内置于Kali Linux操作系统内的一款开源且功能强大的口令暴力破解工具，广泛用于安全评估、渗透测试和网络审计等场景。它能够使用字典攻击和暴力破解方法尝试多个用户名和口令组合，从而找到目标系统所存在的弱口令漏洞。Hydra工具拥有多协议支持、多种攻击方式、支持多线程、灵活的字典管理和支持代理等功能特点。其中最为重要的一点就是它支持多种协议和服务，包括但不限于SSH 、FTP、HTTP、Telnet、SMTP、POP3、RDP等。渗透测试人员可以通过该工具对目标系统的应用服务进行弱口令暴力破解。但这一切操作必须是在已经得到相关单位授权的情况下进行。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Kali Linux 1台；Windows2016 1台；
- 交换机/路由器：路由器1台，交换机1台；
- 软件：Hydra。

## 【实验拓扑】

![使用 Hydra 工具扫描目标网站弱口令破解：【实验拓扑】 配图 1](/images/security/sec-240cb574762c.webp)

## 【实验思路】

1. Hydra针对RDP服务进行暴力破解；
2. Hydra针对MySQL服务进行暴力破解

## 【实验预期】

能够利用Hydra工具结合指定口令字典对目标系统进行弱口令破解。

## 【实验步骤】

### 1. Hydra针对RDP服务进行暴力破解

登录拓扑图左上方的【攻击机1-kali Linux】，用户名/密码：root/com.1234。右键单击虚拟机桌面空白处，选择【Open Terminal Here】选项，在【攻击机1-kali Linux】中打开终端窗口，如下图所示。

![使用 Hydra 工具扫描目标网站弱口令破解：1. Hydra针对RDP服务进行暴力破解 配图 2](/images/security/sec-6beac2af503f.webp)

输入以下命令并按回车，使用hydra对目标网站进行rdp弱口令暴力破解。在最终结果中可以发现目标服务器管理员administrator的口令为“com.1234”，如下图所示。

```
hydra -l administrator -P /tools/zidian/password.txt -t 20 202.1.10.34 rdp
```

![使用 Hydra 工具扫描目标网站弱口令破解：1. Hydra针对RDP服务进行暴力破解 配图 3](/images/security/sec-3b08745e46f3.webp)

> 注：其中-l参数指定用户名为administrator，-P参数指定口令字典为本地系统中的/tools/zidian/passwords.txt文件，-t参数指定线程数为20（线程数越大，速度越快），目标地址为202.1.10.34，服务名称为rdp。

为了确保使用Hydra工具对目标服务器管理员账户

输入以下命令并按回车，使用rdesktop远程登录目标系统服务器，-u参数指定登录用户名为administrator，-P指定用户口令为com.1234，-0指定目标主机为202.1.10.34:3389。当在远程桌面连接过程中提示是否是否信任此证书时，输入yes指令，如下图所示。

```
rdesktop -u administrator -p com.1234 -0 202.1.10.34:3389
```

![使用 Hydra 工具扫描目标网站弱口令破解：1. Hydra针对RDP服务进行暴力破解 配图 4](/images/security/sec-00efae1d0f56.webp)

![使用 Hydra 工具扫描目标网站弱口令破解：1. Hydra针对RDP服务进行暴力破解 配图 5](/images/security/sec-8bdfcd0aae1f.webp)

登录到远程桌面后，可以发现目标服务部署了Apache版本的安全狗WAF防护软件，如下图所示。

![使用 Hydra 工具扫描目标网站弱口令破解：1. Hydra针对RDP服务进行暴力破解 配图 6](/images/security/sec-a240ff8ca65d.webp)

### 2. Hydra针对MySQL服务进行暴力破解

新建Linux终端并输入以下命令并按回车，尝试Mysql是否开启远程登录配置，发现当前目标数据库服务开启了远程连接功能，提示登录用户名口令错误，如下图所示。

```
mysql -umysqluser1 -p123456 -h 202.1.10.34
```

![使用 Hydra 工具扫描目标网站弱口令破解：2. Hydra针对MySQL服务进行暴力破解 配图 7](/images/security/sec-b0368c0a8f9a.webp)

输入以下命令并按回车，使用hydra对目标系统进行mysql弱口令暴力破解，其中-l参数指定用户名为mysqluser1，使用-P参数指定口令字典为/tools/zidian/password.txt文件，-t参数指定线程数为20，目标为202.1.10.34，服务为mysql。根据扫描结果可以发现当前数据库用户mysqluser1的口令为user1mysql。如下图所示。

```
hydra -l mysqluser1 -P /tools/zidian/password.txt -t 20 202.1.10.34 mysql
```

![使用 Hydra 工具扫描目标网站弱口令破解：2. Hydra针对MySQL服务进行暴力破解 配图 8](/images/security/sec-8b0c7be53982.webp)

输入以下命令并按回车，使用Hydra破解得到的用户密码进行登录目标系统的MySQL数据库，如下图所示。

```
mysql -umysqluser1 -puser1mysql -h 202.1.10.34
```

![使用 Hydra 工具扫描目标网站弱口令破解：2. Hydra针对MySQL服务进行暴力破解 配图 9](/images/security/sec-8ee0fb59ab73.webp)

## 【实验结论】

通过上述实验操作，能够利用Hydra工具结合指定口令字典对门户网站1服务器RDP服务和MySQL数据库进行暴力破解，满足实验预期要求。
