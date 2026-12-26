/* 全站公共交互：主题切换、菜单/锚点、返回顶部、代码复制、评论懒加载、TOC、导航菜单 */
(function () {
  "use strict";

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function safeStorageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* ignore */ }
  }

  function initThemeToggle() {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var html = document.documentElement;
      var next = html.dataset.theme === "dark" ? "light" : "dark";
      html.dataset.theme = next;
      safeStorageSet("pref-theme", next);
    });
  }

  function initMenuScroll() {
    var menu = document.getElementById("menu");
    if (!menu) return;
    var saved = safeStorageGet("menu-scroll-position");
    if (saved) {
      var parsed = parseInt(saved, 10);
      if (!isNaN(parsed)) menu.scrollLeft = parsed;
    }
    menu.addEventListener("scroll", function () {
      safeStorageSet("menu-scroll-position", menu.scrollLeft);
    }, { passive: true });
  }

  function initAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        var id = href.slice(1);
        var target = null;
        try {
          target = document.getElementById(decodeURIComponent(id));
        } catch (err) {
          target = document.getElementById(id);
        }
        if (!target) return;
        e.preventDefault();
        if (id === "top") {
          history.replaceState(null, null, " ");
        } else {
          history.pushState(null, null, "#" + id);
        }
        var scrollToTarget = function () {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            target.scrollIntoView();
          } else {
            target.scrollIntoView({ behavior: "smooth" });
          }
        };
        // 等同一 click 事件里的归档年份展开/懒渲染更新完 DOM 再滚动，避免按旧高度定位
        if (window.requestAnimationFrame) {
          window.requestAnimationFrame(scrollToTarget);
        } else {
          setTimeout(scrollToTarget, 0);
        }
      });
    });
  }

  function initTopLink() {
    var button = document.getElementById("top-link");
    if (!button) return;
    function update() {
      var scrolled = document.body.scrollTop > 800 || document.documentElement.scrollTop > 800;
      button.style.visibility = scrolled ? "visible" : "hidden";
      button.style.opacity = scrolled ? "1" : "0";
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initCodeCopy() {
    if (document.body.dataset.codeCopy !== "true") return;
    var copyLabel = document.body.dataset.copyLabel || "copy";
    var copiedLabel = document.body.dataset.copiedLabel || "copied!";

    document.querySelectorAll("pre > code").forEach(function (codeblock) {
      var container = codeblock.parentNode.parentNode;
      var copybutton = document.createElement("button");
      copybutton.className = "copy-code";
      copybutton.type = "button";
      copybutton.textContent = copyLabel;

      function copyingDone() {
        copybutton.textContent = copiedLabel;
        setTimeout(function () {
          copybutton.textContent = copyLabel;
        }, 2000);
      }

      copybutton.addEventListener("click", function () {
        if ("clipboard" in navigator) {
          navigator.clipboard.writeText(codeblock.textContent);
          copyingDone();
          return;
        }
        var range = document.createRange();
        range.selectNodeContents(codeblock);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try {
          document.execCommand("copy");
          copyingDone();
        } catch (err) { /* ignore */ }
        selection.removeRange(range);
      });

      if (container.classList.contains("highlight")) {
        container.appendChild(copybutton);
      } else if (container.parentNode.firstChild === container) {
        // td containing LineNos
      } else if (codeblock.parentNode.parentNode.parentNode.parentNode.parentNode.nodeName === "TABLE") {
        codeblock.parentNode.parentNode.parentNode.parentNode.parentNode.appendChild(copybutton);
      } else {
        codeblock.parentNode.appendChild(copybutton);
      }
    });
  }

  function initDropdown() {
    var dd = document.querySelector(".dropdown");
    if (!dd) return;
    var trigger = dd.querySelector(".dropdown-toggle");
    var panel = dd.querySelector(".dropdown-content");
    if (!trigger || !panel) return;

    function setOpen(open) {
      dd.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    trigger.addEventListener("click", function (e) {
      var hoverable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (hoverable) return; // 桌面：悬停展开，点击照常跳转到分类总览
      if (!dd.classList.contains("is-open")) {
        e.preventDefault();
        setOpen(true);
      }
    });

    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (e) {
      if (!dd.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dd.classList.contains("is-open")) {
        setOpen(false);
        trigger.focus();
      }
    });
  }

  function initMobileMenu() {
    var nav = document.querySelector(".nav");
    var btn = document.querySelector(".menu-toggle");
    if (!nav || !btn) return;

    function setOpen(open) {
      nav.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    }

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      setOpen(!nav.classList.contains("menu-open"));
    });

    nav.querySelectorAll("#menu a:not(.dropdown-toggle)").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });

    document.addEventListener("click", function (e) {
      if (nav.classList.contains("menu-open") && !nav.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("menu-open")) {
        setOpen(false);
        btn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 680 && nav.classList.contains("menu-open")) {
        setOpen(false);
      }
    });
  }

  function initSkipLink() {
    var skip = document.querySelector(".skip-link");
    var mainEl = document.getElementById("main");
    if (!skip || !mainEl) return;
    skip.addEventListener("click", function () {
      mainEl.focus();
    });
  }

  function initToc() {
    var container = document.getElementById("toc-container");
    if (!container) return;

    var details = container.querySelector("details");
    if (details && window.matchMedia("(min-width: 1240px)").matches) {
      details.open = true;
    }

    function checkTocPosition() {
      var width = document.body.scrollWidth;
      var main = 650;
      var toc = 250;
      var gap = 20;
      container.classList.toggle("wide", width - main - (toc * 2) - (gap * 4) > 0);
    }

    checkTocPosition();
    window.addEventListener("resize", checkTocPosition, { passive: true });

    var headings = document.querySelectorAll("h1[id],h2[id],h3[id],h4[id],h5[id],h6[id]");
    if (!headings.length) return;

    var activeLink = null;
    function updateActive() {
      var activeId;
      var offset = 100;
      headings.forEach(function (element) {
        if (window.pageYOffset >= element.offsetTop - offset) {
          activeId = element.id;
        }
      });
      if (!activeId) activeId = headings[0].id;
      if (!activeId) return;

      var nextLink = null;
      container.querySelectorAll(".toc a").forEach(function (a) {
        if (a.getAttribute("href") === "#" + activeId) nextLink = a;
      });
      if (nextLink === activeLink) return;
      if (activeLink) activeLink.classList.remove("active");
      if (nextLink) nextLink.classList.add("active");
      activeLink = nextLink;
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  function initComments() {
    var section = document.querySelector(".comments-section");
    var container = document.getElementById("comments-giscus");
    var button = document.getElementById("comments-load");
    if (!section || !container || !button) return;

    var loaded = false;
    var isChinese = section.dataset.lang === "zh";

    function currentTheme() {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }

    function updateGiscusTheme() {
      var iframe = container.querySelector("iframe.giscus-frame");
      if (!iframe || !iframe.contentWindow) return;
      iframe.contentWindow.postMessage({
        giscus: { setConfig: { theme: currentTheme() } }
      }, "https://giscus.app");
    }

    function loadComments() {
      if (loaded) return;
      loaded = true;
      button.remove();
      var note = container.querySelector(".comments-note");
      if (note) note.remove();

      var script = document.createElement("script");
      script.src = "https://giscus.app/client.js";
      script.setAttribute("data-repo", section.dataset.giscusRepo || "");
      script.setAttribute("data-repo-id", section.dataset.giscusRepoId || "");
      script.setAttribute("data-category", section.dataset.giscusCategory || "");
      script.setAttribute("data-category-id", section.dataset.giscusCategoryId || "");
      script.setAttribute("data-mapping", "pathname");
      script.setAttribute("data-strict", "0");
      script.setAttribute("data-reactions-enabled", "1");
      script.setAttribute("data-emit-metadata", "0");
      script.setAttribute("data-input-position", "bottom");
      script.setAttribute("data-theme", currentTheme());
      script.setAttribute("data-lang", isChinese ? "zh-CN" : "en");
      script.setAttribute("crossorigin", "anonymous");
      script.setAttribute("async", "true");
      container.setAttribute("data-giscus-loaded", "true");
      container.appendChild(script);

      new MutationObserver(function () {
        setTimeout(updateGiscusTheme, 100);
      }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }

    button.addEventListener("click", loadComments);
  }

  function init() {
    initThemeToggle();
    initMenuScroll();
    initAnchorScroll();
    initTopLink();
    initCodeCopy();
    initDropdown();
    initMobileMenu();
    initSkipLink();
    initToc();
    initComments();

    if (window.pangu && typeof window.pangu.spacingPage === "function") {
      window.pangu.spacingPage();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
