/* 归档页：年份按需渲染 + 文章日历热力图（数据来自 #archive-data，避免内联脚本） */
(function () {
  "use strict";

  var dataEl = document.getElementById("archive-data");
  var archivePosts = [];
  if (dataEl) {
    try {
      var parsed = JSON.parse(dataEl.textContent || "[]");
      if (Array.isArray(parsed)) archivePosts = parsed;
    } catch (err) {
      archivePosts = [];
    }
  }

  function initArchiveEntries() {
    var detailsList = document.querySelectorAll("details.archive-year");
    if (!detailsList.length || !archivePosts.length) return;

    var byYear = Object.create(null);
    archivePosts.forEach(function (post) {
      if (!byYear[post.year]) byYear[post.year] = [];
      byYear[post.year].push(post);
    });

    function metaNode(post) {
      var meta = document.createElement("div");
      meta.className = "archive-meta";

      function add(text, title) {
        if (!text) return;
        if (meta.childNodes.length) {
          meta.appendChild(document.createTextNode("\u00a0·\u00a0"));
        }
        var span = document.createElement("span");
        if (title) span.title = title;
        span.textContent = text;
        meta.appendChild(span);
      }

      add(post.dateDisplay, post.dateTitle);
      add(post.readingTime);
      add(post.words);
      return meta;
    }

    function entryNode(post) {
      var entry = document.createElement("div");
      entry.className = "archive-entry";

      var title = document.createElement("h3");
      title.className = "archive-entry-title entry-hint-parent";
      title.textContent = post.title || "";
      entry.appendChild(title);

      entry.appendChild(metaNode(post));

      if (post.tags && post.tags.length) {
        var tags = document.createElement("div");
        tags.className = "archive-tags";
        post.tags.forEach(function (tag) {
          var a = document.createElement("a");
          a.className = "archive-tag";
          a.href = tag.url;
          a.textContent = tag.name;
          tags.appendChild(a);
        });
        if (post.more > 0) {
          var more = document.createElement("span");
          more.className = "archive-tag-more";
          more.textContent = "+" + post.more;
          tags.appendChild(more);
        }
        entry.appendChild(tags);
      }

      var link = document.createElement("a");
      link.className = "entry-link";
      link.setAttribute("aria-label", "阅读：" + (post.title || ""));
      link.href = post.link;
      entry.appendChild(link);
      return entry;
    }

    function renderYear(details) {
      if (details.dataset.rendered === "true") return;
      if (details.querySelector(".archive-month")) {
        details.dataset.rendered = "true";
        return;
      }
      var year = details.dataset.year || details.id.replace(/^y/, "");
      var posts = byYear[year];
      if (!posts || !posts.length) {
        details.dataset.rendered = "true";
        return;
      }

      var groups = [];
      var current = null;
      posts.forEach(function (post) {
        if (!current || current.month !== post.month) {
          current = { month: post.month, items: [] };
          groups.push(current);
        }
        current.items.push(post);
      });

      var body = details.querySelector(".archive-year-body");
      if (!body) {
        body = document.createElement("div");
        body.className = "archive-year-body";
        body.setAttribute("data-archive-year", year);
        details.appendChild(body);
      }

      var fragment = document.createDocumentFragment();
      groups.forEach(function (group) {
        var month = document.createElement("div");
        month.className = "archive-month";

        var header = document.createElement("h2");
        header.className = "archive-month-header";
        header.appendChild(document.createTextNode(group.month));
        var count = document.createElement("sup");
        count.className = "archive-count";
        count.textContent = String(group.items.length);
        header.appendChild(count);
        month.appendChild(header);

        var postsEl = document.createElement("div");
        postsEl.className = "archive-posts";
        group.items.forEach(function (post) {
          postsEl.appendChild(entryNode(post));
        });
        month.appendChild(postsEl);
        fragment.appendChild(month);
      });

      body.replaceChildren(fragment);
      details.dataset.rendered = "true";
    }

    detailsList.forEach(function (details) {
      if (details.open) renderYear(details);
      details.addEventListener("toggle", function () {
        if (details.open) renderYear(details);
      });
    });

    function openTarget(hash) {
      if (!hash || hash.charAt(0) !== "#") return null;
      var el = document.getElementById(hash.slice(1));
      if (el && el.tagName === "DETAILS") {
        el.open = true;
        renderYear(el);
        return el;
      }
      return null;
    }

    document.querySelectorAll(".archive-years a").forEach(function (a) {
      a.addEventListener("click", function () {
        openTarget(a.getAttribute("href"));
      });
    });
    window.addEventListener("hashchange", function () {
      openTarget(location.hash);
    });

    if (location.hash) {
      var target = openTarget(location.hash);
      if (target && target.scrollIntoView) {
        setTimeout(function () { target.scrollIntoView(); }, 0);
      }
    }
  }

  function initHeatmap() {
    var root = document.querySelector(".heatmap-container");
    var chartEl = document.getElementById("heatmap");
    var sel = document.getElementById("yearSelector");
    if (!root || !chartEl || !sel || !archivePosts.length) return;

    var myChart;
    var booted = false;
    var requested = false;
    var lang = root.dataset.lang || "zh";
    var thousandWordsText = root.dataset.thousandWords || "k words";

    var postsByDate = new Map();
    var yearsSet = new Set();
    archivePosts.forEach(function (post) {
      yearsSet.add(post.year);
      var day = postsByDate.get(post.date);
      if (!day) {
        day = { posts: [], totalWordCount: 0 };
        postsByDate.set(post.date, day);
      }
      day.posts.push({ title: post.title, link: post.link, wordCount: post.wordCount });
      day.totalWordCount += post.wordCount;
    });
    var years = Array.from(yearsSet).sort().reverse();
    var latestYear = years.length ? years[0] : String(new Date().getFullYear());

    function bootOnce() {
      if (booted) return;
      booted = true;
      try {
        boot();
      } catch (err) {
        root.style.display = "none";
      }
    }

    function loadECharts() {
      if (requested) return;
      requested = true;
      if (window.echarts) { bootOnce(); return; }
      var s = document.createElement("script");
      s.src = "/vendor/echarts/echarts.min.js";
      s.integrity = "sha384-pPi0zxBAoDu6+JXW/C68UZLvBUUtU+7zonhif43rqj7pxsGyqyqzcian2Rj37Rss";
      s.crossOrigin = "anonymous";
      s.async = true;
      s.onload = function () {
        if (window.echarts) { bootOnce(); }
        else { requested = false; root.style.display = "none"; }
      };
      s.onerror = function () { requested = false; root.style.display = "none"; };
      document.head.appendChild(s);
    }

    function schedule() {
      if (requested || booted) return;
      if (window.requestIdleCallback) {
        window.requestIdleCallback(loadECharts, { timeout: 1500 });
      } else {
        setTimeout(loadECharts, 0);
      }
    }

    function start() {
      if (document.readyState === "complete") { schedule(); }
      else { window.addEventListener("load", schedule, { once: true }); }
    }

    function getCurrentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function cssVar(name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    function themeColors() {
      var suffix = getCurrentTheme() === "dark" ? "dark" : "light";
      return [
        cssVar("--heatmap-colors-" + suffix + "-0"),
        cssVar("--heatmap-colors-" + suffix + "-1"),
        cssVar("--heatmap-colors-" + suffix + "-2"),
        cssVar("--heatmap-colors-" + suffix + "-3")
      ];
    }

    function bgColor() {
      return cssVar(getCurrentTheme() === "dark" ? "--heatmap-bg-dark" : "--heatmap-bg-light");
    }

    function tooltipBg() {
      return cssVar(getCurrentTheme() === "dark" ? "--tooltip-bg-dark" : "--tooltip-bg-light");
    }

    function tooltipText() {
      return cssVar(getCurrentTheme() === "dark" ? "--tooltip-textstyle-dark" : "--tooltip-textstyle-light");
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (ch) {
        return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
      });
    }

    function heatmapData(year) {
      var out = [];
      postsByDate.forEach(function (data, date) {
        if (date.indexOf(year) === 0) out.push([date, data.totalWordCount]);
      });
      return out;
    }

    function initChart() {
      if (myChart) myChart.dispose();
      myChart = echarts.init(chartEl, getCurrentTheme() === "dark" ? "dark" : "light");
      option.visualMap.inRange.color = themeColors();
      option.calendar.itemStyle.color = bgColor();
      option.calendar.itemStyle.borderColor = getCurrentTheme() === "dark" ? "#3a3a40" : "#ececea";
      option.tooltip.backgroundColor = tooltipBg();
      option.tooltip.textStyle.color = tooltipText();
      myChart.setOption(option);
    }

    var option;

    function boot() {
      option = {
        backgroundColor: "transparent",
        title: { show: false },
        visualMap: {
          show: false, min: 0, max: 10000, type: "piecewise",
          inRange: { color: themeColors() }
        },
        calendar: {
          top: 20, left: 36, right: 36, bottom: 10,
          cellSize: ["auto", "auto"],
          range: latestYear,
          itemStyle: {
            color: bgColor(),
            borderWidth: 1,
            borderColor: getCurrentTheme() === "dark" ? "#3a3a40" : "#ececea"
          },
          yearLabel: { show: false },
          dayLabel: { firstDay: 1, nameMap: lang },
          monthLabel: { nameMap: lang },
          splitLine: { show: false }
        },
        tooltip: {
          hideDelay: 1000,
          enterable: true,
          textStyle: { color: tooltipText() },
          backgroundColor: tooltipBg(),
          formatter: function (params) {
            var date = params.data[0];
            var posts = postsByDate.get(date).posts;
            var html = escapeHtml(date);
            posts.forEach(function (p) {
              var k = (p.wordCount / 1000).toFixed(1);
              html += '<br><a href="' + escapeHtml(p.link) + '" target="_blank" rel="noopener">' +
                escapeHtml(p.title) + " | " + k + escapeHtml(thousandWordsText) + "</a>";
            });
            return html;
          }
        },
        series: {
          type: "heatmap",
          coordinateSystem: "calendar",
          calendarIndex: 0,
          data: heatmapData(latestYear)
        }
      };

      years.forEach(function (y) {
        var o = document.createElement("option");
        o.value = y; o.text = y;
        sel.appendChild(o);
      });
      sel.addEventListener("change", function () {
        option.calendar.range = this.value;
        option.series.data = heatmapData(this.value);
        myChart.setOption(option);
      });

      initChart();

      new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          if (m.type === "attributes" && m.attributeName === "data-theme") initChart();
        });
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      window.addEventListener("resize", function () { if (myChart) myChart.resize(); });
    }

    /* 热力图在 <=1024px 已被 CSS 隐藏：小屏完全不下载 ECharts */
    var mq = window.matchMedia("(min-width: 1025px)");
    if (mq.matches) {
      start();
    } else if (mq.addEventListener) {
      mq.addEventListener("change", function (e) { if (e.matches) { start(); } }, { once: true });
    }
  }

  function init() {
    initArchiveEntries();
    initHeatmap();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
