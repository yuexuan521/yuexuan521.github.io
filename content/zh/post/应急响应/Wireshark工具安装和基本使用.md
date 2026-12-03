---
title: "Wireshark 工具安装和基本使用"
date: 2026-06-01T09:00:00+08:00
categories: ["应急响应"]
tags: ["Wireshark", "流量分析", "TCP"]
description: "安装并熟悉 Wireshark，抓取和分析 TCP 三次握手、四次挥手及常见协议流量。"
---

## 【实验目的】

掌握Wireshark的安装。掌握利用Wireshark分析TCP 三次握手与四次断开过程。

## 【知识点】

### 1. 什么是Wireshark

Wireshark（前称Ethereal）是一个网络封包分析软件。网络封包分析软件的功能是抓取网络封包，并尽可能显示出最为详细的网络封包资料。Wireshark使用WinPCAP作为接口，直接与网卡进行数据报文交换。
在过去，网络封包分析软件是非常昂贵的，或是专门属于盈利用的软件。Ethereal的出现改变了这一切。在GNUGPL通用许可证的保障范围底下，使用者可以以免费的代价取得软件与其源代码，并拥有针对其源代码修改及客制化的权利。Ethereal是全世界最广泛的网络封包分析软件之一。

### 2. Wireshark工作原理

通过程序将网卡的工作模式设置为“混杂模式”，这时网卡将接受所有流经它的数据帧：让网卡接收一切他所能接收的数据，当网卡处于这种“混杂”方式时，该网卡具备广播地址，它对遇到的所有数据帧都产生一个硬件中断，以便提醒操作系统处理流经该物理媒体上的每一个报文包。

### 3. Wireshark过滤器用法

#### （1）过滤IP：

- 如来源IP或者目标IP等于某个IP：ip.src eq 192.168.1.235 or ip.dst eq 192.168.1.136。

#### （2）过滤端口

- tcp.port eq 80 // 不管端口是来源的还是目标的都显示；
- tcp.dstport == 80 // 只显示tcp协议的目标端口80；
- tcp.srcport == 80 // 只显示tcp协议的来源端口80。

#### （3）过滤端口范围

- tcp.port >= 1 and tcp.port <= 80。

#### （4）过滤MAC（以太网头过滤）

- eth.dst == A0:00:00:04:C5:84 // 过滤目标mac；
- eth.src eq A0:00:00:04:C5:84 // 过滤来源mac；
- eth.addr eq A0:00:00:04:C5:84 // 过滤来源MAC和目标MAC都等于A0:00:00:04:C5:84的。

#### （5）包长度过滤事例：

- udp.length == 26 这个长度是指udp本身固定长度8加上udp下面那块数据包之和；
- tcp.len >= 7 指的是ip数据包(tcp下面那块数据)，不包括tcp本身。

#### （6）http模式过滤事例：

- http.request.method == “GET”
- http.request.method == “POST”
- http.request.uri == “/img/logo-edu.gif”
- http contains “GET”
- http contains “HTTP/1.0”

### 4. Wireshark常用功能

#### （1）分析一般任务：

- 查看网络通信。
- 查看某个主机使用了哪些程序。
- 找出在一个网络内发送数据包最多的主机。
- 验证特有的网络操作。
- 分析特定主机或网络的数据。

#### （2）网络安全分析：

- 检查使用非标准端口的应用程序。
- 查找网络中哪个主机在发送什么样的攻击数据。
- 攻击溯源。
- 检查恶意畸形的帧。

#### （3）故障任务：

- 为故障创建一个自定义的分析环境。
- 确定数据包的传输路径，网络延迟。
- 确定各类协议如TCP、DNS的问题。
- 检查应用程序错误响应。

#### （4）应用程序分析：

- 了解应用程序和协议如何工作。
- 确定哪个用户正在运行一个特定的应用程序。
- 检查应用程序如何使用传出协议，如TCP或UDP。
- 了解应用程序的带宽使用情况。

### 5. TCP介绍

TCP，提供面向连接的服务，在传送数据之前必须先建立连接，数据传送完成后要释放连接。因此 TCP 是一种可靠的运输服务，但是正因为这样，不可避免的增加了许多的开销，比如确认，流量控制等。对应的应用层的协议主要有 SMTP,TELNET,HTTP,FTP 等。

### 6. TCP 三次握手与四次断开

#### （1）TCP 三次握手原理

![64a22c6632b2c](/images/emergency/em-f71cf86c8120.webp)

起初 A 和 B 都处于 CLOSED 状态——B 创建 TCB，处于 LISTEN 状态，等待 A 请 求——A 创建 TCB，发送连接请求（SYN=1，seq=x），进入 SYN-SENT（同步已发送）状态——B 收到连接请求，向 A 发送确认（SYN=ACK=1，确认号 ack=x+1，初始序号 seq=y），进入 SYN-RCVD（同步收到）状态——A 收到 B 的确认后，给 B 发出确认（ACK=1，ack=y+1，seq=x+1），A 进入 ESTABLISHED（已建立连接）状态——B 收到 A 的确认后，进入 ESTABLISHED 状态。
TCB 传输控制块 Transmission Control Block，存储每一个连接中的重要信息，如 TCP 连接表，指向发送和接收缓存的指针，指向重传队列的指针，当前的发送和接收序号。

#### （2）TCP 四次断开原理

![64a22c764f927](/images/emergency/em-dca42d79feb2.webp)

起初 A 和 B 处于 ESTABLISHED 状态——A 发出连接释放报文段并处于 FIN-WAIT-1（终止等待 1）状态——B 发出确认报文段且进入 CLOSE-WAIT（关闭等待）状态——A 收到确认后，进入 FIN-WAIT-2（终止等待 2）状态，等待 B 的连接释放报文段——B 没有要向 A 发出的数据，B 发出连接释放报文段且进入 LAST-ACK（最后确认）状态——A 发出确认报文段且进入 TIME-WAIT（时间等待）状态——B 收到确认报文段后进入 CLOSED 状态——A 经过等待计时器时间 2MSL 后，进入 CLOSED 状态。

## 【实验原理】

Wireshark是一种网络协议分析器，可以实时捕捉和查看网络数据包，并将其展示为人们可以理解的形式。本次实验主要是对Wireshark工具的初步认识即对Wireshark工具的安装和配置，并利用Wireshark工具对TCP三次握手与四次断开数据包进行分析。

## 【软件工具】

- 服务器：Windows server 2016一台；
- 软件：Wireshark工具。

## 【实验拓扑】

![64a22ccbbc381](/images/emergency/em-6ea9f71a8382.webp)

## 【实验目标】

- 完成Wireshark安装
- 检查域名解析与网络连通性
- 抓取 TCP 三次握手过程并分析
- 抓取 TCP 四次断开过程并分析。

## 【实验步骤】

### 1. Wireshark安装

（1）启动client（A），并登录实验设备，登录用户名/密码为administrator
/com.1234，双击桌面【Wireshark-win64-2.4.3.exe】，运行安装程序，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 4](/images/emergency/em-2eda670f6cf6.webp)

（2）单击安装程序中【Next】按钮开始安装Wireshark，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 5](/images/emergency/em-a5e79b2918cf.webp)

（3）在【LicenseAgreement】页面单击【IAgree】按钮进入下一步，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 6](/images/emergency/em-869d32ff0e83.webp)

（4）【ChooseComponents】页面是选择要安装的组件，这里选择默认，单击【Next】按钮，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 7](/images/emergency/em-ce77f5f1a418.webp)

（5）在【SelectAdditionalTasks】页面选择默认即可，单击【Next】按钮进入下一步，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 8](/images/emergency/em-d592c430f810.webp)

（6）【Choose install Location】页面配置安装目录，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 9](/images/emergency/em-9b321248e763.webp)

（7）【Install WinPcap?】页面要根据系统WinPcap安装情况进行安装，因为这是抓包的核心程序，client(A)没有安装该程序，所以选择默认即可，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 10](/images/emergency/em-5f10f4add220.webp)

（8）【Install USBPcap?】这里也需要根据工作需要选择是否安装，本次实验不涉及此功能，所以不需要安装。单击【Install】按钮开始安装，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 11](/images/emergency/em-c0bcd3abc420.webp)

（9）安装

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 12](/images/emergency/em-d41667b22c3d.webp)

（10）因为前面勾选了【InstallWinPcap】选项，所以会在安装Wireshark过程中弹出WinPcap安装程序，单击【Next】按钮开始安装WinPcap，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 13](/images/emergency/em-2b3ae4ce70d3.webp)

（11）单击【IAgree】按钮，进入下一步，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 14](/images/emergency/em-b40a32f168f1.webp)

（12）单击【Install】按钮开始安装，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 15](/images/emergency/em-decf0d0c4f40.webp)

（13）单击【Finish】按钮完成WinPcap安装程序，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 16](/images/emergency/em-19a51e8ae466.webp)

（14）完成WinPcap程序后，Wireshark程序安装进度会继续，等待进度到100%之后单击【Next】按钮进入下一步，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 17](/images/emergency/em-e4079e298bc5.webp)

（15）单击【Finish】按钮，完成安装，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 18](/images/emergency/em-2f497c904821.webp)

（16）单击【开始】菜单可以看到Wireshark快捷方式，单击即可打开Wireshark程序，如图所示。

![Wireshark 工具安装和基本使用：1. Wireshark安装 配图 19](/images/emergency/em-bff945addf96.webp)

### 2. TCP三次握手过程抓包分析

（1）用client(A) ping www.any.com 可以 ping 通，说明解析与连通性正常，如下图所示：

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 20](/images/emergency/em-81fc0b1c479f.webp)

（2）打开 wireshark 双击抓取【以太网】网卡数据，同时打开谷歌浏览器输入 http://www.any.com，如下图所示

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 21](/images/emergency/em-abbb0b7b1810.webp)

（3）抓取数据包。（以实际抓包为准）

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 22](/images/emergency/em-f5d0f1cd0e70.webp)

（4）图中可以看到 wireshark 截获到了三次握手的三个数据包。第7个包才是 HTTP 的，这说明 HTTP 的确是使用 TCP 建立连接的。接下来对 TCP 三次握手中的每个数据包进行分析。
在 wireshark 中显示过滤器中输入 tcp.stream eq 0 过滤 tcp 流，这样做的目的是为了得到与浏览器打开网站建立连接相关的数据包，将得到如下图。

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 23](/images/emergency/em-ef0f74632096.webp)

（5）第一次握手数据包
client(A)发送一个TCP，标志位为 SYN，序列号为 0，代表client(A)请求建立连接。如下图。

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 24](/images/emergency/em-e70c5ba98f2b.webp)

（6）第二次握手的数据包
server(B)发回确认包，标志位为 SYN，ACK。将确认序号(Acknowledgement Number) 设置为 1，即 0+1=1, 如下图。

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 25](/images/emergency/em-378ecb183bc4.webp)

（7）第三次握手的数据包
client(A)再次发送确认包(ACK) SYN 标志位为 0，ACK 标志位为 1，并且把server(B)发来 ACK 的序号字段+1，放在确定字段中发送给对方。如下图。

![Wireshark 工具安装和基本使用：2. TCP三次握手过程抓包分析 配图 26](/images/emergency/em-d7a4dd604beb.webp)

### 3. TCP 四次挥手过程抓包分析

（1）在client(A) 打开 wireshark 进行抓取主机释放连接的包，捕获到包后停止 wireshark 抓包，之后按 Ctrl+F 打开搜索框，选【字符串】输入 FIN，如下图所示。

![Wireshark 工具安装和基本使用：3. TCP 四次挥手过程抓包分析 配图 27](/images/emergency/em-a4c31c0d4533.webp)

（2）从图中可以看出，client(A) 主动断开连接(IP:192.168.74.1)，server(B) 被动断开连接 (IP: 192.168.74.100)。client(A) 进程发出连接释放报文，并且停止发送数据。释放数据报文 首部，FIN=1，其序列号为 seq=1（等于前面已经传送过来的数据的最后一个字节的序号加 1），此时，client(A) 进入 FIN-WAIT-1（终止等待 1）状态。 TCP 规定，FIN 报 文段即使不携带数据，也要消耗一个序号。
server(B) 收到连接释放报文，发出确认报文，ACK=1，ack=2，并且带上自己的序列号 seq=1，此时，server(B)就进入了 CLOSE-WAIT（关闭等待）状态。server(B) 中 TCP 通知高层的应用进程，client(A) 向server(B) 的方向就释放了，这时候处于半关闭状态，即client(A) 已经没有数据要发送了，但是server(B) 若发送数据，client(A) 依然要接受。这个状态还要持续一段时间，也就是整个 CLOSE-WAIT 状态持续的时间。如下所示。

![Wireshark 工具安装和基本使用：3. TCP 四次挥手过程抓包分析 配图 28](/images/emergency/em-51e8ce66fa15.webp)

（3）client(A) 收到server(B) 的确认请求后，此时，client(A) 就进入 FIN-WAIT-2（终止等待 2）状态，等待server(B) 发送连接释放报文（在这之前还需要接受server(B) 发送的最后的数据）。 server(B)将最后的数据发送完毕后，就向client(A)发送连接释放报文 ，FIN=1，ack=1，由于在半关闭状态，client(A) 很可能又发送了一些数据，假定此时的序列号为 seq=1，此时，server(B) 就进入了 LAST-ACK（最后确认）状态，等待client(A) 的确认。如下所示。

![Wireshark 工具安装和基本使用：3. TCP 四次挥手过程抓包分析 配图 29](/images/emergency/em-e7dacc117e4c.webp)

（4）client(A) 收到server(B) 的连接释放报文后，必须发出确认，ACK=1，ack=2，而自己的序列号是 seq=2，此时，client(A) 就进入了 TIME-WAIT（时间等待）状态。注意此时 TCP 连接还没有释放，必须经过 2MSL（最长报文段寿命）的时间后，当client(A) 撤销相应的 TCB 后，才进入 CLOSED 状态。

![Wireshark 工具安装和基本使用：3. TCP 四次挥手过程抓包分析 配图 30](/images/emergency/em-635b3acff84a.webp)

（5）server(B) 只要收到了client(A) 发出的确认，立即进入 CLOSED 状态。同样，撤销 TCB 后，就结束了这次的 TCP 连接。可以看到，server(B) 结束 TCP 连接的时间要比client(A) 早一些。

## 【实验结果】

1. 完成Wireshark安装。
2. 抓取 TCP 三次握手过程并分析
3. 抓取 TCP 四次断开过程并分析

## 【实验思考】

为什么连接的时候是三次握手，关闭的时候却是四次握手？
