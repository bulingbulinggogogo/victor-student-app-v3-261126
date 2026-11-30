(function () {
  "use strict";
  var data = window.STUDENT_APP_VERSIONS || { versions: [], revision: 0 };
  var selected = "", finderAvailable = false, noticeTimer;
  var isHttp = /^https?:$/.test(location.protocol);
  var search = document.getElementById("search"), list = document.getElementById("version-list");
  var detail = document.getElementById("version-detail"), buffer = document.getElementById("copy-buffer");
  var environment = document.getElementById("environment-filter");
  var conversation = document.getElementById("conversation-filter"), category = document.getElementById("category-filter");
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isPublic() { return data.catalogMode === "public"; }
  function isPublicPreview() {
    return isPublic() && (!isHttp || location.hostname === "localhost" || location.hostname === "127.0.0.1");
  }
  function versions() {
    return (data.versions || []).slice().sort(function (a, b) { return String(b.generatedAt || "").localeCompare(String(a.generatedAt || "")); });
  }
  function conversations() {
    return (data.conversations || []).concat((data.versions || []).some(function (v) { return !(v.conversationIds || []).length; })
      ? [{ id: "unverified", name: "对话来源待核实" }] : []);
  }
  function ids(v) { return (v.conversationIds || []).length ? v.conversationIds : ["unverified"]; }
  function conversationName(id) {
    var item = conversations().find(function (c) { return c.id === id; });
    return item ? item.name : "对话来源待核实";
  }
  function formatTime(value) {
    if (!value) return "未登记";
    var date = new Date(value);
    return isNaN(date) ? value : date.toLocaleString("zh-CN", {
      timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false
    });
  }
  function trustedOnlineUrl(value) {
    if (!value) return "";
    try {
      var url = new URL(String(value)), host = url.hostname.toLowerCase();
      if (url.protocol !== "https:" || url.username || url.password || url.port ||
          !(host === "github.com" || /^[a-z0-9-]+\.github\.io$/.test(host))) return "";
      return url.href;
    } catch (error) { return ""; }
  }
  function hasOnline(v) { return !!(v.online && trustedOnlineUrl(v.online.url)); }
  function environmentLabel(v) { return hasOnline(v) ? "本地 · 已上线" : "仅本地 · 未上线"; }
  function localUrl(path, entry) {
    if (isPublic() || !path || !entry) return "";
    var marker = "/学生端APP 新demo制作/", at = String(path).lastIndexOf(marker);
    if (at < 0) return "";
    var segments = path.slice(at + marker.length).split("/").concat(String(entry).split("/"));
    if (segments.some(function (s) { return !s || s === "." || s === ".." || /[\\?#]/.test(s); })) return "";
    return new URL("../" + segments.map(encodeURIComponent).join("/"), location.href).href;
  }
  function entryUrl(v, workbench) { return localUrl(v.versionPath, workbench ? v.workbench : v.entry); }
  function notice(message) {
    var node = document.getElementById("notice");
    node.textContent = message; node.classList.add("visible"); clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () { node.classList.remove("visible"); }, 5000);
  }
  async function copyPath(path) {
    if (isPublic() || !path) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(path); notice("已复制本地文件位置"); return; }
    } catch (error) { /* Continue to the user-gesture fallback. */ }
    buffer.value = path; buffer.classList.remove("manual"); buffer.focus(); buffer.select();
    var copied = false;
    try { copied = document.execCommand("copy"); } catch (error) { /* Manual fallback below. */ }
    if (copied) notice("已复制本地文件位置");
    else { buffer.classList.add("manual"); buffer.focus(); buffer.select(); notice("路径已选中，请按 Command C 复制；在 Finder 按 Command Shift G 粘贴"); }
  }
  function link(href, label, classes) {
    return href ? '<a class="button ' + esc(classes || "secondary") + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(label) + '</a>' : "";
  }
  function listItems(items, fallback) {
    return items && items.length ? '<ul class="verify-list">' + items.map(function (item) {
      return "<li>" + esc(typeof item === "string" ? item : JSON.stringify(item)) + "</li>";
    }).join("") + "</ul>" : '<p class="verify-note">' + esc(fallback) + "</p>";
  }
  function onlineSection(v) {
    var online = v.online;
    if (!hasOnline(v)) return '<section class="detail-section"><h3>线上状态</h3><p class="verify-note">本版本仅在本地，尚未上线。请使用本地启动入口打开；本地确认后才更新 GitHub。</p></section>';
    var links = [["url", "打开线上 Demo"], ["workbenchUrl", "打开线上工作台"], ["versionCenterUrl", "线上版本中心"], ["repositoryUrl", "查看仓库"]].map(function (item) {
      return link(trustedOnlineUrl(online[item[0]]), item[1]);
    }).join("");
    var source = [];
    if (online.branch) source.push("分支：" + online.branch);
    if (online.commit) source.push("提交：" + String(online.commit).slice(0, 12));
    if (online.deployedAt) source.push("部署时间：" + formatTime(online.deployedAt));
    return '<section class="detail-section"><h3>线上状态与入口</h3><p class="verify-note">' + esc(online.status || "已部署，真实浏览器与声音待验收") +
      '</p><p class="verify-note">' + esc(source.join(" · ")) + '</p><div class="action-row">' + links +
      '</div><p class="finder-help">已上线不等于已验收。保留该版真实入口，不用新版地址替代旧版。</p></section>';
  }
  function artifactSection(v) {
    if (!(v.artifacts || []).length) return "";
    return '<section class="detail-section"><h3>基线与交付副本</h3><p class="finder-help">以下是本版已有文件及交付形态，不重复计为产品版本。</p><div class="artifact-list">' +
      v.artifacts.map(function (a, i) {
        var open = !isPublic() && a.openable === true ? localUrl(a.path, a.entry) : "";
        var path = !isPublic() && a.path ? '<p class="path-text">' + esc(a.path) + '</p><button type="button" class="button quiet" data-copy-artifact="' + i + '">复制文件位置</button>' : "";
        return '<div class="artifact"><div class="artifact-head"><strong>' + esc(a.label || a.displayName || "交付副本") +
          '</strong><span class="small-status">' + esc(a.status || a.kind || "已保留") + '</span></div><p class="artifact-owner">' + esc(conversationName(a.ownerConversationId)) +
          '</p><p class="artifact-note">' + esc(a.note || "") + '</p>' +
          (a.displayName && a.displayName !== a.label ? '<p class="artifact-note">' + esc(a.displayName) + '</p>' : "") +
          path + link(open, "打开此副本") + '</div>';
      }).join("") + '</div></section>';
  }
  function renderDetail(v) {
    if (!v) { detail.innerHTML = '<div class="empty">没有匹配的版本</div>'; return; }
    var verification = v.verification || {}, localDemo = entryUrl(v, false), localWorkbench = entryUrl(v, true);
    var status = verification.status || (v.ready ? "已登记，待用户验收" : "开发中，尚未验收");
    var localMetadata = isPublic() ? '<div class="wide"><dt>本地版本</dt><dd>' + esc(v.localFolderName || "本地文件已登记") + '；请通过本地启动入口打开</dd></div>'
      : '<div class="wide"><dt>实际本地文件位置</dt><dd class="path-text">' + esc(v.versionPath || "未登记") + '</dd></div>';
    var base = isPublic() ? (v.previousVersionLabel || "已登记本地基线") : (v.previousPath || "未登记");
    var localActions = isPublic() ? '<p class="verify-note">线上中心同时保留仅本地版本的登记。本地文件需在你的电脑上打开：双击“启动学生端APP版本中心_261126_1035.command”，再选择 ' + esc(v.version) + '。线上页面不能打开未上传的本机文件。</p>'
      : '<div class="action-row">' + link(localDemo, "打开本地 Demo", "primary") + link(localWorkbench, "打开本地工作台") +
        (v.versionPath ? '<button class="button quiet" type="button" data-copy>复制文件夹路径</button>' : "") +
        (finderAvailable && v.versionPath ? '<button class="button quiet" type="button" data-finder>在 Finder 中打开</button>' : "") +
        '</div><p class="finder-help">' + (finderAvailable ? "Finder只打开本索引登记的版本文件夹。" : "复制文件夹路径，在Finder按⌘⇧G后粘贴打开。") + '文件打开与浏览器验收分别记录。</p>';
    detail.innerHTML =
      '<div class="detail-head"><div><p class="version-kicker">' + esc(v.version + (v.firstDelivery ? " · 首次版本" : "")) +
      '</p><h2>' + esc(v.name) + '</h2></div><span class="badge ' + (hasOnline(v) ? "ready" : "pending") + '">' + esc(environmentLabel(v)) + '</span></div>' +
      '<div class="status-row"><span class="status-chip">' + esc(v.categoryLabel || "未分类版本") + '</span><span class="status-chip">本机打开：' + esc(verification.localOpen || "待实际验证") + '</span><span class="status-chip">用户验收：' +
      esc(verification.userAcceptance || "待用户验收") + '</span></div><p class="verify-note">' + esc(status) +
      '</p><div class="version-remarks"><strong>版本备注</strong><p>' + esc(v.remarks || v.notes || "暂无补充备注") + '</p></div>' +
      '<dl class="metadata"><div><dt>生成时间 · 上海时间</dt><dd>' + esc(formatTime(v.generatedAt)) + '</dd></div><div><dt>文件状态</dt><dd>' +
      (v.filesGenerated === false ? "未完成" : "已建立版本目录") + '</dd></div><div class="wide"><dt>所属对话</dt><dd>' +
      ids(v).map(function (id) { return esc(conversationName(id)); }).join(" · ") + '</dd></div>' + localMetadata +
      '<div class="wide"><dt>' + (v.firstDelivery ? "首次交付基线" : "实际上一版或基线") + '</dt><dd class="path-text">' + esc(base) + '</dd></div></dl>' +
      localActions + onlineSection(v) + artifactSection(v) +
      '<section class="detail-section"><h3>相对基线的修改</h3><table class="updates"><thead><tr><th>修改前</th><th>本版调整后</th></tr></thead><tbody>' +
      (v.updates || []).map(function (u) { return "<tr><td>" + esc(u.before) + "</td><td>" + esc(u.after) + "</td></tr>"; }).join("") +
      '</tbody></table></section><section class="detail-section"><h3>验证结果与待验收事项</h3><p class="verify-note">版本文件、本机打开、功能验证与用户验收分别记录。最新版本不自动代表已验收通过。</p><p class="verify-label">已完成的实际验证</p>' +
      listItems(verification.passed, "尚未登记验证通过项") + '<p class="verify-label">未验证或待确认</p>' +
      listItems(verification.notVerified, "未登记额外限制；仍待用户验收") + '</section>';
    var copy = detail.querySelector("[data-copy]");
    if (copy) copy.addEventListener("click", function () { copyPath(v.versionPath); });
    detail.querySelectorAll("[data-copy-artifact]").forEach(function (button) {
      button.addEventListener("click", function () { copyPath(v.artifacts[Number(button.dataset.copyArtifact)].path); });
    });
    var finder = detail.querySelector("[data-finder]");
    if (finder) finder.addEventListener("click", async function () {
      finder.disabled = true;
      try {
        var response = await fetch("/api/open-folder", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: v.id }) });
        var result = await response.json();
        notice(result.message || (result.ok ? "已请求打开Finder" : "未能打开，请复制路径手动定位"));
      } catch (error) { notice("未能连接本地服务，请复制路径后在Finder按⌘⇧G粘贴"); }
      finder.disabled = false;
    });
  }
  function syncOptions(node, options, allLabel) {
    var value = node.value || "all";
    node.innerHTML = '<option value="all">' + esc(allLabel) + '</option>' + options.map(function (o) {
      return '<option value="' + esc(o.id) + '">' + esc(o.name) + '</option>';
    }).join("");
    node.value = options.some(function (o) { return o.id === value; }) ? value : "all";
  }
  function syncFilters(all) {
    syncOptions(conversation, conversations(), "全部对话");
    var types = [];
    all.forEach(function (v) {
      var id = v.category || "uncategorized";
      if (!types.some(function (t) { return t.id === id; })) types.push({ id: id, name: v.categoryLabel || "未分类版本" });
    });
    syncOptions(category, types, "全部类型");
  }
  function setAction(id, href, label, disabledLabel) {
    var node = document.getElementById(id);
    node.textContent = href ? label : disabledLabel; node.classList.toggle("disabled", !href);
    node.setAttribute("aria-disabled", String(!href));
    if (href) { node.href = href; node.target = "_blank"; node.rel = "noopener"; node.removeAttribute("tabindex"); }
    else { node.removeAttribute("href"); node.setAttribute("tabindex", "-1"); }
  }
  function render() {
    var all = versions(); syncFilters(all);
    var term = search.value.trim().toLowerCase();
    var filtered = all.filter(function (v) {
      var text = JSON.stringify([v.version, v.name, v.updates, v.remarks, v.notes, v.artifacts, ids(v).map(conversationName)]).toLowerCase();
      return (!term || text.includes(term)) &&
        (environment.value === "all" || (environment.value === "online" ? hasOnline(v) : !hasOnline(v))) &&
        (conversation.value === "all" || ids(v).includes(conversation.value)) &&
        (category.value === "all" || (v.category || "uncategorized") === category.value);
    });
    if (!filtered.some(function (v) { return v.id === selected; })) selected = filtered[0] ? filtered[0].id : "";
    document.getElementById("version-count").textContent = String(all.length);
    document.getElementById("filter-count").textContent = "显示 " + filtered.length + " / " + all.length + " 个独立版本";
    var groups = conversations().filter(function (c) { return conversation.value === "all" || conversation.value === c.id; });
    list.innerHTML = filtered.length ? groups.map(function (c) {
      var rows = filtered.filter(function (v) { return ids(v).includes(c.id); });
      if (!rows.length) return "";
      return '<section class="conversation-group"><h3>' + esc(c.name) + '<span>' + rows.length + '</span></h3>' + rows.map(function (v) {
        return '<button type="button" class="version-item ' + (v.id === selected ? "selected" : "") + '" data-version="' + esc(v.id) + '" aria-pressed="' +
          String(v.id === selected) + '"><strong>' + esc(v.version + " " + v.name) + '</strong><time>' + esc(formatTime(v.generatedAt)) +
          '</time><span class="small-status ' + (hasOnline(v) ? "online" : "local") + '">' + esc(environmentLabel(v)) +
          '</span><span class="version-category">' + esc(v.categoryLabel || "未分类版本") + '</span><p class="list-remarks">' + esc(v.remarks || v.notes || "") + '</p></button>';
      }).join("") + '</section>';
    }).join("") : '<div class="empty">没有匹配的版本</div>';
    list.querySelectorAll("[data-version]").forEach(function (button) {
      button.addEventListener("click", function () { selected = button.dataset.version; render(); });
    });
    renderDetail(filtered.find(function (v) { return v.id === selected; }));
    var newest = all[0], deployed = all.find(hasOnline);
    if (newest) {
      setAction("latest-demo", isPublic() ? (hasOnline(newest) ? trustedOnlineUrl(newest.online.url) : "") : entryUrl(newest, false),
        isPublic() ? "打开最新线上 Demo" : "打开最新本地 Demo", "最新 " + newest.version + " 仅本地，待确认");
      setAction("latest-workbench", isPublic() ? (hasOnline(newest) ? trustedOnlineUrl(newest.online.workbenchUrl) : "") : entryUrl(newest, true),
        isPublic() ? "打开线上工作台" : "打开控制工作台", "最新工作台仅本地");
    }
    var onlineButton = document.getElementById("latest-online");
    onlineButton.hidden = !deployed;
    if (deployed) setAction("latest-online", trustedOnlineUrl(deployed.online.url), "打开最新已上线 " + deployed.version, "尚无已上线版本");
    document.getElementById("catalog-note").textContent =
      (isPublic() ? (isPublicPreview() ? "待发布预览，尚未更新线上清单。" : "") + "线上目录包含本地版本的登记；未上线版本没有线上打开入口。" : "本地目录同时列出线上入口；仅本地版本不会被当作已上线。") +
      " 已登记 " + all.length + " 个独立版本，" + all.filter(hasOnline).length + " 个已上线。索引 revision " + data.revision + "。";
    if (isPublic()) {
      document.getElementById("connection").textContent = isPublicPreview() ? "待发布预览 · 尚未更新线上清单" : "线上目录 · 统一索引";
      document.getElementById("refresh-note").textContent = (isPublicPreview() ? "这是本地待发布预览，尚未更新线上清单。" : "目录发布后更新。") + "仅本地版本请从本机启动入口打开。";
    }
  }
  async function refreshIndex() {
    if (!isHttp) return;
    try {
      var response = await fetch("versions_261126_1035.json", { cache: "no-store" });
      if (!response.ok) return;
      var updated = await response.json();
      if (updated.projectId === data.projectId && JSON.stringify(updated) !== JSON.stringify(data)) { data = updated; render(); }
    } catch (error) { /* Embedded static companion remains usable. */ }
  }
  async function connect() {
    if (!isHttp || isPublic()) return;
    try {
      var response = await fetch("/api/health", { cache: "no-store" }), health = await response.json();
      if (health.projectId !== data.projectId) return;
      finderAvailable = health.finderSupported === true;
      document.getElementById("connection").textContent = "本项目服务 · " + health.port;
      document.getElementById("refresh-note").textContent = "本页每5秒检查同一份小索引，登记更新后自动刷新。"; render();
    } catch (error) { document.getElementById("connection").textContent = "静态浏览模式"; }
  }
  search.addEventListener("input", render);
  [environment, conversation, category].forEach(function (node) { node.addEventListener("change", render); });
  render(); connect(); refreshIndex();
  if (isHttp) setInterval(refreshIndex, 5000);
})();
