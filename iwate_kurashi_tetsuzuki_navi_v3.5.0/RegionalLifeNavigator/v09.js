'use strict';
(() => {
  const VERSION = '0.9';
  const CHECKED_AT = '2026-08-04';
  const SOURCE = '市町村公式サイト';

  const NAME_ALIASES = Object.freeze({
    '金ヶ崎町': '金ケ崎町',
    '金ヶ崎': '金ケ崎町',
    '金ケ崎': '金ケ崎町',
    '陸前高田': '陸前高田市',
    '大船渡': '大船渡市',
    '花巻': '花巻市',
    '北上': '北上市',
    '盛岡': '盛岡市'
  });

  const normalizeMunicipalityName = name => NAME_ALIASES[name] || name || '';

  const isSafeHttpsUrl = value => {
    if (typeof value !== 'string' || !value.trim()) return false;
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === 'https:' && Boolean(url.hostname);
    } catch {
      return false;
    }
  };

  const getOfficialRecord = rawName => {
    const name = normalizeMunicipalityName(rawName);
    const url = typeof municipalityUrls !== 'undefined' ? municipalityUrls[name] : '';
    return Object.freeze({
      name,
      url: isSafeHttpsUrl(url) ? url : '',
      verified: isSafeHttpsUrl(url),
      checkedAt: isSafeHttpsUrl(url) ? CHECKED_AT : null,
      source: isSafeHttpsUrl(url) ? SOURCE : ''
    });
  };

  function injectExternalDialog() {
    if (document.querySelector('#v09ExternalDialog')) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'v09ExternalDialog';
    dialog.className = 'v09-external-dialog';
    dialog.innerHTML = `
      <form method="dialog">
        <p class="v09-dialog-kicker">外部サイトを開きます</p>
        <h2>市町村の公式サイトへ移動します</h2>
        <p id="v09ExternalMessage">このサイトを離れ、新しいタブで公式情報を開きます。</p>
        <div class="v09-dialog-actions">
          <button value="cancel" type="submit">キャンセル</button>
          <button value="open" type="submit" class="v09-primary">公式サイトを開く</button>
        </div>
      </form>`;
    document.body.append(dialog);
    dialog.addEventListener('close', () => {
      if (dialog.returnValue !== 'open') return;
      const url = dialog.dataset.url || '';
      if (isSafeHttpsUrl(url)) window.open(url, '_blank', 'noopener,noreferrer');
      dialog.dataset.url = '';
    });
  }

  function injectTrustPanel() {
    const actions = document.querySelector('#v08MunicipalityActions');
    if (!actions || document.querySelector('#v09TrustPanel')) return;
    const panel = document.createElement('section');
    panel.id = 'v09TrustPanel';
    panel.className = 'v09-trust-panel';
    panel.innerHTML = `
      <div class="v09-trust-heading">
        <div>
          <p>公式情報の信頼表示</p>
          <strong id="v09TrustStatus">市町村を選択してください</strong>
        </div>
        <label class="v09-official-filter">
          <input type="checkbox" id="v09OfficialOnly" checked>
          <span>公式情報のみ表示</span>
        </label>
      </div>
      <dl id="v09TrustMeta" hidden>
        <div><dt>情報源</dt><dd id="v09TrustSource">—</dd></div>
        <div><dt>最終確認</dt><dd id="v09TrustDate">—</dd></div>
      </dl>
      <p id="v09TrustNote">カテゴリ別ページは確認中です。確認済みの公式トップページだけを直接開けます。</p>`;
    actions.prepend(panel);
  }

  function syncTrustPanel() {
    const selected = normalizeMunicipalityName(document.querySelector('#municipality')?.value || '');
    const record = getOfficialRecord(selected);
    const top = document.querySelector('#v08OfficialTop');
    const status = document.querySelector('#v09TrustStatus');
    const meta = document.querySelector('#v09TrustMeta');
    const source = document.querySelector('#v09TrustSource');
    const date = document.querySelector('#v09TrustDate');
    const filter = document.querySelector('#v09OfficialOnly');
    const categoryButtons = document.querySelectorAll('[data-v08-municipality-query]');

    if (top) {
      top.removeAttribute('target');
      top.rel = 'noopener noreferrer';
      top.dataset.v09Official = 'true';
      top.setAttribute('aria-disabled', String(!record.verified));
      top.classList.toggle('is-disabled', !record.verified);
      top.hidden = !selected;
      if (record.verified) {
        top.href = record.url;
        top.innerHTML = `${record.name}公式サイト <span aria-hidden="true">↗</span>`;
      } else {
        top.removeAttribute('href');
        top.textContent = '公式情報を確認中';
      }
    }

    if (!selected) {
      status.textContent = '市町村を選択してください';
      meta.hidden = true;
    } else if (record.verified) {
      status.textContent = '✓ 確認済み';
      status.dataset.state = 'verified';
      meta.hidden = false;
      source.textContent = record.source;
      date.textContent = record.checkedAt;
    } else {
      status.textContent = '公式情報を確認中';
      status.dataset.state = 'pending';
      meta.hidden = true;
    }

    const officialOnly = filter?.checked ?? true;
    categoryButtons.forEach(button => {
      button.hidden = officialOnly;
      button.disabled = false;
      button.title = 'カテゴリ別の公式URLは未検証です。検索結果から公式情報を確認します。';
    });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-v09-official="true"]');
    if (!link) return;
    event.preventDefault();
    if (link.getAttribute('aria-disabled') === 'true') {
      if (typeof message === 'function') message('この公式リンクは現在確認中です。');
      return;
    }
    const url = link.href;
    if (!isSafeHttpsUrl(url)) {
      if (typeof message === 'function') message('安全なURLを確認できませんでした。');
      return;
    }
    const dialog = document.querySelector('#v09ExternalDialog');
    dialog.dataset.url = url;
    const name = normalizeMunicipalityName(document.querySelector('#municipality')?.value || '市町村');
    document.querySelector('#v09ExternalMessage').textContent = `${name}の公式サイトを新しいタブで開きます。`;
    dialog.showModal();
  });

  document.addEventListener('change', event => {
    if (event.target.id === 'v09OfficialOnly' || event.target.id === 'municipality') {
      setTimeout(syncTrustPanel, 0);
    }
  });

  if (typeof chooseMunicipality === 'function') {
    const previousChoose = chooseMunicipality;
    chooseMunicipality = function(name, announce = true) {
      const normalized = normalizeMunicipalityName(name);
      const result = previousChoose(normalized, announce);
      setTimeout(syncTrustPanel, 0);
      return result;
    };
  }

  injectExternalDialog();
  injectTrustPanel();
  syncTrustPanel();
  document.documentElement.dataset.appVersion = VERSION;
})();
