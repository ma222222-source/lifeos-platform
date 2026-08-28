"use strict";
(() => {
  const VERSION = "1.0.6";
  const JSON_KEYS = new Set([
    "iwate-navi-recent",
    "iwate-navi-recent-municipalities",
    "iwate-navi-saved",
    "iwate-navi-v07"
  ]);

  const safeStorageEntries = () => {
    const entries = [];
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (!key || !key.startsWith("iwate")) continue;
        const value = localStorage.getItem(key) ?? "";
        entries.push({ key, value, bytes: new Blob([key, value]).size });
      }
      return { available: true, entries };
    } catch (error) {
      return { available: false, entries: [], error: String(error) };
    }
  };

  const inspectStorage = () => {
    const storage = safeStorageEntries();
    const invalidJson = [];
    const summary = storage.entries.map(({ key, value, bytes }) => {
      let format = "文字列";
      if (JSON_KEYS.has(key)) {
        try {
          JSON.parse(value);
          format = "JSON正常";
        } catch {
          format = "JSON破損";
          invalidJson.push(key);
        }
      }
      return { key, bytes, format };
    });
    return {
      available: storage.available,
      count: storage.entries.length,
      bytes: storage.entries.reduce((sum, item) => sum + item.bytes, 0),
      invalidJson,
      summary
    };
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const buildDiagnosticReport = () => {
    const inspection = inspectStorage();
    return {
      app: "いわて地域くらし手続きナビ",
      version: VERSION,
      createdAt: new Date().toISOString(),
      online: navigator.onLine,
      storageAvailable: inspection.available,
      storageItems: inspection.count,
      storageBytes: inspection.bytes,
      invalidJsonKeys: inspection.invalidJson,
      serviceWorker: {
        supported: "serviceWorker" in navigator,
        controlled: Boolean(navigator.serviceWorker?.controller)
      },
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
        pixelRatio: window.devicePixelRatio || 1
      },
      language: navigator.language || "不明",
      platform: navigator.userAgentData?.platform || navigator.platform || "不明",
      userAgent: navigator.userAgent,
      storageSummary: inspection.summary
    };
  };

  const downloadJson = (filename, data) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const announce = (message) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2600);
  };

  const createRepairBackup = () => {
    const storage = safeStorageEntries();
    const entries = {};
    storage.entries.forEach(({ key, value }) => { entries[key] = value; });
    const payload = {
      app: "いわて地域くらし手続きナビ",
      version: VERSION,
      schema: 1,
      exportedAt: new Date().toISOString(),
      reason: "保存データ修復前の自動バックアップ",
      entries
    };
    const stamp = new Date().toISOString().slice(0, 10);
    downloadJson(`iwate-kurashi-navi-before-repair-${stamp}.json`, payload);
  };

  const repairKnownJson = () => {
    const inspection = inspectStorage();
    if (!inspection.available) {
      announce("端末内データを確認できませんでした。");
      return;
    }
    if (inspection.invalidJson.length === 0) {
      announce("修復が必要な保存データはありません。");
      refreshPanel();
      return;
    }
    const message = `破損した保存項目 ${inspection.invalidJson.length}件を削除します。修復前バックアップを保存して続けますか？`;
    if (!window.confirm(message)) return;
    createRepairBackup();
    try {
      inspection.invalidJson.forEach((key) => localStorage.removeItem(key));
      announce("破損した保存項目を修復しました。再読み込みします。");
      window.setTimeout(() => location.reload(), 900);
    } catch {
      announce("保存データを修復できませんでした。");
    }
  };

  const ensureDialog = () => {
    let dialog = document.getElementById("v15DiagnosticDialog");
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.id = "v15DiagnosticDialog";
    dialog.className = "v15-dialog";
    dialog.setAttribute("aria-labelledby", "v15DiagnosticTitle");
    dialog.innerHTML = `
      <div class="v15-dialog-body">
        <button type="button" class="v15-dialog-close" data-v15-close aria-label="閉じる">×</button>
        <p class="eyebrow">診断レポート</p>
        <h2 id="v15DiagnosticTitle">不具合確認用の情報</h2>
        <p>個人メモの本文は含めず、端末・保存形式・アプリ状態だけを表示します。</p>
        <pre id="v15DiagnosticPreview" tabindex="0"></pre>
        <div class="v15-dialog-actions">
          <button type="button" data-v15-download>JSONで保存</button>
          <button type="button" class="secondary" data-v15-copy>コピー</button>
          <button type="button" class="secondary" data-v15-close>閉じる</button>
        </div>
      </div>`;
    document.body.append(dialog);
    dialog.addEventListener("click", async (event) => {
      if (event.target.closest("[data-v15-close]")) dialog.close();
      if (event.target.closest("[data-v15-download]")) {
        const stamp = new Date().toISOString().replace(/[:.]/g, "-");
        downloadJson(`iwate-kurashi-navi-diagnostic-${stamp}.json`, buildDiagnosticReport());
        announce("診断レポートを保存しました。");
      }
      if (event.target.closest("[data-v15-copy]")) {
        const text = document.getElementById("v15DiagnosticPreview")?.textContent || "";
        try {
          await navigator.clipboard.writeText(text);
          announce("診断情報をコピーしました。");
        } catch {
          window.prompt("次の内容をコピーしてください。", text);
        }
      }
    });
    return dialog;
  };

  const openDiagnostics = () => {
    const dialog = ensureDialog();
    const report = buildDiagnosticReport();
    const preview = document.getElementById("v15DiagnosticPreview");
    if (preview) preview.textContent = JSON.stringify(report, null, 2);
    dialog.showModal();
  };

  function refreshPanel() {
    const count = document.getElementById("v15DataCount");
    const size = document.getElementById("v15DataSize");
    const state = document.getElementById("v15DataState");
    const repair = document.querySelector("[data-v15-repair]");
    if (!count || !size || !state || !repair) return;
    const inspection = inspectStorage();
    count.textContent = inspection.available ? `${inspection.count}件` : "確認不可";
    size.textContent = inspection.available ? formatBytes(inspection.bytes) : "確認不可";
    state.textContent = !inspection.available
      ? "端末内保存を利用できません"
      : inspection.invalidJson.length === 0
        ? "正常"
        : `要修復（${inspection.invalidJson.length}件）`;
    state.dataset.state = inspection.invalidJson.length === 0 ? "ok" : "warning";
    repair.disabled = !inspection.available || inspection.invalidJson.length === 0;
  }

  const injectPanel = () => {
    if (document.getElementById("v15SupportPanel")) return;
    const panel = document.createElement("section");
    panel.id = "v15SupportPanel";
    panel.className = "v15-support-panel";
    panel.setAttribute("aria-labelledby", "v15SupportTitle");
    panel.innerHTML = `
      <div class="v15-support-heading">
        <div><p class="eyebrow">サポートと復旧</p><h3 id="v15SupportTitle">診断・修復・ショートカット</h3></div>
        <button type="button" class="secondary" data-v15-refresh>再確認</button>
      </div>
      <dl class="v15-status-grid">
        <div><dt>保存項目</dt><dd id="v15DataCount">確認中</dd></div>
        <div><dt>使用容量</dt><dd id="v15DataSize">確認中</dd></div>
        <div><dt>保存形式</dt><dd id="v15DataState">確認中</dd></div>
      </dl>
      <div class="v15-actions">
        <button type="button" data-v15-diagnostic>診断レポート</button>
        <button type="button" class="secondary" data-v15-backup>バックアップを開く</button>
        <button type="button" class="secondary" data-v15-settings>設定へ移動</button>
        <button type="button" class="danger" data-v15-repair disabled>保存データを修復</button>
      </div>
      <p class="v15-shortcuts">キーボード：<kbd>Alt</kbd>+<kbd>D</kbd> 診断／<kbd>Alt</kbd>+<kbd>B</kbd> バックアップ／<kbd>Alt</kbd>+<kbd>S</kbd> 設定</p>`;

    const release = document.querySelector("#releaseStatus .release-status-inner");
    (release || document.querySelector("footer") || document.body).append(panel);

    panel.addEventListener("click", (event) => {
      if (event.target.closest("[data-v15-refresh]")) {
        refreshPanel();
        announce("保存状態を再確認しました。");
      }
      if (event.target.closest("[data-v15-diagnostic]")) openDiagnostics();
      if (event.target.closest("[data-v15-backup]")) {
        const target = document.getElementById("v12UtilityPanel") || document.getElementById("v14SafetyPanel");
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
        target?.querySelector("button")?.focus();
      }
      if (event.target.closest("[data-v15-settings]")) {
        const target = document.getElementById("v13Settings");
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
        target?.querySelector("button, input")?.focus();
      }
      if (event.target.closest("[data-v15-repair]")) repairKnownJson();
    });
    refreshPanel();
  };

  const installShortcuts = () => {
    document.addEventListener("keydown", (event) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();
      if (key === "d") {
        event.preventDefault();
        openDiagnostics();
      }
      if (key === "b") {
        event.preventDefault();
        document.querySelector("[data-v15-backup]")?.click();
      }
      if (key === "s") {
        event.preventDefault();
        document.querySelector("[data-v15-settings]")?.click();
      }
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.dataset.appVersion = VERSION;
    ensureDialog();
    injectPanel();
    installShortcuts();
  });
})();
