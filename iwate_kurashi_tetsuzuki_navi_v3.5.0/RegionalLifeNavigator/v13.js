"use strict";
(() => {
  const VERSION = "1.0.4";
  const KEYS = {
    highContrast: "iwate-navi-high-contrast",
    reducedMotion: "iwate-navi-reduced-motion",
    lastBackup: "iwate-navi-last-device-backup"
  };

  const safeGet = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const safeSet = (key, value) => {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  };
  const asBool = (value) => value === "yes";

  function applySettings() {
    document.documentElement.classList.toggle("v13-high-contrast", asBool(safeGet(KEYS.highContrast)));
    document.documentElement.classList.toggle("v13-reduced-motion", asBool(safeGet(KEYS.reducedMotion)));
  }

  function countIwateEntries() {
    let count = 0;
    let invalidJson = 0;
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith("iwate")) continue;
        count += 1;
        const value = localStorage.getItem(key);
        if (typeof value !== "string") continue;
        const trimmed = value.trim();
        if (!(trimmed.startsWith("{") || trimmed.startsWith("["))) continue;
        try { JSON.parse(trimmed); } catch { invalidJson += 1; }
      }
    } catch {
      return { count: 0, invalidJson: 0, available: false };
    }
    return { count, invalidJson, available: true };
  }

  function formatBackupAge() {
    const value = safeGet(KEYS.lastBackup);
    if (!value) return "未実施";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "日時不明";
    const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / 86400000));
    if (days === 0) return "今日";
    if (days === 1) return "1日前";
    return `${days}日前`;
  }

  function createSwitch(label, description, key, className) {
    const row = document.createElement("label");
    row.className = "v13-setting-row";
    const text = document.createElement("span");
    text.innerHTML = `<b>${label}</b><small>${description}</small>`;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = asBool(safeGet(key));
    input.setAttribute("role", "switch");
    input.setAttribute("aria-label", label);
    input.addEventListener("change", () => {
      safeSet(key, input.checked ? "yes" : "no");
      document.documentElement.classList.toggle(className, input.checked);
      updateSummary();
    });
    row.append(text, input);
    return row;
  }

  function updateSummary() {
    const summary = document.getElementById("v13StateSummary");
    if (!summary) return;
    const data = countIwateEntries();
    const storageText = data.available ? `保存項目 ${data.count}件` : "端末保存を利用できません";
    const validationText = data.invalidJson > 0 ? `・要確認 ${data.invalidJson}件` : "・保存形式 正常";
    summary.textContent = `${storageText}${validationText}・最終バックアップ ${formatBackupAge()}`;
    summary.dataset.state = data.available && data.invalidJson === 0 ? "ok" : "warning";
  }

  function injectSettings() {
    if (document.getElementById("v13Settings")) return;
    const section = document.createElement("section");
    section.id = "v13Settings";
    section.className = "v13-settings";
    section.setAttribute("aria-labelledby", "v13SettingsTitle");
    section.innerHTML = `
      <div class="v13-settings-heading">
        <div><p class="eyebrow">表示と安心設定</p><h3 id="v13SettingsTitle">自分に合う見え方へ</h3></div>
        <p id="v13StateSummary" role="status" aria-live="polite"></p>
      </div>
      <div class="v13-settings-grid" data-v13-settings-grid></div>
      <div class="v13-settings-actions"><button type="button" data-v13-reset>この設定だけ初期値に戻す</button><button type="button" class="secondary" data-v13-refresh>保存状態を再確認</button></div>`;
    const grid = section.querySelector("[data-v13-settings-grid]");
    grid.append(
      createSwitch("高コントラスト", "境界線と文字の差を強くします。", KEYS.highContrast, "v13-high-contrast"),
      createSwitch("動きを減らす", "パネルやカードのアニメーションをほぼ停止します。", KEYS.reducedMotion, "v13-reduced-motion")
    );
    section.querySelector("[data-v13-reset]").addEventListener("click", () => {
      if (!confirm("高コントラストと動きを減らす設定を初期値に戻しますか？")) return;
      safeSet(KEYS.highContrast, "no");
      safeSet(KEYS.reducedMotion, "no");
      applySettings();
      section.querySelectorAll('input[type="checkbox"]').forEach((input) => { input.checked = false; });
      updateSummary();
    });
    section.querySelector("[data-v13-refresh]").addEventListener("click", updateSummary);
    const release = document.querySelector("#releaseStatus .release-status-inner");
    (release || document.querySelector("footer") || document.body).append(section);
    updateSummary();
  }

  function watchBackupButton() {
    document.addEventListener("click", (event) => {
      const action = event.target.closest("[data-v12-action]")?.dataset.v12Action;
      if (action !== "export") return;
      safeSet(KEYS.lastBackup, new Date().toISOString());
      window.setTimeout(updateSummary, 50);
    }, true);
  }

  applySettings();
  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.dataset.appVersion = VERSION;
    injectSettings();
    watchBackupButton();
  });
})();
