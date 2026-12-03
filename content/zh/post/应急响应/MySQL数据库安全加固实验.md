---
title: "MySQL 数据库安全加固实验"
date: 2026-05-19T09:00:00+08:00
categories: ["应急响应"]
tags: ["MySQL", "安全加固", "数据库"]
description: "从账户、权限、审计与网络访问四个层面，完成 MySQL 数据库的安全加固实验。"
---

## 【实验目的】

通过本实验，使学生掌握对MySQL数据库进行安全加固的方法。

## 【知识点】

- 知识点：MySQL数据库

1. MySQL是一个关系型数据库管理系统，由瑞典MySQL AB公司开发，属于Oracle旗下产品。MySQL是最流行的关系型数据库管理系统之一，在Web应用方面，MySQL是最好的关系数据库管理系统(Relational Database Management System，RDBMS)应用软件之一。
2. MySQL所使用的SQL语言是用于访问数据库的最常用标准化语言。MySQL软件采用了双授权政策，分为社区版和商业版，由于其体积小、速度快、总体拥有成本低，尤其是开放源码这一特点，一般中小型网站的开发都选择MySQL作为网站数据库。

## 【实验原理】

针对MySQL数据库系统的攻击方式主要包括：口令破解、服务漏洞利用、权限提升、信息窃取、拒绝服务等。针对这些攻击方式，给出相应的安全加固方法，以减少MySQL系统自身的脆弱性，提高抵御攻击的能力。

## 【软件工具】

- 操作系统：CentOS 7 x64

## 【实验目标】

通过对MySQL数据库从防口令破解、防服务漏洞、防权限提升、防信息窃取、防拒绝服务方面进行安全加固操作，提升MySQL数据库的安全性。

## 【实验步骤】

登录操作系统，用户名/口令：root/toor。

### 1.防口令破解

#### (1) 删除与数据库运行无关的账号

加固要求：MySQL系统中存在一个账号，名为test，该账号用于在开发阶段对数据库进行测试，现在已与数据库的正常运行无关，要求将该账号删除。

![MySQL 数据库安全加固实验：(1) 删除与数据库运行无关的账号 配图 1](/images/emergency/em-b47e2863e0a9.webp)

数据库中存在test账号

加固方法：

```
mysql -uroot -p  //登录MySQL，密码：toor。
drop user test;  //删除账号
flush privileges;  //刷新内存
quit  //退出MySQL
```

![MySQL 数据库安全加固实验：(1) 删除与数据库运行无关的账号 配图 2](/images/emergency/em-6fbf9d610205.webp)

test账号已被删除

![MySQL 数据库安全加固实验：(1) 删除与数据库运行无关的账号 配图 3](/images/emergency/em-0d8f211c00d8.webp)

#### (2)删除空口令账户

加固要求：MySQL系统中存在一个空口令账号，名为stuff1，要求将该账户删除。

![MySQL 数据库安全加固实验：(2)删除空口令账户 配图 4](/images/emergency/em-22548832c6e8.webp)

stuff1为空口令账号

加固方法：

```
mysql -uroot -p
drop user stuff1;
flush privileges;
quit
```

![MySQL 数据库安全加固实验：(2)删除空口令账户 配图 5](/images/emergency/em-d6307e473c26.webp)

stuff1账号已删除

![MySQL 数据库安全加固实验：(2)删除空口令账户 配图 6](/images/emergency/em-791cfe7e2e55.webp)

#### (3)为弱口令账户设置强壮口令

加固要求：MySQL系统中存在一个弱口令账号，名为dbuser1，要求为该账户设置强壮口令（包含大小写字母、数字、特殊符号，长度在10位以上）。
加固方法：

```
mysql -uroot -p
update mysql.user set password=password('Eef9ch@oh-') where user='dbuser1';
flush privileges;
quit
```

![MySQL 数据库安全加固实验：(3)为弱口令账户设置强壮口令 配图 7](/images/emergency/em-8c32fe83eae7.webp)

#### (4)删除匿名账户

加固要求：当前MySQL系统中存在匿名账户，要求将其删除。
加固方法：

```
mysql -uroot -p  //登录MySQL
delete from mysql.user where user = '';
flush privileges;
quit
```

![MySQL 数据库安全加固实验：(4)删除匿名账户 配图 8](/images/emergency/em-313caa87ee6f.webp)

成功删除匿名账号

#### (5)数据库管理员账户改名

加固要求：MySQL数据库管理员账户名称为root，要求将其改名为：qax_gly。
加固方法：

```
mysql -uroot -p  //登录MySQL
update mysql.user set user="qax_gly" where user="root";
flush privileges;
quit
```

![MySQL 数据库安全加固实验：(5)数据库管理员账户改名 配图 9](/images/emergency/em-4cb38bfe2967.webp)

root用户更改成功

![MySQL 数据库安全加固实验：(5)数据库管理员账户改名 配图 10](/images/emergency/em-89fad458393b.webp)

### 2.防服务漏洞

#### (1)启用错误日志

加固要求：启用MySQL系统的错误日志。
加固方法：

```
vi /etc/my.cnf  //编辑配置文件
在[mysqld_safe]部分加入：log-error=/var/log/mariadb/mariadb.log。
保存退出。
systemctl restart mariadb  //重启服务
```

![MySQL 数据库安全加固实验：(1)启用错误日志 配图 11](/images/emergency/em-8a86bb96ca80.webp)

查询log_error中的值

![MySQL 数据库安全加固实验：(1)启用错误日志 配图 12](/images/emergency/em-87b4ff5c4115.webp)

#### (2)禁用符号链接

加固要求：MySQL系统当前启用了符号链接，要求禁用该功能。
加固方法：

```
vi /etc/my.cnf  //编辑配置文件
在[mysqld]部分加入：symbolic-links=0。
保存退出。
systemctl restart mariadb  //重启服务
```

![MySQL 数据库安全加固实验：(2)禁用符号链接 配图 13](/images/emergency/em-d92bd1d4d6b8.webp)

查询have_symlink的值

![MySQL 数据库安全加固实验：(2)禁用符号链接 配图 14](/images/emergency/em-d222b92ff023.webp)

#### (3)修改MySQL监听端口

加固要求：MySQL服务程序当前监听默认的TCP 3306端口，要求将端口改为6603。
加固方法：

```
vi /etc/my.cnf  //编辑配置文件
在[mysqld]部分加入：port=6603。
保存退出。
systemctl restart mariadb  //重启服务
```

![MySQL 数据库安全加固实验：(3)修改MySQL监听端口 配图 15](/images/emergency/em-dc86335e47c4.webp)

#### (4)禁止从任意地址远程访问数据库

加固要求：当前MySQL系统允许dbuser1用户从任意IP地址发起访问，要求取消dbuser1从任意地址访问的权限，只允许从特定IP地址如192.168.1.100发起访问。
加固方法：

```
mysql -uqax_gly -p  //登录MySQL
use mysql  //选择mysql数据库
update user set host="192.168.1.100" where user="dbuser1";
flush privileges;
quit
```

![MySQL 数据库安全加固实验：(4)禁止从任意地址远程访问数据库 配图 16](/images/emergency/em-05d92f77a2b2.webp)

访问权限修改成功

### 3.防权限提升

#### (1)禁用MySQL的命令历史

加固要求：禁用MySQL的命令历史功能。

![MySQL 数据库安全加固实验：(1)禁用MySQL的命令历史 配图 17](/images/emergency/em-2c2ded4b805a.webp)

mysql 历史命令

加固方法：

```
cd ~ //进入用户的home目录
rm -rf .mysql_history  //删除历史记录
ln -s /dev/null .mysql_history  //将MySQL日志文件指向空设备
```

> 1. **ln**：这是一个符号链接（symbolic link，软链接）创建命令，它创建了一个指向另一个文件或设备的引用。
> 2. **-s**：这个选项表示创建的是符号链接，而不是硬链接（hard link）。
> 3. **/dev/null**：在Unix/Linux系统中，/dev/null 是一个特殊的设备文件，任何写入它的数据都会被丢弃，相当于一个黑洞，读取它则永远返回空。把文件链接到/dev/null，意味着任何试图写入这个链接的目标文件（.mysql_history）的数据都会被丢弃，因此MySQL客户端的历史命令记录不会被保存。
> 4. **.mysql_history**：这是MySQL客户端命令行工具在用户主目录下用于保存历史命令记录的文件。通常位于用户的家目录下，如`~/.mysql_history`。

![MySQL 数据库安全加固实验：(1)禁用MySQL的命令历史 配图 18](/images/emergency/em-db4e6e2968ae.webp)

历史文件为空

#### (2)禁止操作系统的MySQL账户拥有登录shell

加固要求：当前Linux系统的MySQL用户允许以交互方式登录，要求禁止其登录OS。
加固方法：

```
usermod -s /sbin/nologin mysql
```

> - `usermod` 是一个用来修改已有用户账号属性的命令。
> - `-s` 参数后面跟的是该用户的登录shell。在这个命令中，指定的shell是 `/sbin/nologin`。
> - `mysql` 是要修改的用户名。
>
> 通过设置用户的登录shell为 `/sbin/nologin`，系统将不允许该用户通过shell进行登录。

![MySQL 数据库安全加固实验：(2)禁止操作系统的MySQL账户拥有登录shell 配图 19](/images/emergency/em-123c16ae6c05.webp)

mysql无登录权限

#### (3)禁止MySQL访问本地文件

加固要求：当前MySQL允许通过LOAD DATA INFILE或SELECT local_file命令装载本地文件，要求禁用MySQL的此项功能。
加固方法：

```
vi /etc/my.cnf  //编辑配置文件
在[mysqld]部分加入：local-infile=0。
保存退出。
systemctl restart mariadb  //重启mariadb服务
```

![MySQL 数据库安全加固实验：(3)禁止MySQL访问本地文件 配图 20](/images/emergency/em-8dfc48eaad37.webp)

local_infile关闭状态

![MySQL 数据库安全加固实验：(3)禁止MySQL访问本地文件 配图 21](/images/emergency/em-d14c985f006d.webp)

### 4.防信息窃取

#### (1)强化数据库文件权限

加固要求：当前MySQL数据文件的权限设置不够严格，要求为其设置严格的权限。
加固方法：

```
chmod -R 700 /var/lib/mysql/
chown -R mysql:mysql /var/lib/mysql/
```

![MySQL 数据库安全加固实验：(1)强化数据库文件权限 配图 22](/images/emergency/em-35f3e2bf5168.webp)

强化后数据库文件权限

#### (2)强化二进制日志的文件权限

加固要求：当前MySQL二进制日志文件的权限设置不够严格，要求为其设置严格的权限。
加固方法：

```
chmod 700 /var/lib/mysql/bin-log*
chown mysql:mysql /var/lib/mysql/bin-log*
```

![MySQL 数据库安全加固实验：(2)强化二进制日志的文件权限 配图 23](/images/emergency/em-5d0fe20f5f52.webp)

强化后二进制文件权限

#### (3)强化错误日志的文件权限

加固要求：当前MySQL错误日志文件的权限设置不够严格，要求为其设置严格的权限。
加固方法：

```
chmod 600 /var/log/mariadb/mariadb.log
chown mysql:mysql /var/log/mariadb/mariadb.log
```

![MySQL 数据库安全加固实验：(3)强化错误日志的文件权限 配图 24](/images/emergency/em-2c01e0ffa1c9.webp)

更改后错误日志文件权限

### 5.防拒绝服务

#### (1)删除测试数据库

加固要求：删除MySQL自带的test数据库。
加固方法：

```
mysql -uqax_gly -p
drop database test;
quit
```

![MySQL 数据库安全加固实验：(1)删除测试数据库 配图 25](/images/emergency/em-dce34ea894f5.webp)

test数据库已删除
