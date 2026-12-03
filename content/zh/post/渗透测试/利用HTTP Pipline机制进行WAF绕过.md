---
title: "利用 HTTP Pipeline 机制进行 WAF 绕过"
date: 2026-08-11T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "WAF绕过"]
description: "理解和掌握使用HTTP Pipeline机制进行WAF绕过的原理和利用方法。"
---

## 【实验目的】

理解和掌握使用HTTP Pipline机制进行WAF绕过的原理和利用方法。

## 【知识点】

HTTP Pipeline

## 【实验原理】

HTTP Pipeline（管线化）是一种用于提高Web浏览器和Web服务器之间通信效率的技术。它允许客户端（通常是Web浏览器）在不等待响应的情况下发送多个HTTP请求，从而减少了请求和响应之间的延迟。
在传统的HTTP协议中，客户端通常需要等待服务器响应一个请求，然后才能发送下一个请求。这意味着在多次请求的情况下，每个请求都需要等待上一个请求的响应，导致了不必要的延迟。HTTP管线化解决了这个问题。
HTTP管线化允许客户端在不等待上一个请求的响应时继续发送后续请求。客户端可以将多个HTTP请求一次性发送给服务器，而服务器则尽可能快地响应这些请求。这样，多个请求可以在更短的时间内完成，提高了通信效率和性能。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Windows 10 1台；
- 交换机/路由：交换机 2台；路由器 1台；
- 软件：火狐浏览器，BurpSuite

## 【实验拓扑】

![利用 HTTP Pipeline 机制进行 WAF 绕过：【实验拓扑】 配图 1](/images/security/sec-4434cfda4fc0.webp)

## 【实验思路】

1. 访问目标网站并设置代理服务；
2. 关闭Burp Suite工具内容长度更新功能；
3. 开启Burp Suite工具数据包拦截功能并抓取正常访问数据包发送至【Repeater】模块；
4. 构造恶意请求数据包并对其进行拦截；
5. 组合正常访问请求数据包与恶意请求数据包，对目标网站进行WAF绕过。

## 【实验预期】

能够使用Burp Suite工具，利用HTTP Pipline机制对目标网站进行WAF绕过，获取目标网站用户信息。

## 【实验步骤】

### 1.访问目标网站并设置代理服务

登录实验拓扑图左下方的【攻击机2-Windows】，选择并打开虚拟机桌面中的火狐浏览器。在浏览器的地址栏中输入URL地址：`http://202.1.10.34:8080/sqltestphp.php`并按回车键，访问目标网站页面，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 2](/images/security/sec-71e5246a2d09.webp)

通过F12键功能键打开浏览器开发者工具界面，单击【HackBar】选项卡。单击HackBar插件左侧的【Load URL】按钮，并勾选下方【Post data】选项，在所显示的post数据文本框中填写内容：`id=1`，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 3](/images/security/sec-c42c42068a03.webp)

完成请求构造后，单击HackBar插件中的【Execute】按钮，可发现所发送请求被服务器正常解析，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 4](/images/security/sec-e9d060cbe1fd.webp)

接下来需要为浏览器配置网络代理，配合Burp Suite工具抓取数据包。单击火狐浏览器右上角【三】图标，弹出菜单栏，单击选择【设置】按钮，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 5](/images/security/sec-a48c18273a66.webp)

依次单击【常规】→【设置】按钮，进入火狐浏览器代理窗口，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 6](/images/security/sec-214557d016d5.webp)

单击【手动配置代理】单选按钮，并单击【确定】按钮，完成浏览器代理服务配置，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 7](/images/security/sec-28c3c829dfe7.webp)

双击桌面上的【BurpSuiteCommunity.exe】图标，打开BurpSuite工具，弹出窗口依次单击【Leave】→【Next】→【Start Burp】，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 8](/images/security/sec-9c9377f06cb4.webp)
![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 9](/images/security/sec-f657edcef315.webp)
![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 10](/images/security/sec-0a66ebd8c387.webp)

弹出BurpSuite工具窗口后，单击【Proxy】选项卡，并单击【Options】选项卡，查看BurpSuite工具代理配置是否与火狐浏览器代理服务配置一致，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：1.访问目标网站并设置代理服务 配图 11](/images/security/sec-3da6c0d36504.webp)

### 2.关闭Burp Suite工具内容长度更新功能

单击Burp Suite工具菜单栏中【Repeater】选项，将【Update Content-Length】前的对勾去掉，关闭内容长度更新功能，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：2.关闭Burp Suite工具内容长度更新功能 配图 12](/images/security/sec-e082850278ce.webp)

### 3.开启Burp Suite工具数据包拦截功能并抓取正常访问数据包发送至【Repeater】模块

单击【Intercept】选项卡，并单击【Intercept is off】按钮，将【Interccept is off】按钮状态修改为【Interccept is on】状态按钮，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：3.开启Burp Suite工具数据包拦截功能并抓取正常访问…](/images/security/sec-6582fa5dd746.webp)

![利用 HTTP Pipeline 机制进行 WAF 绕过：3.开启Burp Suite工具数据包拦截功能并抓取正常访问…](/images/security/sec-23e813144bcf.webp)

在火狐浏览器中点击HackBar插件中的【Execute】按钮，重新发送请求数据包，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：3.开启Burp Suite工具数据包拦截功能并抓取正常访问…](/images/security/sec-4a87640433df.webp)

提交访问请求后，Burp Suite工具会将其数据进行拦截。拦截到所提交的POST请求数据包后，右键单击数据包内容空白处，选择【Send to Repeater】选项，将数据包发送至Repeater模块，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：3.开启Burp Suite工具数据包拦截功能并抓取正常访问…](/images/security/sec-d9e791f76210.webp)

单击【Repeater】选项卡，进入Repeater配置窗口，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：3.开启Burp Suite工具数据包拦截功能并抓取正常访问…](/images/security/sec-ff08cd88ed79.webp)

### 4.构造恶意请求数据包并对其进行拦截

切换至火狐浏览器界面，在Hackbar插件的Post数据提交框中输入以下POC内容，单击【Execute】按钮，如下图所示。

```
id=1%27/*%21union%20select%201,user*/()%23
```

![利用 HTTP Pipeline 机制进行 WAF 绕过：4.构造恶意请求数据包并对其进行拦截 配图 18](/images/security/sec-67f536abcbf9.webp)

返回Burp Suite工具数据包拦截界面，单击【Forward】按钮直至出现下图数据包内容，Burp Suite截获post数据包，并对所拦截数据包内容全选复制，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：4.构造恶意请求数据包并对其进行拦截 配图 19](/images/security/sec-25a46597879c.webp)

### 5.组合正常访问请求数据包与恶意请求数据包，对目标网站进行WAF绕过

单击【Repeater】选项卡，将鼠标光标停留至正常访问请求数据包内容最后处，然后将已复制的恶意请求数据包内容粘贴至其后，构造用于目标网站服务器能够“正常”解析的数据包，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：5.组合正常访问请求数据包与恶意请求数据包，对目标网站进行W…](/images/security/sec-34d248a8347f.webp)

由于进行WAF绕过主要依靠HTTP协议的Pipeline传输机制，因此需要将正常数据包中第10行代码由“Connection：close”状态改为“Connection：keep-alive”。如此，目标网站服务器在进行请求数据包解析时会依次解析恶意请求数据包中的内容，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：5.组合正常访问请求数据包与恶意请求数据包，对目标网站进行W…](/images/security/sec-f1a371578073.webp)

单击【Send】按钮提交请求数据表，根据目标网站响应数据包可以发现目标网站WAF被绕过，并成功显示相关用户信息，如下图所示。

![利用 HTTP Pipeline 机制进行 WAF 绕过：5.组合正常访问请求数据包与恶意请求数据包，对目标网站进行W…](/images/security/sec-e255865d8590.webp)

## 【实验结论】

通过上述实验操作，能够使用Burp Suite工具，利用HTTP Pipline机制对目标网站进行WAF绕过，获得目标网站用户信息，满足实验预期要求。
