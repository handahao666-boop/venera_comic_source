// 1.2.2：修复 s1/s2 图片线路跳转后加载失败的问题。
// 《一人之下》6 章回放及简繁真网读图通过，核对了图片顺序和 CDN 设置。
// 本次未在 Venera 客户端界面重新导入测试。
const baoziStandardReadPages = async function baoziStandardReadPages(startUrl, expected, loadPage, formatImage, initialBody) {
  const seenPages = new Set(), seenImages = new Set(), images = [];
  let current = startUrl, body = initialBody, page = 1, total = null, identity = null;
  const resolve = (value, base) => {
    const text = String(value || '').trim();
    if (/^https:\/\//i.test(text)) return text;
    if (text.startsWith('//')) return 'https:' + text;
    const origin = String(base).match(/^https:\/\/[^/]+/i)?.[0];
    if (!origin || !text || /^(?:[a-z]+:|#)/i.test(text)) throw new Error('包子：分页链接格式异常。');
    return text.startsWith('/') ? origin + text : String(base).replace(/[^/]*$/, '') + text;
  };
  const ref = url => {
    const m = String(url).match(/^https:\/\/([^/?#]+)\/(?:baozimhapp\/)?comic\/chapter\/([^/?#]+)\/(\d+)_(\d+)(?:_(\d+))?\.html(?:[?#].*)?$/i);
    if (!m) return null;
    const host = m[1].toLowerCase();
    if (!/(?:^|\.)(?:baozimh\.com|baozimhcn\.com|bzmgcn\.com|webmota\.com|kukuc\.co|twmanga\.com|dinnerku\.com|dzmanga\.com|cnbzmg\.com|twbzmg\.com)$/.test(host)) throw new Error('包子：分页跳到了未知阅读域名。');
    return { comic: m[2], section: Number(m[3]), chapter: Number(m[4]), page: Number(m[5] || 1) };
  };
  while (true) {
    if (page > 200 || seenPages.has(current)) throw new Error('包子：章节分页异常或循环，未返回不完整章节。');
    seenPages.add(current);
    if (body === undefined) body = await loadPage(current);
    if (typeof body !== 'string' || !/<\/html\s*>/i.test(body) || /<title[^>]*>\s*(?:Just a moment|Attention Required)/i.test(body)) throw new Error('包子：阅读页为空、验证页或传输不完整，请重试。');
    const doc = new HtmlDocument(body);
    let next = null, added = 0;
    try {
      const canonical = doc.querySelector('link[rel="canonical"]')?.attributes?.href;
      const base = canonical ? resolve(canonical, current) : current;
      const currentRef = ref(base) || ref(current);
      if (currentRef) {
        if (currentRef.section !== expected.section || currentRef.chapter !== expected.chapter || currentRef.page !== page) throw new Error('包子：阅读页不是所选章节或页码。');
        if (!identity) identity = currentRef.comic;
        if (identity !== currentRef.comic) throw new Error('包子：章节分页跨作品。');
      }
      const counter = String(doc.querySelector('title')?.text || '').match(/[（(](\d+)\s*\/\s*(\d+)[)）]/);
      if (counter) {
        const count = Number(counter[2]);
        if (Number(counter[1]) !== page || count < page || count > 200 || (total !== null && total !== count)) throw new Error('包子：分页总数正在变化或格式异常，请重开章节。');
        total = count;
      }
      for (const node of doc.querySelectorAll('.comic-contain .comic-contain__item')) {
        let url = String(node.attributes['data-src'] || node.attributes.src || '').trim();
        if (url.startsWith('//')) url = 'https:' + url;
        if (!/^https:\/\/[^\s]+$/i.test(url)) throw new Error('包子：正文图片地址缺失或无效。');
        if (seenImages.has(url)) continue;
        seenImages.add(url); images.push(formatImage(url)); added++;
      }
      if (!added) throw new Error('包子：正文分页为空或重复，未返回不完整章节。');
      for (const a of doc.querySelectorAll('a[href]')) {
        if (!/^(?:点击进入|點擊進入)?(?:下一页|下一頁|下页|下頁)$/.test(a.text.trim())) continue;
        const candidate = resolve(a.attributes.href, base), r = ref(candidate);
        if (!r || r.section !== expected.section || r.chapter !== expected.chapter || r.page !== page + 1 || (identity && r.comic !== identity)) throw new Error('包子：下一页链接跨章节、跨作品或页码不连续。');
        if (next && candidate !== next) throw new Error('包子：出现冲突的下一页链接。');
        if (!identity) identity = r.comic;
        next = candidate;
      }
      if (total !== null && (page < total) !== !!next) throw new Error('包子：章节分页未完整返回，请刷新重试。');
    } finally { doc.dispose(); }
    if (!next) return { images };
    current = next; page++; body = undefined;
  }
};

class Baozi extends ComicSource {
  // 此漫画源的名称
  name = "包子漫画";

  // 唯一标识符
  key = "baozi";

  version = "1.2.2";

  // 阅读入口与图片使用完整 UA；简写 Mozilla/5.0 会使 App 阅读入口返回验证页。
  userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36";

  minAppVersion = "1.0.0";

  // 更新链接
  url = "https://raw.githubusercontent.com/handahao666-boop/venera_comic_source/main/baozi.js";

  settings = {
    language: {
      title: "简繁切换",
      type: "select",
      options: [
        { value: "cn", text: "简体" },
        { value: "tw", text: "繁體" },
      ],
      default: "cn",
    },
    domains: {
      title: "主域名",
      type: "select",
      options: [
        { value: "webmota.com", text: "webmota.com（默认）" },
        { value: "baozimhcn.com", text: "baozimhcn.com（繁体线路，简体使用默认）" },
        { value: "kukuc.co" },
        { value: "twmanga.com" },
        { value: "dinnerku.com" },
        { value: "bzmgcn.com", text: "bzmgcn.com（繁体线路，简体使用默认）" },
      ],
      default: "webmota.com",
    },
    cdn_domains: {
      title: "图片资源站域名",
      type: "select",
      options: [
        { value: "as-rsa1-usla.baozicdn.com" },
        { value: "ascn-a3.bzcdn.net" },
        { value: "asgb-a3.bzcdn.net" },
        { value: "as.baozimh.com" },
        { value: "s1.baozicdn.com" },
        { value: "", text: "默认" },
      ],
      default: "",
    },
    image_quality: {
      title: "图片质量",
      type: "select",
      options: [
        {
          value: "/w640",
          text: "640p"
        },
        {
          value: "",
          text: "原图"
        }
      ],
      default: "/w640",
    },
    open_site: {
      title: "原站网页验证",
      type: "callback",
      buttonText: "在浏览器打开",
      callback: () => UI.launchUrl("https://www.baozimh.com/"),
    },
  };

  // 动态生成完整域名
  get lang() {
    return this.loadSetting("language") || this.settings.language.default;
  }
  get domain() {
    const fallback = this.settings.domains.default;
    const selected = this.loadSetting("domains") || fallback;
    // 这两条简体线路会跳转到需要浏览器验证的原站。
    if (this.lang === "cn" && (selected === "baozimhcn.com" || selected === "bzmgcn.com")) {
      return fallback;
    }
    return selected;
  }
  get baseUrl() {
    return `https://${this.lang}.${this.domain}`;
  }

  /// 账号
  /// 设置为null禁用账号功能
  account = {
    /// 登录
    /// 返回任意值表示登录成功
    login: async (account, pwd) => {
      const origin = this.baseUrl;
      const domain = this.domain;
      let res = await Network.post(
        `${origin}/api/bui/signin`,
        {
          "content-type":
            "multipart/form-data; boundary=----WebKitFormBoundaryFUNUxpOwyUaDop8s",
        },
        '------WebKitFormBoundaryFUNUxpOwyUaDop8s\r\nContent-Disposition: form-data; name="username"\r\n\r\n' +
        account +
        '\r\n------WebKitFormBoundaryFUNUxpOwyUaDop8s\r\nContent-Disposition: form-data; name="password"\r\n\r\n' +
        pwd +
        "\r\n------WebKitFormBoundaryFUNUxpOwyUaDop8s--\r\n"
      );
      if (res.status !== 200) {
        throw "Invalid status code: " + res.status;
      }
      let json = JSON.parse(res.body);
      let token = json.data;
      Network.setCookies(origin, [
        new Cookie({
          name: "TSID",
          value: token,
          domain: domain,
        }),
      ]);
      return "ok";
    },

    // 退出登录时将会调用此函数
    logout: () => Network.deleteCookies(this.baseUrl),

    get registerWebsite() {
      return `${this.baseUrl}/user/signup`;
    },
  };

  /// 解析漫画列表
  parseComic(e) {
    let url = e.querySelector("a").attributes["href"];
    let id = url.split("/").pop();
    let title = e.querySelector("h3").text.trim();
    let cover = e.querySelector("a > amp-img").attributes["src"];
    let tags = e.querySelectorAll("div.tabs > span").map((e) => e.text.trim());
    let description = e.querySelector("small").text.trim();
    return {
      id: id,
      title: title,
      cover: cover,
      tags: tags,
      description: description,
    };
  }

  parseJsonComic(e) {
    return {
      id: e.comic_id,
      title: e.name,
      subTitle: e.author,
      cover: `https://static-tw.baozimh.com/cover/${e.topic_img}?w=285&h=375&q=100`,
      tags: e.type_names,
    };
  }

  /// 探索页面
  /// 一个漫画源可以有多个探索页面
  explore = [
    {
      /// 标题
      /// 标题同时用作标识符, 不能重复
      title: "包子漫画",

      /// singlePageWithMultiPart 或者 multiPageComicList
      type: "singlePageWithMultiPart",

      load: async () => {
        const origin = this.baseUrl;
        const res = await Network.get(origin + "/");
        if (res.status === 403) {
          throw new Error(`包子漫画：${origin} 拒绝访问（HTTP 403），请检查源设置中的主域名。`);
        }
        if (res.status !== 200) {
          throw new Error(`包子漫画：首页请求失败（HTTP ${res.status}）。`);
        }
        const document = new HtmlDocument(res.body);
        try {
          const result = {};
          for (const part of document.querySelectorAll(".index-recommend-items")) {
            const title = part.querySelector(".catalog-title")?.text.trim();
            if (!title) continue;
            const comics = part.querySelectorAll("div.comics-card").map((card) => this.parseComic(card));
            if (comics.length > 0) result[title] = comics;
          }
          if (!Object.keys(result).length) throw new Error("包子漫画：首页未返回可识别的漫画列表，请确认当前主域名能打开首页。");
          return result;
        } finally {
          document.dispose();
        }
      },
    },
  ];

  /// 分类页面
  /// 一个漫画源只能有一个分类页面, 也可以没有, 设置为null禁用分类页面
  category = {
    /// 标题, 同时为标识符, 不能与其他漫画源的分类页面重复
    title: "包子漫画",
    parts: [
      {
        name: "类型",

        // fixed 或者 random
        // random用于分类数量相当多时, 随机显示其中一部分
        type: "fixed",

        // 如果类型为random, 需要提供此字段, 表示同时显示的数量
        // randomNumber: 5,

        categories: [
          "全部",
          "恋爱",
          "纯爱",
          "古风",
          "异能",
          "悬疑",
          "剧情",
          "科幻",
          "奇幻",
          "玄幻",
          "穿越",
          "冒险",
          "推理",
          "武侠",
          "格斗",
          "战争",
          "热血",
          "搞笑",
          "大女主",
          "都市",
          "总裁",
          "后宫",
          "日常",
          "韩漫",
          "少年",
          "其它",
        ],

        // category或者search
        // 如果为category, 点击后将进入分类漫画页面, 使用下方的`categoryComics`加载漫画
        // 如果为search, 将进入搜索页面
        itemType: "category",

        // 若提供, 数量需要和`categories`一致, `categoryComics.load`方法将会收到此参数
        categoryParams: [
          "all",
          "lianai",
          "chunai",
          "gufeng",
          "yineng",
          "xuanyi",
          "juqing",
          "kehuan",
          "qihuan",
          "xuanhuan",
          "chuanyue",
          "mouxian",
          "tuili",
          "wuxia",
          "gedou",
          "zhanzheng",
          "rexie",
          "gaoxiao",
          "danuzhu",
          "dushi",
          "zongcai",
          "hougong",
          "richang",
          "hanman",
          "shaonian",
          "qita",
        ],
      },
    ],
    enableRankingPage: false,
  };

  /// 分类漫画页面, 即点击分类标签后进入的页面
  categoryComics = {
    load: async (category, param, options, page) => {
      let res = await Network.get(
        `${this.baseUrl}/api/bzmhq/amp_comic_list?type=${param}&region=${options[0]}&state=${options[1]}&filter=%2a&page=${page}&limit=36&language=${this.lang}&__amp_source_origin=${this.baseUrl}`
      );
      if (res.status !== 200) {
        throw "Invalid status code: " + res.status;
      }
      let maxPage = null;
      let json = JSON.parse(res.body);
      if (!json.next) {
        maxPage = page;
      }
      return {
        comics: json.items.map((e) => this.parseJsonComic(e)),
        maxPage: maxPage,
      };
    },
    // 提供选项
    optionList: [
      {
        options: ["all-全部", "cn-国漫", "jp-日本", "kr-韩国", "en-欧美"],
      },
      {
        options: ["all-全部", "serial-连载中", "pub-已完结"],
      },
    ],
  };

  /// 搜索
  search = {
    load: async (keyword, options, page) => {
      let res = await Network.get(`${this.baseUrl}/search?q=${keyword}`);
      if (res.status !== 200) {
        throw "Invalid status code: " + res.status;
      }
      let document = new HtmlDocument(res.body);
      let comics = document
        .querySelectorAll("div.comics-card")
        .map((e) => this.parseComic(e));
      return {
        comics: comics,
        maxPage: 1,
      };
    },

    // 提供选项
    optionList: [],
  };

  /// 收藏
  favorites = {
    /// 是否为多收藏夹
    multiFolder: false,
    /// 添加或者删除收藏
    addOrDelFavorite: async (comicId, folderId, isAdding) => {
      if (!isAdding) {
        let res = await Network.post(
          `${this.baseUrl}/user/operation_v2?op=del_bookmark&comic_id=${comicId}`
        );
        if (!res.status || res.status >= 400) {
          throw "Invalid status code: " + res.status;
        }
        return "ok";
      } else {
        let res = await Network.post(
          `${this.baseUrl}/user/operation_v2?op=set_bookmark&comic_id=${comicId}&chapter_slot=0`
        );
        if (!res.status || res.status >= 400) {
          throw "Invalid status code: " + res.status;
        }
        return "ok";
      }
    },
    // 加载收藏夹, 仅当multiFolder为true时有效
    // 当comicId不为null时, 需要同时返回包含该漫画的收藏夹
    loadFolders: null,
    /// 加载漫画
    loadComics: async (page, folder) => {
      let res = await Network.get(`${this.baseUrl}/user/my_bookshelf`);
      if (res.status !== 200) {
        throw "Invalid status code: " + res.status;
      }
      let document = new HtmlDocument(res.body);
      function parseComic(e) {
        let title = e.querySelector("h4 > a").text.trim();
        let url = e.querySelector("h4 > a").attributes["href"];
        let id = url.split("/").pop();
        let author = e
          .querySelector("div.info > ul")
          .children[1].text.split("：")[1]
          .trim();
        let description = e
          .querySelector("div.info > ul")
          .children[4].children[0].text.trim();

        return {
          id: id,
          title: title,
          subTitle: author,
          description: description,
          cover: e.querySelector("amp-img").attributes["src"],
        };
      }
      let comics = document
        .querySelectorAll("div.bookshelf-items")
        .map((e) => parseComic(e));
      return {
        comics: comics,
        maxPage: 1,
      };
    },
  };

  /// 单个漫画相关
  comic = {
    // 加载漫画信息
    loadInfo: async (id) => {
      let res = await Network.get(`${this.baseUrl}/comic/${id}`);
      if (res.status !== 200) {
        throw "Invalid status code: " + res.status;
      }
      let document = new HtmlDocument(res.body);

      let title = document.querySelector("h1.comics-detail__title").text.trim();
      let cover = document.querySelector("div.l-content > div > div > amp-img")
        .attributes["src"];
      let author = document
        .querySelector(".comics-detail__author")
        ?.text.trim();
      let tags = document
        .querySelectorAll("div.tag-list > span")
        .map((e) => e.text.trim());
      tags = [...tags.filter((e) => e !== "")];
      let updateTime = document
        .querySelector("div.supporting-text > div > span > em")
        ?.text.trim()
        .replace("(", "")
        .replace(")", "");
      if (!updateTime) {
        const getLastChapterText = () => {
          // 合并所有章节容器（处理可能存在多个列表的情况）
          const containers = [
            ...document.querySelectorAll(
              "#chapter-items, #chapters_other_list"
            ),
          ];
          let allChapters = [];
          containers.forEach((container) => {
            const chapters = container.querySelectorAll(".comics-chapters > a");
            allChapters.push(...Array.from(chapters));
          });
          const lastChapter = allChapters[allChapters.length - 1];
          return (
            lastChapter?.querySelector("div > span")?.text.trim() ||
            "暂无更新信息"
          );
        };
        updateTime = getLastChapterText();
      }
      let description = document
        .querySelector("p.comics-detail__desc")
        .text.trim();
      let chapters = new Map();
      let i = 0;
      for (let c of document.querySelectorAll(
        "div#chapter-items > div.comics-chapters > a > div > span"
      )) {
        chapters.set(i.toString(), c.text.trim());
        i++;
      }
      for (let c of document.querySelectorAll(
        "div#chapters_other_list > div.comics-chapters > a > div > span"
      )) {
        chapters.set(i.toString(), c.text.trim());
        i++;
      }
      if (i === 0) {
        // 将倒序的最新章节反转
        const spans = Array.from(
          document.querySelectorAll("div.comics-chapters > a > div > span")
        ).reverse();
        for (let c of spans) {
          chapters.set(i.toString(), c.text.trim());
          i++;
        }
      }
      let recommend = [];
      for (let c of document.querySelectorAll("div.recommend--item")) {
        if (c.querySelectorAll("div.tag-comic").length > 0) {
          let title = c.querySelector("span").text.trim();
          let cover = c.querySelector("amp-img").attributes["src"];
          let url = c.querySelector("a").attributes["href"];
          let id = url.split("/").pop();
          recommend.push({
            id: id,
            title: title,
            cover: cover,
          });
        }
      }
      // updateTime 将 Y年 M月 D日 转化为 Y-M-D
      let updateDate = updateTime
        .replace(/年/g, "-")
        .replace(/月/g, "-")
        .replace(/日/g, "");

      return new ComicDetails({
        title: title,
        cover: cover,
        description: description,
        tags: {
          作者: author ? [author] : [],
          标签: tags,
        },
        chapters: chapters,
        recommend: recommend,
        updateTime: updateDate,
      });
    },
    loadEp: async (comicId, epId) => {
      const match = String(epId).match(/^(?:(\d+)[_:/-])?(\d+)$/);
      if (!match || !/^[a-z0-9_-]+$/i.test(String(comicId))) throw new Error("包子：章节标识无效，请刷新目录。");
      const section = Number(match[1] || 0), chapter = Number(match[2]);
      const app = "https://appcn.baozimh.com/baozimhapp/comic/chapter/" + comicId + "/" + section + "_" + chapter + ".html";
      const load = async url => {
        const r = await Network.get(url, { "User-Agent": this.userAgent, Referer: this.baseUrl + "/", "cache-time": "no" });
        if (r.status !== 200) throw new Error("包子：阅读页请求失败（HTTP " + r.status + "）。");
        return String(r.body || "");
      };
      let first, start = app;
      try { first = await load(app); }
      catch (_) {
        let failure;
        for (const host of [...new Set([this.baseUrl, "https://" + this.lang + ".webmota.com"])]) {
          start = host + "/user/page_direct?comic_id=" + encodeURIComponent(comicId) + "&section_slot=" + section + "&chapter_slot=" + chapter;
          try { first = await load(start); break; } catch (error) { failure = error; }
        }
        if (first === undefined) throw failure || new Error("包子：没有可用阅读入口。");
      }
      return baoziStandardReadPages(start, { section, chapter }, load, url => {
        const parts = url.match(/^(https:\/\/)([^/]+)(\/.*)$/i);
        if (!parts) throw new Error("包子：图片地址异常。");
        // Signed or parameterized URLs must be sent as supplied by the reader.
        if (/[?#]/.test(url)) return url;
        const path = parts[3].replace(/^\/w\d+(?=\/)/, "");
        const rotatingCdn = /^s[12]\.(?:baozicdn\.com|bzcdn\.net)$/i.test(parts[2]);
        // These aliases can redirect to an unreachable node. Use the site's
        // existing direct image CDN for their unsigned comic image paths.
        const defaultDomain = rotatingCdn && path.startsWith("/scomic/") ? "as.baozimh.com" : parts[2];
        const domain = this.loadSetting("cdn_domains") || defaultDomain;
        const setting = this.loadSetting("image_quality");
        const quality = setting == null ? this.settings.image_quality.default : setting;
        return parts[1] + domain + quality + path;
      }, first);
    },
    onImageLoad: url => ({ url, headers: { "User-Agent": this.userAgent, Referer: this.baseUrl + "/", Accept: "image/avif,image/webp,image/*,*/*;q=0.8" } }),
  };
}
