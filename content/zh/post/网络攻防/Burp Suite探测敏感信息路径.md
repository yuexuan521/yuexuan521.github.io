---
title: "Burp Suite 探测敏感信息路径"
date: 2026-01-02T09:00:00+08:00
categories: ["网络攻防"]
tags: ["网络攻防", "信息收集", "Burp Suite"]
description: "通过学习如何使用Burp Suite实现对服务器敏感信息路径的探测。"
---

## 【实验目的】

通过学习如何使用Burp Suite实现对服务器敏感信息路径的探测。

## 【知识点】

Burp Suite工具。

## 【实验原理】

Burp Suite是用于攻击web应用程序的集成平台，它包含了许多工具，并为这些工具设计了许多接口，以促进加快攻击应用程序的过程。当Burp Suite运行后，burp proxy开启默认的8080端口作为本地接口。通过设置一个web浏览器使用其代理服务器，所有的网站流量可以被拦截、查看和修改。默认情况下，对非媒体资源的请求将被拦截并显示（可以通过burp proxy选项里的options选项修改默认值）。对所有通过Burp Suite网站流量使用预设的方案进行分析，然后纳入到目标站点地图中，来勾勒出一张包含访问的应用程序的内容和功能的画面。

## 【实验设备】

- 主机终端：windows7主机*2台。

## 【软件工具】

Burp Suite_community

## 【实验拓扑】

实验拓扑如图所示。
![Burp Suite 探测敏感信息路径：【实验拓扑】 配图 1](/images/security/sec-ecbdbdf90b7b.webp)

## 【实验思路】

使用Burp Suite进行爆破敏感信息路径。

## 【实验步骤】

#### 1. 登录拓扑图右侧的web服务器，用户名/密码：administrator/com.1234。双击桌面左侧phpStudy图标，单击【启动】按钮，启动Apache和MySQL服务，如图所示。

![Burp Suite 探测敏感信息路径：1. 登录拓扑图右侧的web服务器，用户名/密码：administrator/…](/images/security/sec-065b1a3f1edf.webp)

#### 2. 登录拓扑图左侧的攻击端主机，用户名/密码：administrator/com.1234。双击桌面Burp Suite图标，打开Burp Suite工具，如图所示。单击对话框中的Leave按钮，如图所示。再单击对话框中的Next按钮，如图所示。最后单击Start Burp按钮，打开Burp Suite工具，如图所示。

![Burp Suite 探测敏感信息路径：2. 登录拓扑图左侧的攻击端主机，用户名/密码：administrator/c…](/images/security/sec-c06896546f69.webp)
![Burp Suite 探测敏感信息路径：2. 登录拓扑图左侧的攻击端主机，用户名/密码：administrator/c…](/images/security/sec-0190caf85b74.webp)
![Burp Suite 探测敏感信息路径：2. 登录拓扑图左侧的攻击端主机，用户名/密码：administrator/c…](/images/security/sec-3e80cedc3d2c.webp)
![Burp Suite 探测敏感信息路径：2. 登录拓扑图左侧的攻击端主机，用户名/密码：administrator/c…](/images/security/sec-b0a6164e8bbd.webp)

#### 3. 打开火狐浏览器，在地址栏中输入192.168.100.202，访问目标主机搭建的web站点，用户名密码为admin/password，不用点击Login登入，如图所示。

![Burp Suite 探测敏感信息路径：3. 打开火狐浏览器，在地址栏中输入192.168.100.202，访问目标主…](/images/security/sec-260bd45b8bbe.webp)

#### 4. 单击浏览器菜单栏右侧打开菜单图标，选中【选项】，进入浏览器设置，如图所示。

![Burp Suite 探测敏感信息路径：4. 单击浏览器菜单栏右侧打开菜单图标，选中【选项】，进入浏览器设置，如图所示…](/images/security/sec-a48c18273a66.webp)

#### 5. 进入浏览器设置界面，滑到最底，在【网络设置】模块中，单击右侧【设置…(E)】按钮，进入代理设置，如图所示。

![Burp Suite 探测敏感信息路径：5. 进入浏览器设置界面，滑到最底，在【网络设置】模块中，单击右侧【设置…(E…](/images/security/sec-214557d016d5.webp)

#### 6. 选中手动代理配置前的单选按钮，HTTP代理设置为环回地址127.0.0.1，将端口设置为与Burp Suite工具一致的8080端口，将不使用代理下方文本框中的内容删除，全部设置好后单击【确定】按钮，完成代理设置，如图所示。

![Burp Suite 探测敏感信息路径：6. 选中手动代理配置前的单选按钮，HTTP代理设置为环回地址127.0.0.…](/images/security/sec-380b0b3455bb.webp)

#### 7. 打开Burp Suite工具，单击Intercept is off按钮，会变为intercept is on，说明Burp Suite已经开启拦截，如图所示。

![Burp Suite 探测敏感信息路径：7. 打开Burp Suite工具，单击Intercept is off按钮…](/images/security/sec-88465eb03628.webp)

#### 8. 返回浏览器，刷新页面，Burp Suite工具就会抓取到数据包，如图所示。

![Burp Suite 探测敏感信息路径：8. 返回浏览器，刷新页面，Burp Suite工具就会抓取到数据包，如图所示…](/images/security/sec-8934bdf6be31.webp)

#### 9. 单击Proxy模块中的HTTP history模块，查看历史数据包。再右击http://192.168.100.202，单击快捷菜单中的Send to Intruder，将数据包发送至Intruder模块，如图所示。

![Burp Suite 探测敏感信息路径：9. 单击Proxy模块中的HTTP history模块，查看历史数据包。再右…](/images/security/sec-e19cccc5ff7f.webp)

#### 10. 选择Intruder→Positions选项，切换到Intruder栏目下的Position选项，如图所示。

![Burp Suite 探测敏感信息路径：10. 选择Intruder→Positions选项，切换到Intruder栏…](/images/security/sec-a758bda59fd4.webp)

#### 11. 会看到很多被§符号包裹着的字段，并且它们都是高亮显示的，这些字段是Intruder在每次请求中都会更改的字段，单击右侧Clear§按钮，清空所有被§包裹着的字段，如图所示。

![Burp Suite 探测敏感信息路径：11. 会看到很多被§符号包裹着的字段，并且它们都是高亮显示的，这些字段是In…](/images/security/sec-29717afa7650.webp)

#### 12. 鼠标选中/login.php，单击右侧Add§按钮，这样就会让这个被选中的字符成为一个修改点，如图所示。（不要包括空格）

![Burp Suite 探测敏感信息路径：12. 鼠标选中/login.php，单击右侧Add§按钮，这样就会让这个被选…](/images/security/sec-91fc86539ec3.webp)

#### 13. 单击Intruder模块中的payloads模块，切换到payloads选项下，由于在上一步只设置了一个修改点，所以只需要根据默认配置生成一个攻击载荷列表即可，将payload type设置为Simple list，如图所示。

![Burp Suite 探测敏感信息路径：13. 单击Intruder模块中的payloads模块，切换到payload…](/images/security/sec-cb718997579f.webp)

#### 14. 然后单击Load…按钮，加载字典。在对话框中，选中桌面的PHP.txt字典，再单击【打开】按钮，如图所示。成功加载字典，如图所示。下滑至Payload Encoding模块，单击URL-encode these characters前的单选框，将单选框中的对勾取消，代表不转义特殊字符，如图所示。

![Burp Suite 探测敏感信息路径：14. 然后单击Load…按钮，加载字典。在对话框中，选中桌面的PHP.txt…](/images/security/sec-98221a4f4521.webp)
![Burp Suite 探测敏感信息路径：14. 然后单击Load…按钮，加载字典。在对话框中，选中桌面的PHP.txt…](/images/security/sec-93558786e4e2.webp)
![Burp Suite 探测敏感信息路径：14. 然后单击Load…按钮，加载字典。在对话框中，选中桌面的PHP.txt…](/images/security/sec-4323d3dcd5e1.webp)

#### 15. 单击右上角的Start atttack按钮，开始向服务器发送请求，如图所示。程序开始爆破，如图所示。

![Burp Suite 探测敏感信息路径：15. 单击右上角的Start atttack按钮，开始向服务器发送请求，如图…](/images/security/sec-873a0385b64e.webp)
![Burp Suite 探测敏感信息路径：15. 单击右上角的Start atttack按钮，开始向服务器发送请求，如图…](/images/security/sec-ea05713e2293.webp)
![Burp Suite 探测敏感信息路径：15. 单击右上角的Start atttack按钮，开始向服务器发送请求，如图…](/images/security/sec-ee8a560ea39b.webp)

#### 16. 爆破结束，单击Status按钮，状态码就会按照从小到大的顺序展示，其中200是存在且能够成功访问的文件或者目录的响应代码，如图所示。成功爆破出敏感路径。

![Burp Suite 探测敏感信息路径：16. 爆破结束，单击Status按钮，状态码就会按照从小到大的顺序展示，其中…](/images/security/sec-a3d2f47ca72e.webp)
