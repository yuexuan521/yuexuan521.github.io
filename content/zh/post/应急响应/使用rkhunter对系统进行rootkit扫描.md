---
title: "使用 rkhunter 对系统进行 Rootkit 扫描"
date: 2026-10-01T09:00:00+08:00
categories: ["应急响应"]
tags: ["Linux", "Rootkit", "rkhunter"]
description: "使用 rkhunter 检查 Rootkit 特征、端口与关键文件变更，完成主机入侵检测。"
images:
  - "/images/og/og-f27731fbc9.png"
---

> 注：本文部分配图在原始文档或实验环境中已不可用，仅保留可用的本地配图与文字。

## 【实验目的】

掌握在linux系统平台下通过开源软件/工具对rootkit木马检测的方法。

## 【知识点】

### 1. rkhunter工具

rkhunter是Linux系统平台下的一款开源入侵检测工具，具有非常全面的扫描范围，除了能够检测各种已知的rootkit特征码以外，还支持端口扫描、常用程序文件的变动情况进行检查。

### 2. rkhunter常用参数列表

| 参数                           | 含义                               |
| ------------------------------ | ---------------------------------- |
| -c, --check                    | 必选参数，表示检测当前系统         |
| --configfile <file>            | 使用特定配置文件                   |
| --cronjob                      | 作为cron任务定期运行               |
| --sk，--skip-keypress          | 自动完成所有检测，跳过键盘输入     |
| --summary                      | 显示检测结果的统计信息             |
| --update                       | 检测更新内容                       |
| -V, --version                  | 显示版本信息                       |
| --versioncheck                 | 检测最新版本                       |
| --propupd [file \| directory ] | 建立样本文件，建议安装完系统就建立 |

### 3. 主要功能

- 系统命令（Binary）检测，包括Md5 校验；
- Rootkit检测；
- 本机敏感目录、系统配置、服务及套间异常检测；
- 三方应用版本检测。

### 4. 运行rkhunter检查系统进行测试

运行rkhunter检查系统，主要进行下列测试：

- MD5校验测试，检测任何文件是否改动。
- 检测rootkits使用的二进制和系统工具文件。
- 检测特洛伊木马程序的特征码。
- 检测大多常用程序的文件异常属性。
- 执行一些系统相关的测试 - 因为rootkit hunter可支持多个系统平台。
- 扫描任何混杂模式下的接口和后门程序常用的端口。
- 检测如/etc/rc.d/目录下的所有配置文件，日志文件，任何异常的隐藏文件等等。
- 对一些使用常用端口的应用程序进行版本测试。 如: Apache Web Server、 Procmail等。

Rootkit Hunter结果比chkrootkit更为详细和精准。

## 【实验原理】

rootkit是一类入侵者经常使用的工具。这类工具通常非常的隐秘、令用户不易察觉，通过这类工具，入侵者建立了一条能够时常入侵系统，或者说对系统进行实时控制的途径。所以，要用Rootkit Hunter工具来扫描系统以查找 kali 系统中的后门、rootkit 和本地漏洞，以保证系统的安全。

## 【软件工具】

- 服务器：Kali2020一台；
- 软件：rkhunter V1.4.6版本工具。

## 【实验目标】

1. 掌握使用rkhunter进行检测rootkit马
2. 掌握使用rkhunter工具对日志进行分析

## 【实验步骤】

### 1. 安装配置rkhunter

（1）下载安装配置rkhunter（本实验已内置，无需下载），打开kali服务器，用户名root，密码com.1234登录系统。实验环境中，已将软件放置在/opt/目录下。使用命令对其解压：tar –xvf rkhunter-1.4.6.tar.gz。如图所示。

（2）执行cd rkhunter-1.4.6命令进入【rkhunter-1.4.6】目录并用ls查看文件及子目录，执行./installer.sh --install命令安装rkhunter，如图所示。

（3）安装后，出现Installation complete信息说明安装成功。

（4）为基本系统程序建立校对样本，建议系统安装完成后就建立。只有建立校对样本后，当系统被rootkit感染，rkhunter根据校对样本，才能发出有效告警【Warning】。执行命令：rkhunter --propupd。

> “rkhunter --propupd”命令用于更新rootkit hunter (rkhunter)工具的基线数据。通过运行这个命令，rkhunter将更新其已知系统文件及其属性的数据库，使用它来检测任何可能表明系统上存在rootkit或其他恶意软件的变化或异常。建议定期更新基线数据，以保证检测的有效性。

（5）建立校对样本后，样本文件存储在/var/lib/rkhunter/db/rkhunter.dat文件内。

（6）rkhunter.dat文件的内容是对系统命令进行md5值信息存储。以当前保存的值为基准，作为下次在扫描系统命令是否被篡改的依据。
安装后发现目录没有变化，执行whereis rkhunter命令查看rkhunter安装文件路径。如图所示。

（7）使用cd /usr/local/bin/命令进入【bin】目录。再执行rkhunter --help命令可以查看帮助说明。如图所示。

### 2. 检查并查杀rootkit

（1）检测rootkit使用rkhunter --check命令，（PS：在检测过程中出现[Press <ENTER> to continue]时需不断按下ENTER键继续检测），如图所示。

（2）所有项都检查完毕后，会给出一个结果，给出可疑文件数量，rootkit数量等，以及扫描时间，及日志文件的位置，检测结束信息如图所示。

（3）检测过程中，出现[Warning]信息都需要注意，检测报告默认在/var/log/rkhunter.log文件中。可以执行cat /var/log/rkhunter.log | more命令查看报告。如图所示。

（4）精确筛选检测过程中的[Warinng]信息，使用grep “Warning” /var/log/rkhunter.log | awk '{print $0}'命令查看。如图所示。

> grep “Warning” /var/log/rkhunter.log: 这部分使用了 grep 命令，在 /var/log/rkhunter.log 文件中搜索包含 “Warning” 的行。
> grep 是一个用于在文本文件中搜索匹配模式的命令。
> “Warning” 是要搜索的关键词。
> /var/log/rkhunter.log 是要进行搜索的文件路径。
> |: 这是管道符号，它将前一个命令的输出传递给下一个命令作为输入。
> awk ‘{print $0}’: 这部分使用了 awk 命令，并使用 $0 打印了每一行的内容。
> awk 是一个用于文本处理和数据提取的强大工具。
> ‘{print $0}’ 是一个 awk 的脚本，表示打印每一行的所有内容（$0 表示整行）。
> 综合起来，该命令的作用是在 /var/log/rkhunter.log 文件中搜索包含 “Warning” 的行，并将这些行的内容打印出来。

（5）根据日志信息中的数据逐个确认级别为Warning的文件。rkhunter是通过一个含有rootkit名字的数据库来检测系统的rootkit漏洞，所以经常更新该数据库非常重要，可以通过rkhunter --update命令来更新该数据库(PS：前提连接网络，可以在本机尝试)。
对于rootkit木马，可以去使用rkhunter和chkrootkit工具，相对比之下，rkhunter比chkrootkit查找rootkit马报告更详细， chkrootkit可以监控用户进程。

## 【实验结果】

1. 完成安装配置rkhunter。
2. 完成检查并查杀rootkit。

## 【实验思考】

rkhunter可以防止rootkit马感染计算机吗？
