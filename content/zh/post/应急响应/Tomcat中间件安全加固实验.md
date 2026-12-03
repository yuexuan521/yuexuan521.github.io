---
title: "Tomcat 中间件安全加固实验"
date: 2026-04-25T09:00:00+08:00
categories: ["应急响应"]
tags: ["Tomcat", "安全加固", "中间件"]
description: "围绕管理后台、默认页面、账号权限与日志，完成 Tomcat 中间件的安全加固。"
---

> 注：本文部分配图在原始文档或实验环境中已不可用，仅保留可用的本地配图与文字。

## 【实验目的】

通过本实验，使学生掌握对Tomcat中间件进行安全加固的方法。

## 【知识点】

- 知识点1：中间件

中间件是介于操作系统和应用软件之间，为应用软件提供服务功能的软件，有消息中间件、交易中间件、应用服务器等。由于介于两种软件之间，所以称为中间件。

中间件屏蔽了底层操作系统的复杂性，使程序开发人员面对一个简单而统一的开发环境时减少程序设计的复杂性，将注意力集中在自己的业务上，不必再为程序在不同系统软件上的移植而重复工作，从而大大减少了技术上的负担、系统的维护、运行和管理的工作量以及计算机总体费用的投入。

- 知识点2：Tomcat

Tomcat是一款中间件软件。它是Servlet容器的一种，是一个小型的、轻量级的、免费开源的JavaWeb服务器。Tomcat运行时占用的系统资源少，性能稳定，并且采用了先进和前沿的技术，所以它成为目前比较流行的一款Web服务器。

## 【实验原理】

通过对Tomcat进行安全加固，减少Tomcat系统自身的脆弱性，提高抵御攻击的能力。

## 【软件工具】

- 操作系统：CentOS 7 x64
- 中间件：Tomcat 7

## 【实验拓扑】

![Tomcat 中间件安全加固实验：【实验拓扑】 配图 1](/images/emergency/em-1b99ebf4551a.webp)

## 【实验目标】

对Tomcat进行安全加固。

## 【实验步骤】

登录操作系统，用户名/口令：root/toor

### 1.防信息泄漏

#### （1）隐藏Tomcat版本信息

加固要求：当前客户端访问Tomcat时可以看到Tomcat的名称和版本信息，要求禁止Tomcat显示名称、版本和二进制文件的生成日期。

加固方法：

```
//修改Tomcat版本信息

cd $CATALINA_HOME/lib

unzip catalina.jar

vi org/apache/catalina/util/ServerInfo.properties  //修改配置文件
```

![Tomcat 中间件安全加固实验：（1）隐藏Tomcat版本信息 配图 2](/images/emergency/em-70650d7c6001.webp)

清空以下参数值：

```
server.info=

server.number=

server.build=
```

![Tomcat 中间件安全加固实验：（1）隐藏Tomcat版本信息 配图 3](/images/emergency/em-a04e2261c25e.webp)

保存退出。
//将修改的版本信息保存到catalina.jar。

```
jar uvf catalina.jar org/apache/catalina/util/ServerInfo.properties
```

![Tomcat 中间件安全加固实验：（1）隐藏Tomcat版本信息 配图 4](/images/emergency/em-f5617a120f23.webp)

将修改的版本信息保存到catalina.jar

```
systemctl restart tomcat  //重启Tomcat服务
```

![Tomcat 中间件安全加固实验：（1）隐藏Tomcat版本信息 配图 5](/images/emergency/em-00af3753894c.webp)

tomcat版本信息被隐藏

#### （2）禁止显示目录列表

加固要求：Tomcat当前启用了目录浏览功能，允许用户查看服务器上Web目录中的文件列表，要求禁止该功能。

![Tomcat 中间件安全加固实验：（2）禁止显示目录列表 配图 6](/images/emergency/em-77798ca49554.webp)

修改前可以进行目录浏览

加固方法：

```
vi $CATALINA_HOME/conf/web.xml  //编辑配置文件
```

找到

```
<param-name>listings</param-name>

<param-value>true</param-value>

将true改为false：<param-value>false</param-value>。
```

![Tomcat 中间件安全加固实验：（2）禁止显示目录列表 配图 7](/images/emergency/em-e802bd3462e3.webp)

保存退出。

```
systemctl restart tomcat  //重启服务
```

![Tomcat 中间件安全加固实验：（2）禁止显示目录列表 配图 8](/images/emergency/em-968e03f57111.webp)

目录浏览被禁止

#### （3）自定义错误页面

加固要求：Tomcat默认的错误页面中暴露了服务器的相关信息，要求在发生403、404、500错误时，向浏览器返回自定义的错误消息。

![Tomcat 中间件安全加固实验：（3）自定义错误页面 配图 9](/images/emergency/em-3dd869cdaf5f.webp)

tomcat默认的错误页面

加固方法：

```
//创建自定义的错误页面

cd $CATALINA_HOME/webapps/ROOT

touch error.html

echo "error finding resource" > error.html
```

![Tomcat 中间件安全加固实验：（3）自定义错误页面 配图 10](/images/emergency/em-15816f709454.webp)

//在配置文件中指定错误页面文件

```
vi $CATALINA_HOME/conf/web.xml
在最后一行的</web-app>之前插入下面的指令：

<error-page>

	<error-code>404</error-code>

	<location>/error.html</location>

</error-page>

<error-page>

	<error-code>500</error-code>

	<location>/error.html</location>

</error-page>

保存退出。

systemctl restart tomcat  //重启服务
```

> 在 Vim 编辑器中，快速跳转到文件的最后一行，可以使用以下命令：
>
> ```
> G
> ```
>
> 按下大写字母"G"后，Vim 将立即定位到当前文件的最后一行。

![Tomcat 中间件安全加固实验：（3）自定义错误页面 配图 11](/images/emergency/em-39ac3f3a60e8.webp)

加固后显示自定义错误页面

![Tomcat 中间件安全加固实验：（3）自定义错误页面 配图 12](/images/emergency/em-995c3780bd3a.webp)

### 2.减小受攻击面

#### （1）删除示例程序和文档

加固要求：删除系统自带的示例程序和文档。

加固方法：

//删除文档和示例应用

```
rm -rf $CATALINA_HOME/webapps/docs

rm -rf $CATALINA_HOME/webapps/examples
```

![Tomcat 中间件安全加固实验：（1）删除示例程序和文档 配图 13](/images/emergency/em-0f4357fe4710.webp)

系统自带的示例程序和文档

#### （2）删除Tomcat的管理页面

加固要求：删除Tomcat的后台管理页面。

![Tomcat 中间件安全加固实验：（2）删除Tomcat的管理页面 配图 14](/images/emergency/em-14d12c5312fe.webp)

tomcat后台管理页面

加固方法：

//删除管理页面

```
rm -rf $CATALINA_HOME/webapps/host-manager

rm -rf $CATALINA_HOME/webapps/manager

cd $CATALINA_HOME/conf/Catalina/localhost/

rm -rf host-manager.xml

rm -rf manager.xml
```

#### （3）禁用shutdown端口

加固要求：禁止用户通过向8005发送消息来关闭Tomcat服务。

加固方法：

```
vi $CATALINA_HOME/conf/server.xml
```

//禁用shutdown端口

```
<Server port="-1" shutdown="SHUTDOWN">
```

![Tomcat 中间件安全加固实验：（3）禁用shutdown端口 配图 15](/images/emergency/em-f2c567a7e071.webp)

保存退出。

```
systemctl restart tomcat  //重启服务
```

![Tomcat 中间件安全加固实验：（3）禁用shutdown端口 配图 16](/images/emergency/em-4ac0efb2fc09.webp)

8005端口监听已关闭

#### （4）禁用应用程序自动部署

加固要求：禁止在Tomcat运行时自动部署应用。

加固方法：

```
vi $CATALINA_HOME/conf/server.xml  //编辑配置文件

修改autoDeploy属性的值：autoDeploy="false"。
```

> 在vim中搜索autoDeploy属性
>
> 首先确保你处于Normal模式（按下`ESC`键确保不在Insert或Visual模式）。
>
> 输入斜杠 `/` 开始搜索。
>
> 在斜杠后面输入你想要搜索的文本，例如要搜索单词 "example"，输入 `/example`。
>
> 按下回车键，Vim将跳转到文件中第一个匹配该模式的下一个位置。

![Tomcat 中间件安全加固实验：（4）禁用应用程序自动部署 配图 17](/images/emergency/em-c364025cc9dc.webp)

保存退出。

```
systemctl restart tomcat  //重启服务
```

确认配置文件

#### （5）禁用不安全的HTTP方法

加固要求：禁用不安全的HTTP方法：HEAD、PUT、DELETE、OPTIONS、TRACE。

加固方法：

vi $CATALINA_HOME/conf/web.xml //编辑配置文件

```
在最后一行的</web-app>前面加入以下内容：

<security-constraint>

	<web-resource-collection>

		<url-pattern>/*</url-pattern>

		<http-method>HEAD</http-method>

		<http-method>PUT</http-method>
	
		<http-method>DELETE</http-method>

		<http-method>OPTIONS</http-method>

		<http-method>TRACE</http-method>

	</web-resource-collection>

	<auth-constraint>

	</auth-constraint>

</security-constraint>
```

![Tomcat 中间件安全加固实验：（5）禁用不安全的HTTP方法 配图 18](/images/emergency/em-a1f25065cb5d.webp)

保存退出。

```
systemctl restart tomcat  //重启服务
```

#### （6）修改默认监听端口

加固要求：Tomcat默认监听TCP 8080端口，要求修改为57241端口。

加固方法：

vi $CATALINA_HOME/conf/server.xml //编辑配置文件

将Connector port=“8080” protocol=“HTTP/1.1”

改为

Connector port=“57241” protocol=“HTTP/1.1”

![Tomcat 中间件安全加固实验：（6）修改默认监听端口 配图 19](/images/emergency/em-9e83895a0e27.webp)

保存退出。

```
systemctl restart tomcat  //重启服务
```

![Tomcat 中间件安全加固实验：（6）修改默认监听端口 配图 20](/images/emergency/em-417a98e368fa.webp)

配置文件中的端口配置

#### （7）限制客户端源地址

加固要求：对访问Tomcat Web服务的客户端地址进行限制，只允许192.168.1.0/24网段访问。

```
加固方法：

vi $CATALINA_HOME/conf/server.xml  //编辑配置文件

在</Host>前面加入一行，只允许192.168.2.0/24网段访问：

<Valve className="org.apache.catalina.valves.RemoteAddrValve" allow="192.168.2.*" deny=""/>
```

![Tomcat 中间件安全加固实验：（7）限制客户端源地址 配图 21](/images/emergency/em-9e5e4618e962.webp)

保存退出。

systemctl restart tomcat //重启服务

![Tomcat 中间件安全加固实验：（7）限制客户端源地址 配图 22](/images/emergency/em-68c7b41d39c1.webp)

192.168.1.10无法访问

### 3.启用安全功能

#### （1）启用访问日志

加固要求：启用Tomcat的访问日志。

加固方法：

```
vi $CATALINA_HOME/conf/server.xml

将以下内容的注释标记<!--    -->删除

<Valve className="org.apache.catalina.valves.AccessLogValve" directory="logs" prefix="localhost_access_log." suffix=".txt" pattern="%h %l %u %t %quot;%r" %s %b"/>
```

![Tomcat 中间件安全加固实验：（1）启用访问日志 配图 23](/images/emergency/em-1fd8aee68380.webp)

保存退出。

```
systemctl restart tomcat  //重启服务
```

![Tomcat 中间件安全加固实验：（1）启用访问日志 配图 24](/images/emergency/em-721921f2d776.webp)

访问日志文件

#### （2）为配置文件和日志文件设置严格的权限

加固要求：严格限制Tomcat配置文件和日志文件的权限，禁止这些文件的属主、属组之外的用户访问。

加固方法：

```
chmod o-rwx $CATALINA_HOME/conf/*

chmod o-rwx /var/log/tomcat/*
```

$CATALINA_HOME/conf/*文件权限信息

/var/log/tomcat/*文件权限信息

![Tomcat 中间件安全加固实验：（2）为配置文件和日志文件设置严格的权限 配图 25](/images/emergency/em-af50899e962c.webp)
