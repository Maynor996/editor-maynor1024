(() => {
  const download = "https://editor.maynor1024.live/MaynorAI-article-sync-extension.zip";
  const chromeStore = "https://chromewebstore.google.com/detail/maynorai%E6%96%87%E7%AB%A0%E5%90%8C%E6%AD%A5%E5%8A%A9%E6%89%8B/edmlnbenfbomapgieigdofeepggfefhp?hl=zh-CN";
  const store = "https://microsoftedge.microsoft.com/addons/detail/dmcofieibhiconcpflacmblnkpklhnho";
  const editor = "https://editor.maynor1024.live/";
  const snippets = {
    chrome: {
      label: "Chrome · 商店安装（稳定版）",
      showWin: false,
      copyLabel: "复制商店链接",
      copyLink: chromeStore,
      text: `1. 打开 Chrome 网上应用店，安装稳定版\n   ${chromeStore}\n2. 安装后如需添加矩阵账号，请到 chrome://extensions 允许该扩展「在无痕模式下运行」。\n3. 打开 ${editor} ，登录编辑器，点击「扩展连接」或「重新检测」。\n\n如需体验开发版：下载 ${download} ，解压后确认有 manifest.json，再在 chrome://extensions 开启「开发人员模式」并加载该文件夹。开发版不是商店里的稳定版，需手动加载。`,
    },
    edge: {
      label: "Edge / Windows · 商店安装（稳定版）",
      showWin: true,
      copyLabel: "复制商店链接",
      copyLink: store,
      text: `1. 打开 Microsoft Edge 商店，安装稳定版\n   ${store}\n2. 安装后如需添加矩阵账号，请到 edge://extensions 允许该扩展「在 InPrivate 窗口中运行」。\n3. 打开 ${editor} ，登录编辑器，点击「扩展连接」或「重新检测」。\n\n如需体验开发版：下载 ${download} ，解压后确认有 manifest.json，再在 edge://extensions 开启「开发人员模式」并加载该文件夹。开发版不是商店里的稳定版，需手动加载。`,
    },
  };

  const codeBody = document.getElementById("code-body");
  const codeLabel = document.getElementById("code-label");
  const winTips = document.getElementById("win-tips");
  const copyBtn = document.querySelector(".copy-btn");

  const setOs = (key) => {
    const snippet = snippets[key] || snippets.chrome;
    codeBody.textContent = snippet.text;
    codeLabel.textContent = snippet.label;
    winTips.classList.toggle("is-show", snippet.showWin);
    if (copyBtn) {
      copyBtn.dataset.copy = snippet.copyLink;
      copyBtn.textContent = snippet.copyLabel;
    }
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.os === key);
    });
  };
  if (codeBody && codeLabel) {
    setOs("chrome");
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => setOs(tab.dataset.os));
    });
  }

  const copyText = async (value, button, okLabel) => {
    try {
      await navigator.clipboard.writeText(value);
      const prev = button.textContent;
      button.textContent = okLabel;
      setTimeout(() => { button.textContent = prev; }, 1600);
    } catch {
      button.textContent = "复制失败";
    }
  };
  copyBtn?.addEventListener("click", () => {
    copyText(copyBtn.getAttribute("data-copy") || chromeStore, copyBtn, "已复制");
  });

  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector("button");
    button.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  const panel = document.getElementById("mobile-nav-panel");
  const toggle = document.querySelector("[data-menu-toggle]");
  const closeMenu = () => {
    panel.hidden = true;
    panel.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  };
  toggle?.addEventListener("click", () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    panel.classList.toggle("is-open", willOpen);
    toggle.setAttribute("aria-expanded", String(willOpen));
  });
  panel?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
})();
