---
title: "使用河马检查 WebShell"
date: 2026-08-25T09:00:00+08:00
categories: ["应急响应"]
tags: ["WebShell", "河马", "查杀"]
description: "使用河马查杀工具扫描网站目录，定位可疑 WebShell 并完成清理。"
---

> 注：本文部分配图在原始文档或实验环境中已不可用，仅保留可用的本地配图与文字。

## 【实验目的】

使用河马对黑客上传的webshell进行检测，查找黑客的攻击行为。

## 【知识点】

### 1. Linux压缩/解压缩命令

#### （1）tar是Linux系统中常用的归档命令，可以将多个文件或目录打包成一个文件。其基本语法如下：

- 打包：tar [选项] [打包文件名] [文件/目录列表]
- 解包：tar [选项] [打包文件名]
- 常用参数选项：
  -c：创建新的归档文件。
  -x：从归档文件中提取文件。
  -v：显示tar命令执行的详细过程。
  -z：使用gzip算法进行压缩或解压缩。
  -j：使用bzip2算法进行压缩或解压缩。
  -f：指定归档文件名。
  -C：指定解压路径
- 例如，将当前目录下的文件和目录打包成一个名为test.tar的文件：
  tar -cvf test.tar *
  将test.tar文件解包到当前目录下：
  tar -xvf test.tar

#### （2）zip是Linux系统中常用的压缩命令，可以将多个文件或目录压缩成一个zip文件。其基本语法如下：

- 压缩：zip [选项] [压缩文件名] [文件/目录列表]
- 解压：unzip [选项] [压缩文件名]
- 常用参数选项：
  -r：递归压缩目录及子目录下的所有文件。
  -q：静默模式，不输出压缩过程信息。
  -v：显示zip命令执行的详细过程。
  -m：将原始文件删除，并保留压缩后的文件。
  -j：压缩时只保存文件，不保存目录结构。
  -d：解压到指定目录下。
- 例如，将当前目录下的文件和目录压缩成一个名为test.zip的文件：
  zip -r test.zip *
  将test.zip文件解压到当前目录下：
  unzip test.zip

#### （3）gzip是Linux系统中常用的文件压缩命令，可以将单个文件压缩成一个gzip文件。其基本语法如下：

- 压缩：gzip [选项] [待压缩的文件名]
- 解压：gzip -d [待解压的文件名.gz]
- 常用参数选项：
  -r：递归压缩目录及子目录下的所有文件。
  -v：显示gzip命令执行的详细过程。
  -c：将压缩的数据输出到标准输出，不改变原文件。
  -d：将压缩文件解压。
- 例如，将文件test.txt压缩成test.txt.gz：
  gzip test.txt
  将test.txt.gz文件解压到当前目录下：
  gzip -d test.txt.gz

#### （4）bzip2是Linux系统中常用的文件压缩命令，可以将单个文件压缩成一个bzip2文件。其基本语法如下：

- 压缩：bzip2 [选项] [待压缩的文件名]
- 解压：bzip2 -d [待解压的文件名.bz2]
- 常用参数选项：
  -v：显示bzip2命令执行的详细过程。
  -c：将压缩的数据输出到标准输出，不改变原文件。
  -d：将压缩文件解压。
- 例如，将文件test.txt压缩成test.txt.bz2：
  bzip2 test.txt
  将test.txt.bz2文件解压到当前目录下：
  bzip2 -d test.txt.bz2

### 2. Linux系统软件下载命令

在Linux系统中，有几种常用的软件下载命令，包括wget、curl、apt-get和yum。以下是对每个命令的详细描述和举例说明：

#### （1）wget是一个常用的命令行下载工具，可以从网络上下载各种文件。

- 其基本语法如下：
  wget [选项] [URL]
- 常用参数选项：
  -O：指定下载的文件名。
  -c：断点续传。
  -b：后台下载。
  -r：递归下载。
- 例如，从URL http://example.com/file.zip 下载文件并保存为myfile.zip：
  wget http://example.com/file.zip -O myfile.zip

#### （2）curl也是一个常用的命令行下载工具，与wget类似，可以从网络上下载各种文件。

- 基本语法如下：
  curl [选项] [URL]
- 常用参数选项：
  -o：指定下载的文件名。
  -c：断点续传。
  -s：静默下载。
  -L：自动重定向。
- 例如，从URL http://example.com/file.zip 下载文件并保存为myfile.zip：
  curl http://example.com/file.zip -o myfile.zip

#### （3）apt-get是Debian和Ubuntu Linux系统中常用的命令行软件包管理工具，可以从软件源中下载和安装各种软件包。

- 基本语法如下：
  sudo apt-get [选项] [软件包名]
- 常用参数选项：
  install：安装软件包。
  remove：卸载软件包。
  update：更新软件源。
  upgrade：升级已安装的软件包。
- 例如，从软件源中安装Vim编辑器：
  sudo apt-get install vim

#### （4）yum是Red Hat和CentOS Linux系统中常用的命令行软件包管理工具，可以从软件源中下载和安装各种软件包。

- 基本语法如下：
  sudo yum [选项] [软件包名]
- 常用参数选项：
  install：安装软件包。
  remove：卸载软件包。
  update：更新软件源。
  upgrade：升级已安装的软件包。
- 例如，从软件源中安装Vim编辑器：
  sudo yum install vim

## 【实验原理】

河马webshell查杀工具主要是通过对Web服务器上的文件进行扫描，查找文件中是否包含Webshell的特征码，以此来判断文件是否被感染。同时，工具还能够对文件进行反编译分析，以检测出一些隐蔽的Webshell。支持Windows、Linux amd64、Linux386平台。

## 【软件工具】

- 服务器：kali2020一台；
- 软件：HM WebShell查杀工具。

## 【实验目标】

掌握使用HM工具对WebShell进行查杀。

## 【实验步骤】

### 1. 安装配置河马（本实验已内置，无需安装）

（1）在非本平台的linux主机上安装河马，执行以下操作即可。
下载64位河马，保证未安装linux主机可正常访问互联网，执行wget -O /opt/hm-linux.tgz https://dl.shellpub.com/hm/latest/hm-linux-amd64.tgz?version=1.8.1命令进行下载很程序。

以上命令是通过wget下载河马软件包，-O参数是指定下载软件存放的位置和文件名称。
（2）本实验平台，默认不链接互联网，河马WebShell查杀软件已预置到实验环境中。右键实验拓扑中Kali服务器，进入【控制台】，右击桌面空白处，在弹出的菜单中选择【Open Terminal Here】,进入终端命令行。

![使用河马检查 WebShell：1. 安装配置河马（本实验已内置，无需安装） 配图 1](/images/emergency/em-6beac2af503f.webp)

（3）然后进入/opt目录，通过ls命令查看目录的文件和目录。可查看opt目录下的河马软件（hm-linux.tgz）。

![使用河马检查 WebShell：1. 安装配置河马（本实验已内置，无需安装） 配图 2](/images/emergency/em-6a8456aed3af.webp)

（4）解压hm-linux.tgz文件。在/opt目录下创建一个名为【HM】的目录，将河马工具解压到HM目录下。
mkdir HM
tar –xvf hm-linux.tgz –C /opt/HM

![使用河马检查 WebShell：1. 安装配置河马（本实验已内置，无需安装） 配图 3](/images/emergency/em-7410e3440ccc.webp)

### 2. 检查预置木马

（1）重新打开一个终端命令行，输入firefox命令打开Firefox浏览器，输入http://10.0.0.50/index.php。网站存放在/var/www/html/DVWA-master目录下。

![使用河马检查 WebShell：2. 检查预置木马 配图 4](/images/emergency/em-5f4cf3c8a5d2.webp)

（2）已在index.php的文件中预置了一句话木马，使用中国蚁剑连接测试。右键桌面空白处，单击【Open Terminal Here】打开终端命令行，进入/Desktop/AntSword/目录。使用./AntSword运行蚁剑软件。

![使用河马检查 WebShell：2. 检查预置木马 配图 5](/images/emergency/em-6a0d24fdfbfc.webp)
![使用河马检查 WebShell：2. 检查预置木马 配图 6](/images/emergency/em-f3db94a9efdc.webp)

（3）右键蚁剑空白处，单击【Add】按钮。然后双击URL，进入到服务的文件列表界面，说明此时一句话已植入成功。

![使用河马检查 WebShell：2. 检查预置木马 配图 7](/images/emergency/em-f6c271db6c3f.webp)
![使用河马检查 WebShell：2. 检查预置木马 配图 8](/images/emergency/em-d61112982abe.webp)

### 3. 检查并查杀webshell

（1）河马工具的使用参数：deepscan、scan、update、version。可以使用./hm –h查看。

> deepscan：深度扫描（需要连接互联网）
> scan：常规扫描（不需要连接互联网）
> update：更新软件
> version：查看软件的版本

（2）使用河马工具对一句话木马文件进行常规查杀。执行命令：./hm scan /var/www/html/DVWA-master/index.php。

> BLACK：后门。
> SUSPIOUS：疑似后门。

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 9](/images/emergency/em-a0b59ecbe3de.webp)

（3）查看查杀结果，查杀结果与河马工具在同一个目录，文件名为result.csv文件，该文件会随着每次查杀结束生成替换原来的result.csv文件。可以看到河马工具判断为【php一句话后门，建议清理】。

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 10](/images/emergency/em-b7479576e5f6.webp)

（4）使用河马工具对一句话木马目录进行常规查杀。执行命令：./hm scan /var/www/html/DVWA-master/

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 11](/images/emergency/em-be77df36255d.webp)

（5）使用河马工具【深度扫描】模式进行查杀，使用deepscan参数。此步骤需要连接互联网，扫描速度会变慢，扫描速度取决网络速度。如没连接互联网河马工具会执行常规扫描，并报未连接互联网提示。
命令：./hm deepscan /var/www/html/DVWA-master/

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 12](/images/emergency/em-1b1133e160d1.webp)

（6）查看扫描结果，由于未连接互联网，5个可疑文件未确定是否为恶意文件，所以在结果中未体现。

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 13](/images/emergency/em-946e521943a5.webp)

（7）此时查看2.php文件删除恶意代码即可。执行rm /var/www/html/DVWA-master/2.php删除文件即可。

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 14](/images/emergency/em-df55a2ff6bf1.webp)
![使用河马检查 WebShell：3. 检查并查杀webshell 配图 15](/images/emergency/em-8e12f3ca383c.webp)

（8）删除index.php文件中的一句话木马恶意代码，保存文件。

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 16](/images/emergency/em-15201ef1d8fe.webp)

（9）然后再使用河马工具对/var/www/DVWA-master/目录进行查杀。查看result.csv文件，已无确定恶意文件。

![使用河马检查 WebShell：3. 检查并查杀webshell 配图 17](/images/emergency/em-932bced6cee3.webp)
![使用河马检查 WebShell：3. 检查并查杀webshell 配图 18](/images/emergency/em-6db26334f05b.webp)

（10）如河马工具可以连接互联网，通过云确定疑似文件是否为恶意文件，并在result.csv文件结果显示。

此时使用河马工具对webshell木马文件查杀实验结束。如想继续测试河马工具可使用桌面【webshell】目录内容的木马文件（有部分已经经过加密混淆）。（仅供参考使用）。

## 【实验结果】

河马工具可检测出PHP一句话木马等其他类型的WebShell木马。

## 【实验思考】

河马WebShell查杀工具可以设置对目录和文件进行查杀，有哪些优势？针对0day漏洞该如何检测？
