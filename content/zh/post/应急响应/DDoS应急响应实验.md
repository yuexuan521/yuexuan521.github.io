---
title: "DDoS 应急响应实验"
date: 2026-11-07T09:00:00+08:00
categories: ["应急响应"]
tags: ["应急响应", "DDoS", "流量清洗"]
description: "识别 DDoS 攻击类型与流量特征，掌握限流、清洗、溯源与业务恢复的处置流程。"
---

## 【实验目的】

通过此次实验让同学们了解DDoS攻击应急对策。

## 【知识点】

以消耗网络带宽资源为目的的DDoS攻击。

- ICMP Flood

ICMP（Internet Control Message Protocol）Internet控制报文协议。它是tcp/ip协议簇的一个子协议，用于在IP主机、路由器之间传递控制消息。控制消息是指网络通不通、主机是否可达、路由是否可用等网络本身的消息。这些控制消息虽然并不传输用户数据，但是对于用户数据的传递起着重要的作用。

ICMP Flood最为典型的例子就是常说的“死亡之ping”，攻击者通过大量的肉机向目标服务器不停的发送icmp数据包请求，不停的消耗目标主机的带宽资源。ICMP Flood攻击是一种两败俱伤的攻击方式，攻击程序在消耗对方带宽和资源的同时也在消耗自己的带宽和资源，这个就是看最后谁能撑得住的攻击。

![640a8baad0b59](/images/emergency/em-8f8639dd7224.webp)

ICMP Flood攻击示意图

反射与放大攻击。

反射型DDoS，它的攻击原理就是通过某种介质将自己发送的网络数据包反射给受害者，而这种介质可以是互联网上任何服务器任何端口的任何协议，只要这种协议有请求有响应。
正常请求响应。

![640a8bb6bbbbb](/images/emergency/em-b88f845c89c2.webp)

正常请求响应

反射请求响应。

![640a8bc079910](/images/emergency/em-60158cae45ad.webp)

反射请求响应

构造反射DDoS攻击。

![640a8be54c0f4](/images/emergency/em-080284a8f5eb.webp)

构造反射DDoS攻击

从上图可以看出反射DDoS并没有降低攻击者的攻击成本，只是改变了请求源。接下来是放大攻击。
放大攻击是利用了请求和响应的不平衡，假设发送一个1kb的请求到一个服务器，服务器会响应给一个10kb的响应数据。如果设想这个响应包非常的大。

![640a8bf8e4259](/images/emergency/em-b88c6f796f3e.webp)

放大攻击

那么可以将反射DDoS和放大原理联系在一起，向请求和响应不平衡的服务器发送请求包，改变请求源，将扩大后的响应包反射到要攻击的服务器。以最小的带宽让攻击流量最大化。

![640a8c05156fb](/images/emergency/em-09ddfb226a82.webp)

反射放大型DDoS攻击

这就构成了反射放大型DDoS攻击，它并不像其他DDoS攻击是靠僵尸网络堆起来的流量，有点“以大欺小”群殴的感觉，而是通过“以小博大”，“四两拨千斤”的姿态进行的DDoS攻击的。

以消耗系统资源为目的的DDoS攻击。

- SYN Flood

SYN Flood是最经典的DDoS攻击之一，最早出现在1999年左右。SYN Flood攻击利用了TCP三次握手的缺陷，以比较小的代价使目标服务器无法响应。

tcp三次握手（客户机与服务器建立连接的过程）。

第一次握手：客户机主动去连接服务器，客户机发送一个带有SYN（Synchroniz代表请求同步）和初始序号（设其为X）的TCP请求报文到服务器。

第二次握手：服务器收到来自客户机的SYN后，会返回一个SYN、ACK（Acknowledgement代表确认）的确认报文表示客户机请求被接受，同时X+1。

第三次握手：客户机收到新的SYN+ACK后也回应一个ACK确认包表示已经收到，然后两边正式建立连接，可以开始收发数据。

![640a8c189f2c1](/images/emergency/em-0988933ce71b.webp)

TCP三次握手

经过这三个步骤，客户机与服务器之间的连接建立完成。TCP协议为实现可靠传输，在三次握手的工程中设立了许多异常处理机制。比如：如果三次握手服务器没有收到客户机发来的SYN+ACK确认报文，会一直处在SYN_RECV的状态，将客户机的ip列入到等待的列表，服务器向客户机重新发送第二次握手的SYN+ACK报文。服务器一般会重复发送3～5次。每隔30秒左右对等待列表的ip扫描一次。另外服务器在自己发出了SYN+ACK报文后，会预分配资源为即将建立的TCP连接储存信息做准备，这个资源在等待重试期间一直保留。更为重要的是，服务器资源有限，可以维护的SYN_RECV状态超过极限后就不再接受新的SYN报文，也就是拒绝新的TCP连接建立。

![640a8c27886ff](/images/emergency/em-f4405b6f367a.webp)

SYN Flood原理图

SYN Flood正是利用了这一点，攻击中通过大量僵尸机来伪造大量的ip地址向服务器发送建立连接的信号（也就是一次握手）服务器收到后会向僵尸机发来的ip地址发送SYN+ACK确认报（第二次握手），因为服务器收到的ip为僵尸机伪造的ip地址，服务器的SYN+ACK报文发出以后是得不到回应的，然后服务器会将僵尸机构造的大量ip放入等待列表中，然后不停的发送SYN+ACK报文，同时占用大量资源无法释放。更为关键的是SYN_RECV队列被数据包占满，服务器不再接受新的SYN请求。正常的用户无法向服务器发起三次握手，TCP连接无法完成。这就是SYN Flood。

![640a8c36dfc88](/images/emergency/em-4e41b39a93bc.webp)

SYN Flood攻击示意图

- 以消耗应用资源为目的的DDoS攻击。Http Flood（又称CC攻击）

CC攻击与前面的DDos攻击有所不同，CC攻击只是对web服务发起的攻击，攻击者会利用控制的大量肉机对web服务器发起大量的http请求，要求web服务器进行处理，超量的请求会占用大量的服务器资源，一旦请求饱和，服务器就会无法响应正常流量。最后造成web拒绝服务。

CC攻击的特点：

CC攻击的ip都是真实的，分散的;

CC攻击的数据包都是正常的数据包;

CC攻击的请求都是有效请求，且无法拒绝;

CC攻击的是web服务，服务器可以连接，ping也没问题，但是网页就是访问不了;

CC攻击也会引起严重的连锁反应，不仅仅是直接导致被攻击的Web前端响应缓慢，还间接攻击到后端的Java等业务层逻辑以及更后端的数据库服务，增大它们的压力，CC攻击产生的海量日志数据甚至会对日志存储服务器都带来影响。

![640a8c4727237](/images/emergency/em-9792ec660d5d.webp)

CC攻击原理图

- 慢性攻击

慢性攻击依赖于慢速流量，主要针对应用程序或者服务器资源。与传统的攻击不同，慢性攻击所需要的带宽少，且难以缓解，因为其生成的流量很难与正常的流量分割。攻击者不需要过多的资源，因此，可以使用单台计算机向服务器发起慢性攻击。慢性攻击攻击者首先对开放http服务的目标服务器建立一个连接，指定一个比较大的content-length（content-length是http请求会告诉浏览器报文长度大小的头部标签），然后以非常低的速度发包，比如1-10s发一个字节，然后维持住这个连接不断开。如果客户端持续建立这样的连接，那么服务器上可用的连接将一点一点被占满，从而导致拒绝服务。

![640a8c5653633](/images/emergency/em-815c8db224f9.webp)

慢性攻击原理图

## 【场景描述】

在黑客攻陷A公司后，A公司的web服务器和OA服务器沦为了黑客的肉机，黑客利用这一台肉机和自己的服务器构成了一个小型的僵尸网络，对B公司的web服务器发起了DDos攻击。

B公司这边，接到了客户的反馈，客户反应公司网站反应慢、出现卡顿或无法加载的情况。安全工程师收到工单之后立刻到现场进行排查分析。

## 【实验原理】

分布式拒绝服务(distributed denial.of-service attack，简称DDoS)攻击，是当今互联网重要的威胁之一，基于攻击包所处的层次，DDoS攻击可以基于网络层和应用层进行攻击。在网络层，攻击者通过利用僵尸网络向目标服务器发送大量的数据包，从而使目标服务器的带宽和资源消耗完毕，无法正常处理用户请求，从而导致拒绝服务。这种攻击方式称为网络层DDoS攻击，通常使用UDP Flood、ICMP Flood等攻击方式。在应用层，攻击者针对目标应用程序的漏洞或弱点，向目标服务器发送大量的请求，从而耗尽服务器的资源，无法正常处理合法用户的请求，从而达到拒绝服务的目的。这种攻击方式称为应用层DDoS攻击，通常使用HTTP Flood、Slowloris等攻击方式。

通过对防火墙，web服务日志分析、web服务器进程、网络连接情况等分析，判断收到的攻击类型，进行系统排查，然后做出防护策略。

## 【实验设备】

- 安全设备：防火墙2台，openvas漏洞扫描器，天眼分析平台1套，天擎1台、WAF加固_A1台。
- 网络设备：路由器1台，交换机3台。
- 主机终端：kali linux 1台，Windows7主机3台，ubuntu16.04 2台，centos2台

## 【软件工具】

- 操作系统：Windows 7
- 终端连接工具：putty
- 文件传输工具：WinSCP
- 流量分析工具：wireshark
- 策略防护工具：iptables

## 【实验拓扑】

![6426963c0e773](/images/emergency/em-a22817b4ef96.webp)

DDos应急响应实验拓扑图

## 【实验目标】

1. 根据客户反馈分析收到何种攻击。
2. 分析攻击持续的时间和影响范围。
3. 对服务器做出策略防护。

## 【实验思路】

1. 情景复现，判断是否与客户反馈的问题一致。
2. 对防火墙系统日志分析，找出可能存在的问题。
3. 对web服务器的日志进行分析，找出黑客攻击手段。
4. 流量抓包，判断攻击类型。
5. iptables策略防护。

## 【实验步骤】

### 1.开启实验环境

进入网络安全实训系统，登录学生账号。

![DDoS 应急响应实验：1.开启实验环境 配图 13](/images/emergency/em-d45896260ce2.webp)

登录页面

进入课程表，找到要做实验的项目单击【环境申请】按钮。

拓扑图中主要用到的设备如下。

| 设备        | IP的地址       | 子网掩码      | 设备的登陆账号密码   |
| ----------- | -------------- | ------------- | -------------------- |
| kali        | 203.107.32.162 | 255.255.255.0 | root/toor            |
| win7        | 192.168.50.33  | 255.255.255.0 | administrator/123456 |
| B公司防火墙 | 39.45.22.12    | 255.255.255.0 | admin/password       |
| A公司防火墙 | 39.45.22.11    | 255.255.255.0 | admin/password       |
| B公司web    | 192.168.50.11  | 255.255.255.0 | root/123456          |
| A公司OA     | 172.16.12.3    | 255.255.255.0 | test/123456          |
| A公司web    | 172.16.12.233  | 255.255.255.0 | sw/Asxz!@#q          |

### 2.情景复现

登录实验操作机Admin_B，打开谷歌浏览器，访问公司网站http://192.168.50.11。

![DDoS 应急响应实验：2.情景复现 配图 14](/images/emergency/em-26dfb667c45b.webp)

公司网站页面

发现公司网站确实存在加载缓慢卡顿的问题。

### 3.防火墙日志分析

在Admin_B操作机中，打开谷歌浏览器输入http://192.168.50.2:8080输入账号密码

账号：admin

密码：password

![DDoS 应急响应实验：3.防火墙日志分析 配图 15](/images/emergency/em-8154190e9668.webp)

防火墙登陆界面

点击“状态”->“系统日志”->”防火墙”->“普通视图”

点击防火墙，对防火墙的日志进行分析，发现203.107.32.162和39.45.22.11这两个ip正在疯狂的向服务器的80端口发起http请求数据。

![DDoS 应急响应实验：3.防火墙日志分析 配图 16](/images/emergency/em-38721750c5fc.webp)

防火墙系统日志

点击“状态”->“系统日志”->”防火墙”->“摘要视图”

![DDoS 应急响应实验：3.防火墙日志分析 配图 17](/images/emergency/em-128619abd5c8.webp)

摘要视图

### 4.对cpu资源占用分析

在Admin_B操作机中，打开桌面上的putty工具，连接服务器，输入服务器IP单击【Open】按钮。然后输入用户名和密码root/123456，连接到服务器。

![DDoS 应急响应实验：4.对cpu资源占用分析 配图 18](/images/emergency/em-c902fdbc33ad.webp)

Xshell连接

输入top命令。

```
top -i
```

键盘按P键，按照CPU使用率排序；按M键，按照内存使用率排序。

键盘按Q键退出。

![DDoS 应急响应实验：4.对cpu资源占用分析 配图 19](/images/emergency/em-0d9435784e36.webp)

cpu使用情况

经检查，主机的资源占用情况正常。

### 5.web日志分析

通过查看web服务日志文件access_log文件，过滤出可疑的web请求。

通过日志判断网站是否被攻击者通过sql注入漏洞或者命令执行漏洞向我们的服务器发起攻击。sql注入漏洞，攻击者会构造sql语句进行注入，只需要查看日志中是否存在sql语句，比如：select（查询）delete（删除）等。同样的道理，如果攻击者利用命令执行漏洞，只需要从日志中查看是否有构造命令，比如ls（查看当前目录）cat（查看某个文件）。

```
cat /var/log/httpd/access_log | grep -i select
cat /var/log/httpd/access_log | grep -i ls
```

![DDoS 应急响应实验：5.web日志分析 配图 20](/images/emergency/em-888e8fec4ef5.webp)

日志搜索

可以看到并没有sql语句和命令语句。

执行如下命令查看日志。

```
cat /var/log/httpd/access_log
```

![DDoS 应急响应实验：5.web日志分析 配图 21](/images/emergency/em-5e2118015b59.webp)

access_log日志信息1

![DDoS 应急响应实验：5.web日志分析 配图 22](/images/emergency/em-8a69b63ec6ec.webp)

access_log日志信息2

通过防火墙发现两个可疑ip：203.107.32.162和39.45.22.11，通过命令将这两个可疑ip的日志过滤出来。执行如下命令。

```
cat /var/log/httpd/access_log | grep 39.45.22.11 |wc -l
cat /var/log/httpd/access_log | grep 203.107.32.162 |wc -l
```

![DDoS 应急响应实验：5.web日志分析 配图 23](/images/emergency/em-d76e078bb1e8.webp)

可疑ip访问次数

发现可疑的ip：203.107.32.162和39.45.22.11批量访问服务器80端口（80端口是web服务的端口）。

分析被攻击时间，查看可疑ip最先开始攻击web服务的前20条请求。

```
cat /var/log/httpd/access_log |grep  可疑ip| head -n 20
```

![DDoS 应急响应实验：5.web日志分析 配图 24](/images/emergency/em-acaa2204b476.webp)

攻击web服务的前20条请求

### 6.服务器网络连接分析

执行如下命令，查看网络连接数量。

```
netstat -nat|grep -i "80"|wc -l
```

![DDoS 应急响应实验：6.服务器网络连接分析 配图 25](/images/emergency/em-25058847fe49.webp)

网络连接数量

执行如下命令，查看网络中tcp的连接状态。

```
netstat -nat |awk '{print $6}'|sort|uniq -c|sort -rn
```

![DDoS 应急响应实验：6.服务器网络连接分析 配图 26](/images/emergency/em-33a04c7febe6.webp)

tcp的连接状态

执行如下命令，查找连接次数最多的ip。

```
netstat -ntu | awk '{print $5}' | cut -d: -f1 | sort | uniq -c |sort -n
```

![DDoS 应急响应实验：6.服务器网络连接分析 配图 27](/images/emergency/em-ff9900ead095.webp)

ip连接数目示意

通过logwatch分析web日志。

```
logwatch --detail Low --service http --range today    #将今天的http LOW日志打印
logwatch --detail High --service all --range all    打印所有服务日志
logwatch --service sshd --detail high 打印SSHD错误日志
```

hack尝试使用两台主机攻击被记录124次。

![DDoS 应急响应实验：6.服务器网络连接分析 配图 28](/images/emergency/em-3a2622fe8115.webp)

攻击记录

有一个主机通过sshd连接到主机。

![DDoS 应急响应实验：6.服务器网络连接分析 配图 29](/images/emergency/em-a27e63a48067.webp)

sshd记录

### 7.开启抓包

登录拓扑中的设备Web_B，输入如下命令。

在文件夹下新建a.cap文件（.cap数据包探测程序包含收集的数据包文件格式）。

```
cd /var/www/html
touch a.cap
```

查看本地网卡名称
通过命令ip add 或者ifconfig查看本地网卡名称，结果。

![DDoS 应急响应实验：7.开启抓包 配图 30](/images/emergency/em-ad72d7554729.webp)

查看本地网卡

输入如下命令进行抓包，键盘按键ctrl+C结束。

```
tshark -i ens3 -w ./a.cap
```

![DDoS 应急响应实验：7.开启抓包 配图 31](/images/emergency/em-3bf777eb4c5a.webp)

抓取流量包

### 8.抓包分析

#### （1）登录操作机Admin_B打开桌面上的WinSCP软件连接web服务器，输入主机名、用户名和密码，单击【登录】按钮，找到刚刚抓取的流量包a.cap文件。按住鼠标将文件a.cap拖拽到左侧窗口【桌面】界面，然把打包好的a.cap下载到本地。

![DDoS 应急响应实验：（1）登录操作机Admin B打开桌面上的WinSCP软件连接web服务器，输入主机名、用户名和密码，单击【登录】按钮，找到刚刚抓取的流](/images/emergency/em-8f645edd721c.webp)

连接服务器

![DDoS 应急响应实验：（1）登录操作机Admin B打开桌面上的WinSCP软件连接web服务器，输入主机名、用户名和密码，单击【登录】按钮，找到刚刚抓取的流](/images/emergency/em-f43b60be64c7.webp)

文件传输

#### （2）在Admin_B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤

```
tcp.flags==0x20
```

![DDoS 应急响应实验：（2）在Admin B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤 配图](/images/emergency/em-82f94a5b1bf7.webp)

wireshark过滤

![DDoS 应急响应实验：（2）在Admin B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤 配图](/images/emergency/em-5c13c1ade36a.webp)

过滤结果

tcp.flags==0x20的标志是服务器向客户端发送的第二次握手确认包。说明不是SYN Flood攻击。
取消过滤条件，单击【统计】菜单的【协议分级】选项。通过协议分级清晰的看到百分之九十的流量包是TCP协议下的。

![DDoS 应急响应实验：（2）在Admin B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤 配图](/images/emergency/em-8a4abe11f90a.webp)

协议分级

![DDoS 应急响应实验：（2）在Admin B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤 配图](/images/emergency/em-e3e348549d20.webp)

协议分级统计

单击【统计】→IPv4 Statistics→All addresses菜单选项，结果。发现大部分流量来自同一个ip。

![DDoS 应急响应实验：（2）在Admin B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤 配图](/images/emergency/em-b67a2e7a5cda.webp)

All addresses结果

单击【统计】→IPv4 Statistics→Destination and Port菜单选项，结果。

![DDoS 应急响应实验：（2）在Admin B桌面双击打开a.cap文件，在wireshark【应用显示过滤器】输入框里输入如下。单击箭头形状按钮进行过滤 配图](/images/emergency/em-1c9c51e944d0.webp)

Destination and Port结果

通过分析请求端口可以发现，192.168.50.11一直向服务器的80端口发起大量请求服务，很明显的看出就是Http Flood（CC攻击）。

### 9.影响范围分析

登录拓扑中的设备Web_B，运行ps -aux命令可以查看正在运行的进程。

![DDoS 应急响应实验：9.影响范围分析 配图 40](/images/emergency/em-5a736332761e.webp)

正在运行的进程

发现此服务器上没有运行与公司其他业务相关的进程。
输入如下命令，列出所有运行单元。结果，发现此服务器上运行的比较重要的服务是httpd.service，httpd.service是web网站服务。

```
systemctl list-units |grep running
```

![DDoS 应急响应实验：9.影响范围分析 配图 41](/images/emergency/em-18498e3c6401.webp)

正在运行的服务列表

### 10.iptables策略防护

通过iptables命令禁止指定ip对网站服务器发起访问请求。

```
iptables -I INPUT -s 203.107.32.162 -j DROP 
iptables -I INPUT -s 39.45.22.11 -j DROP
```

![DDoS 应急响应实验：10.iptables策略防护 配图 42](/images/emergency/em-e08cb2692672.webp)

封禁ip

在封掉部分可疑ip后再一次查看连接数量，发现明显好转。

![DDoS 应急响应实验：10.iptables策略防护 配图 43](/images/emergency/em-508222db39fc.webp)

连接数量

再次打开实验操作机Admin_B上的谷歌浏览器，打开服务器网站http://192.168.50.11，发现页面已经可以正常加载，加载速度也变得更快了。

![DDoS 应急响应实验：10.iptables策略防护 配图 44](/images/emergency/em-400f132bd27c.webp)

进行iptables策略防护后加载页面速度

iptables临时防护。

通过iptables做一些防火墙设置，从而达到防御DDoS CC攻击的效果。

设置80端口每个ip的最大tcp连接数为10。

```
iptables -I INPUT -p tcp --dport 80 -m connlimit  --connlimit-above 10 -j REJECT
```

输入如下命令查看80端口连接数最多的20个IP，查看测试效果。

```
netstat -anlp|grep 80|grep tcp|awk '{print $5}'|awk -F: '{print $1}'|sort|uniq -c|sort -nr|head -n20
```

![DDoS 应急响应实验：10.iptables策略防护 配图 45](/images/emergency/em-a797db5bae1d.webp)

测试效果

修改SYN+ACK包重发次数。

减少第二次握手SYN+ACK数据包的重发次数（默认是5次）：

sysctl修改内核参数命令。-w修改变量值时使用。此处修改内核变量“net.ipv4.tcp_synack_retries”，此变量控制SYN-ACK包的重发次数。

输入如下命令。

```
sysctl -w net.ipv4.tcp_synack_retries=1
```

![DDoS 应急响应实验：10.iptables策略防护 配图 46](/images/emergency/em-36f3414cb60d.webp)

修改SYN+ACK包重发次数

修改backlog队列大小。

增加backlog队列（默认是1024）：

sysctl修改内核参数命令，-w修改变量值时使用；此处修改内核变量“net.ipv4.tcp_max_syn_backlog”，此变量控制半连接状态队列最大容纳量。

输入如下命令。

```
sysctl -w net.ipv4.tcp_max_syn_backlog=10000
```

![DDoS 应急响应实验：10.iptables策略防护 配图 47](/images/emergency/em-23047b607326.webp)

修改backlog队列大小

解除对A公司ip封锁，输入如下命令。

```
iptables -D INPUT -s 39.45.22.11 -j DROP
```

## 【实验结果】

1. 分析出此次B公司受到了来自黑客的DDos攻击。
2. 通过iptables策略防护，缓解的DDos攻击的危机。

## 【实验思考】

1. 判断何种现象才能说明受到的攻击时SYN Flood攻击？
2. 当判断出收到了DDos只封对方ip这种方法对吗？为什么？
