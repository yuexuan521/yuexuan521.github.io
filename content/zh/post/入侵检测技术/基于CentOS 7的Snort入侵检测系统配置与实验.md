---
title: "基于 CentOS 7 的 Snort 入侵检测系统配置与实验"
date: 2026-12-02T09:00:00+08:00
categories: ["入侵检测技术"]
tags: ["入侵检测技术", "Snort", "CentOS", "环境配置"]
description: "在 CentOS 7 上完成 Snort 的安装、配置、规则管理与入侵检测验证，形成一套可复用的实验环境。"
---

## 一、Snort基础环境安装配置

### 任务1：准备实验环境

-   设置CentOS 7虚拟机或物理服务器。

准备CentOS 7的映像文件

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 1](/images/ids/ids-499bbd504e1e.webp)

打开VMware，点击创建虚拟机（选择自定义安装）

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 2](/images/ids/ids-7a7daaec4aa1.webp)

  默认下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 3](/images/ids/ids-29dbe6618eb8.webp)

选择“稍后安装操作系统”，然后点击下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 4](/images/ids/ids-84dde54da1ca.webp)

操作系统选择Linux，版本选择“CentOS 7 64位”，点击下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 5](/images/ids/ids-6f7fd0ef70b0.webp)

设置虚拟机名称，选择安装位置，点击下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 6](/images/ids/ids-1df85f973cb3.webp)

选择分配处理器和内核数量

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 7](/images/ids/ids-2973fbd44126.webp)

选择分配内存

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 8](/images/ids/ids-0d6c2f5e6970.webp)

选择NAT，下一步 

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 9](/images/ids/ids-dbc285571c39.webp)

  默认下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 10](/images/ids/ids-ac6c9e7069e1.webp)

  默认下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 11](/images/ids/ids-47320e3baa0d.webp)

创建新虚拟硬盘，下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 12](/images/ids/ids-8f013680ef7b.webp)

选择磁盘容量，下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 13](/images/ids/ids-f4f929b7f692.webp)

  默认下一步

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 14](/images/ids/ids-b3c7d3fa0045.webp)

点击完成

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 15](/images/ids/ids-356c880451cc.webp)

编辑虚拟机配置，选择硬件下的CD/DVD，选择使用ISO映像文件，选择CentOS 7映像文件，点击确定。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 16](/images/ids/ids-cfdd7d730251.webp)

开启虚拟机， 选择第一个选项“Install CentOS 7”，然后enter回车 

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 17](/images/ids/ids-c7f96bd70f6d.webp)

等待，来到以下界面，选择语言为中文，点击继续

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 18](/images/ids/ids-39847ebce71b.webp)

进入软件安装，选择带图形界面的，并且选择默认配备开发工具，设置好后点击完成

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 19](/images/ids/ids-9a2ced026c5e.webp)

进入“安装位置”，选择“我要配置分区”，点击完成

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 20](/images/ids/ids-97d27686810b.webp)

设置/boot、/swap、/分区，容量如下：

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 21](/images/ids/ids-549cadc15a74.webp)

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 22](/images/ids/ids-1562c9482a2a.webp)

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 23](/images/ids/ids-e8cb0de8b317.webp)

都设置好后点击完成，选择接受更改

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 24](/images/ids/ids-70c6d55bae40.webp)

进入“网络和主机名”， 打开网络，设置一个主机名，点击完成

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 25](/images/ids/ids-0755a32e3eb4.webp)

都设置好后点击开始安装，设置root密码

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 26](/images/ids/ids-a595ab93ae11.webp)

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 27](/images/ids/ids-d25381609e24.webp)

等待安装成功吧

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 28](/images/ids/ids-c6a496beb9cf.webp)

也可以用这段时间，创建一个普通用户，万一用得着呢

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 29](/images/ids/ids-7d5dfc49c9f7.webp)

点击“完成配置”

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 30](/images/ids/ids-1ed58c5c21c0.webp)

   安装完成后点击重启

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 31](/images/ids/ids-5647524226f0.webp)

重启后进入以下界面，接受许可，点击完成配置

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 32](/images/ids/ids-8aeb42abefe1.webp)

来到登录页面，选择未列出，输入root和root的密码，点击登录

进入桌面，选择语言为中文

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 33](/images/ids/ids-ebb48fd048d9.webp)

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 34](/images/ids/ids-5c19d49dc03b.webp)

关闭位置服务 ，跳过在线账号

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 35](/images/ids/ids-e78e4ce9fb01.webp)

完成CentOS 7虚拟机安装

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 36](/images/ids/ids-4026714f007a.webp)

-   确保网络接口配置正确，可以访问互联网。

可以ping通www.baidu.com

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 37](/images/ids/ids-974c337c251e.webp)

可以访问百度、Bing页面

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 38](/images/ids/ids-acc89729d428.webp)

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：准备实验环境 配图 39](/images/ids/ids-c0cfbb72900e.webp)

### 任务2：安装Snort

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

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 40](/images/ids/ids-41a549d3f2db.webp)

1.Libdnet

进入到/root/snort目录下，然后解压libdnet-1.12.tgz，输入命令tar zxf libdnet-1.12.tgz解压，然后进入到libdnet-1.12目录下，再执行./configure && make && make install进行安装编译。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 41](/images/ids/ids-5d24f851bda3.webp)

2.Libpcap

进入/root/snort目录，解压libpcap-1.5.3.tar.gz，并进入libpcap-1.5.3下，执行./configure && make && make install，完成libpcap的编译安装。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 42](/images/ids/ids-2bccf77f6e84.webp)

3.Daq

进入/root/snort目录，输入命令tarzxfdaq-2.0.4.tar.gz解压daq-2.0.4.tar.gz文件。使用cd命令切换到daq-2.0.4的目录下。执行命令“./configure”对daq-2.0.4进行配置。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 43](/images/ids/ids-f847aa40fb6d.webp)

得到如下反馈信息说明，说明正确安装。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 44](/images/ids/ids-9948444d6db4.webp)

执行命令make&&makeinstall进行安装。得到如下信息说明安装成功。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 45](/images/ids/ids-e19410370ef7.webp)

4.Snort

和前面其他软件的安装方法一样，首先进入/root/snort目录，然后解压snort再使用命令cdsnort-2.9.7.0进入snort的目录，执行命令“./configure”对snort-2.9.7.0进行配置。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 46](/images/ids/ids-ace7f7164b36.webp)

配置完成信息如下。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 47](/images/ids/ids-eb68167d674f.webp)

自己在编译安装过程中可能会出现问题，可能是依赖包没有安装，安装相应依赖包即可，这里已经提前安装可以直接编译安装。
5执行命令make&&makeinstall进行安装，安装完成如下图。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：安装Snort 配图 48](/images/ids/ids-0113b362e90c.webp)

### 任务3：配置Snort

Snort

的配置依次执行以下命令，新建一些snort需要的文件夹。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 49](/images/ids/ids-6086f05e6ec0.webp)

然后再为snort创建一个白名单文件和一个黑名单文件。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 50](/images/ids/ids-84ac080102e1.webp)

并将所需配置文件复制到相应文件夹中。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 51](/images/ids/ids-5b1945803afd.webp)

编辑snort的配置文件，执行命令vim/etc/snort/snort.conf，修改路径变量为放置规则的文件路径。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 52](/images/ids/ids-8e44dfc2e4b5.webp)

设置log目录configlogdir:/var/log/snort。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 53](/images/ids/ids-d90328f9426d.webp)

添加配置输出插件outputunified2:filenamesnort.log,limit128，保存退出。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 54](/images/ids/ids-62f5ae0e1927.webp)

解压/root/snort下的rules文件至/etc/snort/下。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 55](/images/ids/ids-45d65c7a364c.webp)

解压后，将文件sid-msg.map复制到/etc/snort目录下。

![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务3：配置Snort 配图 56](/images/ids/ids-c0824b626839.webp)

### 任务4：测试Snort安装

输入命令snort-T-ieth0-c/etc/snort/snort.conf，进行测试。-T参数为测试的意思，-i指定接口，-c指定配置文件。(如果提示失败缺少libsfbpf.so.0依赖，那么先执行命令“ldconfig”，然后再次执行snort的测试命令)。

得到返回“successful”字样说明，安装及配置成功。

 

## 二、Snort嗅探与数据包记录器

### 任务1：学习数据包嗅探

- 阅读Snort文档，了解如何捕获网络流量。

  - 嗅探器模式是Snort工作的基本模式。只要运行Snort时不加载规则，它就可以从网络上读取数据包并连续不断地显示在屏幕上，直到用户按下Ctrl+C键终止。这时，Snort将显示统计信息。Snort使用Libpcap网络驱动库。在这种模式下，Snort将网卡设置为混在模式，读取并解析共享信道中的网络数据包。

    在嗅探模式下，Snort也可以将这些信息记录到日志文件中。这些文件随后可以用Snort或者tcpdump查看。这种模式的用户并非很大，因为现在有很多可以记录包的工具了。在这种模式下并不需要snort.conf配置文件。

    命令snort-？可以查看相关参数信息，这里只介绍基本的嗅探器模式命令参数：

    -i：设置网络接口。

    -v：把TCP/IP包头信息打印在屏幕上，使用这个命令将使snort只输出IP和TCP/UDP/ICMP的包头信息；

    -d：显示包的应用层数据；

    -e：显示数据链路层的信息；

    这些选项开关还可以分开写或者任意结合在一起。例如：snort-d-v-e这条命令就和命令snort-vde等价。

    数据包记录器模式把数据包记录到硬盘上，通过对文件的读取或者解析数据包发现需要的信息。数据表记录器模式将数据包记录在日志文件中，通过查看日志文件可获取信息。

    数据包记录器相关命令参数介绍：

    -l：设置数据包文件存放目录，默认目录是/var/log/snort。

    -r：从pcap格式的文件中读取数据包(读取tcpdump格式的文件)

- 理解数据包的结构。

### 任务2：配置数据包嗅探

- 登录虚拟机后，输入命令snort-v，进行snort的启动。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 57](/images/ids/ids-fc78b372df02.webp)

  启动snort会得到回显。红框部分为当前运行的模式。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 58](/images/ids/ids-580193ff48ee.webp)

  初始化输出插件部分。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 59](/images/ids/ids-6c2313d36489.webp)

  snort版本及版权信息。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 60](/images/ids/ids-da7192da67ab.webp)

  数据包控制台的部分，查看格式内容后，然后输入Ctrl+C终止snort程序。

  

  切换到centos7的主机，因为centos终端显示的内容较少，且snort获取的内容还没又保存到日志中，所以使用桌面程序的终端进行后面的操作，输入startx启动桌面，然后在桌面上打开终端并输入命令snort-ieth0-vde命令，对eth0网卡进行监测。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 61](/images/ids/ids-1cff5aa726eb.webp)

  然后切换到windows7客户机，点击开始输入cmd打开命令行终端，执行命令ping192.168.12.133-t。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 62](/images/ids/ids-a6daf5166ef2.webp)

  切换回centos7机器，Ctrl+C结束snort监测。查看完整数据包并进行分析，获取的数据包内容可能会有不同，以实际环境为准。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 63](/images/ids/ids-4918838507fc.webp)

  数据包中包含的信息有包捕获的时间。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 64](/images/ids/ids-fecd73b9e22f.webp)

  数据包中可以得知源MAC地址及目的MAC地址。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 65](/images/ids/ids-378ff363fe17.webp)

  可得知数据帧所负载的上层协议类型为IP（0x800），总长度为（0x4A）。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 66](/images/ids/ids-300ebd99b337.webp)

  可以得知源IP地址为192.168.12.133，目的地址为192.168.12.142。（以实际IP为准）

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 67](/images/ids/ids-463a999285a7.webp)

  数据包中IP头的TTL值是64，TOS值为0。IP长度为20，IP载荷是60字节。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 68](/images/ids/ids-6b8b017859ab.webp)

  得知数据包的传输协议为ICMP。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 69](/images/ids/ids-5b268527e182.webp)

  输入命令cd/var/log/snort，ls查看当前目录下文件内容。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 70](/images/ids/ids-bf5554fbe718.webp)

  在终端中执行命令snort-de-l/var/log/snort命令，该命令含义为启动snort，记录详细信息保存到路径为
  7/var/log/snort目录。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 71](/images/ids/ids-5787b1658b19.webp)

  切换到地址为192.168.12.142的主机上，点击开始输入cmd打开命令行，在终端执行命令ping192.168.1.133-t。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 72](/images/ids/ids-a6daf5166ef2.webp)

  切换回地址为centos7的主机上，看到终端中显示warning信息。因为没有了-v参数，所以数据包信息不会在终端中显示。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 73](/images/ids/ids-7812c7e5d210.webp)

  使用ctrl+c按键结束snort的进程。然后进入目录/var/log/snort，使用命令ls-l查看文件。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 74](/images/ids/ids-150638f5d463.webp)

  8成功将snort的记录保存到文件中，而且这是二进制文件。因为系统本身记录的格式就是二进制的，如果再转换成我们能识别的ASCII格式无疑会加重系统负荷，所以Snort在做IDS使用时采用的是二进制格式记录，使用cat命令无法查看。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 75](/images/ids/ids-4cb85d55ad68.webp)

  如果想查看所记录的日志就需要使用snort的-r参数。使用snort命令查看日志文件，执行命令snort-dvrsnort.log.1627106534，可以看到刚刚snort抓取的数据包信息，抓包信息可以会有差别，以实际环境为准。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 76](/images/ids/ids-c90f28367659.webp)

  使用此命令还可以提取部分感兴趣的数据，例如只读取ICMP包，输入命令snort-dvrsnort.log.1627106534icmp即可，会发现提取的内容全部是ICMP数据包。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 77](/images/ids/ids-62588c520b1f.webp)

  只读取tcp包，输入命令snort-dvrsnort.log.1556524559tcp即可，因为本实验只进行了ping访问，只会有ICMP数据包，这里提取内容不会有数据包，可以将上面的ping操作改为访问192.168.12.133的80端口，然后再筛选tcp协议就会提取出tcp相关内容了。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务2：配置数据包嗅探 配图 78](/images/ids/ids-bc790b58f25a.webp)

  

 

## 三、入侵行为检测与规则编写

### 任务1：学习入侵检测原理

- 进入centos7虚拟机后，输入startx命令打开桌面，然后打开一个终端，规则文件默认存放在/etc/snort/rules目录下，使用cd命令切换到目录下，ls命令进行查看。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 79](/images/ids/ids-9549e7de89dc.webp)

  一个规则文件中可以存放多条规则，每条规则由规则头和规则内容两部分组成。

  使用vim查看rules目录下的local.rules，添加一条对icmp数据包进行设置的规则。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 80](/images/ids/ids-1879c38f6e04.webp)

  alert icmp any any -> any any (msg:"icmp packet detected";sid:1000001;)，该命令中，alert为动作，icmp为协议，anyany为源地址及端口，–>为方向，anyany为目的地址与端口。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 81](/images/ids/ids-de150589824b.webp)

  snort检测数据链路层包的头部来确定包的类型，如果协议类型是其他任何一种，snort检测IP头部来确定协议类型。协议部分仅仅在规则头部的条件中起作用。规则中的选项部分可以附加与协议无关的条件。

  比如添加一条新规则：

  alert icmp any any -> any any (msg:"ping with TTL:65";ttl:65;sid:1000002;)

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 82](/images/ids/ids-790ea481696c.webp)

  上面规则的含义是，ttl为规则体，匹配数据包中包含的ttl值，如果匹配则会发出报警信息msg。snort规则端口号段设置。

  编写规则对来自1024~2048端口的所有UDP包报警。

  alert udp any 1024:2048 -> any any (msg:"some udp ports";sid:1000003;)

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 83](/images/ids/ids-cd1a15edd1a3.webp)

  非运算符举例：“logudp！53–>anyanylogudp”，该规则将记录除了53端口外的其他所有UDP通信。当想检测不包括本网络的数据包时，非运算符很有用，这也意味着信任自己所在网络的所有人。也可以在snort规则中指定一个地址列表，比如，网络中包含2个C类网络：192.168.1.0和192.168.2.0，要对除了这两个网络之外的其他地址应用规则，可以用以下的规则。

  alerticmp![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 84](/images/ids/ids-ac5bf75d842b.webp)

  snort规则中有两个地址段，其中一个是源地址，另一个是目的地址。在规则头中，源和目的之间的方向操作符十分重要，它指明哪一边的地址和端口是源，哪一边的是目的。可以用以下规则使到web服务器192.168.12.10/32的80端口的TTL为64的数据包触发报警。

  alerttcpanyany->192.168.12.10/3280(msg:"TTL:64";ttl:64;sid:1000005;)

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 85](/images/ids/ids-278431e863ec.webp)

  编写规则检测来自C类网络192.168.86.0/24中的telnet服务器（端口23），并包含字符串kali的数据包。

  alerttcp192.168.86.0/2423->anyany(content:"kali";msg:"Detectedkali";sid:1000006;)

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 86](/images/ids/ids-f1835d9ece1b.webp)

  同类规则也可以用于在该网络中检测来自或者去向任何telnet服务器的包，需要将方向段改为双向。

  alerttcp192.168.86.0/2423<>anyany(content:"kali";msg:"Detectedkali";sid:1000007;)

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 87](/images/ids/ids-8876ed03a0e1.webp)

  snort规则体在规则头后面的一对圆括号里面，属于可选内容，作用是供检测引擎在规则头信息的基础上进一步的分析。规则体中包含多个选项，选项之间用“;”隔开。只有当选项里的条件都满足的时候，规则动作才会被执行。选项都是由关键词来定义的，一些选项中还会包含变量值。一个选项包含关键字和变量值两个主要部分，他们之间用“:”分隔。上面编写的规则中就定义了关键字为msg，字符串“kali”为变量。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 88](/images/ids/ids-b20a5e7984bc.webp)

  snort中的content关键字介绍：

  content关键字是snort中比较重要的一个，它允许用户设置规则，在数据包载荷中搜索指定的内容并触发响应。进行content选项模式匹配时，调用BM模式匹配算法对包内容进行检查，检查时区分大小写。格式为“content:[!]”””;content关键字的选项数据比较复杂，可以包含混合的文本和二进制数据。二进制数据一般包含在管道符号（“|”）中，表示为十六进制字节码。alerttcpanyany->192.168.12.0/24143(content:"|90C8C0FFFFFF|/bin/sh";msg:“IMAPbufferoverflow!”;sid:1000008;)

  根据上面的操作，在local.rules文件中已经添加了一些内容，下面在full报警模式下，ping访问记录警告。首先再次编辑local.rules文件，最终效果如下。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 89](/images/ids/ids-ca3a54515aa7.webp)

  新打开一个终端执行命令cd/var/log/snort切换路径，ls查看路径并无任何文件。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 90](/images/ids/ids-056188ace3b1.webp)

  输入命令snort-c/etc/snort/snort.conf-Afull。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 91](/images/ids/ids-e3ed0dc7b0ed.webp)

  重新打开一个终端再次查看/var/log/snort文件夹下的内容，已经生成了alert文件和snort.log文件。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 92](/images/ids/ids-bb66befd785a.webp)

  alert文件中的内容就是在full报警模式下，配置规则进行验证所产生的警告记录。然后输入命令tail-f/var/log/snort/alert等待查看alert文件中的内容。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 93](/images/ids/ids-892864a3fbd8.webp)

  切换到windows7虚拟机中，打开cmd命令窗口。执行普通命令ping192.168.12.133。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 94](/images/ids/ids-995dcc47e365.webp)

  切换回centos中，查看tail-f/var/log/snort/alert窗口并没有新数据产生。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 95](/images/ids/ids-892864a3fbd8.webp)

  再次切换回windows机器中，输入ping-i65192.168.12.133。-i可以指定生存时间字段值。-i必须指定为65，要与在rules规则配置的ttl值相同。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 96](/images/ids/ids-d154d229778a.webp)

  切换centos7虚拟机。再次查看tail-f/var/log/snort/alert的窗口，可以看到产生了报警数据，包含了sid（规则编号)，报警信息等，就是上面规则中的设置信息。

  ![基于 CentOS 7 的 Snort 入侵检测系统配置与实验：任务1：学习入侵检测原理 配图 97](/images/ids/ids-eaa83859c7af.webp)
