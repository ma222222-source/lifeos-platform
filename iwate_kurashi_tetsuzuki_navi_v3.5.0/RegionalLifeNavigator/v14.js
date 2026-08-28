"use strict";
(() => {
  const VERSION = "1.0.5";
  const BACKUP_KEY = "iwate-navi-last-device-backup";
  const RESET_PHRASE = "初期化";

  const safeGet = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };

  const getIwateStorage = () => {
    const entries = [];
    let bytes = 0;
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (!key || !key.startsWith("iwate")) continue;
        const value = localStorage.getItem(key) ?? "";
        entries.push({ key, value });
        bytes += new Blob([key, value]).size;
      }
      return { available: true, entries, bytes };
    } catch {
      return { available: false, entries: [], bytes: 0 };
    }
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getBackupAgeDays = () => {
    const value = safeGet(BACKUP_KEY);
    if (!value) return null;
    const time = new Date(value).getTime();
    if (!Number.isFinite(time)) return null;
    return Math.max(0, Math.floor((Date.now() - time) / 86400000));
  };

  const announce = (message) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2600);
  };

  function createResetDialog() {
    if (document.getElementById("v14ResetDialog")) return;
    const dialog = document.createElement("dialog");
    dialog.id = "v14ResetDialog";
    dialog.className = "v14-reset-dialog";
    dialog.setAttribute("aria-labelledby", "v14ResetTitle");
    dialog.innerHTML = `
      <form method="dialog">
        <button class="v14-dialog-close" value="cancel" aria-label="閉じる">×</button>
        <p class="eyebrow">端末データの完全初期化</p>
        <h2 id="v14ResetTitle">保存した内容をすべて削除しますか？</h2>
        <p>手続き進捗、メモ、選択地域、表示設定など、このアプリが端末内に保存したデータを削除します。この操作は元に戻せません。</p>
        <label class="v14-confirm-label" for="v14ResetPhrase">確認のため「${RESET_PHRASE}」と入力してください</label>
        <input id="v14ResetPhrase" autocomplete="off" inputmode="text" />
        <div class="v14-dialog-actions">
          <button value="cancel" class="secondary">キャンセル</button>
          <button type="button" data-v14-confirm-reset disabled>完全に削除する</button>
        </div>
      </form>`;
    document.body.append(dialog);

    const input = dialog.querySelector("#v14ResetPhrase");
    const resetButton = dialog.querySelector("[data-v14-confirm-reset]");
    input.addEventListener("input", () => {
      resetButton.disabled = input.value.trim() !== RESET_PHRASE;
    });
    resetButton.addEventListener("click", () => {
      const storage = getIwateStorage();
      if (!storage.available) {
        announce("端末データを削除できませんでした。");
        return;
      }
      try {
        storage.entries.forEach(({ key }) => localStorage.removeItem(key));
        dialog.close();
        announce("端末データを初期化しました。再読み込みします。");
        window.setTimeout(() => location.reload(), 700);
      } catch {
        announce("端末データを削除できませんでした。");
      }
    });
    dialog.addEventListener("close", () => {
      input.value = "";
      resetButton.disabled = true;
    });
  }

  function updatePanel() {
    const size = document.getElementById("v14StorageSize");
    const count = document.getElementById("v14StorageCount");
    const backup = document.getElementById("v14BackupState");
    const reminder = document.getElementById("v14BackupReminder");
    if (!size || !count || !backup || !reminder) return;

    const storage = getIwateStorage();
    const age = getBackupAgeDays();
    size.textContent = storage.available ? formatBytes(storage.bytes) : "確認できません";
    count.textContent = storage.available ? `${storage.entries.length}件` : "確認できません";
    backup.textContent = age === null ? "未実施" : age === 0 ? "今日" : `${age}日前`;

    const needsBackup = storage.available && storage.entries.length > 0 && (age === null || age >= 30);
    reminder.hidden = !needsBackup;
    reminder.textContent = age === null
      ? "保存データがあります。端末データを一度バックアップしてください。"
      : `最後のバックアップから${age}日経過しています。新しいバックアップを推奨します。`;
  }

  function injectPanel() {
    if (document.getElementById("v14SafetyPanel")) return;
    const section = document.createElement("section");
    section.id = "v14SafetyPanel";
    section.className = "v14-safety-panel";
    section.setAttribute("aria-labelledby", "v14SafetyTitle");
    section.innerHTML = `
      <div class="v14-safety-heading">
        <div><p class="eyebrow">保存データの管理</p><h3 id="v14SafetyTitle">バックアップと初期化</h3></div>
        <button type="button" class="secondary" data-v14-refresh>状態を更新</button>
      </div>
      <p id="v14BackupReminder" class="v14-backup-reminder" role="status" hidden></p>
      <dl class="v14-storage-grid">
        <div><dt>保存項目</dt><dd id="v14StorageCount">確認中</dd></div>
        <div><dt>使用容量</dt><dd id="v14StorageSize">確認中</dd></div>
        <div><dt>最終バックアップ</dt><dd id="v14BackupState">確認中</dd></div>
      </dl>
      <div class="v14-safety-actions">
        <button type="button" data-v14-export>今すぐバックアップ</button>
        <button type="button" class="danger" data-v14-reset>端末データを完全初期化</button>
      </div>
      <p class="v14-safety-note">初期化する前に「今すぐバックアップ」を実行することを推奨します。</p>`;

    const settings = document.getElementById("v13Settings");
    (settings?.parentElement || document.querySelector("#releaseStatus .release-status-inner") || document.body).append(section);

    section.querySelector("[data-v14-refresh]").addEventListener("click", () => {
      updatePanel();
      announce("保存状態を更新しました。");
    });
    section.querySelector("[data-v14-export]").addEventListener("click", () => {
      const existing = document.querySelector('[data-v12-action="export"]');
      if (existing) {
        existing.click();
      } else {
        announce("バックアップ機能を開けませんでした。");
      }
      window.setTimeout(updatePanel, 150);
    });
    section.querySelector("[data-v14-reset]").addEventListener("click", () => {
      const dialog = document.getElementById("v14ResetDialog");
      dialog?.showModal();
      dialog?.querySelector("#v14ResetPhrase")?.focus();
    });
    updatePanel();
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest('[data-v12-action="export"]')) {
      window.setTimeout(updatePanel, 200);
    }
  }, true);

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.dataset.appVersion = VERSION;
    createResetDialog();
    injectPanel();
  });
})();
