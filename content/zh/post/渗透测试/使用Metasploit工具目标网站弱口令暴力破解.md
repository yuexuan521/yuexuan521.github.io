---
title: "使用 Metasploit 工具目标网站弱口令暴力破解"
date: 2026-07-02T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "弱口令", "C2框架"]
description: "理解Metasploit工具的基本参数含义和使用方法，掌握如何利用Metasploit工具对目标主机服务进行暴力破解。"
---

## 【实验目的】

理解Metasploit工具的基本参数含义和使用方法，掌握如何利用Metasploit工具对目标主机服务进行暴力破解。

## 【知识点】

Metasploit

## 【实验原理】

Metasploit作为渗透测试重点工具已经出现多次，针对弱口令漏洞，渗透测试人员依然可以借助Metasploit工具进行扫描利用。借助Metasploit工具对该目标Web服务器的弱口令漏洞进行探测。

## 【软件工具】

- 服务器：防火墙 1台；Kali Linux 1台；Windows2016 1台；
- 交换机/路由器：路由器1台；
- 软件：Metasploit。

## 【实验拓扑】

![使用 Metasploit 工具目标网站弱口令暴力破解：【实验拓扑】 配图 1](/images/security/sec-6080774f1f89.webp)

## 【实验思路】

1. 打开Metasploit工具控制台；
2. 配置暴力破解参数并发起暴力破解攻击；
3. 验证用户口令信息有效性。

## 【实验预期】

能够利用Metasploit工具对门户网站2服务器暴力破解，获取目标服务器中admin用户的登录口令信息。

## 【实验步骤】

### 1. 打开Metasploit工具控制台

登录实验拓扑图左上方的【攻击机1-kali Linux】，右键单击虚拟机桌面空白处，选择【Open Terminal Here】选项，在【攻击机1-kali Linux】中打开终端窗口，如下图所示。

![使用 Metasploit 工具目标网站弱口令暴力破解：1. 打开Metasploit工具控制台 配图 2](/images/security/sec-d420f30c07f2.webp)

在攻击机1-kali Linux终端中输入`msfconsole`命令并按下回车键，进入Metasploit控制台界面，如下图所示。

![使用 Metasploit 工具目标网站弱口令暴力破解：1. 打开Metasploit工具控制台 配图 3](/images/security/sec-83ac6d1fe7a1.webp)

### 2. 配置暴力破解参数并发起暴力破解攻击

输入以下命令并按回车，搜索ssh登录相关的模块，可以发现搜索结果中存在auxiliary/scanner/ssh/ssh_login的模块，如下图所示。

```
search ssh_login
```

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 4](/images/security/sec-d243b643b56c.webp)

输入以下命令并按回车，通过use指令对该模块进行调用auxiliary/scanner/ssh/ssh_login的模块，如下图所示。

```
use auxiliary/scanner/ssh/ssh_login
```

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 5](/images/security/sec-c503a74fe2e4.webp)

使用【option】或【show option】命令显示需填写的参数选项，需设置的参数有【RHOST】、【USERNAME】、【PASS_FILE】、【THREADS】，如下图所示。

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 6](/images/security/sec-5f0d27188170.webp)

输入以下命令并按回车，通过set命令设置目标系统IP为门户网站2服务器IP地址，即`202.1.10.57`，如下图所示。

```
set rhost 202.1.10.57
```

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 7](/images/security/sec-f58205b2c2b8.webp)

输入以下命令并按回车，通过set命令设置目标系统ssh用户名为admin，如下图所示。

```
set username admin
```

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 8](/images/security/sec-64c94118931b.webp)

输入以下命令并按回车，通过set命令设置密码字典路径为攻击机本地中的`/tools/zidian/password.txt`，如下图所示。

```
set PASS_FILE /tools/zidian/password.txt
```

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 9](/images/security/sec-5cc5974cd619.webp)

输入以下命令并按回车，通过set命令设置线程数为10 ，如下图所示。

```
set threads 10
```

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 10](/images/security/sec-2cf420ce61b5.webp)

填写完成后，再次【option】命令检查参数是否填写正确，此时所标注参数均已配置成功，如下图所示。

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 11](/images/security/sec-d9e1214fa4f1.webp)

完成攻击模块参数配置后，即可通过run命令开始弱口令暴力破解。根据暴力破解结果显示，门户网站2服务器admin用户的登录口令为admin@123，如下图所示。

![使用 Metasploit 工具目标网站弱口令暴力破解：2. 配置暴力破解参数并发起暴力破解攻击 配图 12](/images/security/sec-3465a0bd4bf7.webp)

### 3. 验证用户口令信息有效性

完成破解后，渗透测试人员即可继续对admin用户登录口令进行验证。在使用ssh admin@202.1.10.57命令登录时，需要输入yes指令确定此次ssh连接。

![使用 Metasploit 工具目标网站弱口令暴力破解：3. 验证用户口令信息有效性 配图 13](/images/security/sec-e90b545800db.webp)

## 【实验结论】

通过上述实验操作，可以利用Metasploit工具暴力破解出门户网站2服务器中admin用户的登录口令，满足实验预期要求。
