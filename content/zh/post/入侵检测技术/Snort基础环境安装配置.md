---
title: "Snort 基础环境安装配置"
date: 2026-11-14T09:00:00+08:00
categories: ["入侵检测技术"]
tags: ["入侵检测技术", "Snort", "环境配置"]
description: "完成 Snort 在实验环境中的安装、依赖配置与基础运行验证，为后续规则编写和入侵检测实验做准备。"
---

## 【实验目的】

熟悉Snort基础环境的搭建和安装配置。

## 【知识点】

Snort，Snort部署。

## 【实验原理】

Snort是一个跨平台、轻量级的网络入侵检测工具，从入侵检测的分类上看，Snort应当属于基于网络的误用检测。针对每一种入侵行为，都提炼出它的特征并按照规范写成规则，从而形成一个规则库，将捕获的数据包对照规则库逐一匹配，若匹配成功，则认为该入侵行为成立。

直至今天，Snort已发展成为一个具有多平台(Multi-Platform)、实时(Real-Time)流量分析、网络IP数据包(Pocket)记录等特性的强大的网络入侵检测/防御系统(NetworkIntrusionDetection/PreventionSystem)，即NIDS/NIPS。

Snort有三种工作模式：嗅探器、数据包记录器、网络入侵检测系统。

嗅探器模式仅仅是从网络上读取数据包并作为连续不断的流显示在终端上。

数据包记录器模式把数据包记录到硬盘上。

网络入侵检测模式是最复杂的，而且是可配置的。我们可以让snort分析网络数据流以匹配用户定义的一些规则，并根据检测结果采取一定的动作。后面的实验会对这三种模式进行详细介绍。

Snort能够对网络上的数据包进行抓包分析，但区别于其它嗅探器的是，它能根据所定义的规则进行响应及处理。Snort通过对获取的数据包，进行各规则的分析后，根据规则链，可采取Activation（报警并启动另外一个动态规则链）、Dynamic（由其它的规则包调用）、Alert（报警）、Pass（忽略）和Log（不报警但记录网络流量）五种响应的机制。

Snort有数据包嗅探，数据包分析，数据包检测，响应处理等多种功能，每个模块实现不同的功能，各模块都是用插件的方式和Snort相结合，功能扩展方便。例如，预处理插件的功能就是在规则匹配误用检测之前运行，完成TIP碎片重组，http解码，telnet解码等功能，处理插件完成检查协议各字段，关闭连接，攻击响应等功能，输出插件将得理后的各种情况以日志或警告的方式输出。

Snort的结构由4大软件模块组成，它们分别是：

数据包嗅探模块——负责监听网络数据包，对网络进行分析；

预处理模块——该模块用相应的插件来检查原始数据包，从中发现原始数据的“行为”，如端口扫描，IP碎片等，数据包经过预处理后才传到检测引擎；

检测模块——该模块是Snort的核心模块。当数据包从预处理器送过来后，检测引擎依据预先设置的规则检查数据包，一旦发现数据包中的内容和某条规则相匹配，就通知报警模块；

报警/日志模块——经检测引擎检查后的Snort数据需要以某种方式输出。如果检测引擎中的某条规则被匹配，则会触发一条报警，这条报警信息会通过网络、UNIXsocket、WindowsPopup(SMB)、SNMP协议的trap命令传送给日志文件，甚至可以将报警传送给第三方插件（如SnortSam），另外报警信息也可以记入SQL数据库。

## 【软件工具】

- 操作系统：Centos7
- 其他：Snort，Libdnet，Libpcap，Daq

## 【实验目标】

对Snort的基础环境进行搭建配置。

## 【实验步骤】

在本实验开始前，需要首先安装一些依赖，由于实验环境无法联网，下面的依赖都已经提前安装完成，无需进行操作：

```
yum install -y gcc gcc-c++ flex bison zlib-devel libxml2 pcre* tcpdump git libtool curl man make.

安装 php:

yum install -y httpd php php-mysql php-gd 安装Mysq1:

rpm -ivh mysq157-community-release-e17-7. noarch. rpm--force --nodeps yum install mysql-server

yum install mysql-community-devel. x8664 开机启动 mysq1和 apache

systemctl enable mysqld systemctl enable httpd 为mysq1设置密码

systemctl start mysqld

grep "password"/var/log/mysqld.log set global validate password policy=LOW; set global validate password length=6;

ALTER USER 'root'@'localhost IDENTIFIED BY 123456'; 
```

实验安装snort所需要的软件包都已经放在/root/snort目录下。

![Snort 基础环境安装配置：【实验步骤】 配图 1](/images/ids/ids-41a549d3f2db.webp)

### 1.Libdnet

进入到/root/snort目录下，然后解压libdnet-1.12.tgz，输入命令tar zxf libdnet-1.12.tgz解压，然后进入到libdnet-1.12目录下，再执行./configure && make && make install进行安装编译。

![Snort 基础环境安装配置：1.Libdnet 配图 2](/images/ids/ids-5d24f851bda3.webp)

### 2.Libpcap

进入/root/snort目录，解压libpcap-1.5.3.tar.gz，并进入libpcap-1.5.3下，执行./configure && make && make install，完成libpcap的编译安装。

![Snort 基础环境安装配置：2.Libpcap 配图 3](/images/ids/ids-2bccf77f6e84.webp)

### 3.Daq

进入/root/snort目录，输入命令tarzxfdaq-2.0.4.tar.gz解压daq-2.0.4.tar.gz文件。使用cd命令切换到daq-2.0.4的目录下。执行命令“./configure”对daq-2.0.4进行配置。

![Snort 基础环境安装配置：3.Daq 配图 4](/images/ids/ids-f847aa40fb6d.webp)

得到如下反馈信息说明，说明正确安装。

![Snort 基础环境安装配置：3.Daq 配图 5](/images/ids/ids-9948444d6db4.webp)

执行命令make&&makeinstall进行安装。得到如下信息说明安装成功。

![Snort 基础环境安装配置：3.Daq 配图 6](/images/ids/ids-e19410370ef7.webp)

### 4.Snort

和前面其他软件的安装方法一样，首先进入/root/snort目录，然后解压snort再使用命令cdsnort-2.9.7.0进入snort的目录，执行命令“./configure”对snort-2.9.7.0进行配置。

![Snort 基础环境安装配置：4.Snort 配图 7](/images/ids/ids-ace7f7164b36.webp)

配置完成信息如下。

![Snort 基础环境安装配置：4.Snort 配图 8](/images/ids/ids-eb68167d674f.webp)

自己在编译安装过程中可能会出现问题，可能是依赖包没有安装，安装相应依赖包即可，这里已经提前安装可以直接编译安装。
5执行命令make&&makeinstall进行安装，安装完成如下图。

![Snort 基础环境安装配置：4.Snort 配图 9](/images/ids/ids-0113b362e90c.webp)

### 5.Snort

的配置依次执行以下命令，新建一些snort需要的文件夹。

![Snort 基础环境安装配置：5.Snort 配图 10](/images/ids/ids-6086f05e6ec0.webp)

然后再为snort创建一个白名单文件和一个黑名单文件。

![Snort 基础环境安装配置：5.Snort 配图 11](/images/ids/ids-84ac080102e1.webp)

并将所需配置文件复制到相应文件夹中。

![Snort 基础环境安装配置：5.Snort 配图 12](/images/ids/ids-5b1945803afd.webp)

编辑snort的配置文件，执行命令vim/etc/snort/snort.conf，修改路径变量为放置规则的文件路径。

![Snort 基础环境安装配置：5.Snort 配图 13](/images/ids/ids-8e44dfc2e4b5.webp)

设置log目录configlogdir:/var/log/snort。

![Snort 基础环境安装配置：5.Snort 配图 14](/images/ids/ids-d90328f9426d.webp)

添加配置输出插件outputunified2:filenamesnort.log,limit128，保存退出。

![Snort 基础环境安装配置：5.Snort 配图 15](/images/ids/ids-62f5ae0e1927.webp)

解压/root/snort下的rules文件至/etc/snort/下。

![Snort 基础环境安装配置：5.Snort 配图 16](/images/ids/ids-45d65c7a364c.webp)

解压后，将文件sid-msg.map复制到/etc/snort目录下。

![Snort 基础环境安装配置：5.Snort 配图 17](/images/ids/ids-c0824b626839.webp)

输入命令snort-T-ieth0-c/etc/snort/snort.conf，进行测试。-T参数为测试的意思，-i指定接口，-c指定配置文件。(如果提示失败缺少libsfbpf.so.0依赖，那么先执行命令“ldconfig”，然后再次执行snort的测试命令)。

得到返回“successful”字样说明，安装及配置成功。
