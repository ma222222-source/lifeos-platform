"use strict";
(() => {
  const VERSION = "1.0.3";
  const BACKUP_SCHEMA = 1;

  function button(label, action, className = "") {
    const el = document.createElement("button");
    el.type = "button";
    el.textContent = label;
    el.dataset.v12Action = action;
    if (className) el.className = className;
    return el;
  }

  function downloadText(filename, text, type = "application/json") {
    const blob = new Blob([text], { type: `${type};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function dateStamp() {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }

  function exportDeviceData() {
    const entries = {};
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && key.startsWith("iwate")) entries[key] = localStorage.getItem(key);
      }
    } catch (error) {
      alert("端末内データを読み出せませんでした。");
      return;
    }
    const payload = {
      app: "いわて地域くらし手続きナビ",
      version: VERSION,
      schema: BACKUP_SCHEMA,
      exportedAt: new Date().toISOString(),
      entries
    };
    downloadText(`iwate-kurashi-navi-device-backup-${dateStamp()}.json`, JSON.stringify(payload, null, 2));
  }

  function importDeviceData(file) {
    if (!file || file.size > 2 * 1024 * 1024) {
      alert("2MB以下のJSONバックアップを選択してください。");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const payload = JSON.parse(String(reader.result || ""));
        if (payload?.app !== "いわて地域くらし手続きナビ" || payload?.schema !== BACKUP_SCHEMA || !payload.entries || typeof payload.entries !== "object") {
          throw new Error("invalid backup");
        }
        if (!confirm("現在の端末内データへバックアップ内容を上書きします。続けますか？")) return;
        Object.entries(payload.entries).forEach(([key, value]) => {
          if (key.startsWith("iwate") && typeof value === "string") localStorage.setItem(key, value);
        });
        alert("復元しました。画面を再読み込みします。");
        location.reload();
      } catch (error) {
        alert("有効なバックアップJSONではありません。");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  function openPrintChecklist() {
    const dialog = ensureDialog();
    dialog.querySelector("[data-v12-view]").innerHTML = `
      <p class="eyebrow">印刷用チェックリスト</p>
      <h2 id="v12DialogTitle">公開前・利用前の確認</h2>
      <div class="v12-checklist">
        <label><input type="checkbox"> 地図から市町村を選べる</label>
        <label><input type="checkbox"> 言葉検索で結果が表示される</label>
        <label><input type="checkbox"> 手続きの状態とメモが保存される</label>
        <label><input type="checkbox"> バックアップを書き出せる</label>
        <label><input type="checkbox"> 公式サイトを確認画面経由で開ける</label>
        <label><input type="checkbox"> オフライン表示と再接続を確認した</label>
        <label><input type="checkbox"> スマートフォンで横スクロールが出ない</label>
        <label><input type="checkbox"> 重要情報を公式サイトで再確認した</label>
      </div>
      <div class="v12-dialog-actions"><button type="button" data-v12-action="print-now">印刷する</button><button type="button" class="secondary" data-v12-action="close">閉じる</button></div>`;
    dialog.showModal();
  }

  function openChangelog() {
    const dialog = ensureDialog();
    dialog.querySelector("[data-v12-view]").innerHTML = `
      <p class="eyebrow">更新履歴</p>
      <h2 id="v12DialogTitle">v1.0.6</h2>
      <ul class="v12-changelog">
        <li><b>v1.0.6 診断・修復</b><span>診断レポート、保存形式検査、安全な修復、ショートカットを追加しました。</span></li>
        <li><b>端末データの一括バックアップ・復元</b><span>進捗、メモ、設定など、iwateで始まる保存データをJSONで保管できます。</span></li>
        <li><b>印刷用チェックリスト</b><span>公開前・利用前に確認したい項目を印刷できます。</span></li>
        <li><b>更新履歴画面</b><span>現在の版で変わった点をアプリ内から確認できます。</span></li>
        <li><b>版表示の統一</b><span>画面、manifest、Service Workerを1.0.3へ統一しました。</span></li>
      </ul>
      <div class="v12-dialog-actions"><button type="button" data-v12-action="close">閉じる</button></div>`;
    dialog.showModal();
  }

  function ensureDialog() {
    let dialog = document.getElementById("v12UtilityDialog");
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.id = "v12UtilityDialog";
    dialog.className = "v12-dialog";
    dialog.setAttribute("aria-labelledby", "v12DialogTitle");
    dialog.innerHTML = `<div data-v12-view></div>`;
    dialog.addEventListener("click", (event) => {
      const action = event.target.closest("[data-v12-action]")?.dataset.v12Action;
      if (action === "close") dialog.close();
      if (action === "print-now") window.print();
    });
    document.body.append(dialog);
    return dialog;
  }

  function injectUtilityPanel() {
    if (document.getElementById("v12UtilityPanel")) return;
    const panel = document.createElement("section");
    panel.id = "v12UtilityPanel";
    panel.className = "v12-utility-panel";
    panel.setAttribute("aria-label", "データと更新の操作");
    panel.innerHTML = `<strong>データと更新</strong><span>端末変更や不具合に備えて、保存と確認ができます。</span>`;
    panel.append(
      button("端末データを保存", "export"),
      button("バックアップから復元", "import", "secondary"),
      button("印刷チェック", "print", "secondary"),
      button("更新履歴", "changelog", "secondary")
    );
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.hidden = true;
    input.id = "v12ImportInput";
    input.addEventListener("change", () => {
      importDeviceData(input.files?.[0]);
      input.value = "";
    });
    panel.append(input);
    panel.addEventListener("click", (event) => {
      const action = event.target.closest("[data-v12-action]")?.dataset.v12Action;
      if (action === "export") exportDeviceData();
      if (action === "import") input.click();
      if (action === "print") openPrintChecklist();
      if (action === "changelog") openChangelog();
    });
    const release = document.querySelector("#releaseStatus .release-status-inner");
    (release || document.querySelector("footer") || document.body).append(panel);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.dataset.appVersion = VERSION;
    ensureDialog();
    injectUtilityPanel();
  });
})();
