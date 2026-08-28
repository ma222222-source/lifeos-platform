'use strict';
(() => {
  const VERSION = '2.0.0';
  const PROFILE_KEY = 'iwate-navi-v20-profiles';
  const PLAN_KEY = 'iwate-navi-v20-plans';
  const ACTIVE_PROFILE_KEY = 'iwate-navi-v20-active-profile';
  const INSTALL_DISMISSED_KEY = 'iwate-navi-v20-install-dismissed';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const safeJSON = (value, fallback) => { try { return JSON.parse(value); } catch { return fallback; } };
  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const statusKey = (guide, index) => `iwate-navi-v07-status-${guide}-${index}`;
  const statusFor = (guide, index) => localStorage.getItem(statusKey(guide, index)) || (localStorage.getItem(`iwate-navi-${guide}-${index}`) === 'yes' ? 'completed' : 'pending');
  const readProfiles = () => {
    const stored = safeJSON(localStorage.getItem(PROFILE_KEY) || '[]', []);
    return Array.isArray(stored) && stored.length ? stored : [{ id: 'self', name: '自分', relation: '本人', createdAt: new Date().toISOString() }];
  };
  const writeProfiles = profiles => localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  const readPlans = () => safeJSON(localStorage.getItem(PLAN_KEY) || '{}', {});
  const writePlans = plans => localStorage.setItem(PLAN_KEY, JSON.stringify(plans));
  const activeProfileId = () => localStorage.getItem(ACTIVE_PROFILE_KEY) || readProfiles()[0]?.id || 'self';
  const setActiveProfileId = id => localStorage.setItem(ACTIVE_PROFILE_KEY, id);
  const announce = text => {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2800);
  };
  const download = (name, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  };
  const formatDate = value => {
    if (!value) return '未設定';
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? '未設定' : new Intl.DateTimeFormat('ja-JP', { year:'numeric', month:'short', day:'numeric' }).format(date);
  };
  const guideEntries = () => typeof guides === 'object' && guides ? Object.entries(guides) : [];
  const municipalityList = () => typeof municipalityNames !== 'undefined' && Array.isArray(municipalityNames) ? municipalityNames : [];

  let deferredInstallPrompt = null;
  let workspaceDialog = null;
  let commandDialog = null;
  let snapshotDialog = null;
  let lastFocus = null;

  function ensureHeroHub() {
    if ($('#v20HeroHub')) return;
    const main = $('main');
    if (!main) return;
    const section = document.createElement('section');
    section.id = 'v20HeroHub';
    section.className = 'v20-hero-hub wrap';
    section.setAttribute('aria-labelledby', 'v20HeroTitle');
    section.innerHTML = `
      <div class="v20-hero-copy">
        <p class="eyebrow">大型更新 v2.0</p>
        <h2 id="v20HeroTitle">複数の手続きを、家族ごとにまとめて計画</h2>
        <p>引っ越し・出産・介護などを同時に選び、自分の目標日と優先度をまとめて設定できます。</p>
      </div>
      <div class="v20-hero-actions">
        <button type="button" class="v20-primary" data-v20-open-workspace>まとめて計画を作る</button>
        <button type="button" data-v20-command>全体検索 <kbd>Ctrl</kbd>+<kbd>K</kbd></button>
        <button type="button" data-v20-snapshot>共有用まとめを作る</button>
        <button type="button" data-v20-install hidden>アプリとしてインストール</button>
      </div>
      <div class="v20-hero-stats" id="v20HeroStats" aria-live="polite"></div>`;
    main.prepend(section);
    section.addEventListener('click', handleGlobalAction);
    refreshHeroStats();
  }

  function refreshHeroStats() {
    const host = $('#v20HeroStats');
    if (!host) return;
    const profiles = readProfiles();
    const plans = readPlans();
    const active = profiles.find(p => p.id === activeProfileId()) || profiles[0];
    const plan = plans[active?.id] || { guides: [] };
    const taskRows = (plan.guides || []).flatMap(key => (guides?.[key]?.items || []).map((_, index) => ({ key, index })));
    const completed = taskRows.filter(row => statusFor(row.key, row.index) === 'completed').length;
    host.innerHTML = `
      <article><small>管理する人</small><strong>${profiles.length}</strong><span>${escapeHTML(active?.name || '自分')}を表示中</span></article>
      <article><small>選択中の状況</small><strong>${(plan.guides || []).length}</strong><span>まとめて確認</span></article>
      <article><small>計画内の項目</small><strong>${taskRows.length}</strong><span>完了 ${completed}件</span></article>
      <article><small>選択地域</small><strong class="v20-stat-text">${escapeHTML(plan.municipality || localStorage.getItem('iwate-navi-municipality') || '未選択')}</strong><span>公式情報へ接続</span></article>`;
  }

  function ensureWorkspaceDialog() {
    if (workspaceDialog) return workspaceDialog;
    workspaceDialog = document.createElement('dialog');
    workspaceDialog.id = 'v20WorkspaceDialog';
    workspaceDialog.className = 'v20-dialog v20-workspace-dialog';
    workspaceDialog.setAttribute('aria-labelledby', 'v20WorkspaceTitle');
    workspaceDialog.innerHTML = `
      <div class="v20-dialog-shell">
        <header class="v20-dialog-header">
          <div><p class="eyebrow">家族・本人ごとに管理</p><h2 id="v20WorkspaceTitle">まとめて計画センター</h2><p>ここで設定する日付は、法定期限ではなく自分用の目標日です。</p></div>
          <button type="button" class="close" data-v20-close aria-label="閉じる">×</button>
        </header>
        <div class="v20-workspace-grid">
          <aside class="v20-profile-panel">
            <h3>管理する人</h3>
            <div id="v20ProfileList" class="v20-profile-list"></div>
            <button type="button" data-v20-add-profile>人を追加</button>
          </aside>
          <main class="v20-plan-panel">
            <section class="v20-plan-form" aria-labelledby="v20PlanFormTitle">
              <h3 id="v20PlanFormTitle">計画の基本設定</h3>
              <div class="v20-form-grid">
                <label>市町村<select id="v20Municipality"></select></label>
                <label>自分用の目標日<input id="v20TargetDate" type="date"></label>
                <label>優先度<select id="v20Priority"><option value="high">高</option><option value="normal">通常</option><option value="low">低</option></select></label>
                <label>計画名<input id="v20PlanName" maxlength="80" placeholder="例：引っ越しと入園準備"></label>
              </div>
            </section>
            <section aria-labelledby="v20ScenarioTitle">
              <div class="v20-section-heading"><div><h3 id="v20ScenarioTitle">状況を複数選択</h3><p>必要なものを何個でも選べます。</p></div><button type="button" data-v20-clear-scenarios>選択解除</button></div>
              <div id="v20ScenarioPicker" class="v20-scenario-picker"></div>
            </section>
            <section aria-labelledby="v20PlanPreviewTitle">
              <div class="v20-section-heading"><div><h3 id="v20PlanPreviewTitle">計画プレビュー</h3><p id="v20PlanSummary" role="status" aria-live="polite"></p></div></div>
              <div id="v20PlanPreview" class="v20-plan-preview"></div>
            </section>
            <div class="v20-dialog-actions">
              <button type="button" data-v20-save-plan class="v20-primary">この計画を保存</button>
              <button type="button" data-v20-open-planner>予定管理を開く</button>
              <button type="button" data-v20-export-profile>この人の計画を保存</button>
            </div>
          </main>
        </div>
      </div>`;
    document.body.append(workspaceDialog);
    workspaceDialog.addEventListener('click', handleWorkspaceClick);
    workspaceDialog.addEventListener('input', renderWorkspacePreview);
    workspaceDialog.addEventListener('change', renderWorkspacePreview);
    workspaceDialog.addEventListener('close', () => lastFocus?.focus?.());
    return workspaceDialog;
  }

  function openWorkspace() {
    const dialog = ensureWorkspaceDialog();
    lastFocus = document.activeElement;
    renderWorkspace();
    dialog.showModal();
    $('[data-v20-close]', dialog)?.focus();
  }

  function renderWorkspace() {
    const profiles = readProfiles();
    let active = profiles.find(p => p.id === activeProfileId());
    if (!active) { active = profiles[0]; setActiveProfileId(active.id); }
    const plans = readPlans();
    const plan = plans[active.id] || { name:'', municipality:localStorage.getItem('iwate-navi-municipality') || '', targetDate:'', priority:'normal', guides:[] };
    $('#v20ProfileList', workspaceDialog).innerHTML = profiles.map(profile => `
      <button type="button" class="v20-profile ${profile.id === active.id ? 'is-active' : ''}" data-v20-profile="${escapeHTML(profile.id)}" aria-pressed="${profile.id === active.id}">
        <span><strong>${escapeHTML(profile.name)}</strong><small>${escapeHTML(profile.relation || '家族')}</small></span>
        ${profile.id !== 'self' ? `<i data-v20-remove-profile="${escapeHTML(profile.id)}" aria-label="${escapeHTML(profile.name)}を削除">×</i>` : ''}
      </button>`).join('');
    const municipalitySelect = $('#v20Municipality', workspaceDialog);
    municipalitySelect.innerHTML = `<option value="">未選択</option>${municipalityList().map(name => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`).join('')}`;
    municipalitySelect.value = plan.municipality || '';
    $('#v20TargetDate', workspaceDialog).value = plan.targetDate || '';
    $('#v20Priority', workspaceDialog).value = plan.priority || 'normal';
    $('#v20PlanName', workspaceDialog).value = plan.name || '';
    $('#v20ScenarioPicker', workspaceDialog).innerHTML = guideEntries().map(([key, guide]) => `
      <label class="v20-scenario-option">
        <input type="checkbox" value="${escapeHTML(key)}" ${plan.guides?.includes(key) ? 'checked' : ''}>
        <span aria-hidden="true">${escapeHTML(guide.icon)}</span>
        <strong>${escapeHTML(guide.title)}</strong>
        <small>${escapeHTML(guide.summary)}</small>
      </label>`).join('');
    renderWorkspacePreview();
  }

  function currentDraft() {
    return {
      name: $('#v20PlanName', workspaceDialog)?.value.trim() || '',
      municipality: $('#v20Municipality', workspaceDialog)?.value || '',
      targetDate: $('#v20TargetDate', workspaceDialog)?.value || '',
      priority: $('#v20Priority', workspaceDialog)?.value || 'normal',
      guides: $$('#v20ScenarioPicker input:checked', workspaceDialog).map(input => input.value)
    };
  }

  function renderWorkspacePreview() {
    if (!workspaceDialog) return;
    const draft = currentDraft();
    const items = draft.guides.flatMap(key => (guides?.[key]?.items || []).map((item, index) => ({ key, index, item, guide: guides[key] })));
    $('#v20PlanSummary', workspaceDialog).textContent = `${draft.guides.length}種類・${items.length}項目を選択中`;
    $('#v20PlanPreview', workspaceDialog).innerHTML = items.length ? draft.guides.map(key => {
      const guide = guides[key];
      const completed = guide.items.filter((_, index) => statusFor(key, index) === 'completed').length;
      return `<article><div><span aria-hidden="true">${escapeHTML(guide.icon)}</span><div><strong>${escapeHTML(guide.title)}</strong><small>${guide.items.length}項目・完了${completed}件</small></div></div><button type="button" data-v20-open-guide="${escapeHTML(key)}">内容を見る</button></article>`;
    }).join('') : '<p class="v20-empty">状況を選ぶと、ここに計画が表示されます。</p>';
  }

  function saveCurrentPlan() {
    const profiles = readProfiles();
    const active = profiles.find(p => p.id === activeProfileId()) || profiles[0];
    const plans = readPlans();
    const draft = currentDraft();
    plans[active.id] = { ...draft, updatedAt:new Date().toISOString(), version:VERSION };
    writePlans(plans);
    if (draft.municipality) localStorage.setItem('iwate-navi-municipality', draft.municipality);
    const meta = safeJSON(localStorage.getItem('iwate-navi-v17-task-meta') || '{}', {});
    draft.guides.forEach(key => (guides?.[key]?.items || []).forEach((_, index) => {
      const id = `${key}:${index}`;
      meta[id] = { ...(meta[id] || {}), dueDate:draft.targetDate || meta[id]?.dueDate || '', priority:draft.priority, profileId:active.id, updatedAt:new Date().toISOString() };
    }));
    localStorage.setItem('iwate-navi-v17-task-meta', JSON.stringify(meta));
    refreshHeroStats();
    document.dispatchEvent(new CustomEvent('iwate-task-updated'));
    announce('まとめて計画を保存しました。');
  }

  function addProfile() {
    const name = window.prompt('管理する人の名前を入力してください（例：母、子ども、自分）');
    if (!name?.trim()) return;
    const relation = window.prompt('関係を入力してください（例：本人、母、父、子ども）', '家族') || '家族';
    const profiles = readProfiles();
    if (profiles.length >= 6) { announce('管理する人は最大6人です。'); return; }
    const profile = { id:uid(), name:name.trim().slice(0, 40), relation:relation.trim().slice(0, 30), createdAt:new Date().toISOString() };
    profiles.push(profile);
    writeProfiles(profiles);
    setActiveProfileId(profile.id);
    renderWorkspace();
    refreshHeroStats();
  }

  function removeProfile(id) {
    const profiles = readProfiles();
    const target = profiles.find(p => p.id === id);
    if (!target || id === 'self') return;
    if (!window.confirm(`${target.name}の計画設定を削除しますか？\n手続きの完了状態そのものは削除しません。`)) return;
    writeProfiles(profiles.filter(p => p.id !== id));
    const plans = readPlans();
    delete plans[id];
    writePlans(plans);
    setActiveProfileId('self');
    renderWorkspace();
    refreshHeroStats();
  }

  function exportActiveProfile() {
    const profiles = readProfiles();
    const active = profiles.find(p => p.id === activeProfileId()) || profiles[0];
    const plan = readPlans()[active.id] || {};
    const payload = { app:'いわて地域くらし手続きナビ', schemaVersion:20, version:VERSION, exportedAt:new Date().toISOString(), profile:active, plan };
    download(`iwate-plan-${active.name}-${todayISO()}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    announce('この人の計画を保存しました。');
  }

  function ensureCommandDialog() {
    if (commandDialog) return commandDialog;
    commandDialog = document.createElement('dialog');
    commandDialog.id = 'v20CommandDialog';
    commandDialog.className = 'v20-dialog v20-command-dialog';
    commandDialog.setAttribute('aria-labelledby', 'v20CommandTitle');
    commandDialog.innerHTML = `<div class="v20-command-shell"><header><div><p class="eyebrow">すべてを検索</p><h2 id="v20CommandTitle">案内・市町村・機能を探す</h2></div><button type="button" class="close" data-v20-close aria-label="閉じる">×</button></header><label class="v20-command-input"><span class="sr-only">検索</span><input id="v20CommandInput" type="search" placeholder="例：引っ越し、盛岡市、バックアップ"></label><div id="v20CommandResults" class="v20-command-results" role="listbox"></div></div>`;
    document.body.append(commandDialog);
    commandDialog.addEventListener('click', handleCommandClick);
    $('#v20CommandInput', commandDialog).addEventListener('input', renderCommandResults);
    commandDialog.addEventListener('close', () => lastFocus?.focus?.());
    return commandDialog;
  }

  function commandItems() {
    const guideItems = guideEntries().map(([key, guide]) => ({ type:'guide', id:key, title:guide.title, detail:guide.summary, keywords:(guide.keywords || []).join(' ') }));
    const muniItems = municipalityList().map(name => ({ type:'municipality', id:name, title:name, detail:'市町村を地図で選択', keywords:`${name} 公式サイト 地域` }));
    const actions = [
      { type:'action', id:'workspace', title:'まとめて計画を作る', detail:'複数の手続きを家族ごとに管理', keywords:'計画 家族 本人' },
      { type:'action', id:'planner', title:'わたしの手続き予定', detail:'期限・優先度・CSV・カレンダー', keywords:'予定 期限 カレンダー CSV' },
      { type:'action', id:'settings', title:'設定センター', detail:'表示・バックアップ・診断', keywords:'設定 バックアップ 診断' },
      { type:'action', id:'snapshot', title:'共有用まとめを作る', detail:'選択地域と進捗を印刷・保存', keywords:'共有 印刷 まとめ' }
    ];
    return [...actions, ...guideItems, ...muniItems];
  }

  function openCommand() {
    const dialog = ensureCommandDialog();
    lastFocus = document.activeElement;
    dialog.showModal();
    $('#v20CommandInput', dialog).value = '';
    renderCommandResults();
    $('#v20CommandInput', dialog).focus();
  }

  function renderCommandResults() {
    const query = ($('#v20CommandInput', commandDialog)?.value || '').trim().toLowerCase();
    const rows = commandItems().filter(item => !query || `${item.title} ${item.detail} ${item.keywords}`.toLowerCase().includes(query)).slice(0, 30);
    $('#v20CommandResults', commandDialog).innerHTML = rows.length ? rows.map(item => `<button type="button" role="option" data-v20-command-type="${item.type}" data-v20-command-id="${escapeHTML(item.id)}"><span>${item.type === 'guide' ? '案' : item.type === 'municipality' ? '地' : '操'}</span><div><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.detail)}</small></div><b aria-hidden="true">→</b></button>`).join('') : '<p class="v20-empty">一致する項目がありません。</p>';
  }

  function runCommand(type, id) {
    commandDialog?.close();
    if (type === 'guide') {
      document.querySelector(`[data-guide="${CSS.escape(id)}"]`)?.click();
    } else if (type === 'municipality') {
      localStorage.setItem('iwate-navi-municipality', id);
      document.dispatchEvent(new CustomEvent('iwate-municipality-selected', { detail:{ name:id } }));
      $('#mapSection, #map')?.scrollIntoView?.({ behavior:'smooth', block:'start' });
      announce(`${id}を選択しました。`);
    } else if (id === 'workspace') openWorkspace();
    else if (id === 'planner') document.querySelector('[data-v17-open-planner], [data-v16-action="planner"]')?.click();
    else if (id === 'settings') document.querySelector('[data-v16-settings]')?.click();
    else if (id === 'snapshot') openSnapshot();
  }

  function ensureSnapshotDialog() {
    if (snapshotDialog) return snapshotDialog;
    snapshotDialog = document.createElement('dialog');
    snapshotDialog.id = 'v20SnapshotDialog';
    snapshotDialog.className = 'v20-dialog v20-snapshot-dialog';
    snapshotDialog.setAttribute('aria-labelledby', 'v20SnapshotTitle');
    snapshotDialog.innerHTML = `<div class="v20-dialog-shell"><header class="v20-dialog-header"><div><p class="eyebrow">個人情報を確認して共有</p><h2 id="v20SnapshotTitle">共有用まとめ</h2><p>メモ本文は含めません。地域・選択した状況・進捗だけをまとめます。</p></div><button type="button" class="close" data-v20-close aria-label="閉じる">×</button></header><div id="v20SnapshotContent" class="v20-snapshot-content"></div><div class="v20-dialog-actions"><button type="button" data-v20-copy-snapshot>文章をコピー</button><button type="button" data-v20-save-snapshot>HTML保存</button><button type="button" data-v20-print-snapshot>印刷</button></div></div>`;
    document.body.append(snapshotDialog);
    snapshotDialog.addEventListener('click', handleSnapshotClick);
    snapshotDialog.addEventListener('close', () => lastFocus?.focus?.());
    return snapshotDialog;
  }

  function snapshotData() {
    const profiles = readProfiles();
    const active = profiles.find(p => p.id === activeProfileId()) || profiles[0];
    const plan = readPlans()[active.id] || { guides:[] };
    const categories = (plan.guides || []).map(key => {
      const guide = guides[key];
      const statuses = guide.items.map((_, index) => statusFor(key, index));
      return { title:guide.title, total:statuses.length, completed:statuses.filter(s => s === 'completed').length, excluded:statuses.filter(s => s === 'notApplicable').length };
    });
    return { profile:active, plan, categories, generatedAt:new Date().toISOString() };
  }

  function snapshotText(data) {
    const lines = [
      'いわて地域くらし手続きナビ 共有用まとめ',
      `対象：${data.profile.name}（${data.profile.relation}）`,
      `計画名：${data.plan.name || '未設定'}`,
      `市町村：${data.plan.municipality || '未選択'}`,
      `自分用の目標日：${formatDate(data.plan.targetDate)}`,
      '',
      ...data.categories.map(row => `・${row.title}：${row.completed}/${row.total - row.excluded}完了（該当なし${row.excluded}件）`),
      '',
      `作成日時：${new Intl.DateTimeFormat('ja-JP', { dateStyle:'medium', timeStyle:'short' }).format(new Date(data.generatedAt))}`,
      '※期限・必要書類などは、必ず自治体・公的機関の公式情報で最終確認してください。'
    ];
    return lines.join('\n');
  }

  function openSnapshot() {
    const dialog = ensureSnapshotDialog();
    lastFocus = document.activeElement;
    const data = snapshotData();
    $('#v20SnapshotContent', dialog).innerHTML = `<section><h3>${escapeHTML(data.profile.name)}の計画</h3><dl><div><dt>計画名</dt><dd>${escapeHTML(data.plan.name || '未設定')}</dd></div><div><dt>市町村</dt><dd>${escapeHTML(data.plan.municipality || '未選択')}</dd></div><div><dt>目標日</dt><dd>${escapeHTML(formatDate(data.plan.targetDate))}</dd></div></dl></section><section><h3>進捗</h3>${data.categories.length ? `<ul>${data.categories.map(row => `<li><strong>${escapeHTML(row.title)}</strong><span>${row.completed}/${row.total - row.excluded}完了・該当なし${row.excluded}件</span></li>`).join('')}</ul>` : '<p>計画がまだありません。</p>'}</section>`;
    dialog.showModal();
  }

  async function installApp() {
    if (!deferredInstallPrompt) { announce('このブラウザでは、現在インストール操作を利用できません。'); return; }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $('[data-v20-install]')?.setAttribute('hidden', '');
  }

  function handleGlobalAction(event) {
    if (event.target.closest('[data-v20-open-workspace]')) openWorkspace();
    else if (event.target.closest('[data-v20-command]')) openCommand();
    else if (event.target.closest('[data-v20-snapshot]')) openSnapshot();
    else if (event.target.closest('[data-v20-install]')) installApp();
  }

  function handleWorkspaceClick(event) {
    if (event.target.closest('[data-v20-close]')) workspaceDialog.close();
    const profile = event.target.closest('[data-v20-profile]');
    if (profile && !event.target.closest('[data-v20-remove-profile]')) { setActiveProfileId(profile.dataset.v20Profile); renderWorkspace(); refreshHeroStats(); }
    const remove = event.target.closest('[data-v20-remove-profile]');
    if (remove) { event.preventDefault(); event.stopPropagation(); removeProfile(remove.dataset.v20RemoveProfile); }
    if (event.target.closest('[data-v20-add-profile]')) addProfile();
    if (event.target.closest('[data-v20-clear-scenarios]')) { $$('#v20ScenarioPicker input', workspaceDialog).forEach(input => { input.checked = false; }); renderWorkspacePreview(); }
    if (event.target.closest('[data-v20-save-plan]')) saveCurrentPlan();
    if (event.target.closest('[data-v20-export-profile]')) exportActiveProfile();
    if (event.target.closest('[data-v20-open-planner]')) { saveCurrentPlan(); workspaceDialog.close(); document.querySelector('[data-v17-open-planner], [data-v16-action="planner"]')?.click(); }
    const openGuide = event.target.closest('[data-v20-open-guide]');
    if (openGuide) document.querySelector(`[data-guide="${CSS.escape(openGuide.dataset.v20OpenGuide)}"]`)?.click();
  }

  function handleCommandClick(event) {
    if (event.target.closest('[data-v20-close]')) commandDialog.close();
    const item = event.target.closest('[data-v20-command-type]');
    if (item) runCommand(item.dataset.v20CommandType, item.dataset.v20CommandId);
  }

  async function handleSnapshotClick(event) {
    if (event.target.closest('[data-v20-close]')) snapshotDialog.close();
    const data = snapshotData();
    if (event.target.closest('[data-v20-copy-snapshot]')) {
      try { await navigator.clipboard.writeText(snapshotText(data)); announce('共有用まとめをコピーしました。'); }
      catch { announce('コピーできませんでした。'); }
    }
    if (event.target.closest('[data-v20-save-snapshot]')) {
      const html = `<!doctype html><html lang="ja"><meta charset="utf-8"><title>いわて手続きナビ 共有用まとめ</title><style>body{font-family:sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.7}h1{font-size:1.6rem}pre{white-space:pre-wrap}</style><h1>いわて地域くらし手続きナビ 共有用まとめ</h1><pre>${escapeHTML(snapshotText(data))}</pre>`;
      download(`iwate-summary-${todayISO()}.html`, html, 'text/html;charset=utf-8');
    }
    if (event.target.closest('[data-v20-print-snapshot]')) window.print();
  }

  function exposeButtons() {
    const release = $('#releaseStatus .release-status-inner');
    if (!release || $('#v20ReleaseActions')) return;
    const box = document.createElement('div');
    box.id = 'v20ReleaseActions';
    box.className = 'v20-release-actions';
    box.innerHTML = `<button type="button" data-v20-open-workspace>まとめて計画</button><button type="button" data-v20-command>全体検索</button><button type="button" data-v20-snapshot>共有用まとめ</button>`;
    release.append(box);
    box.addEventListener('click', handleGlobalAction);
  }

  function selfCheck() {
    const checks = {
      version: VERSION,
      guides: guideEntries().length,
      municipalities: municipalityList().length,
      localStorage: (() => { try { const k='__iwate_v20_test__'; localStorage.setItem(k,'1'); localStorage.removeItem(k); return true; } catch { return false; } })(),
      serviceWorker: 'serviceWorker' in navigator,
      dialogs: typeof HTMLDialogElement !== 'undefined',
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('iwate-navi-v20-self-check', JSON.stringify(checks));
    return checks;
  }

  function init() {
    ensureHeroHub();
    exposeButtons();
    selfCheck();
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (localStorage.getItem(INSTALL_DISMISSED_KEY) !== '1') $('[data-v20-install]')?.removeAttribute('hidden');
    });
    document.addEventListener('keydown', event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openCommand(); }
      if (event.altKey && event.key.toLowerCase() === 'w') { event.preventDefault(); openWorkspace(); }
    });
    const action = new URLSearchParams(location.search).get('action');
    if (action === 'workspace') window.setTimeout(openWorkspace, 250);
    if (action === 'search') window.setTimeout(openCommand, 250);
    document.addEventListener('iwate-task-updated', refreshHeroStats);
    window.addEventListener('storage', event => { if ([PROFILE_KEY, PLAN_KEY, ACTIVE_PROFILE_KEY].includes(event.key)) refreshHeroStats(); });
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
