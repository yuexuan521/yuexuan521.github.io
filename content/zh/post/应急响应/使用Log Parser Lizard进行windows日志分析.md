---
title: "使用 Log Parser Lizard 进行 Windows 日志分析"
date: 2026-07-07T09:00:00+08:00
categories: ["应急响应"]
tags: ["Windows", "日志分析", "Log Parser"]
description: "使用 Log Parser Lizard 对 Windows 日志进行查询、统计与归档，快速定位攻击行为。"
---

## 【实验目的】

通过借助Log Parser Lizard工具对Windows服务器产生的大量系统日志进行分析、事件统计及事件归档。

## 【知识点】

### 1. Windows日志分析思路

#### （1）黑客攻击思路

在应急响应过程中，需要熟悉攻击者的一些攻击行为，比如有的攻击者首先会在操作系统爆破系统账号密码，然后进行远程登录该服务并在系统上添加恶意用户，并远程安装一些木马远控。

#### （2）日志分析思路

当服务出现异常或故障的时候，这就需要对系统进行排查，当对Windows日志进行排查时，首先查看是否在短时间内有大量的登录事件，若短时间出现大量的登录事件有可能该系统被爆破攻击了，然后根据日志事件ID查看是否创建了不明用户的事件并进一步查看该不明用户是否进行登录和注销过，并记录两者时间，在该时间内进行排查该不明用户的行为，最后清除恶意行为和不明用户。

### 2. Log Parser Lizard工具。

Log Parser Lizard是一款强大好用的GUI图形界面版的日志分析工具，除了能分析Windows事件日志外，也能分析IIS的W3C日志，同时也支撑TSV/CSV/TEXT文件、Active Directory、注册表、Google BigQuery、MySQL、SQL Server等。这是一款用VC++.net写的日志分析增强工具。主要有以下特点：

- （1）封装了Log Parser命令（是微软出品的命令行形式的日志分析工具），带图形界面，大大降低了Log Parser的使用难度。
- （2）集成了几个开源工具，如log4net等。
- （3）集成了Infragistics.UltraChart.Core.v4.3、Infragistics.Excel.v4.3.dll等，使查询结果可以方便的以图表或Excel格式展示。
- （4）集成了常见的查询命令。
- （5）可以将查询过的命令保存下来，方便再次使用。
  Log Parser Lizard目前共有三个版本：免费版、标准版和专业版。免费版不支持升级、报表导出（Excel、Html、PDF等）等功能。可以在30天内试用所有的高级功能。

### 3. Log Parser组成

Log Parser由三个组件组成：输入格式，类似SQL的核心查询引擎，输出格式。

#### （1）输入格式：

是通用日志或记录提供者；日志等同于SQL表中的行，并且输入格式可以认为是包含要处理的数据的SQL表。
Log Parser的内置输入格式文件可以从以下数据中检索或处理指定数据：

- IIS日志文件（W3C，IIS，NCSA，集中式二进制日志，HTTP错误日志，URLScan日志，ODBC日志）
- Windows事件日志
- 通用XML，CSV，TSV和W3C格式的文本文件（例如，Exchange跟踪日志文件，个人防火墙日志文件，WindowsMedia Services日志文件，FTP日志文件，SMTP日志文件等）
- Windows注册表
- 活动目录对象
- 文件和目录信息
- NetMon .cap捕获文件
- 扩展/合并的NCSA日志文件
- ETW痕迹
- 自定义插件（通过公共COM界面）

#### （2）常用输入格式

- Windows事件日志
- IIS日志文件
- Windows注册表
- XML，CSV等数据文件格式
- Windows事件日志EVT 文件格式生成的输入记录包含以下15列：

| 序号 | Name              | Type      | Description                                                  |
| ---- | ----------------- | --------- | ------------------------------------------------------------ |
| 1    | EventLog          | STRING    | Name of the Event Log or Event Log backup file containing this event |
| 2    | RecordNumber      | INTEGER   | Index of this event in the Event Log or Event Log backup file containing this event |
| 3    | TimeGenerated     | TIMESTAMP | The date and time at which the event was generated (local time) （日志产生事件） |
| 4    | TimeWritten       | TIMESTAMP | The date and time at which the event was logged (local time)（日志记录事件） |
| 5    | EventID           | INTEGER   | The ID of the event（事件ID）                                |
| 6    | EventType         | INTEGER   | The numeric type of the event（事件类型号）                  |
| 7    | EventTypeName     | STRING    | The descriptive type of the event（事件类型名）              |
| 8    | EventCategory     | INTEGER   | The numeric category of the event                            |
| 9    | EventCategoryName | STRING    | The descriptive category of the event                        |
| 10   | SourceName        | STRING    | The source that generated the event（源名称）                |
| 11   | Strings           | STRING    | The textual data associated with the event（文本数据集）     |
| 12   | ComputerName      | STRING    | The name of the computer on which the event was generated（生成日志的计算机名称） |
| 13   | SID               | STRING    | The Security Identifier associated with the eventSID(安全ID) |
| 14   | Message           | STRING    | The full event message（全文消息）                           |
| 15   | Data              | STRING    | The binary data associated with the event                    |

- IIS生成的日志文件记录包含以下列：

| 序号 | Name            | Type      | Description                                                  |
| ---- | --------------- | --------- | ------------------------------------------------------------ |
| 1    | LogFilename     | STRING    | Full path of the log file containing this entry              |
| 2    | LogRow          | INTEGER   | Line in the log file containing this entry                   |
| 3    | UserIP          | STRING    | The IP address of the client that made the request           |
| 4    | UserName        | STRING    | The name of the authenticated user that made the request, or NULL if the request was from an anonymous user |
| 5    | Date            | TIMESTAMP | The date on which the request was served (local time)        |
| 6    | Time            | TIMESTAMP | The time at which the request was served (local time)        |
| 7    | ServiceInstance | STRING    | The IIS service name and site instance number that served the request |
| 8    | HostName        | STRING    | The name of the server that served the request               |
| 9    | ServerIP        | STRING    | The IP address of the server that served the request         |
| 10   | TimeTaken       | INTEGER   | The number of milliseconds elapsed since the moment the server received the request to the moment the server sent the last response chunk to the client |
| 11   | BytesSent       | INTEGER   | The number of bytes in the request sent by the client        |
| 12   | BytesReceived   | INTEGER   | The number of bytes in the response sent by the server       |
| 13   | StatusCode      | INTEGER   | The response HTTP or FTP status code                         |
| 14   | Win32StatusCode | INTEGER   | The Windows status code associated with the response HTTP or FTP status code |
| 15   | RequestType     | STRING    | The HTTP request verb or FTP operation                       |
| 16   | Target          | STRING    | The HTTP request uri-stem or FTP operation target            |
| 17   | Parameters      | STRING    | The HTTP request uri-query, or NULL if the requested URI did not include a uri-query |

#### （3）类似SQL的核心引擎：

使用包含通用SQL语句（SELECT，WHERE，GROUP BY，HAVING，ORDER BY），聚合函数（SUM，COUNT，AVG， MAX，MIN）和丰富的功能集（例如SUBSTR，CASE，COALESCE，REVERSEDNS等）

#### （4）输出格式：

它们可以被视为接收数据处理结果的SQL表。
Log Parser的内置输出格式可以：
将数据以不同格式（CSV，TSV，XML，W3C，用户定义的等）写入文本文件
将数据显示到控制台或屏幕
创建图表并将其保存为GIF或JPG图像文件
将数据发送到SYSLOG服务器
将数据发送到SQL数据库

### 4. EVT 日志格式中重要的列Strings文本数据集

| 字段号 | 字段名称       |
| ------ | -------------- |
| 0      | 安全IP（SID）  |
| 1      | 账号名称       |
| 2      | 账户域         |
| 3      | 登录ID         |
| 4      | 安全ID         |
| 5      | 账户名         |
| 6      | 账户域         |
| 7      | 登录ID         |
| 8      | 登录类型       |
| 9      | 登录进程       |
| 10     | 身份验证数据包 |
| 11     | 网络账户名称   |
| 12     | 账号GUID       |
| 13     | 网络账户域     |
| 14     | 数据包名       |
| 15     | 密钥长度       |
| 16     | 进程ID         |
| 17     | 进程路径       |
| 18     | 源网络地址     |
| 19     | 源端口         |
| 20     | 模拟级别       |
| 21     |                |
| 22     |                |
| 23     |                |
| 24     | 虚拟账户       |
| 25     |                |
| 26     | 提升的令牌     |

### 5. Log parser 中常用的SQL查询命令和关键字

| Sql关键字 | 功能                                                         | 语句                                                         |
| --------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| SELECT    | 查询表中指定列的数据。                                       | SELECT column1, column2, … FROM table_name;                  |
| AS        | 用于为查询、子查询和表达式创建别名                           | SELECT column1 AS ‘Alias1’, column2 AS ‘Alias2’ FROM table_name; |
| WHERE     | 从表中选择满足特定条件的行                                   | SELECT column1, column2, … FROM table_name WHERE condition;  |
| ORDER BY  | 按照指定列对结果进行排序                                     | SELECT column1, column2, … FROM table_name ORDER BY column_name [ASC\|DESC]; |
| GROUP BY  | 将结果按照指定列进行分组，通常与聚合函数（AGGREGATE（））一起使用。 | SELECT column1, AGGREGATE(column2) FROM table_name GROUP BY column1; |
| JOIN      | 用于从两个或多个表中获取数据并根据关系联接它们               | SELECT table1.column1, table2.column2 FROM table1 JOIN table2 ON join_condition; |
| LIKE      | 查询符合给定模式的数据。                                     | SELECT column1, column2, … FROM table_name WHERE column_name LIKE pattern; |
| IN        | 查询列中有指定值的所有行                                     | SELECT column1, column2, … FROM table_name WHERE column_name IN (value1, value2, …); |
| NOT IN    | 查询列中没有指定值的所有行                                   | SELECT column1, column2, … FROM table_name WHERE column_name NOT IN (value1, value2, …); |
| BETWEEN   | 查询在指定范围内的数据。                                     | SELECT column1, column2, … FROM table_name WHERE column_name BETWEEN value1 AND value2; |
| EXISTS    | 测试子查询是否返回任何结果集                                 | SELECT column1, column2, … FROM table_name WHERE EXISTS (SELECT * FROM table_name WHERE condition); |
| DISTINCT  | 查询表中唯一不同的值                                         | SELECT DISTINCT column1, column2, … FROM table_name;         |
| COUNT     | 用于计算表中行数或指定列非空值的数量。                       | SELECT COUNT(column_name) FROM table_name;                   |
| SUM       | 用于计算指定列的数值之和                                     | SELECT SUM(column_name) FROM table_name;                     |
| AVG       | 用于计算指定列的平均值                                       | SELECT AVG(column_name) FROM table_name;                     |
| MAX       | 用于获取指定列的最大值                                       | SELECT MAX(column_name) FROM table_name;                     |
| MIN       | 用于获取指定列的最小值                                       | SELECT MIN(column_name) FROM table_name;                     |
| AND       | 表示与运算，多个条件之间都必须满足才能返回结果。             | SELECT * FROM mytable WHERE column1=‘value1’ AND column2=‘value2’; |
| OR        | 表示或运算，只要满足其中一个条件即可返回结果                 | SELECT * FROM mytable WHERE column1=‘value1’ OR column2=‘value2’; |
| NOT       | 表示非运算，用于取反，对一个条件取反后返回不符合该条件的所有结果。 | SELECT * FROM mytable WHERE NOT column1=‘value1’;            |

### 6. Log Parser的常用函数

| 函数          | 功能                                    | 示例                                               | 结果        | 解释                                                         |
| ------------- | --------------------------------------- | -------------------------------------------------- | ----------- | ------------------------------------------------------------ |
| EXTRACT_TOKEN | 从字符串中提取指定位置的标记（token）。 | SELECT EXTRACT_TOKEN(‘Hello,World,OpenAI’, ‘,’, 2) | World       | 从字符串’Hello,World,OpenAI’中使用逗号作为分隔符提取第2个标记。 |
| SUBSTR        | 返回字符串的子串                        | SELECT SUBSTR(‘Log Parser Lizard’, 5, 5)           | Parser      | 从字符串’Log Parser Lizard’中提取从第5个字符开始长度为5的子串。 |
| TO_UPPER      | 将字符串转换为大写                      | SELECT TO_UPPER(‘hello world’)                     | HELLO WORLD | 将字符串’hello world’转换为大写形式。                        |
| TO_LOWER      | 将字符串转换为小写                      | SELECT TO_LOWER(‘HELLO WORLD’)                     | hello world | 将字符串’HELLO WORLD’转换为小写形式。                        |
| CONCAT        | 将多个字符串连接成一个字符串            | SELECT CONCAT(‘Hello’, ’ ', ‘World’)               | Hello World | 将字符串’Hello’、空格字符和字符串’World’连接成一个字符串。   |
| CAST          | 将字段转换为指定的数据类型              | SELECT CAST(‘123’ AS INT)                          | 123         | 将字符串’123’转换为整数类型。                                |

## 【实验原理】

Log Parser Lizard是一款用于Windows服务器系统日志分析的工具，它能帮助管理员更好地了解系统运行状态、快速定位故障并进行性能优化。它支持多种数据源，包括文件、数据库、事件记录和IIS日志等，并提供丰富的分析和查询功能。
Log Parser Lizard使用SQL语言作为查询语言，管理员利用Log Parser Lizard工具使用SQL语言对Windows服务器中产生的大量系统日志进行分析、事件统计及事件归档，最终判断出Windows服务器是否被攻击并排查分析出攻击者的行为，来进一步对系统事件及故障事件展开处理。

## 【软件工具】

- 服务器：windows server 2016一台；
- 软件：Log Parser Lizard v7.8.0版本工具。

## 【实验目标】

通过对Windows服务器日志的事件进行分析，掌握异常登录事件、系统事件及故障事件处理方法。

## 【实验步骤】

### 1.使用Log Parser Lizard工具分析登录事件

> 以下查询出来的日志条数以实际为准

（1）打开Windows2016，用户名administrator，密码为com.1234登录到系统，桌面双击【Log Parser Lizard】程序，打开日志分析工具，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 1](/images/emergency/em-9d2d04844ae1.webp)

（2）在【Home】菜单栏下单击【New Query】创建新的查询，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 2](/images/emergency/em-fbb29c73d7f1.webp)

（3）输入select top 100 * from system语句，表示从系统日志中列出前100条日志信息，然后单击![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 3](/images/emergency/em-12165ef79c27.webp)按钮或单击F5按钮进行查询，然后就得到系统top 100日志信息，如图所示。

> 在 SELECT 语句中，星号 * 表示选择所有列，而不需要将每个列名写出来

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 4](/images/emergency/em-bd47de708374.webp)

（4）输入select * from security语句，按F5查询所有安全日志，共查询出1017条记录，耗时11s，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 5](/images/emergency/em-8a662eaaab8f.webp)

（5）使用sql字段where过滤出事件ID为4624的事件来查询安全事件中的所有登录成功的事件，命令为：select * from security where eventid = 4624语句，然后单击![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 6](/images/emergency/em-12165ef79c27.webp) 按钮或单击F5按钮进行查询登录成功事件，共查询出136条登录成功事件，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 7](/images/emergency/em-c022bc7b3042.webp)

（6）输入select * from security where eventid = 4672语句，然后单击![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 8](/images/emergency/em-12165ef79c27.webp) 按钮或单击F5按钮进行查询使用超级管理员进行操作的记录，共查询出120条记录事件，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 9](/images/emergency/em-f8713d7ba70a.webp)

（7）输入select * from security where eventid = 4720语句，然后单击![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 10](/images/emergency/em-12165ef79c27.webp)按钮或单击F5按钮进行查询是否有创建用户事件，如图所示，筛查出一个创建用户的事件。

![使用 Log Parser Lizard 进行 Windows 日志分析：1.使用Log Parser Lizard工具分析登录事件 配图 11](/images/emergency/em-946697643867.webp)

### 2. 分析用户行为

（1）在上步骤中发现有一个创建用户的事件，接下来分析创建用户事件，在筛选出的事件中发现系统创建了administrator$账号，创建时间为2023-06-01 10:45:00，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：2. 分析用户行为 配图 12](/images/emergency/em-0eece876ff5b.webp)

（2）接下来需要查询在创建时间之后是否有该用户登录的操作，输入以下查询语句：

```
select extract_token(Strings,5,'|') AS username,EXTRACT_TOKEN(Strings,18,'|') AS IP,timegenerated FROM security WHERE TimeGenerated > '2023-06-01 00:00:01' and TimeGenerated < '2023-06-01 23:59:59' and EventID=4624
```

> TimeGenerated字段的值大于 ‘2023-06-01 00:00:01’，且小于 ‘2023-06-01 23:59:59’
> EventID字段的值等于 4624
> 并且该查询语句会对每个查询结果进行如下操作：
> 使用EXTRACT_TOKEN(Strings,5,’|’)函数从Strings字段中提取第5个以管道符号分隔的字段，并将其命名为username
> 使用EXTRACT_TOKEN(Strings,18,’|’)函数从Strings字段中提取第18个以管道符号分隔的字段，并将其命名为IP
> 该查询语句的目的是获取 2023 年 6 月 01 日在计算机上成功登录的用户的用户名、IP 地址和事件生成时间等信息。其中，EXTRACT_TOKEN() 函数用于处理 Strings 字段中以管道符号分隔的字段，以提取出所需信息。

（3）查询结果，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：2. 分析用户行为 配图 13](/images/emergency/em-5322d2d3d0b0.webp)

（4）通过分析发现administrator$账户分别在2023-06-01 11:12:28和2023-06-01 11:11:27进行了登录操作，然后继续查询账户是否进行了注销操作，输入select extract_token(Strings,1,’|’) AS username ,timegenerated FROM security WHERE TimeGenerated > ‘2023-06-01 00:00:01’ and TimeGenerated < ‘2023-06-01 23:59:59’ and EventID=4634查询注销事件，发现分别在2023-06-01 11:12:29和2023-06-01 11:11:28进行了注销，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：2. 分析用户行为 配图 14](/images/emergency/em-8df9da2d047c.webp)

（5）这时就需要对系统进行全面分析，查看该用户在登录时间内，进行的操作，输入select * from application where timegenerated > ‘2023-06-01 00:00:01’ and timegenerated < ‘2023-06-01 23:59:59’查询语句，通过分析，发现在登录时间内有142条记录，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：2. 分析用户行为 配图 15](/images/emergency/em-bd1ed14f744d.webp)

（6）输入select * from application where eventid = 1033 and timegenerated > ‘2023-06-01 00:00:01’ and timegenerated < ‘2023-06-01 23:59:59’语句，查询登录时间内的程序安装成功事件，分析出在登录期间，安装了LogParserLizard7.8.0和LogParser2.2两个程序；未发现黑客工具，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：2. 分析用户行为 配图 16](/images/emergency/em-8645a5df49f8.webp)

### 3. 处理恶意账户

（1）依次单击【开始菜单】→【Windows管理工具】找到【计算机管理】并单击，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：3. 处理恶意账户 配图 17](/images/emergency/em-98a98cd4acba.webp)

（2）在【计算机管理】界面中找到【系统工具】→【本地用户和组】→【用户】查看是否存在administrator$账户，发现该用户存在，鼠标右键单击【删除】用户，如图所示。

![使用 Log Parser Lizard 进行 Windows 日志分析：3. 处理恶意账户 配图 18](/images/emergency/em-c606db8f675d.webp)

## 【实验结果】

通过借助Log Parser Lizard工具对Windows服务器产生的大量系统日志进行分析、事件统计及事件归档。

## 【实验思考】

如何利用 Log Parser Lizard 分析一段时间内某个用户的登录历史？
