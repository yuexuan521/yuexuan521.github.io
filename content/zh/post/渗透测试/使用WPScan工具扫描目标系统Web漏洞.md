---
title: "使用 WPScan 工具扫描目标系统 Web 漏洞"
date: 2026-07-16T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "漏洞扫描"]
description: "使用WPScan对目标主机系统进行Web漏洞扫描，根据扫描结果判断目标系统存在的Web漏洞。"
---

## 【实验目的】

使用WPScan对目标主机系统进行Web漏洞扫描，根据扫描结果判断目标系统存在的Web漏洞。

## 【知识点】

WPScan、WordPress。

## 【实验原理】

WPScan是Kali Linux默认自带的一款基于命令行的漏洞扫描工具，它采用Ruby编写，能够扫描WordPress网站中的多种安全漏洞，其中包括WordPress本身的漏洞、插件漏洞和主题漏洞。能够协助渗透测试人员完成漏洞分析。最新版本WPScan的数据库中包含超过18000种插件漏洞和2600种主题漏洞，并且支持最新版本的WordPress。值得注意的是，它不仅能够扫描类似robots.txt这样的敏感文件，而且还能够检测当前已启用的插件和其他功能。
WPScan提供了多种功能和选项来扫描WordPress网站的安全性，包括插件和主题扫描、用户爆破、漏洞扫描、用户识别等。其次，当扫描任务结束后，WPScan会生成一个详细的报告，其中包含发现的漏洞、用户名、口令参数等信息。报告还将显示漏洞的严重程度、修复建议以及参考链接。除此之外，渗透测试人员还需要定期使用wpscan –update命令更新漏洞库，以获取最新的漏洞信息。
WPScan提供了丰富的命令行参数来定制和控制扫描过程，包括目标URL、枚举选项、插件检测、口令字典、代理设置等。通过灵活使用这些参数，可以根据具体需求进行定制化的WordPress安全扫描。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Kali Linux 1台；Windows2016 1台；
- 交换机/路由器：路由器1台；
- 软件：WPScan。

## 【实验拓扑】

![使用 WPScan 工具扫描目标系统 Web 漏洞：【实验拓扑】 配图 1](/images/security/sec-8c548acfe21c.webp)

## 【实验思路】

1. 测试目标网站是否可以正常访问；
2. 使用WPScan对目标网站进行漏洞扫描。

## 【实验预期】

通过WPScan工具扫描出目标网站相关漏洞信息。

## 【实验步骤】

### 1. 测试目标网站是否可以正常访问

登录拓扑图左上方的【攻击机1-kali Linux】，用户名/密码：root/com.1234。单击虚拟机桌面左上角的菜单栏图标，在右侧找到【Web Browser】，单击【Web Browser】打开浏览器，如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：1. 测试目标网站是否可以正常访问 配图 2](/images/security/sec-4644c2be2975.webp)

首先访问目标网站，在浏览器的地址栏中输入URL地址：`http://202.1.10.57`，发现目标网站可以正常访问，如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：1. 测试目标网站是否可以正常访问 配图 3](/images/security/sec-d1fa74ff9caf.webp)

### 2. 使用WPScan对目标网站进行漏洞扫描

在【攻击机1-kali Linux】虚拟机中右键单击桌面空白处，选择【Open Terminal Here】选项，在【攻击机1-kali Linux】中打开终端窗口，如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：2. 使用WPScan对目标网站进行漏洞扫描 配图 4](/images/security/sec-6beac2af503f.webp)

输入以下命令并按回车，使用wpscsan扫描工具扫描目标系统Web站点，当提示【Do you want to update now】按回车即可，如下图所示。

```
wpscan --url http://202.1.10.57
```

![使用 WPScan 工具扫描目标系统 Web 漏洞：2. 使用WPScan对目标网站进行漏洞扫描 配图 5](/images/security/sec-1753f00356cc.webp)

扫描完成后查看扫描结果，可以判断当前Wordpress站点开启了XML-RPC功能，并且存在xmlrpc.php文件（XML-RPC是WordPress的一项功能，可以实现数据传输，其中HTTP作为传输机制，XML作为编码机制），如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：2. 使用WPScan对目标网站进行漏洞扫描 配图 6](/images/security/sec-568e4c264e7b.webp)

通过扫描结果可以发现，目标站点启用了WP-Cron，可能存在拒绝服务（Dos）攻击，如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：2. 使用WPScan对目标网站进行漏洞扫描 配图 7](/images/security/sec-3b740ebc6a90.webp)

通过扫描结果发现目标系统所使用的Wordpress版本为3.8.1，可结合该版本所存在的漏洞进行分析，如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：2. 使用WPScan对目标网站进行漏洞扫描 配图 8](/images/security/sec-206c483572dd.webp)

当前Wordpress所使用的主题样式版本过于陈旧，可能存在主题样式漏洞，如下图所示。

![使用 WPScan 工具扫描目标系统 Web 漏洞：2. 使用WPScan对目标网站进行漏洞扫描 配图 9](/images/security/sec-74ab8277d979.webp)

## 【实验结论】

通过上述实验操作，对目标网站利用WPScan工具进行漏洞扫描，可以扫描出目标系统Web可能存在的漏洞，满足实验预期要求。
