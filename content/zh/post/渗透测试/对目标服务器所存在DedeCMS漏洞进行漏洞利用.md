---
title: "对目标服务器的 DedeCMS 漏洞进行利用"
date: 2026-10-14T09:00:00+08:00
categories: ["渗透测试"]
tags: ["渗透测试", "DedeCMS"]
description: "通过前台密码重置、后台账号密码修改，使网站后台可拥有admin权限并可任意上传自定义php文件，了解并掌握Dede CMS的相关漏洞。"
---

## 【实验目的】

通过前台密码重置、后台账号密码修改，使网站后台可拥有admin权限并可任意上传自定义php文件，了解并掌握Dede CMS的相关漏洞

## 【知识点】

DedeCMS漏洞

## 【实验原理】

DedeCMS（织梦CMS）是一款基于PHP开发的免费开源内容管理系统（CMS），特别适用于创建各种类型的网站，如新闻门户、个人博客、企业网站、在线商店等。它拥有开源免费、模板系统、插件扩展、多语言支持、SEO友好、内容管理、用户管理等特点，主要功能包括内容管理、模板定制、模板定制、多媒体管理、用户权限管理、数据统计和分析和电子商务等。

1. 由于设计缺陷存在弱类型问题，并且“safequestion”和“safeanswer”变量用户可控，导致将“safequestion”重构为“0.0”可以绕过判断，进而造成了前台用户密码重置漏洞。
2. 由于设计缺陷，可以通过“member/edit_baseinfo.php”修改密码，当前台admin用户密码修改时，后台admin用户密码也会被修改，由于前台admin用户无法登录，因此无法直接修改密码，登录前台admin。此时，恶意攻击者即可利用后台用户密码修改漏洞对后台管理员admin用户密码进行修改。
3. 当恶意攻击者获取或重置后台管理员用户账户和密码后，即可登录网站管理后台，通过站点的核心引擎，修改该网站可支持上传的文件类型。当木马文件被上传至网站后台后，恶意攻击者即可与目标服务器建立Shell连接。

## 【软件工具】

- 服务器：Windows Server 2008 1台；防火墙 1台；Windows 10 1台；
- 交换机/路由：交换机 2台；路由器 1台；
- 软件：火狐浏览器，BurpSuite

## 【实验拓扑】

![对目标服务器的 DedeCMS 漏洞进行利用：【实验拓扑】 配图 1](/images/security/sec-9fca04f36963.webp)

> 注：为展现拓扑完整性，拓扑中为实验的拓扑启动的是子任务实验（中灰色部分表示为未启动状态，蓝色部分表示为启动状态）。

## 【实验思路】

1. 前台用户密码重置
2. 后台账户密码任意修改
3. 后台任意文件上传

## 【实验预期】

## 【实验步骤】

### 1.前台用户密码重置

#### （1）登录攻击机2-Windows

单击上方菜单栏中的【环境申请】按钮启动实验拓扑，选择拓扑图中左下方的【攻击机2-Windows】，按右键，在弹出的菜单中选择【控制台】，登录【攻击机2-Windows】界面，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）登录攻击机2-Windows 配图 2](/images/security/sec-188c3a5bf6d7.webp)

#### （2）打开前台用户密码页面

打开攻击机2-Windows桌面上的火狐浏览器，在浏览器的地址栏中，输入`http://202.1.10.34`并按回车键，页面显示网站的主页，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）打开前台用户密码页面 配图 3](/images/security/sec-326ed8a231d1.webp)

在网站首页会员登录板块点击【忘记密码】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）打开前台用户密码页面 配图 4](/images/security/sec-f64f70f94afb.webp)

跳转到用户找回密码页面，在用户名文本框中填入需要进行密码修改的用户admin。如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）打开前台用户密码页面 配图 5](/images/security/sec-2a7a4d419ccd.webp)

#### （3）Hackbar配置

按F12键打开浏览器开发者工具界面，单击【HackBar】选项卡，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）Hackbar配置 配图 6](/images/security/sec-e33550211017.webp)

单击【HackBar】工具左侧的【Load URL】，并勾选下方【Post data】选项，填写POC【`dopost=safequestion&safequestion=0.0&safeanswer=&id=1`】，在Hackbar工具中构造用于获取会员修改密码操作所需Key值的POC，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）Hackbar配置 配图 7](/images/security/sec-dfc2eae37845.webp)

#### （4）浏览器代理服务配置

单击火狐浏览器右上角【三】图标，弹出菜单栏，单击选择【设置】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）浏览器代理服务配置 配图 8](/images/security/sec-1e98fbffdcce.webp)

依次单击【常规】→【设置】按钮，进入火狐浏览器代理窗口，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）浏览器代理服务配置 配图 9](/images/security/sec-25bdc0223c3d.webp)

单击【手动配置代理】单选按钮，并单击【确定】按钮，完成浏览器代理服务配置，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）浏览器代理服务配置 配图 10](/images/security/sec-82ce60ab007c.webp)

#### （5）BurpSuite抓包

双击桌面上的【BurpSuiteCommunity.exe】图标，打开BurpSuite工具，弹出窗口依次单击【Delete】→【Next】→【Start Burp】，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 11](/images/security/sec-2859dacaf284.webp)
![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 12](/images/security/sec-cdc8ef32178d.webp)

弹出BurpSuite工具窗口后，单击【Proxy】选项卡，并单击【Options】选项卡，查看BurpSuite工具代理配置是否与火狐浏览器代理服务配置一致，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 13](/images/security/sec-3da6c0d36504.webp)

单击【Intercept】选项卡，并单击【Intercept is off】按钮，直至【Interccept is off】按钮变【Interccept is on】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 14](/images/security/sec-ab8fcb59c1ff.webp)

回到浏览器后，在HackBar工具栏中单击【Execute】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 15](/images/security/sec-d00d33aa4196.webp)

> 注：如若单击【Intercept is off】按钮后出现，以下类似情况，单击【Forward】按钮，转发抓包的数据，直至出现【Host】为202.1.10.34，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 16](/images/security/sec-01b5b727f107.webp)

单击【Forward】按钮，转发抓包的数据，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 17](/images/security/sec-014d330e1e36.webp)

继续单击【Forward】按钮，直至出现如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 18](/images/security/sec-3c1bc84e88ec.webp)

单击【Intercept】选项卡，并单击【Intercept is on】按钮，直至【Interccept is on】按钮变【Interccept is off】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 19](/images/security/sec-6582fa5dd746.webp)

在【Proxy】选项卡中单击【HTTP history】，单击在URL列中【`/member/resetpassword.php?dopost...`】选项，可查看在下方数据包中查看到所需Key值，复制Key值，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 20](/images/security/sec-900707f4f576.webp)

重新打开浏览器，在地址栏中输入地址`http://202.1.10.34/member/resetpassword.php`，填写用户名为admin，按F12找到HackBar工具，单击【HackBar】工具左侧的【Load URL】，并勾选下方【Post data】选项，填写POC【dopost=getpasswd&id=1&key=VT2mo1ZW】，下方代码框XXXXX替换获取到的实际key值，如下图所示。

```
dopost=getpasswd&id=1&key=XXXXX
```

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 21](/images/security/sec-2f8eeb6a86c3.webp)

> 注：此处的key值为BurpSuite工具抓包的数据，key值以实际抓包的key值为准。

单击【Execute】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 22](/images/security/sec-ad3d7c93a38b.webp)

单击【Execute】按钮后，跳转网页显示内容【找回密码第二步】，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 23](/images/security/sec-e20ec510d0c4.webp)

在两处【新密码】填写【11111111】，单击【下一步】按钮后，网站管理员用户admin的前台密码即被修改，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 24](/images/security/sec-0833e434adcb.webp)

单击【下一步】按钮后，地址跳转网站用户登录页面，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（5）BurpSuite抓包 配图 25](/images/security/sec-a4c27f172923.webp)

### 2.后台账户密码任意修改

#### （1）test1用户登录

在信息收集环境中，渗透测试人员已知该网站存一个普通会员账号，该账号用户名为`test1`，密码为`test1.com`。

填写用户名密码以及验证码，单击【登录】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）test1用户登录 配图 26](/images/security/sec-9aaf7d37707c.webp)

登录test1用户后，单击【会员空间】选项，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）test1用户登录 配图 27](/images/security/sec-0e65e1c8fb56.webp)

跳转后，可看到会员空间，用户test1已登录状态，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）test1用户登录 配图 28](/images/security/sec-93993e8de629.webp)

#### （2）篡改test1会员登录为admin

回到Burp Suite窗口，单击【Intercept】选项卡，并单击【Intercept is off】按钮，直至【Interccept is off】按钮变【Interccept is on】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 29](/images/security/sec-ab8fcb59c1ff.webp)

回到浏览器窗口刷新当前页面，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 30](/images/security/sec-bebc47ada659.webp)

回到Burp Suite窗口，找到【DedeUserID】和【`DedeUserID__ckMd5`】的键与值，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 31](/images/security/sec-cabe1b991eed.webp)

找到【`last_vid`】和【`last_vid__ckMd5`】的值，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 32](/images/security/sec-7aca2c3ac77e.webp)

将所抓取数据包中的【DedeUserID】的值替换为【`last_vid`】的值，将【`DedeUserID__ckMd5`】的值替换为【`last_vid__ckMd5`】的值，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 33](/images/security/sec-7ac55ca70bd9.webp)

回到Burp Suite窗口，单击【Forward】按钮，将修改完成的数据包转发，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 34](/images/security/sec-9b9424009000.webp)

提交修改后的数据包，发现用户变成了admin，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）篡改test1会员登录为admin 配图 35](/images/security/sec-e5491008f7a1.webp)

#### （3）篡改test1用户变admin用户

在浏览器的地址栏中，输入`http://202.1.10.34/member/edit_baseinfo.php?dopost=safequestion&safequestion=0.0&safeanswer=&id=1`并按回车键，回到BurpSuite工具界面，继续单击【Forward】按钮直至出现下图数据包内容，同样将所抓取数据包中的【DedeUserID】的值替换为【`last_vid`】的值，将【`DedeUserID__ckMd5`】的值替换为【`last_vid__ckMd5`】的值，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）篡改test1用户变admin用户 配图 36](/images/security/sec-3efd1e556a6c.webp)

继续单击【Forward】按钮，网页跳转出现admin基本资料页面，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）篡改test1用户变admin用户 配图 37](/images/security/sec-5343f3e2fee4.webp)

回到BurpSuite窗口，单击【Intercept】选项卡，并单击【Intercept is on】按钮，直至【Interccept is on】按钮变【Interccept is off】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）篡改test1用户变admin用户 配图 38](/images/security/sec-6582fa5dd746.webp)

#### （4）篡改admin的用户密码

设置【原登录密码】设置为【11111111】，【新密码】和【确认新密码】设置为【12345678】，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）篡改admin的用户密码 配图 39](/images/security/sec-cef53e00acc5.webp)

回到Burp Suite窗口，单击【Forward】按钮，将修改完成的数据包转发，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）篡改admin的用户密码 配图 40](/images/security/sec-9b9424009000.webp)

回到浏览器窗口，页面下拉底部，填写验证码，单击【更新】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）篡改admin的用户密码 配图 41](/images/security/sec-31ba3771ff5f.webp)

继续单击【Forward】按钮直至出现下图数据包内容，同样将所抓取数据包中的【DedeUserID】的值替换为【`last_vid`】的值，将【`DedeUserID__ckMd5`】的值替换为【`last_vid__ckMd5`】的值，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）篡改admin的用户密码 配图 42](/images/security/sec-2b384bba7629.webp)

继续单击【Forward】按钮直至浏览器页面显示【成功更新你的基本资料！】，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）篡改admin的用户密码 配图 43](/images/security/sec-82fd420a9d3b.webp)

回到BurpSuite窗口，单击【Intercept is on】按钮，直至【Interccept is on】按钮变【Interccept is off】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）篡改admin的用户密码 配图 44](/images/security/sec-6582fa5dd746.webp)

### 3.后台任意文件上传

#### （1）登录后台

由单元3的实验对目标网站进行目录结构扫描得知目标网站的后台网站为`http://202.1.10.34/dede`，回到浏览器，在地址栏输入网站后台地址并按下回车，显示【管理登录】，输入用户名【admin】，密码【12345678】，以及填写验证码，最后单击【登录】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）登录后台 配图 45](/images/security/sec-6a969e496cf4.webp)

网站跳转后，已跳转至网站后台显示【您好：admin…】，表示成功篡改了admin用户的密码，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）登录后台 配图 46](/images/security/sec-face9e0be23a.webp)

依次单击菜单【系统】→【系统基本参数】，进入【Dede系统配置参数】配置页面，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（1）登录后台 配图 47](/images/security/sec-c0acbdb6a0d5.webp)

#### （2）更改上传文件类型

单击【Dede系统配置参数】配置页面的【附件设置】菜单按钮，在【允许上传的软件类型】，填写【|php】，添加php文件上传类型，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）更改上传文件类型 配图 48](/images/security/sec-7d595850af67.webp)

完成之后下拉页面，单击【确定】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）更改上传文件类型 配图 49](/images/security/sec-ff5e680e559a.webp)

跳转页面提示【成功更改站点配置】，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（2）更改上传文件类型 配图 50](/images/security/sec-0d9044fc49cf.webp)

在桌面新建文本文档，输入以下php代码，使其php页面显示返回PHP的所有信息，最后重命名文件为`test.php`如下图所示。

```
<?
phpinfo();
?>
```

![对目标服务器的 DedeCMS 漏洞进行利用：（2）更改上传文件类型 配图 51](/images/security/sec-90eb30a4146c.webp)

#### （3）上传php测试文件

回到浏览器依次单击【核心】→【上传新文件】，进入上传新文件配置页面，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）上传php测试文件 配图 52](/images/security/sec-234fd654416d.webp)

单击上传新文件配置页面的【选择文件】按钮，选择创建完成的`test.php`文件，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）上传php测试文件 配图 53](/images/security/sec-a8f4243f7dbf.webp)
![对目标服务器的 DedeCMS 漏洞进行利用：（3）上传php测试文件 配图 54](/images/security/sec-e027035f5563.webp)

在【说明标题】填写名称为【php】，最后单击【保存】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（3）上传php测试文件 配图 55](/images/security/sec-f6748cf64c45.webp)

#### （4）上传成功并页面返回显示php所有信息

跳转页面显示【成功上传了1个文件！】，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）上传成功并页面返回显示php所有信息 配图 56](/images/security/sec-958d3990e6b0.webp)

跳转页面进入附件数据管理配置页面，单击【更改】按钮，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）上传成功并页面返回显示php所有信息 配图 57](/images/security/sec-01c4b2112f6a.webp)

进入更改媒体页面，在【原文件】显示上传文件的相对路径，复制下图红框处的URL，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）上传成功并页面返回显示php所有信息 配图 58](/images/security/sec-5029e329bb4f.webp)

在浏览器的地址栏中，输入`http://202.1.10.34/uploads/soft/230928/11558413701.php`并按回车键，发现phpinfo()函数被成功执行，如下图所示。

![对目标服务器的 DedeCMS 漏洞进行利用：（4）上传成功并页面返回显示php所有信息 配图 59](/images/security/sec-86c6c742759b.webp)

> 注：此处URL以实际上传的文件路径为准。

## 【实验结论】

通过上述实验操作，通过前台密码重置、后台账号密码修改，使网站后台可拥有admin权限并可任意上传自定义php文件，了解并掌握Dede CMS的相关漏洞，符合实验预期。
