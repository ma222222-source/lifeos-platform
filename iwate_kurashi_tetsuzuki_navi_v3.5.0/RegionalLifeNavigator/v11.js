"use strict";
(() => {
  const VERSION = "1.0.2";
  const FIRST_RUN_KEY = "iwate-navi-v102-first-run-seen";
  const DIAGNOSTIC_ID = "v11DiagnosticDialog";

  const safeStorage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); return true; } catch { return false; }
    }
  };

  function createButton(label, className = "") {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    if (className) button.className = className;
    return button;
  }

  function ensureFirstRunDialog() {
    if (safeStorage.get(FIRST_RUN_KEY) === "1" || document.querySelector("#v11WelcomeDialog")) return;
    const dialog = document.createElement("dialog");
    dialog.id = "v11WelcomeDialog";
    dialog.className = "v11-dialog";
    dialog.setAttribute("aria-labelledby", "v11WelcomeTitle");
    dialog.innerHTML = `
      <div class="v11-dialog-body">
        <p class="eyebrow">はじめに</p>
        <h2 id="v11WelcomeTitle">3つの方法から探せます</h2>
        <ol class="v11-welcome-steps">
          <li><b>言葉で探す</b><span>「引っ越した」「介護」など、普段の言葉で入力します。</span></li>
          <li><b>地図から探す</b><span>お住まいの市町村を選ぶと、公式情報へ進めます。</span></li>
          <li><b>状況から探す</b><span>近い困りごとを選び、必要なことを順番に確認します。</span></li>
        </ol>
        <p class="v11-note">進捗やメモは、この端末のブラウザ内だけに保存されます。</p>
        <div class="v11-dialog-actions">
          <button type="button" data-v11-action="close-welcome">使い始める</button>
        </div>
      </div>`;
    document.body.append(dialog);
    dialog.addEventListener("click", (event) => {
      if (event.target.closest('[data-v11-action="close-welcome"]')) {
        safeStorage.set(FIRST_RUN_KEY, "1");
        dialog.close();
      }
    });
    requestAnimationFrame(() => dialog.showModal());
  }

  function collectDiagnostics() {
    const swSupported = "serviceWorker" in navigator;
    const swControlled = Boolean(navigator.serviceWorker?.controller);
    const selectedMunicipality = safeStorage.get("iwate-navi-municipality") || "未選択";
    return {
      version: VERSION,
      online: navigator.onLine,
      storage: (() => {
        try {
          localStorage.setItem("iwate-navi-diagnostic-test", "1");
          localStorage.removeItem("iwate-navi-diagnostic-test");
          return "利用可能";
        } catch {
          return "利用不可";
        }
      })(),
      serviceWorker: !swSupported ? "未対応" : swControlled ? "有効" : "未制御",
      viewport: `${window.innerWidth} × ${window.innerHeight}`,
      language: navigator.language || "不明",
      selectedMunicipality,
      userAgent: navigator.userAgent
    };
  }

  function diagnosticsText(data) {
    return [
      `アプリ版: ${data.version}`,
      `通信状態: ${data.online ? "オンライン" : "オフライン"}`,
      `端末内保存: ${data.storage}`,
      `Service Worker: ${data.serviceWorker}`,
      `画面サイズ: ${data.viewport}`,
      `言語: ${data.language}`,
      `選択中の市町村: ${data.selectedMunicipality}`,
      `ブラウザ情報: ${data.userAgent}`
    ].join("\n");
  }

  function ensureDiagnosticDialog() {
    if (document.getElementById(DIAGNOSTIC_ID)) return;
    const dialog = document.createElement("dialog");
    dialog.id = DIAGNOSTIC_ID;
    dialog.className = "v11-dialog v11-diagnostic-dialog";
    dialog.setAttribute("aria-labelledby", "v11DiagnosticTitle");
    dialog.innerHTML = `
      <div class="v11-dialog-body">
        <p class="eyebrow">動作確認</p>
        <h2 id="v11DiagnosticTitle">この端末の診断情報</h2>
        <pre id="v11DiagnosticOutput" tabindex="0"></pre>
        <p class="v11-note">問い合わせ時に、この情報をコピーして共有できます。個人のメモ内容は含みません。</p>
        <div class="v11-dialog-actions v11-dialog-actions-two">
          <button type="button" data-v11-action="copy-diagnostic">コピー</button>
          <button type="button" data-v11-action="close-diagnostic">閉じる</button>
        </div>
      </div>`;
    document.body.append(dialog);
    dialog.addEventListener("click", async (event) => {
      const action = event.target.closest("[data-v11-action]")?.dataset.v11Action;
      if (action === "close-diagnostic") dialog.close();
      if (action === "copy-diagnostic") {
        const text = document.querySelector("#v11DiagnosticOutput")?.textContent || "";
        try {
          await navigator.clipboard.writeText(text);
          event.target.textContent = "コピーしました";
          setTimeout(() => { event.target.textContent = "コピー"; }, 1500);
        } catch {
          window.prompt("次の内容をコピーしてください。", text);
        }
      }
    });
  }

  function openDiagnostics() {
    ensureDiagnosticDialog();
    const output = document.querySelector("#v11DiagnosticOutput");
    if (output) output.textContent = diagnosticsText(collectDiagnostics());
    document.getElementById(DIAGNOSTIC_ID)?.showModal();
  }

  function injectDiagnosticButton() {
    if (document.querySelector("#v11DiagnosticButton")) return;
    const button = createButton("動作確認", "v11-diagnostic-button");
    button.id = "v11DiagnosticButton";
    button.setAttribute("aria-label", "この端末の動作確認情報を開く");
    button.addEventListener("click", openDiagnostics);
    document.body.append(button);
  }

  function showRecoveryNotice(message) {
    if (document.querySelector("#v11RecoveryNotice")) return;
    const notice = document.createElement("div");
    notice.id = "v11RecoveryNotice";
    notice.className = "v11-recovery-notice";
    notice.setAttribute("role", "alert");
    notice.innerHTML = `<strong>一部の処理で問題が発生しました。</strong><span>${message}</span>`;
    const reload = createButton("再読み込み");
    reload.addEventListener("click", () => location.reload());
    notice.append(reload);
    document.body.append(notice);
  }

  function installErrorRecovery() {
    window.addEventListener("error", (event) => {
      console.error("画面処理エラー", event.error || event.message);
      showRecoveryNotice("再読み込みすると復旧する場合があります。");
    });
    window.addEventListener("unhandledrejection", (event) => {
      console.error("未処理のPromiseエラー", event.reason);
      showRecoveryNotice("通信または保存処理に失敗しました。再読み込みしてください。");
    });
  }

  async function registerUpdateHandling() {
    if (!("serviceWorker" in navigator)) return;
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration) return;
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            showUpdateBanner(registration);
          }
        });
      });
      await registration.update();
    } catch (error) {
      console.warn("更新確認に失敗しました。", error);
    }
  }

  function showUpdateBanner(registration) {
    if (document.querySelector("#v11UpdateBanner")) return;
    const banner = document.createElement("div");
    banner.id = "v11UpdateBanner";
    banner.className = "v11-update-banner";
    banner.setAttribute("role", "status");
    banner.innerHTML = "<span>新しい更新を利用できます。</span>";
    const update = createButton("更新する");
    update.addEventListener("click", () => {
      registration.waiting?.postMessage({ type: "SKIP_WAITING" });
      location.reload();
    });
    const later = createButton("あとで", "secondary");
    later.addEventListener("click", () => banner.remove());
    banner.append(update, later);
    document.body.prepend(banner);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.dataset.appVersion = VERSION;
    ensureFirstRunDialog();
    ensureDiagnosticDialog();
    injectDiagnosticButton();
    installErrorRecovery();
    registerUpdateHandling();
  });
})();
