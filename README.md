# Venera 漫画源自动配置仓库

本仓库收录 64 个漫画源，用于 Venera 漫画源导入和版本更新。

## 免责声明

本仓库仅供个人学习与研究使用，所有漫画内容版权归原作者所有。

- 本仓库不对任何第三方网站、内容的版权纠纷承担责任
- 使用本仓库所产生的一切法律责任由使用者自行承担
- 请在法律允许的范围内使用，请勿用于商业用途
- 本项目不是 Venera 官方仓库，也不托管任何漫画内容
- 仅用于用户有权访问的网页内容，不绕过付费、验证码、DRM 或访问控制

## 使用方法

1. 打开 Venera 漫画阅读器应用
2. 进入「漫画源」界面
3. 点击「漫画源列表」
4. 更改仓库地址为（镜像，国内推荐）:

```
https://cdn.jsdelivr.net/gh/handahao666-boop/venera_comic_source@main/index.json
```

或者使用 GitHub 直链:

```
https://raw.githubusercontent.com/handahao666-boop/venera_comic_source/main/index.json
```

5. 点击确定或刷新，在列表里添加需要的漫画源。

已安装的源可在「漫画源」页检查更新。Venera 从当前仓库索引按 `key` 比较版本，发现新版后可通过源的 `url` 下载。此前导入过离线测试版的用户需要重新导入仓库版一次，具体步骤见 [Mihon 转换源发布记录](docs/Mihon转Venera漫画源发布记录_2026-11-12.md)。

拷贝漫画旧版如果指向上游仓库，可在 Venera 的漫画源编辑页将脚本的 `url` 改为本仓库直链，重载后检查更新，也可用直链重新导入仓库版。已指向本仓库的版本可直接检查更新。 [拷贝漫画更新直链](https://raw.githubusercontent.com/handahao666-boop/venera_comic_source/main/copy_manga.js)

## 漫画源来源

- 与官方源名字相同的，均来自官方源或由官方源修复而来
- 部分漫画源如：嗶哩漫畫、飞翔漫画、瓜子漫画、来漫画（分流）、零搬运网、W漫画、NoyManga、栗子漫画，均来自于 GitHub 其他人发布的漫画源
- 栗子漫画原源作者：[Walter498](https://github.com/Walter498)，来源仓库：[Walter498/Walter](https://github.com/Walter498/Walter)。本仓库基于其源进行后续修复、版本整理和更新配置，感谢原作者的贡献。

- 本次新增的 20 个源由 [Keiyoushi 的 Mihon 扩展](https://github.com/keiyoushi/extensions-source)转换为 Venera 独立 JavaScript 漫画源。每个脚本保留固定的上游源码链接，详见[发布记录与上游清单](docs/Mihon转Venera漫画源发布记录_2026-11-12.md)和 [Apache-2.0 许可](docs/Mihon转换源Apache-2.0许可.txt)。

## 源清单

| 文件名 | 名称 | key | 版本 |
| --- | --- | --- | --- |
| baihehui.js | 百合会 | baihehui | v1.0.0 |
| baozi.js | 包子漫画 | baozi | v1.2.2 |
| lizimh.js | 栗子漫画 | lizimh | v1.2.4 |
| bilimanga.js | 嗶哩漫畫 | bilimanga | v1.3.1 |
| ccc.js | CCC追漫台 | ccc | v1.0.1 |
| comick.js | comick | comick | v1.2.0 |
| comic_walker.js | カドコミ | comic_walker | v1.0.1 |
| copy_manga.js | 拷贝漫画 | copy_manga | v1.7.2 |
| dm5.js | 动漫屋 | dm5 | v7.0.3 |
| dongmanmanhua.js | 咚漫 | dongmanmanhua | v1.0.6 |
| dongman_la_fixed_v101.js | 动漫啦 | dongman_la | v1.0.5 |
| ffppt.js | 飞翔漫画 | ffppt | v1.0.8 |
| gfmh.js | 古风漫画 | GfmhApp | v1.3.0 |
| goda.js | GoDa漫画 | goda | v1.2.1 |
| guazi_manhua_v1.1.0.js | 瓜子漫画 | guazimanhua | v1.0.4 |
| hipmh.js | 嬉皮漫畫 | hipmh | v1.0.1 |
| ikmmh_v2.js | 爱看漫 | ikmmh_v2 | v3.0.1 |
| komiic_dual.js | Komiic | Komiic | v1.0.8 |
| laimanhua_split_hosts_v1.2.1_configurable.js | 来漫画（分流） | laimanhua_split | v1.2.1 |
| manga51.js | 51漫画 | manga51 | v1.2.0 |
| manga_dex.js | MangaDex | manga_dex | v1.1.1 |
| manhuagui.js | 漫画柜 | ManHuaGui | v1.2.1 |
| manhuaren.js | 漫画人 | manhuaren | v1.0.1 |
| manhuauo_fixed_v2.js | 香蕉漫画 | manhuauo_banana_v2 | v1.0.3 |
| manwaba_fixed_v113.js | 漫蛙吧 | manwaba | v1.1.3 |
| manwang_fixed_v120.js | 漫网 | manwang | v1.2.0 |
| mh4399.js | 4399漫画网 | mh4399 | v1.0.3 |
| mojoin_fixed_v107.js | MOJOIN | mojoin_v2 | v1.0.7 |
| mycomic.js | MYCOMIC | mycomic | v1.1.0 |
| noymanga.js | NoyManga | noymanga | v1.1.5 |
| rawkuma.js | Rawkuma | rawkuma | v1.1.0 |
| rumanhua_fixed_v16.js | 如漫画 | rumanhua_fixed_v15 | v1.2.8 |
| sfacg_manhua.js | SF漫画 | sfacg_manhua | v1.0.0 |
| shonen_jump_plus.js | 少年ジャンプ＋ | shonen_jump_plus | v1.2.0 |
| tencent_comic_official.js | 腾讯动漫（正版） | qq_comic_official_v1 | v1.0.3 |
| tuku_cc.js | 图库漫画 | tuku_cc | v1.0.1 |
| wmanhua.js | W漫画 | wmanhua | v1.0.3 |
| webtoons_zh_hant.js | LINE WEBTOON | webtoons_zh_hant | v1.0.0 |
| youku.js | 优酷漫画 (修复版) | ykmh | v1.0.7 |
| zaimanhua.js | 再漫画 | zaimanhua | v1.0.2 |
| zerobyw33.js | zero搬运网 | zerobyw33 | v1.2.0 |
| mangabz.js | Mangabz | mangabz | v1.0.0 |
| cxc.js | CxC | cxc | v1.0.3 |
| sunday_webry.js | サンデーうぇぶり | sunday_webry | v1.0.0 |
| xkcd.js | xkcd 中文 | xkcd | v1.0.2 |
| bh3.js | 《崩坏3》IP站 | bh3 | v1.0.2 |
| manhuashe.js | 漫画社 | manhuashe | v1.0.2 |
| zazhimi.js | 杂志迷 | zazhimi | v1.0.2 |
| terrahistoricus.js | 泰拉记事社 | terrahistoricus | v1.0.1 |
| manhuawu.js | 漫画屋 | manhuawu | v1.0.1 |
| sixmh.js | 六漫画 | sixmh | v1.0.1 |
| mh1234.js | 漫画1234 | mh1234 | v1.0.0 |
| mh160.js | 漫画160 | mh160 | v1.0.0 |
| globalcomix.js | GlobalComix 中文 | globalcomix | v1.0.0 |
| namicomi.js | NamiComi 中文 | namicomi | v1.0.0 |
| toomics.js | Toomics 玩漫（繁中） | toomics | v1.0.0 |
| kuaikanmanhua.js | 快看漫画 | kuaikanmanhua | v1.0.0 |
| relamanhua.js | 熱辣漫畫 | relamanhua | v1.0.0 |
| comicfury.js | Comic Fury 中文 | comicfury | v1.0.0 |
| comicabc.js | 無限動漫 | comicabc | v1.0.0 |
| favcomic.js | 喜漫漫画 | favcomic | v1.0.0 |
| jisumanhua.js | 极速漫画 | jisumanhua | v1.0.0 |
| mikagogo.js | 米卡插画 | mikagogo | v1.0.0 |
| manben.js | 漫本 | manben | v1.0.1 |

CxC 支持漫画与在线文字小说；文件版小说提供官网入口。首次阅读小说会按需下载基础字库。详见[使用说明与更新记录](docs/CxC漫画小说源使用与更新记录.md)。

サンデーうぇぶり (Sunday Webry) 支持官方全量免费话数阅读与 GigaViewer baku 4x4 图像透明解密还原。详见[开发日志与规范](docs/サンデーうぇぶり(Sunday_Webry)_漫画源开发日志.md)。

## 创建一个新的漫画源

- 详见 [Venera 漫画源开发日志](docs/Venera漫画源开发日志.md)。

补充说明：

- 本仓库只存放 `.js` 源文件与 `index.json`，源文件与 `index.json` 需同级。
- 新增源：把 `.js` 文件放入仓库根目录，并在 `index.json` 中增加一条记录（文件名与 `fileName` 必须完全一致）。

```json
{
  "name": "源名称",
  "fileName": "your_source.js",
  "key": "your_key",
  "version": "1.0.0"
}
```

- 源格式与可用 API 见官方文档：[Venera 漫画源文档](https://github.com/venera-app/venera/blob/master/doc/comic_source.md) 与 [JavaScript API](https://github.com/venera-app/venera/blob/master/doc/js_api.md)。

## 说明与维护

- 文件名中的空格/括号已规范化为安全文件名（例如 `copy_manga(5).js` → `copy_manga.js`），`index.json` 已同步引用新文件名。
- 上传时把仓库内文件放在根目录即可：`index.json` 与全部 `.js` 同级。
- 发布新版本时，提高脚本和 `index.json` 中同一条目的 `version`，保留 `key`、文件名和脚本的 `url`。将脚本和索引一起提交到 `main`。

## 版本变更

| 日期 | 变更 |
| --- | --- |
| 2026-12-17 | 哔哩漫画 v1.3.1。修复部分章节打开后整章无图的问题，兼容更多原站图片排序规则写法。[更新日志](docs/哔哩漫画章节图片加载修复_2026-12-17.md) |
| 2026-12-12 | 哔哩漫画 v1.2.9。修复部分章节从第 6 页起图片错位的问题，按原站阅读页实际引用的脚本还原页序。[更新日志](docs/哔哩漫画章节图片顺序修复_2026-12-12.md) |
| 2026-12-02 | 哔哩漫画 v1.2.7。解决了漫画图片排序错乱的问题。[更新日志](docs/哔哩漫画图片排序修复_2026-12-02.md) |
| 2026-11-29 | 拷贝漫画 v1.7.2。发布用户提供的 v1.6.6 实现，更新地址切换至本仓库。更新步骤及回归范围见[发布记录](docs/拷贝漫画1.7.2发布记录_2026-11-29.md)。 |
| 2026-11-29 | 包子漫画 v1.2.2。修复《一人之下》等章节的默认图片线路连接失败，受影响的图片改用 `as.baozimh.com`。更新步骤和回归范围见[更新记录](docs/包子漫画图片线路修复_2026-11-29.md)。 |
| 2026-11-27 | 拷贝漫画 v1.6.13。默认访问入口改为 App 接口，基础 API 地址使用 `api.copy2000.online`，保留官网网页入口供手动切换。更新方式及回归范围见[发布记录](docs/拷贝漫画App默认入口_2026-11-27.md)。 |
| 2026-11-27 | 爱看漫 v3.0.1。发布用户修复版，适配新版首页卡片和详情目录，章节图片分页支持最多四个并发请求，接入本仓库更新直链。[更新与验证记录](docs/爱看漫改版适配_2026-11-27.md) |
| 2026-11-26 | 哔哩漫画 v1.2.3。搜索遇到原站图片验证码时，可在 Venera 内手动输入并继续搜索。修复原站结果分页，并接入本仓库更新地址。[更新与回归记录](docs/哔哩漫画搜索验证修复_2026-11-26.md) |
| 2026-11-26 | 包子漫画 v1.2.1。简体模式下，选择 `baozimhcn.com` 或 `bzmgcn.com` 时使用默认线路 `webmota.com`。新增原站网页验证入口，改进首页报错提示，并兼容缺少作者字段的详情页。[更新与回归记录](docs/包子漫画线路修复_2026-11-26.md) |
| 2026-11-22 | 拷贝漫画 v1.6.7。修复旧 App 接口 TLS 失败导致的公开漫画加载问题，默认使用官网桌面网页，并把脚本更新地址指向本仓库。真网回归覆盖首页、搜索、分类分页、排行和作品目录。《碧蓝之海》第三卷取得 196 页，封面与三张正文图片通过抽检。App 账号功能仍依赖 App 接口。 |
| 2026-11-19 | 飞翔漫画 v1.0.8。修复封面和正文显示「请到本网站阅读」提示图的问题，刷新旧图片缓存。真网回归验证了 115 张图片。详见[更新与验证记录](docs/飞翔漫画提示图修复_2026-11-19.md)。 |
| 2026-11-16 | 飞翔漫画 v1.0.7。修复最近更新封面，原封面缺失时使用同一作品的公开章节图作预览。包含图床 TLS 和部分图片 403 的修复，接入仓库更新直链。详见[更新与验证记录](docs/飞翔漫画封面与读图修复_2026-11-16.md)。 |
| 2026-11-12 | 新增 20 个由 Keiyoushi Mihon 扩展转换的 Venera 漫画源，源总数从 44 增至 64。接入本仓库索引和脚本更新地址。漫本使用 v1.0.1，包含《妖神记》和《再造空间》的正文修复。详见[发布记录与上游清单](docs/Mihon转Venera漫画源发布记录_2026-11-12.md)。 |
| 2026-11-04 | 栗子漫画 v1.2.4：修复旧 API 域名解析失效，更新至原应用配置下发的 HTTPS 入口；新增官方 TXT 域名恢复、候选校验、并发合并和失败退避。6组 QuickJS/SDK 检查通过；真网首页、842条目录及20/128张旧章清单通过，8张图片完整解码。保留原作者 Walter498 署名，源总数仍为44。详见[修复与回归记录](docs/栗子漫画域名恢复修复_2026-11-04.md)。 |
| 2026-11-01 | 更新包子漫画 v1.1.8 完整请求头，W漫画 v1.0.3 适配网站改版；收录基于 [Walter498/Walter](https://github.com/Walter498/Walter) 原源修复整理的栗子漫画 v1.2.3，原作者为 Walter498，并配置本仓库更新直链。索引共 44 个源。栗子旧 2.33.x 需手动导入一次；详见[更新记录](docs/包子_栗子_W漫画发布记录_2026-11-01.md)。 |
| 2026-10-22 | 发布包子漫画 v1.1.7（非镜像）、少年ジャンプ＋ v1.2.0、动漫啦 v1.0.5：补齐包子长章节分页与网页备用入口；修复 Jump+ 的 403 HTML 解析错误，改用官网公开内容；修复动漫啦首页空白及当前页面解析。同步三个源的索引和清单，源总数保持43。发布前回归复跑通过，兼容说明与验证范围见[更新记录](docs/包子漫画_少年JumpPlus_动漫啦更新记录_2026-10-22.md)。 |
| 2026-10-19 | 新增 サンデーうぇぶり（小学馆 Sunday Webry）v1.0.0，源总数由 42 更新为 43：支持今日更新/人气排行/话题作品探索、月曜日至日曜日及短篇(1000+)/夜サンデー分类、全站检索、基于 Atom Feed 的完整升序目录提取；实现 GigaViewer baku 4x4 逆置换网格图像透明解密，像素级对齐验证通过。详见 [开发日志](docs/サンデーうぇぶり(Sunday_Webry)_漫画源开发日志.md)。 |
| 2026-10-18 | 按用户指定，将 CxC 当前版本由0.2.2统一为1.0.3，同步脚本 version 字段、索引、源清单和安装说明；功能及源标识保持一致，源总数仍为42。此前两项修复和验证范围继续适用。 |
| 2026-10-18 | 新增 CxC v0.2.2（漫画与小说测试版），总数由41更新为42：动态列表、搜索与完整目录，在线小说源内分页阅读；修复零宽字符 U+200B 造成正文失败及文件版小说造成整个人气列表失败。报错两章繁简体首尾页、QuickJS、原有目录与12项会话模拟回归通过；Venera 实机待验收，EPUB 等文件版仍从官网获取。见[说明与更新记录](docs/CxC漫画小说源使用与更新记录.md)。 |
| 2026-10-15 | 发布漫画人 v1.0.1 与优酷漫画 v1.0.7：修复倒序目录导致“下一章”跳上一话，分别通过20项专项检查及6部、7部作品回归。详见 [漫画人记录](docs/漫画人下一章顺序修复_2026-10-14.md)、[优酷漫画记录](docs/优酷漫画下一章顺序测试与修复_2026-10-14.md)。同时将拷贝漫画索引及源清单误标的1.6.7修正为1.6.6，与仓库现有脚本一致；拷贝漫画功能代码未改，源总数保持41。 |
| 2026-10-13 | 新增 Mangabz v1.0.0，源总数由40更新为41：每次加载动态读取首页、更新/分类/搜索、完整目录及正文；全量读取隐藏章节，使用当次阅读签名与真实图片接口。16项异常/新鲜度回归及13个分类入口通过；海贼王977条目录一致，18张正文及2张封面全部下载解码。见 [开发与回归记录](docs/Mangabz漫画源开发与回归_2026-10-13.md)。手机界面待验证。 |
| 2026-10-13 | 飞翔漫画 v1.0.3：目录合并全部分页，修复只显示前50条；首页文字更新条目匹配真实作品封面，补图限制4个并发并缓存成功封面，失效图显示“暂无封面”。13项封面专项及11项目录回归通过；实站20条封面为19张真实图和1张404占位图，全部解码通过。详见 [封面修复记录](docs/飞翔漫画文字列表封面修复_2026-10-13.md) 与 [目录分页修复记录](docs/飞翔漫画目录分页修复_2026-10-13.md)。 |
| 2026-09 | 仓库建立，收录 36 个漫画源；新增免责声明、使用方法、漫画源来源说明与开发日志 |
| 2026-09 | zero搬运网 `zerobyw33.js` 更新到 v1.2.0：新增账号登录（账号密码登录 + 注册入口）、修复章节列表不完整、补充需登录/VIP 章节提示 |
| 2026-09 | 新增 NoyManga（`noymanga.js` v1.1.3），源总数更新为 37 |
| 2026-09 | 新增 LINE WEBTOON 繁中站（`webtoons_zh_hant.js` v1.0.0），源总数更新为 38；专项日志见 `webtoons_zh_hant_development_log.md` |
| 2026-09 | 新增 嬉皮漫畫（`hipmh.js` v1.0.1），源总数更新为 39；专项日志见 `hipmh_development_log.md` |
| 2026-09 | 新增 51漫画（`manga51.js` v1.2.0，基于上游 v1.1.0 优化），源总数更新为 40；专项日志见 `manga51_development_log.md` |
| 2026-09 | 修复 动漫屋 `dm5.js` v7.0.1（封面显示异常、详情页标题/封面/作者/标签解析失效、章节列表串到其它漫画）与 嗶哩漫畫 `bilimanga.js` v1.1.1（搜索走站点真实的 guard + POST 协议） |
| 2026-09 | 动漫屋升级 v7.0.2：重建分类参数（旧版 tag-rexue/hktw 等实测 404），新增状态维度与排序/付费筛选；嗶哩漫畫升级 v1.1.2：修复含全角符号的完整书名搜不到（改为优先用中文片段检索），并补上站点限流的等待重试 |
| 2026-09 | 嗶哩漫畫升级 v1.1.3：修复「搜具体书名搜不到」的主因——站点在搜索结果唯一时会 302 跳转到详情页，源现在会从详情页还原这一条 |
| 2026-10 | 嗶哩漫畫升级 v1.1.4：图片加载改用章节页 Referer 并补上 `onLoadFailed` 重试（站点图片 CDN 强制校验 Referer，且 Venera 在源未提供重试回调时不会自动重试，会把拦截页写进图片缓存导致一直报 Could not decompress image） |

## 关于本项目

- 本项目由 DeepSeek V4 Flash / V4 Pro 开发，或许有不足之处，如发现问题欢迎反馈。
