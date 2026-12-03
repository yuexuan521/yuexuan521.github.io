---
title: "使用 Burp Suite 工具目标网站弱口令暴力破解"
date: 2026-06-23T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "弱口令", "Burp Suite"]
description: "理解和掌握Burp Suite工具进行数据包抓取等基本使用方法。"
---

## 【实验目的】

1. 理解和掌握Burp Suite工具进行数据包抓取等基本使用方法；
2. 掌握如何利用Burp Suite工具对目标网站登录用户名、口令信息实现暴力破解。

## 【知识点】

Burp Suite

## 【实验原理】

Burp Suite是一款用于Web应用程序安全测试的集成工具，由PortSwigger公司开发，广泛应用于渗透测试、漏洞评估和Web应用程序安全审计等领域。它提供了多种模块和功能，包括代理服务器、漏洞扫描器、爬虫、数据拦截和重放等，能够帮助渗透测试人员检测、攻击和测试Web应用程序的漏洞和安全性。
渗透测试人员可以前往官网地址（https://portswigger.net/burp）下载Burp Suite工具。目前官方提供两个版本：Community Edition（社区版）是免费的，Professional Edition（专业版）则需要支付许可费用，具体可参考自身需求选择适合的版本。需要注意的是，如果使用免费版本（Community Edition），可能会有一些功能上的限制。在第一次运行Burp Suite之前，要求系统本地必须配置Java运行环境。

## 【软件工具】

- 服务器：防火墙 1台；Windows10 1台；Windows2016 1台；
- 交换机/路由器：路由器1台；
- 软件：Burp Siute。

## 【实验拓扑】

![使用 Burp Suite 工具目标网站弱口令暴力破解：【实验拓扑】 配图 1](/images/security/sec-2062fa8a80f3.webp)

## 【实验思路】

1. 访问目标网站并配置代理服务；
2. 抓取数据包并设置攻击参数；
3. 对目标网站发起暴力破解攻击；
4. 验证暴力破解所得信息有效性。

## 【实验预期】

能够使用Burp Suite工具通过暴力破解攻击方式获取目标网站后台管理用户名和口令信息。

## 【实验步骤】

### 1.访问目标网站并配置代理服务

登录实验拓扑图坐下方的【攻击机2-Windows】，选择并双击打开虚拟机桌面的火狐浏览器快捷方式，如图下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 2](/images/security/sec-f306b26f55f7.webp)

在地址栏中输入`http:202.1.10.57/wp-login.php`并按回车,进入后台登录页面，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 3](/images/security/sec-503a29051334.webp)

继续在后台登录页面中填入任意用户名和密码，输入错误的用户名【123456】和密码【123456】，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 4](/images/security/sec-e461eff83d50.webp)

单击火狐浏览器右上角【三】图标，弹出菜单栏，单击选择【选项】，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 5](/images/security/sec-a48c18273a66.webp)

依次单击【常规】→网络设置的【设置】按钮，进入火狐浏览器代理窗口，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 6](/images/security/sec-214557d016d5.webp)

单击【手动配置代理】单选按钮，并单击【确定】按钮，完成浏览器代理服务配置，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 7](/images/security/sec-28c3c829dfe7.webp)

完成火狐浏览器代理配置后，设置Burp Suite工具代理地址与火狐浏览器代理地址一致。
双击桌面上的【BurpSuiteCommunity.exe】图标，打开BurpSuite工具，弹出窗口依次单击【Leave】→【Next】→【Start Burp】，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 8](/images/security/sec-9c9377f06cb4.webp)
![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 9](/images/security/sec-f657edcef315.webp)
![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 10](/images/security/sec-0a66ebd8c387.webp)

弹出Burp Suite工具窗口后，单击【Proxy】选项卡，并单击【Options】选项卡，查看Burp Suite工具代理配置是否与火狐浏览器代理服务配置一致，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：1.访问目标网站并配置代理服务 配图 11](/images/security/sec-3da6c0d36504.webp)

### 2.抓取数据包并设置攻击参数

单击【Intercept】选项卡，并单击【Intercept is off】按钮，直至【Interccept is off】按钮变【Interccept is on】按钮，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 12](/images/security/sec-ab8fcb59c1ff.webp)

返回火狐浏览器，在已填完任意用户名和密码内容的网站后台管理页面中，点击【login】按钮，发送登录请求数据包，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 13](/images/security/sec-259b4a987c56.webp)

此时BurpSutie工具抓取到相应请求数据包，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 14](/images/security/sec-8bdd10fe892c.webp)

若要对目标网站登录密码进行弱口令爆破，可以利用Burp Suite工具中的Intruder模块，右键点击数据包内容窗口空白处，选择【Send to Intruder】选项，将登录请求数据包发送至Intruder模块，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 15](/images/security/sec-dacba3185ba7.webp)

单击Intruder模块菜单，进入Intruder模块，可以发现所发送的请求数据中部分字段值被标记为可变参数，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 16](/images/security/sec-8ec68cacc0ea.webp)

为了能够对特定参数内容进行暴力破解，因此需要清除数据包中存在的所有标记参数，然后将log和pwd字段的值设置为标记参数。在Intruder模块的Positions选项中，单击【Clear §】按钮清除所有默认的标记参数，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 17](/images/security/sec-fc9893391b95.webp)

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 18](/images/security/sec-359b1b64cf50.webp)

将请求数据包中的log字段的值标记为可变参数。选择在【log=】后面【123456】，单击【Add §】按钮，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 19](/images/security/sec-0f7afe9d2d2b.webp)

将请求数据包中的pwd字段的值标记为可变参数。选择在【pwd=】后面【123456】，单击【Add §】按钮，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 20](/images/security/sec-cf2878e80b32.webp)

由于此次暴力破解攻击需要对目标管理后台中的用户名和密码两个参数同时进行，因此此时需要修改攻击类型为“Cluster bomb”。在【Attack type】下拉菜单设置为【Cluster Bomb】，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 21](/images/security/sec-bc732cfeb442.webp)

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 22](/images/security/sec-20568f778916.webp)

接下来需要设置攻击模块所要搭载的攻击载荷。单击Intruder模块的Payload选项，首先设置针对log可变参数的攻击载荷，单击下方【Payload Options [Simple list]】的【load】按钮，加载攻击机本地位于桌面下工具路径下名为“username.txt”的字典文件，如下图所示。
::: hljs-center0

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 23](/images/security/sec-7270ca563837.webp)

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 24](/images/security/sec-1fa87012d673.webp)

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 25](/images/security/sec-c097aa4d245c.webp)

:::

继续设置针对pwd可变参数的攻击载荷。单击下方【Payload Set】下拉菜单，选择【2】。然后单击下方【Payload Options [Simple list]】的【load】按钮，加载攻击机本地位于桌面下工具路径下名为“password.txt”的字典文件，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 26](/images/security/sec-b4e7fb960c99.webp)

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 27](/images/security/sec-1ff524956a39.webp)

![使用 Burp Suite 工具目标网站弱口令暴力破解：2.抓取数据包并设置攻击参数 配图 28](/images/security/sec-e98b5c52fa64.webp)

### 3.对目标网站发起暴力破解攻击

完成所有攻击参数配置后，单击【Start attack】按钮，对目标网站发起暴力破解攻击，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：3.对目标网站发起暴力破解攻击 配图 29](/images/security/sec-804af544c990.webp)

在暴力破解攻击过程中，若工具弹出提示对话框，点击【ok】按钮即可，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：3.对目标网站发起暴力破解攻击 配图 30](/images/security/sec-c969c28a407f.webp)

当执行Burp Suite工具在执行暴力破解任务时，会将所配置的两组攻击载荷进行按序组合，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：3.对目标网站发起暴力破解攻击 配图 31](/images/security/sec-d6cc4fe7df97.webp)

单击【length】一列，可看到当Payload1值为【wordpress】，Payload2值为Wordpress@123时，状态码与长度不同于其他组合，因此可以判断当前网站存在一个名为“wordpress”的后台管理账户，其登录口令为“Wordpress@123”，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：3.对目标网站发起暴力破解攻击 配图 32](/images/security/sec-c48670fa9f45.webp)

### 4.验证暴力破解所得信息有效性

此时可对所获得的用户名和口令信息进行有效性验证。进入Proxy模块的Intercept选项，然后单击【Intercept is off】按钮，将【Interccept is on】字样按钮状态修改为【Interccept is 0ff】字样按钮，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：4.验证暴力破解所得信息有效性 配图 33](/images/security/sec-6582fa5dd746.webp)

回到浏览器窗口，重新在地址栏中输入`http:202.1.10.57/wp-login.php`并按回车,进入后台登录页面，分别填入已获得用户名和密码信息，然后点击【Log In】按钮，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：4.验证暴力破解所得信息有效性 配图 34](/images/security/sec-f8f3dda077b4.webp)

成功登录后台，如下图所示。

![使用 Burp Suite 工具目标网站弱口令暴力破解：4.验证暴力破解所得信息有效性 配图 35](/images/security/sec-e5749b75f4f8.webp)

## 【实验结论】

通过上述实验操作，能够使用Burp Suite工具通过暴力破解方式获得管理后台的账号信息，并且能够依据所获得信息实现目标网站管理后台登录，满足实验预期要求。
