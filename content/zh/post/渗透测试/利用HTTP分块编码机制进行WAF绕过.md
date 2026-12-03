---
title: "利用 HTTP 分块编码机制进行 WAF 绕过"
date: 2026-08-16T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "WAF绕过"]
description: "理解和掌握Burp Suite工具中数据包分块插件的配置和使用。"
---

## 【实验目的】

理解和掌握Burp Suite工具中数据包分块插件的配置和使用；

理解和掌握利用HTTP分块编码机制对目标系统WAF进行绕过的方法。

## 【知识点】

HTTP分块

## 【实验原理】

HTTP分块编码（HTTP Chunked Encoding）是一种HTTP协议的传输编码方式，允许数据以块的形式进行传输，而不需要等待整个消息完全生成。这种编码方式常用于传输动态生成的、大小未知的响应内容，或者用于流式传输数据。
使用分块编码时，需要指定HTTP协议标头参数Transfer-Encoding的值。当值为chunked时，表示数据以一系列块的形式进行发送。在这种情况下，Content-Length参数会被忽略，并且在每个块的开头，渗透测试人员需要以十六进制格式添加当前块的长度。
HTTP分块编码允许将数据分割成一系列块（chunks），每个块包含了一段数据和该段数据的大小信息。每个块以该块的大小开始，接着是回车换行符（\r\n），然后是数据本身，再接着是另一个回车换行符（\r\n）。最后的块大小为0，表示消息结束。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Windows 10 1台；
- 交换机/路由：交换机 2台；路由器 1台；
- 软件：火狐浏览器，BurpSuite

## 【实验拓扑】

![利用 HTTP 分块编码机制进行 WAF 绕过：【实验拓扑】 配图 1](/images/security/sec-4434cfda4fc0.webp)

## 【实验思路】

1. 访问目标网站并配置代理功能；
2. 抓取请求数据包并进行恶意访问；
3. 在Burp Suite工具中导入数据包分块插件；
4. 对目标网站进行WAF绕过，查询数据表名称信息；
5. 对目标网站进行WAF绕过，查询数据表字段名称信息；
6. 对目标网站进行WAF绕过，查询数据表字段内容信息。

## 【实验预期】

能够通过Brup Suite工具借助数据包分块插件的形式，利用HTTP分块编码机制对目标网站进行WAF绕过，查询出目标系统管理员信息。

## 【实验步骤】

### 1.访问目标网站并配置代理功能

登录实验拓扑图坐下方的【攻击机2-Windows】，选择并打开虚拟机桌面的火狐浏览器,在浏览器地址栏中输入URL地址：`http://202.1.10.34:8080`，访问目标网站，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 2](/images/security/sec-ec231376a3cb.webp)

单击火狐浏览器右上角【三】图标，弹出菜单栏，单击选择【设置】按钮，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 3](/images/security/sec-a48c18273a66.webp)

依次单击【常规】→【设置】按钮，进入火狐浏览器代理窗口，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 4](/images/security/sec-214557d016d5.webp)

单击【手动配置代理】单选按钮，并单击【确定】按钮，完成浏览器代理服务配置，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 5](/images/security/sec-28c3c829dfe7.webp)

双击桌面上的【BurpSuiteCommunity.exe】图标，打开BurpSuite工具，弹出窗口依次单击【Leave】→【Next】→【Start Burp】，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 6](/images/security/sec-9c9377f06cb4.webp)
![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 7](/images/security/sec-f657edcef315.webp)
![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 8](/images/security/sec-0a66ebd8c387.webp)

弹出BurpSuite工具窗口后，单击【Proxy】选项卡，并单击【Options】选项卡，查看BurpSuite工具代理配置是否与火狐浏览器代理服务配置一致，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 9](/images/security/sec-3da6c0d36504.webp)

单击【Intercept】选项卡，并单击【Intercept is off】按钮，直至【Interccept is off】按钮变【Interccept is on】按钮，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 10](/images/security/sec-6582fa5dd746.webp)

![利用 HTTP 分块编码机制进行 WAF 绕过：1.访问目标网站并配置代理功能 配图 11](/images/security/sec-23e813144bcf.webp)

### 2.抓取请求数据包并进行恶意访问

回到浏览器，输入任意用户名和密码信息，如用户名为admin，密码为ADMIN， 单击【Log in】按钮提交登录请求，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：2.抓取请求数据包并进行恶意访问 配图 12](/images/security/sec-54bc5940e32c.webp)

返回Burp Suite工具数据包拦截窗口，此时拦截到一个POST请求方法的数据包。右键单击数据包内容窗口空白处，选择【Send to Repeater】选项，将该数据包发送至Repeater模块，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：2.抓取请求数据包并进行恶意访问 配图 13](/images/security/sec-f9c2d06bac5c.webp)

#### （2）拦截POST请求数据包

将所拦截数据包发送至Repeater模块后，切换至【Repeater】模块，即可在Repeater选项窗口中查看数据包内容，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：（2）拦截POST请求数据包 配图 14](/images/security/sec-b772e9c879e5.webp)

#### （3）构造POC WAF拦截

在左侧的第15行代码的【Log+in】结尾处修改POC为以下语句,并单击【Send】按钮，如下图所示。

```
&name[0 or updatexml(0,concat(0xa,(SELECT table_name FROM information_schema.tables WHERE  table_schema like database()limit 70,1)),0)%23]=bob&name[0]=a
```

![利用 HTTP 分块编码机制进行 WAF 绕过：（3）构造POC WAF拦截 配图 15](/images/security/sec-05f4d77098cd.webp)

> 注：该payload为爆出drupal数据库中用于存储登录用户的数据表。修改数据包内容，将pass字段后面的内容替换为所构造的POC内容并重新发送请求。通过借助MySQL自带的information_schema数据库查询目标服务drupal数据库下的数据表信息。

发送恶意数据包请求后，右侧可看到使用爆出drupal数据库中用于存储登录用户的数据表的POC语句被WAF所拦截，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：（3）构造POC WAF拦截 配图 16](/images/security/sec-8e4f3fc8b512.webp)

### 3.在Burp Suite工具中导入数据包分块插件

单击【Extender】选项卡，进入拓展配置页面，在下方Burp Exetnsions，单击【Add】按钮，添加插件，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：3.在Burp Suite工具中导入数据包分块插件 配图 17](/images/security/sec-fd333f3558e7.webp)

弹出【Load Burp Extension】窗口，在Extension Deteails区域，单击【Select fil…】按钮，选择插件在桌面的【chunked-coding-converter-0.4.0.jar】自动分块插件，最后单击【打开】按钮，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：3.在Burp Suite工具中导入数据包分块插件 配图 18](/images/security/sec-877e6c59f2e0.webp)

选择完插件后，回到【Load Burp Extension】窗口，单击右下角的【Next】按钮，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：3.在Burp Suite工具中导入数据包分块插件 配图 19](/images/security/sec-2c6ab856420e.webp)

弹出插件加载完毕窗口，内容显示【The extension loaded successfully…】，单击【close】按钮，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：3.在Burp Suite工具中导入数据包分块插件 配图 20](/images/security/sec-ef9476971d33.webp)

### 4.对目标网站进行WAF绕过，查询数据表名称信息

返回【Repeater】模块，右键Request数据包空白处，弹出菜单后依次选择【Extensions】→【Chunked coding converter 0.4.0】→【Chunked coding converter】→【Config】进入分块插件配置页面，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 21](/images/security/sec-d21260b5d2cb.webp)

弹出【Chunked coding converter config】窗口，设置在【Length of chunked】的【3-5】，取消【Add comments】对钩，最后单击【Save】按钮，保存配置参数，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 22](/images/security/sec-b010add0f5fe.webp)

再次右键【Request】空白处，弹出菜单后依次选择【Extensions】→【Chunked coding converter 0.4.0】→【Chunked coding converter】→【Encoding request body】，对请求体的内容进行自动分块设置，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 23](/images/security/sec-0de906f31849.webp)

由分块插件自动对其进行设置后，可看到在请求头中添加【Transfer-Encoding:chunked】字段，并对内容进行分块，如第一个分块内容为"name="长度显示5，第二长度"adm"长度显示3，依次类推，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 24](/images/security/sec-7c7b4803a525.webp)

同时在下面结尾处，以0结尾，并添加了两个换行，表示传输结束，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 25](/images/security/sec-c0ad3d9ea766.webp)

单击【Send】按钮，在右侧Response区域可看到已不再显示WAF拦截页面，而是正常显示该网站的报错页面，表示已成功绕过WAF，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 26](/images/security/sec-e9aa89f187a4.webp)

在右侧Response区域，单击RAW选项，并在右侧Response区域的第73行代码可看到当前drupal数据库中存在一个用于登录用户的users数据表，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：4.对目标网站进行WAF绕过，查询数据表名称信息 配图 27](/images/security/sec-96fe6199ffd5.webp)

### 5.对目标网站进行WAF绕过，查询数据表字段名称信息

接下来继续对目标网站的数据表字段信息进行查询。返回【Proxy】模块，重新将所拦截的请求数据包发送至【Repeater】模块，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：5.对目标网站进行WAF绕过，查询数据表字段名称信息 配图 28](/images/security/sec-f9c2d06bac5c.webp)

以新发送的请求数据包为基础，构造用于查询目标网站users数据表字段信息的恶意请求数据包。在数据包内容最后一行的“Log+in”字样结尾处添加POC为以下语句，如下图所示。

```
&name[0 or updatexml(0,concat(0xa,(SELECT group_concat(column_name) FROM information_schema.columns WHERE  table_schema like database()and table_name like'users')),0)%23]=bob&name[0]=a
```

![利用 HTTP 分块编码机制进行 WAF 绕过：5.对目标网站进行WAF绕过，查询数据表字段名称信息 配图 29](/images/security/sec-9e1d50854de4.webp)

> 注：构造POC，爆出users数据表中存在的字段名称。修改数据包内容，将pass字段后面的内容替换为所构造的POC内容并重新发送请求。

右键【Request】空白处，弹出菜单后依次选择【Extensions】→【Chunked coding converter 0.4.0】→【Chunked coding converter】→【Encoding request body】，对请求体的内容进行自动分块设置，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：5.对目标网站进行WAF绕过，查询数据表字段名称信息 配图 30](/images/security/sec-c89a4174bef7.webp)

完成恶意数据包构造后，单击【Send】按钮，对其进行发送，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：5.对目标网站进行WAF绕过，查询数据表字段名称信息 配图 31](/images/security/sec-2bf8cb2cbc1d.webp)

发送所构造用于查询目标网站数据表字段名称的恶意请求数据包后，在右侧Response区域的第73行代码可看到当前users数据表中存在的字段名称分别为uid、name、pass、mail、theme、signat，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：5.对目标网站进行WAF绕过，查询数据表字段名称信息 配图 32](/images/security/sec-ec676016a217.webp)

### 6.对目标网站进行WAF绕过，查询数据表字段内容信息

继续查询目标网站数据表内详细信息。返回【Proxy】模块，重新将所拦截的请求数据包发送至【Repeater】模块，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：6.对目标网站进行WAF绕过，查询数据表字段内容信息 配图 33](/images/security/sec-f9c2d06bac5c.webp)

以新发送的请求数据包为基础，构造用于查询目标网站users数据表内容的恶意请求数据包。在数据包内容最后一行的“Log+in”字样结尾处添加POC为以下语句,并单击【Send】按钮，如下图所示。

```
&name[0 or updatexml(0,concat(0xa,substring((SELECT group_concat(name,' ',pass) FROM users),1,60)),0)%23]=bob&name[0]=a
```

![利用 HTTP 分块编码机制进行 WAF 绕过：6.对目标网站进行WAF绕过，查询数据表字段内容信息 配图 34](/images/security/sec-5d81fb08137e.webp)

> 注：构造POC，爆出users数据表中所有字段数据信息。根据上一步骤查询出的字段，选择用处比较大的字段（name、pass）进行查看，将pass字段后面的内容替换为POC内容，查询出usres表中相关字段的值。

右键【Request】空白处，弹出菜单后依次选择【Extensions】→【Chunked coding converter 0.4.0】→【Chunked coding converter】→【Encoding request body】，对请求体的内容进行自动分块设置，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：6.对目标网站进行WAF绕过，查询数据表字段内容信息 配图 35](/images/security/sec-c89a4174bef7.webp)

完成恶意数据包构造后，单击【Send】按钮，对其进行发送，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：6.对目标网站进行WAF绕过，查询数据表字段内容信息 配图 36](/images/security/sec-62ea0d7d9e22.webp)

发送所构造用于查询目标网站users数据表内容的恶意请求数据包后，在右侧Response区域的第73行代码可看到当前users数据表中存在一个名为admin的用户，如下图所示。

![利用 HTTP 分块编码机制进行 WAF 绕过：6.对目标网站进行WAF绕过，查询数据表字段内容信息 配图 37](/images/security/sec-73af5dacb0d4.webp)

## 【实验结论】

通过上述实验操作，能够成功使用Brup Suite工具，利用HTTP分块编码机制对目标网站进行WAF绕过，获取目标系统管理员信息，满足实验预期要求。
