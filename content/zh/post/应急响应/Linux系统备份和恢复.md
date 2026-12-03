---
title: "Linux 系统备份和恢复"
date: 2026-01-17T09:00:00+08:00
categories: ["应急响应"]
tags: ["Linux", "备份恢复", "快照"]
description: "掌握 Linux 下文件系统快照、分区镜像与数据恢复的常用方法，并完成备份与还原实验。"
---

## 知识点

> 知识点1：文件系统快照
>
> - 对于文件系统来说，快照是文件系统的一个即时拷贝，它包含了文件系统在快照生成时刻所有的信息，而且本身也是一个完整可用的副本。
>
> 知识点2：分区镜像
>
> - 分区镜像是对磁盘分区进行bit级别的拷贝，它包含了分区中的一切信息，包括元数据，如文件系统、分区表等。
>

**本实验中，快照与镜像的区别在：快照复制的是文件，而镜像则复制分区的每一个bit。**

---

## 实验步骤

### 1.使用backintime创建和恢复系统快照

#### （1）配置backintime

打开终端，依次输入`su - root`命令→输入root口令：toor，切换到root身份。

![Linux 系统备份和恢复：（1）配置backintime 配图 1](/images/emergency/em-33bcf1da0597.webp)

输入命令：`backintime-qt`启动backintime图形程序。

> `backintime-qt` 是 Back In Time 备份软件的图形界面版本。

![Linux 系统备份和恢复：（1）配置backintime 配图 2](/images/emergency/em-84b5800d32aa.webp)

选择No，启动backintime图形程序

在General标签页，选择将快照文件以加密方式保存到本地的/data目录，并设置相应的密码。（密码123456789）

![Linux 系统备份和恢复：（1）配置backintime 配图 3](/images/emergency/em-92a8224b2ec1.webp)

在Include标签页，单击【Addfolder】按钮，选择根目录。

![Linux 系统备份和恢复：（1）配置backintime 配图 4](/images/emergency/em-316dafc6bc72.webp)

在Exclude标签页，选择排除在快照之外的文件类型，这里保持默认。

![Linux 系统备份和恢复：（1）配置backintime 配图 5](/images/emergency/em-8c6916b6fe09.webp)

其它标签页的配置也保持默认，单击【OK】按钮，保存配置更改。系统提示创建一个新的加密目录，单击【Yes】按钮。

![Linux 系统备份和恢复：（1）配置backintime 配图 6](/images/emergency/em-5aee8699a115.webp)

输入密码，单击【OK】按钮，结束配置。

![Linux 系统备份和恢复：（1）配置backintime 配图 7](/images/emergency/em-4d74eac6403d.webp)

#### （2）使用backintime创建快照

在BackInTime主窗口，单击最左边的拍摄快照按钮。

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 8](/images/emergency/em-9d5aa138a254.webp)

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 9](/images/emergency/em-0c75a4b4dd45.webp)

等待快照拍摄完成，查看快照，并关闭backintine软件。

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 10](/images/emergency/em-369a3d8cd1d7.webp)

在/data目录下，可以看到快照的名称被加密了。

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 11](/images/emergency/em-ab46a2d1589a.webp)

对备份文件进行打包、压缩，并计算散列值**（注：以下命令须在根目录下执行）**。

根目录输入命令：`tar -czvf /data/backup.tar.gz /data/快照文件名`对备份文件打包并压缩。

```
tar -czvf /data/backup.tar.gz /data/z-ZTq...
```

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 12](/images/emergency/em-465bf3325ba5.webp)

根目录输入命令：`md5sum /data/backup.tar.gz > /data/backup.md5`将生成文件的md5保存到文件。

```
md5sum /data/backup.tar.gz > /data/backup.md5
```

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 13](/images/emergency/em-23554e3b5b12.webp)

根目录输入命令：`rm -rf /data/快照文件名`删除备份目录。

```
rm -rf /data/z-ZTq...
```

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 14](/images/emergency/em-8de43570ce4c.webp)

**根目录**输入命令：`tar xzf /data/backup.tar.gz`。

```
tar xzf /data/backup.tar.gz
```

![Linux 系统备份和恢复：（2）使用backintime创建快照 配图 15](/images/emergency/em-075cfeaffbdc.webp)

#### （3）使用backintime恢复快照

为了验证快照的恢复效果，在恢复快照前输入命令：`apt remove net-tools`删除net-tools软件。

```
apt remove net-tools
```

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 16](/images/emergency/em-0c3e42a2150c.webp)

net-tools软件删除后，将无法使用ifconfig命令。（`dpkg -l | grep net-tools` 这个命令组合在 Linux 系统中用于查找是否安装了 `net-tools` 软件包。）

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 17](/images/emergency/em-970e0ff233e5.webp)

输入命令：`md5sum -c /data/backup.md5`通过md5值验证文件的完整性。

```
md5sum -c /data/backup.md5
```

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 18](/images/emergency/em-8e7b5a03324b.webp)

依次输入命令：`su – root`、`backintime-qt`运行backintime。

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 19](/images/emergency/em-bd080202fe19.webp)

依次选择【Restore】→【Restore】，弹出确认窗口，单击【Yes】按钮。

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 20](/images/emergency/em-7ad75a6de79a.webp)

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 21](/images/emergency/em-3f49dd16d925.webp)

开始恢复快照，backintime将显示恢复的过程。

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 22](/images/emergency/em-91207f8d3c2d.webp)

单击Close按钮，关闭Restore窗口，之后关闭backintime主窗口。

在不重启计算机的情况下快照即可被恢复。查看net-tools软件的安装情况。ifconfig命令也可以使用了，说明快照恢复成功。

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 23](/images/emergency/em-2d028c9c9680.webp)

![Linux 系统备份和恢复：（3）使用backintime恢复快照 配图 24](/images/emergency/em-296bcc14fafd.webp)

---

### 2.使用dd创建和恢复分区镜像

#### （1）查看分区情况

输入命令：`fdisk -l`查看文件系统。当前系统中存在一块硬盘，上面有三个分区：/dev/sda1和/dev/sda3都是Linux分区，/dev/sda5是交换分区。

```
fdisk -l
```

![Linux 系统备份和恢复：（1）查看分区情况 配图 25](/images/emergency/em-283f61b26b09.webp)

输入命令：`mount | grepsda`查看分区的挂载情况。/dev/sda1挂载为根文件系统，/dev/sda3挂载到/data目录。

```
mount | grepsda
```

![Linux 系统备份和恢复：（1）查看分区情况 配图 26](/images/emergency/em-680851d735fc.webp)

#### （2）使用dd创建根分区的镜像文件

输入命令：`dd if=/dev/sda1 of=/data/sda1.img conv=noerror,sync`开始创建镜像文件。

```
dd if=/dev/sda1 of=/data/sda1.img conv=noerror,sync
```

> `dd` 是一个在类Unix系统中广泛使用的命令行工具，用于转换和复制数据。`dd` 命令的全称是 "data duplicator"，它可以逐位地复制文件或设备的内容，并支持多种转换操作。
>
> 指令 `dd if=/dev/sda1 of=/data/sda1.img conv=noerror,sync` 具体分解如下：
>
> - **if=/dev/sda1**：
>   - `if` 参数代表“输入文件”（input file），在这个例子中指定的是 `/dev/sda1`，这是一个指向硬盘第一个主分区的设备文件。这意味着命令将从这个分区读取数据。
>
> - **of=/data/sda1.img**：
>   - `of` 参数代表“输出文件”（output file），指定的是 `/data/sda1.img`。这意味着从 `/dev/sda1` 读取的数据将被复制并保存到名为 `sda1.img` 的文件中，这个文件会位于 `/data/` 目录下。最终得到的是一个包含了 `/dev/sda1` 分区完整内容的镜像文件。
>
> - **conv=noerror,sync**：
>   - `conv` 参数指定了在复制过程中应使用的转换选项：
>     - `noerror`：即使在读取源设备（这里是 `/dev/sda1`）的过程中遇到错误（例如读取到坏块），`dd` 也会尝试继续复制其他部分，而不会立即停止。这有助于在制作磁盘镜像时即便存在一些读取错误也能尽可能多地保存有效数据。
>     - `sync`：确保所有输入块都被完全填充（如果需要的话，用0填充），并在写入输出之前刷新缓存。这意味着在创建镜像文件时，它会确保每个输出块都是完整的，且所有数据都会同步到磁盘上，减少数据丢失的风险。
>
> 总结来说，这条命令的作用是创建 `/dev/sda1` 分区的原始磁盘映像文件 `/data/sda1.img`，在复制过程中，即使遇到读错误也会继续，并确保所有数据同步写入目标文件。这个操作通常用于备份分区数据、制作可启动盘镜像或进行数据恢复工作等场景。

![Linux 系统备份和恢复：（2）使用dd创建根分区的镜像文件 配图 27](/images/emergency/em-21264f641377.webp)

打开一个新终端，输入命令：`watch -n 5 pkill -USR1 ^dd$`查看dd执行的进度。

依次输入命令：`cd /data`、`ls -lh`查看镜像文件信息。如下图所示，生成了一个与/dev/sda2分区大小相同的文件。

```
cd /data
ls -lh
ls -lh /data/
```

![Linux 系统备份和恢复：（2）使用dd创建根分区的镜像文件 配图 28](/images/emergency/em-c2bb448d7393.webp)

输入命令：`md5sum /data/sda1.img > /data/sda1.md5`生成镜像文件的hash值。

```
md5sum /data/sda1.img > /data/sda1.md5
```

![Linux 系统备份和恢复：（2）使用dd创建根分区的镜像文件 配图 29](/images/emergency/em-19942b1be5cc.webp)

#### （3）使用dd通过镜像文件恢复根分区

输入命令：`apt remove net-tools`删除net-tools软件。

输入命令：`md5sum -c /data/sda1.md5`验证镜像文件的完整性。

输入命令：`dd if=/data/sda1.img of=/dev/sda1 conv=noerror,sync`开始恢复。（恢复过程时间较长，请耐心等待）

```
apt remove net-tools
md5sum -c /data/sda1.md5
dd if=/data/sda1.img of=/dev/sda1 conv=noerror,sync
```

![Linux 系统备份和恢复：（3）使用dd通过镜像文件恢复根分区 配图 30](/images/emergency/em-14f40250d3be.webp)

在dd操作完成后输入命令：`reboot`重启系统。

进入系统后，输入命令：`dpkg -l|grep net-tools`查看net-tools软件。可以看到安装了net-tools，`ifconfig`命令也成功执行，说明系统通过dd恢复成功。

```
dpkg -l|grep net-tools
ifconfig
```

![Linux 系统备份和恢复：（3）使用dd通过镜像文件恢复根分区 配图 31](/images/emergency/em-7b697f305bfd.webp)
