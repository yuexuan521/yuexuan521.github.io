---
title: "使用 D 盾检查 WebShell"
date: 2026-08-13T09:00:00+08:00
categories: ["应急响应"]
tags: ["WebShell", "D盾", "查杀"]
description: "使用 D 盾对站点文件进行静态与动态检测，定位并清除 WebShell。"
---

## 【实验目的】

使用D盾检测WebShell，并清除WebShell。

## 【知识点】

### 1. webshell是什么？

Webshell是黑客经常使用的一种恶意脚本，其目的是获得对服务器的执行操作权限，比如执行系统命令、窃取用户数据、删除web页面、修改主页等，其危害不言而喻。黑客通常利用常见的漏洞，如SQL注入、远程文件包含(RFI)、FTP，甚至使用跨站点脚本攻击(XSS)等方式作为社会工程攻击的一部分，最终达到控制网站服务器的目的。
常见的webshell编写语言为asp、jsp和php。本文将以php Webshell为示例，详细解释Webshell的常用函数、工作方式以及常用隐藏技术。

### 2. Webshell分类

根据功能也分为大马与小马。
小马通常指的一句话木马。一句话木马短小精悍，而且功能强大，隐蔽性非常好，在入侵中始终扮演着强大的作用。例如：<%eval request(“pass”)%>通常把这句话写入一个文档里面，然后文件名改成xx.asp。然后传到服务器上面。这里eval方法将request(“pass”)转换成代码执行，request函数的作用是应用外部文件。这相当于一句话木马的客户端配置。工作原理：首先，找到数据库是asp格式的网站，然后，以留言板或者发表文章的方式，把一句话添加到asp数据库，或者写进asp网页。目的是把一句话<%execute request(“value”)%>添加到数据库，然后打开客户端，填上加入了一句话的asp文件，或者是asp网页，然后进入此网站服务器。一句话最常用的客户端为：中国菜刀；lanker一句话客户端；中国蚁剑（AntSword）。
大马的工作模式简单的多，没有客户端与服务端的区别，就是一些脚本大牛直接把一句话木马的服务端和客户端整合到了一起，通过上传漏洞将大马上传，然后复制该大马的url地址直接访问，在页面上执行对web服务器的渗透工作。但是有些网站对上传文件做了严格的限制，因为大马的功能较多，所以体积相对较大，很有可能超出了网站上传限制，但是小马的体积可以控制（比如把代码复制很多遍，或者在一个乱码文件中加入代码），但是小马操作起来比较繁琐，可以先上传小马拿到webshell，然后通过小马的连接上传大马拿到服务器。

### 3. WebShell检测原理

#### （1）静态检测

静态特征检测是指对脚本文件中所使用的关键词、高危函数、文件修改的时间、文件权限、文件的所有者以及和其它文件的关联性等多个维度的特征进行检测。
即先建立一个恶意字符串特征库，例如：“组专用大马|提权|木马|PHP\s?反弹提权cmd执行”，“WScript.Shell、 Shell.Application、Eval()、Excute()、Set Server、Run()、Exec()、ShellExcute()”，同时对WEB文件修改时间，文件权限以及文件所有者等进行确认。通常情况下WEB文件不会包含上述特征或者特征异常，通过与特征库的比对检索出高危脚本文件。
该检测方法的优点：可快速检测，快速定位；缺点：容易误报，无法对加密或者经过特殊处理的Webshell文件进行检测。无法查找0day型webshell，而且容易被绕过。尤其是针对窃密型Webshell无法做到准确的检测，因为窃密型Webshell通常具有和正常的WEB脚本文件具有相似的特征。

#### （2）动态检测

动态特征检测通过Webshell运行时使用的系统命令或者网络流量及状态的异常来判断动作的威胁程度。
当Webshell运行时就必须向系统发送系统命令来达到控制系统或者操作数据库的目的，通过检测系统调用来监测甚至拦截系统命令被执行，从行为模式上深度检测脚本文件的安全性。
先前我们说到过webshell通信是HTTP协议。只要我们把webshell特有的HTTP请求/响应做成特征库，加到IDS里面去检测所有的HTTP请求。webshell如果执行系统命令的话，会有进程。Linux下就是nobody用户启了bash，Win下就是IIS User启动cmd，这些都是动态特征。再者如果黑客反向连接的话，那更容易检测了，Agent和IDS都可以抓现行。Webshell总有一个HTTP请求，如果在网络层监控HTTP，并且检测到有人访问了一个从没有访问过的文件，而且返回了200，则很容易定位到webshell，这便是http异常模型检测，和检测文件变化一样，如果非管理员新增文件，则说明被入侵了。

- 优点：可用于网站集群，对新型变种脚本有一定的检测能力。
- 缺点：针对特定用途的后门较难检测，实施难度较大。
  除以上静态检测和动态检测外还可以通过日志分析、统计学和基于机器学习等新型检测方法对webshell进行检测。本实验使用的D盾WebShell查杀工具就是一款经典的静态检测工具。

### 4. D盾工具介绍

D盾是目前最为流行和好用的webshell查杀工具，同时使用也简单方便，在web应急处置的过程中经常会用到。D盾的功能比较强大， 最常见使用方式包括如下功能：1、查杀webshell，隔离可疑文件；2、端口进程查看、base64解码以及克隆账号检测等辅助工具；3、文件监控。第一个是D盾的主要功能，后面功能是D盾的辅助功能，但是在处理病毒的过程中可能都会用到。

## 【实验原理】

D盾工具是一款常用的WebShell查杀工具之一，其主要原理是对WebShell特征码的检测和分析，查找可疑的后门及木马程序引擎，特别针对：一句话后门、变量函数后门、${}执行 、`执行、preg_replace 执行、call_user_func、file_put_contents、fputs 等特殊函数的参数进行针对性的识别，能查杀更为隐藏的后门。
WebShell是一种恶意程序，通常以木马程序的形式存在于网站服务器上，攻击者可以利用WebShell远程控制服务器，执行各种恶意操作，如窃取敏感信息、篡改网站内容等。为了有效地检测和清除WebShell，D盾工具内置了大量的WebShell特征码，用于识别已知的WebShell程序。
当用户使用D盾工具对服务器进行扫描时，D盾工具会对服务器的文件系统进行遍历，并对其中的每个文件进行特征码匹配。如果发现某个文件的内容符合WebShell特征码的规则，那么就会被认定为WebShell文件，并进行相应的处理。处理方式包括删除、备份等，以确保WebShell被完全清除，同时保留被感染文件的备份以便后续恢复操作。
总的来说，D盾工具通过对WebShell特征码的识别和分析，能够快速准确地检测和清除已知的WebShell程序，是Web服务器安全防护的重要工具之一。

## 【软件工具】

- 服务器：Windows server 2016一台；
- 软件：D盾_Web查杀（WebShellKill）、蚁剑。

## 【实验目标】

掌握使用D盾工具对WebShell查杀和辅助功能使用

## 【实验步骤】

### 1. 安装、配置D盾

（1）右键实验拓扑中Windows服务器，进入【控制台】，双击桌面【实验工具】文件中的【WebShellKill.exe】文件。

![使用 D 盾检查 WebShell：1. 安装、配置D盾 配图 1](/images/emergency/em-3252f04f5cd6.webp)

（2）单击【自定义扫描】选项，可以有针对性的对目录扫描。

![使用 D 盾检查 WebShell：1. 安装、配置D盾 配图 2](/images/emergency/em-95d7dbefdcb1.webp)

（3）选择要扫描的主目录，扫描【510cms】目录。单击【确定】，开始扫描。

![使用 D 盾检查 WebShell：1. 安装、配置D盾 配图 3](/images/emergency/em-42ec10ec2fc8.webp)

### 2. 利用D盾查杀WebShell

（1）通过扫描发现3处异常。显示级别的数字越大，是木马的可能性越大，即级别5大部分情况下都是木马，级别1有一些敏感的参数或者函数不一定是木马。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 4](/images/emergency/em-5f909b89d940.webp)

（2）右键【404.php】，点击【查看文件】。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 5](/images/emergency/em-48fcddd18f9f.webp)

（3）经查看为PHP加密大马文件。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 6](/images/emergency/em-f89fa5ba12e2.webp)

（4）同理，右键【shell.php】,点击【查看文件】

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 7](/images/emergency/em-8180704b6dd5.webp)

（5）文件内容为PHP一句话木马

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 8](/images/emergency/em-d79cca6d4368.webp)

（6）右键【test.php;.jpg.jpg】,点击【查看文件】，文件内容为PHP函数phpinfo()。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 9](/images/emergency/em-04a8d65f75d9.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 10](/images/emergency/em-c9198eef1435.webp)

（7）扫描完成510cms目录，接着扫描整个主目录www。点击【选择目录】

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 11](/images/emergency/em-00eaeaff69a5.webp)

（8）弹出浏览文件夹选择框，选择【WWW】目录，此时扫描位置栏显示扫描目录为【C:\WWW】,然后单击【开始扫描】按钮。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 12](/images/emergency/em-2adebeae087e.webp)
![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 13](/images/emergency/em-48a01365e1da.webp)

（9）扫描结果如下

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 14](/images/emergency/em-c8aa606a28c6.webp)

（10）通过扫描【WWW】目录发现存在asp多功能大马以及其他eval函数使用的小马，先查看f4ck.asp文件。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 15](/images/emergency/em-8bc590743c3f.webp)

（11）文件内容是asp大马。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 16](/images/emergency/em-2e0c3a408cb7.webp)

（12）查看2.php文件内容是eval函数的一句话木马。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 17](/images/emergency/em-2ff5ec80ac5d.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 18](/images/emergency/em-e4a298f7b5d2.webp)

（13）双击桌面【GoogleChrome】浏览器，在url地址栏中输入：http://127.0.0.1或http://10.0.0.50（本机IP），打开DVWA网站。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 19](/images/emergency/em-d26c37704e71.webp)

（14）单击【选择目录】，浏览文件夹，选择【DVWA-master】文件夹，然后单击【开始扫描】。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 20](/images/emergency/em-00eaeaff69a5.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 21](/images/emergency/em-f3e2538bd4e4.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 22](/images/emergency/em-14ac61da1d8c.webp)

（15）扫描结果如下。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 23](/images/emergency/em-aa95a6af8624.webp)

（16）发现一个危害等级为4的eval函数后门文件，根据前面的学习，初步判断index.php文件中存在一句话木马。右键【index.php】，查看文件。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 24](/images/emergency/em-f9b1fa7fa9ac.webp)

（17）查看【index.php】文件内容，观察到文件中确实存在使用eval函数的一句话木马。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 25](/images/emergency/em-0a6c521fb137.webp)

（18）双击打开桌面【实验工具】→【中国蚁剑】文件夹内【AntSword.exe】软件。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 26](/images/emergency/em-207ad7787055.webp)
![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 27](/images/emergency/em-ee61445255bd.webp)

（19）在空白处鼠标右键，单击【Add】按钮，在弹出的对话框中填写一句话木马url地址（http://10.0.0.50/index.php）和密码(123),然后单击【Add】按钮。此时，返回软件主页，发现可以查看到刚添加的Shell List。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 28](/images/emergency/em-b375317be3a8.webp)
![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 29](/images/emergency/em-742ac260335a.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 30](/images/emergency/em-e0c40286c50b.webp)

（20）双击URL为【http://10.0.0.50/index.php】ShellList，进入webshell的管理界面。说明DVWA网站已被植入WebShell木马程序。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 31](/images/emergency/em-19cc5ce1559b.webp)

（21）返回D盾工具，针对已被植入恶意代码的index.php文件，在应急处理中有常见的以下两种处理方式：
a. 通过D盾进行删除，其实就是使用D盾的文件隔离功能（和杀毒软件类似，可以在隔离区恢复），将文件在原文件位置删除，放入D盾隔离数据库中，如误操作删除可以从【隔离】功能选项中，找到删除文件，对其进行文件还原操作。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 32](/images/emergency/em-11792e7cb56f.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 33](/images/emergency/em-d45b668c91de.webp)

b. 通过D盾对存在恶意代码文件的说明，可以获知恶意代码，有经验的工程师可以对文件中的恶意代码进行删除。然后使用D盾再次扫描DVWA-master目录，发现index.php文件已是安全文件，D盾不告警。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 34](/images/emergency/em-cb11347e7fce.webp)

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 35](/images/emergency/em-2b726b8b26fe.webp)

（22）通常黑客通过漏洞入侵网站植入WebShell木马后，为维持长久控制，黑客通常会在服务器创建隐藏账户和克隆管理员权限的账号。D盾工具具备检测隐藏账户和克隆账号。单击【工具】→【克隆账号检测】，可以查看服务器是否存在隐藏账号或是克隆账号。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 36](/images/emergency/em-5b95487dc028.webp)

（23）上图通过D盾检测出了【cloneuser】为克隆管理账号，【$yincang】为一般权限的隐藏账号。
（24）D盾可以查看系统上端口开放和连接建立的情况，在排查勒索病毒的时候可以查看如3389、135、445端口有没有对外开放。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 37](/images/emergency/em-650547107beb.webp)

（25）进程查看中可以看到当前正常运行的进程，而且在每个进程下面都可以看到加载的dll文件，可以作为辅助。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 38](/images/emergency/em-1cc70f7fe1e3.webp)

（26）文件监控是D盾工具的优势功能，一般的webshell查杀工具不会有，可以监控目录下文件的变化情况，这种场景在暂时没有日志或者是暂时没有发现黑客的web入侵途径时比较有用，操作也比较简单。开启文件监控可以在安全日志不全或者POST记录缺失的情况下部分还原攻击者的攻击路径，对于排查问题有一定帮助。
a. 第一步：把需要监控的目录写到监控目录栏目中并【启动监控】，注意：需要监控的扩展过滤可以根据自己的需要手工添加，一般默认即可。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 39](/images/emergency/em-a9050554ff9f.webp)

b. 第二步：在监控目录下面修改文件。

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 40](/images/emergency/em-038d39c56479.webp)

c. 在文件监控中查看

![使用 D 盾检查 WebShell：2. 利用D盾查杀WebShell 配图 41](/images/emergency/em-826ccf1e81c4.webp)

## 【实验结果】

通过WebShell查杀工具D盾，可以检测出Asp、PHP等脚本编写的Web木马文件，检查服务器是否被创建恶意账户、开发不安全端口、安装恶意程序等。

## 【实验思考】

D盾WebShell检测工具是根据特征库进行检测，请思考如果是0day漏洞该如何检测？
