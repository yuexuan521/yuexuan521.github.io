---
title: "Linux 系统安全加固实验"
date: 2026-03-19T09:00:00+08:00
categories: ["应急响应"]
tags: ["Linux", "安全加固", "基线"]
description: "围绕账号、权限、SSH、服务与日志审计，完成 Linux 服务器安全基线加固。"
---

> 注：本文部分配图在原始文档或实验环境中已不可用，仅保留可用的本地配图与文字。

## 【实验目的】

通过本实验，使学生掌握对Linux系统进行安全加固的方法。

## 【知识点】

安全加固是指根据专业安全评估结果，制定相应的系统加固方案。针对不同目标系统，通过打补丁、修改安全配置、增加安全机制等方法，合理地进行安全性的加强。其主要目的是减少信息系统自身的脆弱性，从而降低系统遭受的安全风险。

## 【实验原理】

针对Linux系统的攻击方式主要包括：口令破解、服务漏洞利用、权限提升、木马后门、rootkit、物理攻击、痕迹清理等。针对这些攻击方式，给出相应的安全加固方法，减少Linux系统自身的脆弱性，并提高抵御攻击的能力。

## 【软件工具】

- 操作系统：CentOS 7 x64

## 【实验目标】

通过对Linux系统从防口令破解、防服务漏洞、防权限提升、防木马后门、防痕迹清理、防物理攻击方面进行安全加固操作，提升Linux系统的安全性。

## 【实验步骤】

登录操作系统，用户名/口令：root/123456。

### 1.防口令破解

#### （1）限定口令长度和复杂度

加固要求：设置口令策略，满足长度和复杂度要求。要求长度8位以上，口令中包含大写字母、小写字母、数字、特殊字符，每种字符至少一个。

加固方法：

```
authconfig --passminlen=8 --update  //限制口令最短8位

authconfig --passminclass=4 --update  //限制口令至少包含4种字符

--update：这个选项告诉authconfig命令在修改配置后立即更新系统设置，包括生成必要的配置文件（如/etc/pam.d/system-auth）并重新加载PAM（Pluggable Authentication Modules，可插拔认证模块）配置，使得新的密码策略立即生效，无需重启系统。
```

![Linux 系统安全加固实验：（1）限定口令长度和复杂度 配图 1](/images/emergency/em-818c1e9d32ca.webp)

#### （2）口令生存周期

加固要求：限制口令的最长使用期限为90天，口令的最短使用期限为3天，口令到期前15天发出警告。

加固方法：

```
vi /etc/login.defs  //编辑文件，修改文件内容
```

修改设置如下：

```
PASS_MAX_DAYS为90、PASS_MIN_DAYS为3、PASS_WARN_AGE为15。
```

保存退出。

![Linux 系统安全加固实验：（2）口令生存周期 配图 2](/images/emergency/em-13126809c91a.webp)

![Linux 系统安全加固实验：（2）口令生存周期 配图 3](/images/emergency/em-e921848e43ec.webp)

#### （3）设置登录失败锁定

加固要求：用户远程登录验证连续超过5次失败的，锁定账号30分钟。

加固方法：

```
//修改配置文件，在#%PAM-1.0的下面一行，即第二行添加内容。

vim /etc/pam.d/sshd

auth required pam_tally2.so deny=5 
unlock_time=1800 even_deny_root 
root_unlock_time=1800

//
auth: 指明这是认证阶段的模块。
required: 表示这个模块的结果是必需的。如果该模块失败，那么整体认证将失败，除非有其他模块覆盖这个结果（比如使用sufficient关键字的模块）。
pam_tally2.so: 是PAM的一个模块，用于跟踪认证尝试的失败次数，并根据配置实施锁定策略。tally2意味着这是第二个版本的计数模块，相较于tally有更多功能和灵活性。
接下来的参数是针对pam_tally2模块的设置：

deny=5: 如果某个用户（包括root用户，因为后面有even_deny_root）连续失败认证达到5次，则该用户将被锁定，无法再进行登录尝试。

unlock_time=1800: 设定自动解锁的时间，单位是秒。这里设置为1800秒，即30分钟后，用户尝试登录的计数器将被重置，允许用户再次尝试登录。

even_deny_root: 这个参数表明上述的失败次数限制和锁定规则同样适用于root用户，即使对于系统管理员账户也不给予特殊豁免。

root_unlock_time=1800: 特别为root用户设定的解锁时间，这里也是1800秒。虽然与全局的unlock_time重复，但强调了即使是root账户，其锁定状态也会在同样的30分钟后解除。
```

保存退出。

![Linux 系统安全加固实验：（3）设置登录失败锁定 配图 4](/images/emergency/em-953624acaa3a.webp)

在服务器上查看锁定情况

![Linux 系统安全加固实验：（3）设置登录失败锁定 配图 5](/images/emergency/em-e01ffd3851f5.webp)

#### （4）处理弱口令账户

加固要求：当前user1用户的口令为弱口令，修改该口令，使其符合长度和复杂性要求。
加固方法：passwd user1 //为用户设置强壮的口令。

为用户设置强壮的口令

![Linux 系统安全加固实验：（4）处理弱口令账户 配图 6](/images/emergency/em-03c10748bf24.webp)

#### （5）处理与系统运行维护无关的账户

加固要求：系统存在与系统运行、维护工作无关的账户，名为test，将其锁定。

加固方法：usermod -L test //锁定账户

```
usermod: 命令本身，用于修改用户账户的各种属性，如用户名、主目录、登录Shell等。

-L: 这是一个选项，用于锁定用户账户。当对某个用户执行 usermod -L 时，系统会将该用户的密码条目修改为一个特殊的锁定值，这实际上并不改变用户的密码，但会导致任何密码验证尝试失败，从而阻止该用户登录系统。对于锁定的账户，即使用户知道正确的密码也无法登录。

除了 -L 参数外，usermod 命令还支持许多其他有用的参数，以下是一些常见的选项：

-l new_username: 更改用户的登录名（用户名）为 new_username。

-U: 解锁用户账户。与 -L 相反，此选项可以解锁一个之前被锁定的用户账户，使其能够正常登录。

-a -G group1,group2,...: 将用户添加到附加组中，不替换现有的附加组成员资格。-a 表示追加，-G 后面跟着用逗号分隔的组名列表。

-s shell: 更改用户的登录Shell为 shell 指定的Shell程序。

-d home_dir: 修改用户的家目录到 home_dir 指定的路径。

-e date: 设置账户的过期日期。date 应该是YYYY-MM-DD格式。

-c comment: 修改用户账户的备注字段（通常用于存放用户的真实姓名或描述信息）。
```

![Linux 系统安全加固实验：（5）处理与系统运行维护无关的账户 配图 7](/images/emergency/em-4fc2fd15dab3.webp)

```
passwd -S test 是一个Linux命令，用于查询用户 test 的密码状态。这里的 -S 参数是大写的"S"，用于显示指定用户的密码状态信息。

输出的各个字段含义如下：
用户名 (test): 这是查询的用户账户名。

密码状态标志:

P: 表示密码已被设置，并且账户可用。
L: 表示账户被锁定，用户无法登录。
NP: 表示没有密码，用户不能通过密码登录（通常配合其他认证方式使用）。
LK: 密码被锁定，类似于 L，但特指密码本身被锁定，而不是账户。
```

### 2.防服务漏洞

#### （1）更改SSH服务端口

加固要求：更改SSH服务的监听端口为2222。

加固方法：

```
vi /etc/ssh/sshd_config  //编辑配置文件
```

取消Port行的注释，将Port的值从22修改为2222，保存退出。

![Linux 系统安全加固实验：（1）更改SSH服务端口 配图 8](/images/emergency/em-7b1f96863152.webp)

把新的Port口告诉SELinux。命令如下：

```
semanage port -a -t ssh_port_t -p tcp 2222

systemctl restart sshd  //重启SSH服务

//
semanage port -a -t ssh_port_t -p tcp 2222

这条命令使用semanage工具，它是SELinux政策管理的一部分。它的作用是向SELinux策略中添加一个新的端口定义，允许SSH服务通过非默认端口通信。具体来说：

-a：表示添加（add）一个新的端口定义。
-t ssh_port_t：指定了端口的类型（type），这里是ssh_port_t，这是SELinux为SSH服务定义的类型，确保SSH服务可以正确地使用这个端口。
-p tcp：指定了协议类型为TCP，因为SSH服务使用TCP协议。
2222：是要添加到SELinux策略中的端口号，意味着你希望SSH服务在端口2222上监听连接。
综合起来，这条命令告诉SELinux系统，应该允许SSH服务在TCP的2222端口上运行。

systemctl restart sshd

这条命令用于重启SSH服务（在systemd管理系统中，SSH服务的系统单元名称通常为sshd.service），目的是使之前对配置文件或端口设置的更改生效。restart操作会停止当前正在运行的SSH服务实例，然后重新启动它。在修改了SSH监听端口之后执行此操作是必要的，这样才能确保SSH服务开始在新的端口（本例中为2222）上监听连接请求。
```

![Linux 系统安全加固实验：（1）更改SSH服务端口 配图 9](/images/emergency/em-6ea0b4e38933.webp)

修改端口号

试图用22端口远程登录此设备，结果拒绝连接。

![Linux 系统安全加固实验：（1）更改SSH服务端口 配图 10](/images/emergency/em-10c79d0003f0.webp)

#### （2）限制SSH连接的源地址范围

加固要求：只允许192.168.122.0/24网段访问SSH服务。

加固方法：

```
vi /etc/hosts.deny  //修改配置文件，在末尾加入一行：sshd:ALL。
```

![Linux 系统安全加固实验：（2）限制SSH连接的源地址范围 配图 11](/images/emergency/em-0bf817140ca0.webp)

保存退出。

```
vi /etc/hosts.allow  //修改配置文件
 
在末尾加入一行：sshd:192.168.122.0/255.255.255.0:allow。
```

![Linux 系统安全加固实验：（2）限制SSH连接的源地址范围 配图 12](/images/emergency/em-aa4eb4770bb7.webp)

保存退出。

#### （3）禁用不必要的服务

加固要求：停止并禁用不需要的服务，如cups，减小系统的受攻击面。

加固方法：

```
systemctl stop cups  //停止服务

systemctl disable cups  //禁用服务
```

![Linux 系统安全加固实验：（3）禁用不必要的服务 配图 13](/images/emergency/em-b6a99f0d60ff.webp)

查看服务是否被禁用和服务当前是否正在运行

#### （4）启用审计服务

加固要求：启动auditd服务，并设置为开机自动运行。

加固方法：

```
systemctl start auditd  //手动启动服务

systemctl enable auditd  //设置开机自动运行
```

![Linux 系统安全加固实验：（4）启用审计服务 配图 14](/images/emergency/em-5f8e987bca9e.webp)

启用审计服务

### 3.防权限提升

#### （1）启用sudo日志

加固要求：启用sudo日志。

加固方法：

第一步：创建sudo.log文件。

```
touch /var/log/sudo.log  //创建日志文件
```

第二步：修改rsyslog配置文件。

```
vi /etc/rsyslog.conf  //在配置文件最后添加一行
```

local2.debug /var/log/sudo.log //空白处不能用空格键，必需用tab键

//这行配置表示，所有来自 `local2` 设施并且其严重性级别为 `debug` 或更高级别的日志消息，都将被记录到 `/var/log/sudo.log` 文件中。

![Linux 系统安全加固实验：（1）启用sudo日志 配图 15](/images/emergency/em-5c0248cada34.webp)

保存退出。

```
systemctl restart rsyslog  //重启rsyslog服务
```

第三步：修改sudo配置文件。

```
visudo  //编辑sudo配置
```

增加如下内容：

```
Defaults logfile=/var/log/sudo.log

Defaults loglinelen=0

Defaults !syslog

Defaults logfile=/var/log/sudo.log: 这个配置项指定了 sudo 命令执行的日志文件路径。当你设置这个选项后，sudo 命令的使用记录将不再发送到系统的 syslog（或 journald，取决于你的系统日志实现），而是直接记录到 /var/log/sudo.log 文件中。这样可以方便集中查看和管理 sudo 相关的审计信息。

Defaults loglinelen=0: 这个配置项设定了日志行的最大长度为无限制（0 表示不限制）。默认情况下，sudo 可能会截断过长的日志行以适应某些日志系统的要求。设置为 0 意味着所有的命令输出和相关信息都将被记录，不会因为行长度问题而被截断，这对于需要完整日志记录的场景非常有用。

Defaults !syslog: 这个配置项禁用了 sudo 向 syslog 发送日志的行为。使用感叹号 (!) 在前面表示否定该默认设置，即不使用 syslog。当与 logfile 配置一起使用时，它确保 sudo 日志完全由指定的文件（如 /var/log/sudo.log）管理，而不是同时记录到 syslog 中，避免了日志的重复记录。
```

保存退出。

![Linux 系统安全加固实验：（1）启用sudo日志 配图 16](/images/emergency/em-a2db9a8a92c3.webp)

查看sudu日志文件

#### （2）限制su的使用

加固要求：除了user1用户之外，其它用户禁止使用su命令。

加固方法：

```
vi /etc/pam.d/su  //编辑配置文件
```

取消下面行的注释

![Linux 系统安全加固实验：（2）限制su的使用 配图 17](/images/emergency/em-098235a9137a.webp)

```
auth required pam_wheel.so use_uid
//这行配置意味着只有属于wheel组的用户才能使用su命令。pam_wheel.so是PAM的一个模块，专门用于控制su命令的访问权限。use_uid选项意味着检查实际用户ID是否属于wheel组，而不是有效用户ID（即通过su或sudo获得的临时提升的权限）。
```

保存退出。

```
vi /etc/group  //编辑配置文件

将user1加入wheel组：wheel:x:10:user1。
这里，wheel是组名，x代表加密的密码字段（对于组而言通常为空，因为组不使用密码），10是GID（组ID），user1表示用户user1是该组的成员。
```

![Linux 系统安全加固实验：（2）限制su的使用 配图 18](/images/emergency/em-75bb81a2ba25.webp)

保存退出。

![Linux 系统安全加固实验：（2）限制su的使用 配图 19](/images/emergency/em-b3de9fda048e.webp)

普通用户身份登录后执行su命令

#### （3）管理suid/sgid文件

加固要求：系统中存在设置了suid的vim程序（/usr/bin/vim），存在提权风险，要求取消该程序文件的suid权限。

加固方法：

```
chmod u-s /usr/bin/vim
```

![Linux 系统安全加固实验：（3）管理suid/sgid文件 配图 20](/images/emergency/em-fdd85980011b.webp)

管理suid/sgid

#### （4）设置严格的umask

加固要求：将用户默认的umask值设置为027。

> - **umask** 是一个用于确定新创建文件和目录默认权限的掩码。它是一个八进制数值，用来从文件或目录的默认最大权限中减去相应的权限位。
>
> - 027
>
>    
>
>   转换成二进制为
>
>    
>
>   ```
>   000 010 011
>   ```
>
>   ，对应于文件权限的用户、组和其他三个类别。
>
>   - 用户（属主）：000，表示没有权限被屏蔽，所以默认拥有全部权限（6）。
>   - 组（属组）：010，屏蔽了写权限，所以默认权限为读和执行（4）。
>   - 其他（其他人）：011，屏蔽了写和执行权限，所以默认只有读权限（2）。

加固方法：

```
第一步：vi /etc/bashrc  //将umask参数的值改为027，保存退出。
```

![Linux 系统安全加固实验：（4）设置严格的umask 配图 21](/images/emergency/em-c9315ba9e280.webp)

在bashrc中将umask参数的值改为027

```
第二步：vi /etc/profile  //将umask参数的值改为027，保存退出。
```

![Linux 系统安全加固实验：（4）设置严格的umask 配图 22](/images/emergency/em-e3ba9dce4ae8.webp)

在profile中将umask参数的值改为027

任意用户创建文件

#### （5）注销时清除历史命令

加固要求：用户注销时清除该用户的历史命令。

加固方法：

//注销时清除root用户的历史命令

```
vi /root/.bash_profile  //编辑配置文件，在文档末尾加入下面的命令。

echo > /root/.bash_history

//echo > /root/.bash_history: 这条命令的作用是将一个空字符串输出（echo）到/root/.bash_history文件中。由于使用了>操作符，这实际上会覆盖该文件的内容，使得原本记录在.bash_history中的命令历史被清空。

```

![Linux 系统安全加固实验：（5）注销时清除历史命令 配图 23](/images/emergency/em-1555501d1cd6.webp)

保存退出。

//注销时清除user1用户的历史命令

```
vi /home/user1/.bash_profile //编辑配置文件，在文档末尾加入下面的命令。

echo > /home/user1/.bash_history
```

![Linux 系统安全加固实验：（5）注销时清除历史命令 配图 24](/images/emergency/em-781ff894fc5f.webp)

保存退出。

//编辑用户配置模板，这样以后创建的用户在注销时也会删除历史命令。

vi /etc/skel/.bash_profile //编辑配置文件，在文档末尾加入下面的命令。

echo > $HOME/.bash_history

![Linux 系统安全加固实验：（5）注销时清除历史命令 配图 25](/images/emergency/em-de8b0a3dbf70.webp)

保存退出。

#### （6）禁用coredump

加固要求：禁用系统的core dump功能。

加固方法：

```
vi /etc/security/limits.conf  //编辑配置文件
```

在文件末尾加入：* hard core 0，保存退出。

![Linux 系统安全加固实验：（6）禁用coredump 配图 26](/images/emergency/em-2a41f6128910.webp)

> 这一行配置意味着对所有用户（* 表示所有用户），设置硬限制（hard）核心文件大小为0字节。核心转储文件是在程序崩溃时由操作系统生成的，其中可能包含敏感信息或程序状态。将大小设置为0可以有效防止任何核心转储文件的生成，从而保护系统免受潜在的信息泄露风险。

```
vi /etc/sysctl.conf  //编辑配置文件
```

![Linux 系统安全加固实验：（6）禁用coredump 配图 27](/images/emergency/em-b2c8faa30f9d.webp)

加入内容：fs.suid_dumpable = 0，保存退出。

> `fs.suid_dumpable` 内核参数控制了当设置了SUID或SGID权限的程序崩溃时，是否允许生成核心转储文件。设置为0表示不允许这样的程序在崩溃时生成核心转储，这对于提升系统安全性尤为重要，因为SUID/SGID程序以提升的权限运行，其核心转储可能包含敏感数据或系统状态信息。

重启后参数生效：sysctl -w fs.suid_dumpable=0 //参数立即生效

![Linux 系统安全加固实验：（6）禁用coredump 配图 28](/images/emergency/em-a97b3494b205.webp)

禁用coredump

### 4.防木马后门

#### （1）开启网络防火墙firewalld

加固要求：

开启网络防火墙，只允许远程主机访问本地的特定端口，如22和80端口。

加固方法：

```
systemctl start firewalld  //启动firewalld服务

systemctl enable firewalld  //设置服务开机自启

firewall-cmd --add-service=http  //允许访问http服务

firewall-cmd --add-service=http --permanent  //持久化（写入配置文件）

firewall-cmd --add-service=ssh

firewall-cmd --add-service=ssh --permanent

firewall-cmd --remove-service=dhcpv6-client  //删除不需要的服务

firewall-cmd --remove-service=dhcpv6-client --permanent

firewall-cmd --list-service  //查看firewalld允许的服务

firewall-cmd --list-service --permanent  //查看配置文件允许的服务
```

![Linux 系统安全加固实验：（1）开启网络防火墙firewalld 配图 29](/images/emergency/em-15f9a2265f84.webp)

![Linux 系统安全加固实验：（1）开启网络防火墙firewalld 配图 30](/images/emergency/em-ca20fb99a96a.webp)

nmap扫描查看

#### （2）限制crontab使用者

加固要求：禁止root之外的用户以crontab方式运行计划任务。

加固方法：

```
touch /etc/cron.allow && vi /etc/cron.allow  //创建并编辑文件
```

在文件的第一行写入root，保存退出。

![Linux 系统安全加固实验：（2）限制crontab使用者 配图 31](/images/emergency/em-508b8466b576.webp)

普通用户尝试创建crontab任务

### 5.防痕迹清除

#### （1）启用rsyslog服务

加固要求：启动rsyslog服务并设置为开机自动运行。

加固方法：

```
systemctl enable rsyslog  //设置自动启动

systemctl start rsyslog  //手动启动服务
```

在/var/log/messages文件看到相应的日志

#### （2）配置远程日志服务器

加固要求：配置远程rsyslog日志服务器。

加固方法：

```
vi /etc/rsyslog.conf  //编辑配置文件，在末尾加入一行：*.* @192.168.242.1
```

作用是将全部日志转发到192.168.242.1的UDP 514端口。

![Linux 系统安全加固实验：（2）配置远程日志服务器 配图 32](/images/emergency/em-864d116123c4.webp)

保存退出。

#### （3）加强审计日志文件权限

加固要求：为audit日志文件设置严格的权限，避免日志信息被恶意操作。

加固方法：

```
chmod 700 /var/log/audit

chmod 600 /var/log/audit/audit.log
```

![Linux 系统安全加固实验：（3）加强审计日志文件权限 配图 33](/images/emergency/em-9ddabf884cbd.webp)

查看日志文件权限和日志目录权限

### 6.防物理攻击

bootloader安全配置

加固要求：要求用户在系统引导程序执行之前输入boot口令，避免非授权用户改变启动参数或者改变引导分区，从而降低系统安全性被削弱的风险（如在启动时关闭selinux、进入单用户模式等）。

加固方法：grub2-setpassword

![Linux 系统安全加固实验：6.防物理攻击 配图 34](/images/emergency/em-725cd470d291.webp)

重启服务器
