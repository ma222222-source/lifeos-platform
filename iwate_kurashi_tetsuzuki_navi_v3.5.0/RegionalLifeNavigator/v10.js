"use strict";
(() => {
  const VERSION = "1.0.1";
  const STORAGE_TEST_KEY = "iwate-navi-storage-test";
  let pendingExternalUrl = "";

  function storageAvailable() {
    try {
      localStorage.setItem(STORAGE_TEST_KEY, "1");
      localStorage.removeItem(STORAGE_TEST_KEY);
      return true;
    } catch (error) {
      console.warn("端末内保存を利用できません。", error);
      return false;
    }
  }

  function updateStorageStatus() {
    const available = storageAvailable();
    const status = document.querySelector("#v10StorageStatus");
    if (status) status.textContent = available ? "この端末内（利用可能）" : "利用できません";
    if (available || document.querySelector("#v10StorageWarning")) return;
    const warning = document.createElement("div");
    warning.id = "v10StorageWarning";
    warning.className = "v10-storage-warning";
    warning.setAttribute("role", "alert");
    warning.textContent = "ブラウザの設定により、進捗やメモをこの端末へ保存できません。";
    document.body.prepend(warning);
  }

  function isExternalHttps(anchor) {
    if (!(anchor instanceof HTMLAnchorElement) || !anchor.href) return false;
    try {
      const url = new URL(anchor.href, location.href);
      return url.protocol === "https:" && url.origin !== location.origin;
    } catch {
      return false;
    }
  }

  function hardenLinks() {
    document.querySelectorAll('a[target="_blank"]').forEach(anchor => {
      anchor.rel = "noopener noreferrer";
    });
  }

  function ensureExternalDialog() {
    if (document.querySelector("#v10ExternalDialog")) return;
    const dialog = document.createElement("dialog");
    dialog.id = "v10ExternalDialog";
    dialog.className = "v10-external-dialog";
    dialog.setAttribute("aria-labelledby", "v10ExternalTitle");
    dialog.innerHTML = `
      <form method="dialog">
        <p class="eyebrow">外部サイト</p>
        <h2 id="v10ExternalTitle">このサービスを離れます</h2>
        <p id="v10ExternalText">新しいタブで外部サイトを開きます。</p>
        <div class="v10-dialog-actions">
          <button type="submit" value="cancel">キャンセル</button>
          <button type="submit" value="open" class="primary">開く</button>
        </div>
      </form>`;
    document.body.append(dialog);
    dialog.addEventListener("close", () => {
      if (dialog.returnValue === "open" && pendingExternalUrl) {
        window.open(pendingExternalUrl, "_blank", "noopener,noreferrer");
      }
      pendingExternalUrl = "";
    });
  }

  document.addEventListener("click", event => {
    const anchor = event.target.closest("a[href]");
    if (!anchor || anchor.dataset.v09Official === "true" || !isExternalHttps(anchor)) return;
    event.preventDefault();
    pendingExternalUrl = anchor.href;
    const dialog = document.querySelector("#v10ExternalDialog");
    const text = document.querySelector("#v10ExternalText");
    if (text) text.textContent = `${new URL(anchor.href).hostname} を新しいタブで開きます。`;
    dialog?.showModal();
  }, true);

  window.addEventListener("storage", event => {
    if (event.key?.startsWith("iwate-navi")) {
      document.querySelector("#v07DataStatus")?.replaceChildren(document.createTextNode("別のタブで保存データが更新されました。再読み込みすると反映されます。"));
    }
  });

  ensureExternalDialog();
  hardenLinks();
  updateStorageStatus();
  document.documentElement.dataset.appVersion = VERSION;
})();
