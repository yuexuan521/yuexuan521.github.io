---
title: "利用 Notepad-- 分析 Tomcat 日志"
date: 2026-07-20T09:00:00+08:00
categories: ["应急响应"]
tags: ["Tomcat", "日志分析", "Notepad--"]
description: "借助 Notepad-- 提取 Tomcat 日志中的关键字符串，还原 SQL 注入等攻击过程。"
---

## 【实验目的】

通过Notepad--工具对日志信息关键字符串的提取，查找黑客攻击行为。

## 【知识点】

### 1.常见的web攻击特征

#### （1）常见的web攻击：

- SQL 注入攻击：利用输入的字符串绕过用户验证，获取未经授权的访问权限，或破坏数据库。
- XSS 攻击：通过修改页面代码，将恶意脚本注入到页面中，从而窃取用户信息，篡改页面内容，甚至盗用用户的身份信息等。
- CSRF 攻击：利用用户登录状态下发出伪造请求，完成非法操作，篡改数据，甚至进行付款等。
- 文件上传漏洞攻击：上传含有恶意代码的文件，执行系统命令并获取权限，或者在服务器上生成危险的后门。
- 命令注入攻击：以攻击者身份执行远程命令，并获取服务器权限，读取敏感文件或者破坏数据库等。

#### （2）常见的Web攻击特征

SQL攻击
a. 查看SQL查询字符串：
在日志中包含sql查询的日志条目，查看查询字符串。例如：

```
SELECT * FROM customers WHERE last_name = 'Smith';
```

> 如果有可疑字符串注入（例如单引缺失、语句被重组等），则可能是SQL注入攻击的迹象。

b. 检查URL请求参数：
对于Web应用程序，URL请求是常见的攻击路径。因此，查看请求URL以检查请求参数是很有效的。例如：

```
http://www.example.com/displayprofile.jsp?userid=5'+OR+'1'='1&age=18
```

> 请求参数中的“5’+OR+‘1’='1”是可疑的，它是常见的SQL注入语句。

c. 检查异常日志：
异常日志文件中包含运行时错误和其他未捕获的异常。当Tomcat服务器遇到异常时，会将错误信息记录到日志文件中。例如：

```
java.sql.SQLException: Incorrect syntax near ','.
```

> 在以上例子中，可以看到由于SQL查询的错误语法导致的异常错误消息。这可能是由于SQL注入攻击导致的。

XSS注入攻击
a. 检查请求URL和请求字段：
XSS攻击通常涉及在请求URL或请求字段中注入恶意JavaScript代码。查看请求URL和请求字段，例如：

```
在Tomcat日志文件中搜索请求URL：GET /search?q=<>alert(1)</script> HTTP/1.1
```

> 此请求中的查询参数“q”包含可疑的JavaScript代码，攻击者可能在其中注入了恶意脚本。

b. 检查异常日志：
类似于鉴别SQL注入攻击的方法，可以检查异常日志来鉴别XSS攻击。如果看到异常日志记录了从客户端提交的恶意JavaScript代码，就可能是XSS攻击的迹象。

CSRF攻击
a. 查看HTTP Referer：
HTTP Referer表明了客户端是从哪个URL访问当前页面的。如果页面被恶意网站欺骗并提交了一个跨站请求，HTTP Referer通常会发送至服务器，这可以用来鉴别CSRF攻击。

> 如果服务器收到了以下请求，HTTP Referer的值为攻击者的站点，并且请求包含合法的用户会话Cookie。这可能是CSRF攻击，因为攻击者可能诱使用户进入其中一个链接，欺骗用户提交了一个请求，向受害者的账户中进行转账。
>
> ![649e9d8a1c3f6](/images/emergency/em-e19e37ade7e4.webp)

b. 检查日志中的重复请求：
CSRF攻击常常涉及到攻击者在用户不知情的情况下重复发送请求，为了鉴别此类攻击，可以检查日志中具有相同参数和URL的重复请求。

> 如果服务器收到了以下请求，日志文件中出现了与上面请求相同内容的请求（url和参数都相同），则需要进一步确认该请求是否是由受害者用户发起的。
>
> ![649e9e4105844](/images/emergency/em-7e08ba30edf2.webp)

c. 检查目标URL和参数列表：
攻击者可能会利用CSRF攻击发送包含恶意参数的请求，为此可以检查攻击目标的URL和参数数组是否与正常情况下用户提交的数据相符。

> 如果用户通常使用http://www.example.com/transfer_money.jsp?from=Alice&to=Bob&amount=100URL来访问应用程序，当看到以下请求时，攻击者修改了“to”的参数，将其修改为“MaliciousServer”。这可能是CSRF攻击的表现，因为正常情况下，to参数应该是Bob而不是MaliciousServer。
>
> ![649e9e89d5011](/images/emergency/em-33f970658184.webp)

文件上传漏洞攻击
a. 检查请求中的Content-Type：
文件上传通常需要使用multipart/form-data形式的POST请求，通过检查Content-Type是否包含"multipart/form-data"来判断该请求是否具有文件上传的特征。

> 如果服务器接收到以下请求，可以看到Content-Type中包含了"multipart/form-data"，并且请求中包含文件上传的特征，通过检查Content-Type可以快速判断请求是否包含文件上传漏洞攻击。
>
> ![649e9f19a7e24](/images/emergency/em-b34540bc6cc5.webp)

b. 检查文件上传的文件类型：
检查文件上传请求中上传的文件类型，例如检查文件扩展名、MIME类型等，以判断上传的文件是否为恶意文件。

> 假设黑客试图上传一个PHP文件到服务器，如果服务器接收到以下请求，通过检查上传的文件名和内容，可以快速判断出该请求包含恶意文件上传的特征。
>
> ![649e9f673ffb3](/images/emergency/em-99a009d6be24.webp)

c. 检查上传文件大小：
文件上传漏洞攻击可能会上传很大的文件，耗费服务器的带宽和存储资源，通过检查上传的文件大小，可以快速判断该请求是否包含恶意文件上传。

> 如果限制上传文件的大小不超过10MB，当服务器接收到以下上传请求，由于该上传请求包含524MB的二进制数据，远远超过了限制的大小，可以快速判断出该请求包含恶意文件上传的特征。
>
> ![649e9f9ade154](/images/emergency/em-33c06d94a21f.webp)

命令注入攻击
a. 检查请求中是否包含特殊字符：
命令注入漏洞攻击通常会在请求中注入特殊字符，例如单引号、双引号、分号、反斜杠等，通过检查请求中是否包含这些字符来判断该请求是否具有命令注入的特征。

> 如果服务器接收到以下请求，可以看到请求中包含了一段SQL注入语句 “1 and 1=2 union select 1,(select load_file(concat(’/etc/passwd’))),3 from vulnerable_table” ，其中包含了concat()函数和load_file()函数，可以执行操作系统命令，并尝试读取 /etc/passwd 文件，如果服务器正确执行该请求，则存在命令注入漏洞攻击。
>
> ![649e9fd1a33e1 (1)](/images/emergency/em-4a50f343bc66.webp)

b. 检查请求中是否包含系统命令：
比起在请求中注入特殊字符，黑客可能会将完整的系统命令或者可疑的命令行参数直接传递到服务器上。通过检查请求中是否包含这些命令来判断该请求是否具有命令注入的特征。

> 如果服务器接收到以下请求，可以看到请求中包含了系统命令 “cat /etc/passwd” ，如果服务器直接执行该命令，则可能存在命令注入漏洞攻击。
>
> ![649ea003ef5c0](/images/emergency/em-aed0d18d765b.webp)

c. 检查响应中是否包含异常信息：
命令注入漏洞攻击可能导致服务器产生异常信息或者非正常响应，通过检查响应是否包含这些异常信息来判断该请求是否存在命令注入漏洞攻击。

> 如果服务器接收到以下请求，可以看到请求中执行了一个非法命令 “uname -a” ，如果服务器执行该命令，可能会产生异常信息或非正常响应，在分析响应时需要特别注意是否存在异常信息。
>
> ![649ea02b76525](/images/emergency/em-b090b481f7e5.webp)

### 2.Tomcat日志

Tomcat日志文件包含了Tomcat服务器运行过程中的所有事件和错误信息。通过分析Tomcat日志，可以了解Web应用程序是否正常工作，发现损坏或错误的应用程序和识别潜在的安全问题。

#### (1)一般的web server 有两部分日志：

一是运行中的日志，它主要记录运行的一些信息，尤其是一些异常错误的日志信息。
二是访问日志信息，它记录访问的时间，IP，访问的资料等相关信息。

#### (2)Tomcat日志类型：

> catalina.YYYY-MM-DD.log
> catalina.{YYYY-MM-DD}.log其中 “YYYY-MM-DD” 部分代表具体日期，每天Tomcat会创建一个新的日志文件，以区分不同日期的日志记录。该日志文件主要包含Tomcat服务器的启动、关闭、异常信息和相关操作的详细日志信息。

> localhost.YYYY-MM-DD.log
> 主要是应用初始化(listener, filter, servlet)未处理的异常最后被tomcat捕获而输出的日志,该日志也是包含tomcat的启动和暂停时的运行日志，但没有catalina.YYYY-MM-DD.log日志全。它只是记录了部分日志。

> localhost_access_log.YYYY-MM-DD.txt
> 这个是访问tomcat的日志，请求时间和资源，状态码都有记录。

> host-manager.YYYY-MM-DD.log和manager.YYYY-MM-DD.log
> 这两个是放tomcat的自带的manager项目的日志信息的，没有重要的日志信息。

#### (3)常见的网站状态码：

- 1XX（信息响应）：表示请求已被接收并继续处理。
- 2XX（成功响应）：表示请求已被成功接收、理解并接受。最常见的是 200 OK，说明请求已经成功处理。
- 3XX（重定向）：表示需要进行附加操作以完成请求目标。最常见的是 301 Moved Permanently 和 302 Found，分别表示请求的 URI 已被永久重定向或者临时重定向到另一个 URI。
- 4XX（客户端错误）：表示服务器无法处理请求，可能是因为请求包含错误的语法或其他客户端问题引起的。最常见的是 404 Not Found，表示服务器找不到对应的资源。
- 5XX（服务器错误）：表示服务器在尝试处理请求时遇到了错误，通常是服务器内部出现问题所致。最常见的是 500 Internal Server Error，表示服务器发生了无法处理的异常状况。

#### (4)tomcat的目录结构

- -/bin：Linux及windows平台上启动和关闭Tomcat的脚本文件;
- -/conf：存放Tomcat服务器的各种配置文件;
- -/server /server/lib：存放Tomcat服务器所需的各JAR文件(只能被Tomcat服务器访问);
- -/server/webapps：存放Tomcat自带的两个Web应用(admin和manager应用);
- -/common/lib：存放Tomcat服务器以及所有web应用都可以访问的JAR文件;
- -/shared/lib：存放着可以被所有Web应用访问的JAR文件。(但是不能被Tomcat服务器访问);
- -/logs：存放Tomcat的日志文件;
- /webapps：默认情况下，当你发布一个Web应用时，相关的Web引用文件（如WAR文件）会被存放在这个目录下。Tomcat服务器会将这些应用部署并启动运行;
- /work：由JSP生成的Servlet放在此目录下。

#### (5)配置tomcat访问日志数据

默认情况下访问日志没有打开，配置的方式如下：
编辑{catalina}/conf/server.xml文件（{catalina}是Tomcat的安装目录）
把以下的注释（<!-- -->）去掉即可。

```
<!--
<Valve className="org.apache.catalina.valves.AccessLogValve”directory="logs"prefix="localhost_access log." suffix=".txt”pattern="common"resolveHosts="false"/>
-->
```

> directory是产生的目录Tomcat安装${catalina}作为当前的目录
> pattern 表示日志输出的格式，common 是tomcat提供的一个标准设置格式。其具体的表达式为 %h（访问的用户IP地址） %1（访问逻辑用户名，通常返回’-’） %u（访问验证用户名，通常返回’-’） %t（在处理请求时生成响应的时间和日期。） “%r”（访问的方式(post或者是get)，访问的资源和使用的http协议版本） %s（访问返回的http状态） %b（访问资源返回的流量）。例如：pattern=”%h %l %u %t “%r” %s %b"

### 3. Notepad--

Notepad--是一个国产跨平台、简单的文本编辑器，是替换notepad++的一种选择。其内置强大的代码对比功能，代替掉付费的beyond compare。
Notepad--是一个支持windows/linux/mac的文本编辑器。
对比其它竞品Notepad类软件而言，优势是可以跨平台，支持linux mac操作系统。
Notepad--主要功能特性：
支持国产 UOS和苹果 macOS 系统
文件夹对比同步
文件对比同步
二进制文件对比
文件编码批量转换

## 【实验原理】

以搭建在Tomcat中的bodgeit（jsp）网站为例，由于web日志会记录用户对web页面的访问操作行为，每天都会产生大量的日志。在这些日志中有很多有用的信息供分析使用，比如在什么时间、有哪些IP地址访问了网站中的什么资源，访问是否成功等，这里面同时也记录了攻击者的一些信息，比如攻击者IP、攻击语句等。通过大量的日志分析，可以做到攻击的追踪溯源。
需要注意的是，由于POST提交的数据过于庞大，为避免存储浪费，几乎所有的中间件默认都不记录POST详细数据，如果有需要，则需额外的开启配置。本次实验通过Notepad--对Tomcat产生的日志进行分析、清洗，提取出能够利用的日志。

## 【软件工具】

- 服务器：Windows server 2016一台;
- 软件：Notepad--工具。

## 【实验目标】

通过查找日志信息的关键字符串分析攻击者的攻击行为。

## 【实验步骤】

### 1.打开Tomcat日志

（1）打开Windows2016，用户名administrator，密码为com.1234登录到系统。用notepad--对tomcat日志进行分析。桌面上双击【logs】文件夹，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：1.打开Tomcat日志 配图 10](/images/emergency/em-ac00d7ca7d3e.webp)

（2）找到【localhost_access_log.2020-04-17.txt】这一日志文件，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：1.打开Tomcat日志 配图 11](/images/emergency/em-f55dd0799858.webp)

### 2.提取状态码为“200”的日志

（1）状态码200代表服务器已成功处理了请求。通常表示web服务器提供了请求的网页，需要提取出得到成功请求的日志。右键【localhost_access_log.2020-04-17.txt】单击【打开方式】→【notepad--】，用notepad--打开日志文件，如图所示。日志文件内容如图所示。

![利用 Notepad-- 分析 Tomcat 日志：2.提取状态码为“200”的日志 配图 12](/images/emergency/em-73c0d71c9644.webp)

（2）notepad--打开日志文件后，按Ctrl+F键打开【查找与替换】对话框，单击【标记】，在【标记目标】栏中输入200，单击【标记加书签】提取出状态码是200的日志文件，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：2.提取状态码为“200”的日志 配图 13](/images/emergency/em-b8ad679f4267.webp)

（3）单击【标记加书签】后，会在用notepad--程序打开的日志文件的行首会出现小蓝点，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：2.提取状态码为“200”的日志 配图 14](/images/emergency/em-5d6970ee5225.webp)

（4）在notepad--程序菜单栏依次单击【查找】→【书签】→【复制书签行】，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：2.提取状态码为“200”的日志 配图 15](/images/emergency/em-f3d860d1c847.webp)

（5）在notepad--程序新建一个空文档【new 0】，菜单栏依次单击 按钮，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：2.提取状态码为“200”的日志 配图 16](/images/emergency/em-93bac5fa0edb.webp)

（6）将上述步骤复制书签行的内容按Ctrl+v粘贴new0文档中，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：2.提取状态码为“200”的日志 配图 17](/images/emergency/em-ba4d2cf5100c.webp)

### 3. 排查工具扫描服务器的记录

（1）若排查工具扫描服务器的记录，可以再次在【localhost_access_log.2020-04-17.txt】日志中查找状态码是404的日志，首先清除原本标记200的所有书签：在notepad--程序菜单栏依次单击【查找】→【书签】→【清除所有书签】。如图所示。

![利用 Notepad-- 分析 Tomcat 日志：3. 排查工具扫描服务器的记录 配图 18](/images/emergency/em-404be06f5a27.webp)

（2）其次按Ctrl+F键打开【查找与替换】对话框，单击【标记】，找到【清除所有标记】清除状态码是200的标记行，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：3. 排查工具扫描服务器的记录 配图 19](/images/emergency/em-0c1593c47fbc.webp)

（3）然后在【标记目标】中输入404状态码，并单击【标记加书签】，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：3. 排查工具扫描服务器的记录 配图 20](/images/emergency/em-f67031453e1c.webp)

（4）创建新文档【new1】，将产生大量404的日志信息粘贴进去（步骤同上）。如果同一IP在“同一时间段”产生大量的404日志，极有可能存在工具扫描，此日志明显没有这样的情况，即无攻击者使用工具扫描服务器，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：3. 排查工具扫描服务器的记录 配图 21](/images/emergency/em-a4032b90a348.webp)

### 4. 提取访问页面后缀为“jsp”的日志

（1）使用同样的方法，提取出原日志中后缀名为.jsp的日志到【new2】文档中，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：4. 提取访问页面后缀为“jsp”的日志 配图 22](/images/emergency/em-7dac12425bbc.webp)

（2）粘贴.jsp书签行

![利用 Notepad-- 分析 Tomcat 日志：4. 提取访问页面后缀为“jsp”的日志 配图 23](/images/emergency/em-ce8b02601f17.webp)

### 5. 提取访问登录页面日志

（1）在上面提取的日志中，发现在同一时间段内有大量访问/bodgeit/login.jsp的日志，猜测攻击者在对后台用户名及密码进行暴力破解。按上述步骤通过notepad--程序在日志文件【localhost_access_log.2020-04-17.txt】中搜索POST /bodgeit/login.jsp字符串，并将此类日志提取出来保存到【new 3】文档，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：5. 提取访问登录页面日志 配图 24](/images/emergency/em-61c2feaba445.webp)

（2）粘贴POST /bodgeit/login.jsp书签行。

![利用 Notepad-- 分析 Tomcat 日志：5. 提取访问登录页面日志 配图 25](/images/emergency/em-b9366399e65e.webp)

（3）在【new 3】文档中将最后发送字节数为2553和2538的日志全部标记出来，并删除。如图所示。

![利用 Notepad-- 分析 Tomcat 日志：5. 提取访问登录页面日志 配图 26](/images/emergency/em-e466b399b8d8.webp)

（4）删除书签行

![利用 Notepad-- 分析 Tomcat 日志：5. 提取访问登录页面日志 配图 27](/images/emergency/em-d3779b6306a9.webp)

（5）经过删除，发现仅剩下1行，该行登录成功和登录失败返回的字节数不一样，表明攻击者暴力破解成功，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：5. 提取访问登录页面日志 配图 28](/images/emergency/em-2b31d12e561e.webp)

### 6. 暴破日志信息

（1）URL解码，辨认攻击手段：在notepad--程序新建的【new 2】文档中查找POST /bodgeit/login.jsp字符串的日志并删除，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 29](/images/emergency/em-78f1c31e56e6.webp)

（2）删除书签行

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 30](/images/emergency/em-a7bc6df0c1a7.webp)

（3）删除书签行内容后，进一步查看发现，当前的日志中很多内容是URL编码，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 31](/images/emergency/em-7bad066e3ba9.webp)

（4）使用URL解码脚本，让日志清晰可见。对文档【new2】鼠标右键，选择【当前文件另存为】如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 32](/images/emergency/em-a109759af0ce.webp)

（5）在另存为窗口中选择桌面，并命名文件名为new2，然后点击【保存】按钮，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 33](/images/emergency/em-8f25d0ef362f.webp)

（6）在桌面可以发现new2文件已经保存，然后找到C盘下的Notepad--目录，在该目录打开cmd命令窗口，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 34](/images/emergency/em-9eafaff6bcd2.webp)

（7）执行python3 2.py进行解码。如图所示，桌面出现了new2-url.txt文件，如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 35](/images/emergency/em-6cd69b05aece.webp)（8）解码后，查看日志信息发现攻击者输入了&lt;script&gt;alert(‘H@cker+A3S’)&lt;/script&gt;字符串，代表页面出现弹窗，攻击者进行了XSS攻击。如图所示。

![利用 Notepad-- 分析 Tomcat 日志：6. 暴破日志信息 配图 36](/images/emergency/em-bf57c39dbf35.webp)

以上只是使用notepad--分析的一个简单案例。
做Web日志分析，除了要具备识别常见攻击特征的能力外（如SQL注入、XSS等特征），还需具备对日志信息进行合理提取的能力，否则日志内容太多，会干扰对日志信息的分析。同时，在进行日志信息提取时，结合正则表达式，可以更快、更高效的对日志信息进行分析。

## 【实验结果】

通过Notepad--工具对日志信息关键字符串的提取，查找黑客攻击行为。

## 【实验思考】

在分析日志文件时遇到了一些无用的信息时，将如何处理？
