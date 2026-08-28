'use strict';
(() => {
  const VERSION = '1.2.0';
  const META_KEY = 'iwate-navi-v17-task-meta';
  const PREF_KEY = 'iwate-navi-v17-preferences';
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const $ = (selector, root = document) => root.querySelector(selector);
  const safeJSON = (value, fallback) => { try { return JSON.parse(value); } catch { return fallback; } };
  const readMeta = () => safeJSON(localStorage.getItem(META_KEY) || '{}', {});
  const writeMeta = value => localStorage.setItem(META_KEY, JSON.stringify(value));
  const readPrefs = () => ({ showCompleted: false, dueSoonDays: 7, ...safeJSON(localStorage.getItem(PREF_KEY) || '{}', {}) });
  const writePrefs = value => localStorage.setItem(PREF_KEY, JSON.stringify(value));
  const statusKey = (guide, index) => `iwate-navi-v07-status-${guide}-${index}`;
  const legacyKey = (guide, index) => `iwate-navi-${guide}-${index}`;
  const statusFor = (guide, index) => localStorage.getItem(statusKey(guide, index)) || (localStorage.getItem(legacyKey(guide, index)) === 'yes' ? 'completed' : 'pending');
  const taskId = (guide, index) => `${guide}:${index}`;
  const fmtDate = value => { if (!value) return '未設定'; const d = new Date(`${value}T00:00:00`); return Number.isNaN(d.getTime()) ? '未設定' : new Intl.DateTimeFormat('ja-JP', { year:'numeric', month:'short', day:'numeric', weekday:'short' }).format(d); };
  const daysUntil = value => { if (!value) return null; const today = new Date(); today.setHours(0,0,0,0); const d = new Date(`${value}T00:00:00`); return Number.isNaN(d.getTime()) ? null : Math.ceil((d - today) / 86400000); };
  const priorityRank = { high: 0, normal: 1, low: 2 };
  const priorityLabel = { high: '高', normal: '通常', low: '低' };
  const escapeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  const announce = text => {
    const toast = $('#toast');
    if (toast) { toast.textContent = text; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); }
  };
  const allTasks = () => {
    const meta = readMeta();
    if (typeof guides !== 'object' || !guides) return [];
    return Object.entries(guides).flatMap(([guideKey, guide]) => guide.items.map((item, index) => {
      const id = taskId(guideKey, index);
      return {
        id, guideKey, index,
        guideTitle: guide.title,
        title: item[0],
        detail: item[1],
        timing: item[2] || '',
        status: statusFor(guideKey, index),
        dueDate: meta[id]?.dueDate || '',
        priority: meta[id]?.priority || 'normal',
        personalNote: meta[id]?.personalNote || ''
      };
    }));
  };
  const setStatus = (task, status) => {
    localStorage.setItem(statusKey(task.guideKey, task.index), status);
    localStorage.setItem(legacyKey(task.guideKey, task.index), status === 'completed' ? 'yes' : 'no');
    document.dispatchEvent(new CustomEvent('iwate-task-updated'));
  };
  const setMeta = (id, patch) => {
    const meta = readMeta();
    meta[id] = { ...(meta[id] || {}), ...patch, updatedAt: new Date().toISOString() };
    writeMeta(meta);
    document.dispatchEvent(new CustomEvent('iwate-task-updated'));
  };
  const download = (name, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const csvCell = value => `"${String(value ?? '').replaceAll('"','""')}"`;
  const exportCSV = tasks => {
    const rows = [['カテゴリ','手続き','状態','期限','優先度','目安','メモ'], ...tasks.map(t => [t.guideTitle,t.title,t.status,t.dueDate,priorityLabel[t.priority],t.timing,t.personalNote])];
    download(`iwate-tasks-${new Date().toISOString().slice(0,10)}.csv`, '\ufeff' + rows.map(row => row.map(csvCell).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  };
  const icsEscape = value => String(value ?? '').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
  const dateICS = value => value.replaceAll('-','');
  const exportICS = tasks => {
    const withDates = tasks.filter(t => t.dueDate && t.status === 'pending');
    if (!withDates.length) { announce('期限が設定された未完了項目がありません。'); return; }
    const body = withDates.map(t => `BEGIN:VEVENT\r\nUID:${encodeURIComponent(t.id)}@iwate-navi.local\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}\r\nDTSTART;VALUE=DATE:${dateICS(t.dueDate)}\r\nSUMMARY:${icsEscape(t.title)}\r\nDESCRIPTION:${icsEscape(`${t.guideTitle}\n${t.detail}\n目安: ${t.timing}`)}\r\nEND:VEVENT`).join('\r\n');
    download(`iwate-tasks-${new Date().toISOString().slice(0,10)}.ics`, `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Iwate Kurashi Navi//JA\r\nCALSCALE:GREGORIAN\r\n${body}\r\nEND:VCALENDAR\r\n`, 'text/calendar;charset=utf-8');
  };
  const exportPlanJSON = tasks => {
    const payload = { app:'いわて地域くらし手続きナビ', schemaVersion:17, version:VERSION, exportedAt:new Date().toISOString(), taskMeta:readMeta(), preferences:readPrefs(), taskCount:tasks.length };
    download(`iwate-plan-${new Date().toISOString().slice(0,10)}.json`, JSON.stringify(payload,null,2), 'application/json;charset=utf-8');
  };

  let dialog;
  let state = { query:'', status:'pending', priority:'all', due:'all', sort:'recommended' };
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.id = 'v17PlannerDialog';
    dialog.className = 'v17-planner-dialog';
    dialog.setAttribute('aria-labelledby','v17PlannerTitle');
    dialog.innerHTML = `<div class="v17-planner-shell">
      <header><div><p class="eyebrow">まとめて管理</p><h2 id="v17PlannerTitle">わたしの手続き予定</h2><p>全ての案内を横断して、期限と優先度を管理できます。</p></div><button type="button" class="close" data-v17-close aria-label="閉じる">×</button></header>
      <section class="v17-summary" aria-label="予定の概要">
        <article><small>未完了</small><strong id="v17PendingCount">0</strong></article>
        <article><small>期限超過</small><strong id="v17OverdueCount">0</strong></article>
        <article><small>7日以内</small><strong id="v17SoonCount">0</strong></article>
        <article><small>完了</small><strong id="v17CompletedCount">0</strong></article>
      </section>
      <div class="v17-toolbar">
        <label>検索<input id="v17TaskSearch" type="search" placeholder="手続き名・内容で検索"></label>
        <label>状態<select id="v17StatusFilter"><option value="pending">未完了</option><option value="completed">完了</option><option value="notApplicable">該当なし</option><option value="all">すべて</option></select></label>
        <label>優先度<select id="v17PriorityFilter"><option value="all">すべて</option><option value="high">高</option><option value="normal">通常</option><option value="low">低</option></select></label>
        <label>期限<select id="v17DueFilter"><option value="all">すべて</option><option value="overdue">期限超過</option><option value="today">今日</option><option value="soon">7日以内</option><option value="dated">期限あり</option><option value="none">期限なし</option></select></label>
        <label>並び順<select id="v17Sort"><option value="recommended">おすすめ順</option><option value="due">期限順</option><option value="priority">優先度順</option><option value="category">カテゴリ順</option></select></label>
      </div>
      <div class="v17-export-bar"><button type="button" data-v17-export="csv">CSV保存</button><button type="button" data-v17-export="ics">カレンダー保存</button><button type="button" data-v17-export="json">計画データ保存</button><button type="button" data-v17-print>印刷</button><span id="v17VisibleCount" role="status" aria-live="polite"></span></div>
      <div id="v17TaskList" class="v17-task-list"></div>
    </div>`;
    document.body.append(dialog);
    dialog.addEventListener('click', handleClick);
    dialog.addEventListener('input', handleInput);
    dialog.addEventListener('change', handleInput);
    dialog.addEventListener('keydown', e => { if (e.key === 'Escape') dialog.close(); });
    return dialog;
  }
  const filteredTasks = () => {
    let tasks = allTasks();
    const q = state.query.trim().toLowerCase();
    if (q) tasks = tasks.filter(t => `${t.guideTitle} ${t.title} ${t.detail} ${t.personalNote}`.toLowerCase().includes(q));
    if (state.status !== 'all') tasks = tasks.filter(t => t.status === state.status);
    if (state.priority !== 'all') tasks = tasks.filter(t => t.priority === state.priority);
    if (state.due !== 'all') tasks = tasks.filter(t => {
      const days = daysUntil(t.dueDate);
      if (state.due === 'none') return !t.dueDate;
      if (state.due === 'dated') return Boolean(t.dueDate);
      if (state.due === 'overdue') return days !== null && days < 0;
      if (state.due === 'today') return days === 0;
      if (state.due === 'soon') return days !== null && days >= 0 && days <= 7;
      return true;
    });
    const sorter = {
      recommended: (a,b) => {
        const ad = daysUntil(a.dueDate), bd = daysUntil(b.dueDate);
        const aScore = (a.status === 'pending' ? 0 : 10000) + (priorityRank[a.priority] * 1000) + (ad === null ? 900 : ad);
        const bScore = (b.status === 'pending' ? 0 : 10000) + (priorityRank[b.priority] * 1000) + (bd === null ? 900 : bd);
        return aScore - bScore;
      },
      due: (a,b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'),
      priority: (a,b) => priorityRank[a.priority] - priorityRank[b.priority],
      category: (a,b) => a.guideTitle.localeCompare(b.guideTitle,'ja') || a.index - b.index
    }[state.sort];
    return tasks.sort(sorter);
  };
  function render() {
    const all = allTasks();
    const pending = all.filter(t => t.status === 'pending');
    $('#v17PendingCount',dialog).textContent = pending.length;
    $('#v17OverdueCount',dialog).textContent = pending.filter(t => (daysUntil(t.dueDate) ?? 0) < 0 && t.dueDate).length;
    $('#v17SoonCount',dialog).textContent = pending.filter(t => { const d=daysUntil(t.dueDate); return d !== null && d >= 0 && d <= 7; }).length;
    $('#v17CompletedCount',dialog).textContent = all.filter(t => t.status === 'completed').length;
    const tasks = filteredTasks();
    $('#v17VisibleCount',dialog).textContent = `${tasks.length}件表示`;
    const list = $('#v17TaskList',dialog);
    if (!tasks.length) { list.innerHTML = '<p class="v17-empty">条件に一致する項目はありません。</p>'; return; }
    list.innerHTML = tasks.map(t => {
      const due = daysUntil(t.dueDate);
      const dueClass = due === null ? '' : due < 0 ? 'is-overdue' : due === 0 ? 'is-today' : due <= 7 ? 'is-soon' : '';
      const dueText = due === null ? '期限未設定' : due < 0 ? `${Math.abs(due)}日超過` : due === 0 ? '今日まで' : `${due}日後`;
      return `<article class="v17-task ${dueClass}" data-task-id="${escapeText(t.id)}">
        <div class="v17-task-main"><div class="v17-task-head"><span class="v17-category">${escapeText(t.guideTitle)}</span><span class="v17-priority is-${t.priority}">優先度 ${priorityLabel[t.priority]}</span></div><h3>${escapeText(t.title)}</h3><p>${escapeText(t.detail)}</p><small>${escapeText(t.timing)}</small></div>
        <div class="v17-task-controls">
          <label>状態<select data-v17-field="status"><option value="pending" ${t.status==='pending'?'selected':''}>未完了</option><option value="completed" ${t.status==='completed'?'selected':''}>完了</option><option value="notApplicable" ${t.status==='notApplicable'?'selected':''}>該当なし</option></select></label>
          <label>期限<input type="date" data-v17-field="dueDate" value="${escapeText(t.dueDate)}"><span class="v17-due-label">${escapeText(dueText)}・${escapeText(fmtDate(t.dueDate))}</span></label>
          <label>優先度<select data-v17-field="priority"><option value="high" ${t.priority==='high'?'selected':''}>高</option><option value="normal" ${t.priority==='normal'?'selected':''}>通常</option><option value="low" ${t.priority==='low'?'selected':''}>低</option></select></label>
          <label>自分用メモ<textarea rows="2" maxlength="500" data-v17-field="personalNote" placeholder="電話した日、持ち物など">${escapeText(t.personalNote)}</textarea></label>
          <button type="button" data-v17-open-guide="${escapeText(t.guideKey)}">元の案内を開く</button>
        </div></article>`;
    }).join('');
  }
  function handleInput(e) {
    if (e.target.id === 'v17TaskSearch') { state.query = e.target.value; render(); return; }
    if (e.target.id === 'v17StatusFilter') { state.status = e.target.value; render(); return; }
    if (e.target.id === 'v17PriorityFilter') { state.priority = e.target.value; render(); return; }
    if (e.target.id === 'v17DueFilter') { state.due = e.target.value; render(); return; }
    if (e.target.id === 'v17Sort') { state.sort = e.target.value; render(); return; }
    const field = e.target.dataset.v17Field;
    const card = e.target.closest('[data-task-id]');
    if (!field || !card) return;
    const task = allTasks().find(t => t.id === card.dataset.taskId);
    if (!task) return;
    if (field === 'status') setStatus(task, e.target.value); else setMeta(task.id, { [field]: e.target.value });
    if (field !== 'personalNote') render();
  }
  function handleClick(e) {
    if (e.target.closest('[data-v17-close]')) { dialog.close(); return; }
    const exportType = e.target.closest('[data-v17-export]')?.dataset.v17Export;
    if (exportType) {
      const tasks = filteredTasks();
      if (exportType === 'csv') exportCSV(tasks);
      if (exportType === 'ics') exportICS(tasks);
      if (exportType === 'json') exportPlanJSON(tasks);
      return;
    }
    if (e.target.closest('[data-v17-print]')) { document.documentElement.setAttribute('data-v17-print',''); window.print(); setTimeout(()=>document.documentElement.removeAttribute('data-v17-print'),500); return; }
    const guideKey = e.target.closest('[data-v17-open-guide]')?.dataset.v17OpenGuide;
    if (guideKey && typeof openGuide === 'function') { dialog.close(); openGuide(guideKey); }
  }
  function openPlanner(filter = {}) {
    ensureDialog();
    state = { ...state, ...filter };
    $('#v17StatusFilter',dialog).value = state.status;
    $('#v17PriorityFilter',dialog).value = state.priority;
    $('#v17DueFilter',dialog).value = state.due;
    $('#v17Sort',dialog).value = state.sort;
    $('#v17TaskSearch',dialog).value = state.query;
    render();
    dialog.showModal();
    $('[data-v17-close]',dialog)?.focus();
  }

  function installDashboard() {
    if ($('#v17PlannerSection')) return;
    const release = $('#releaseStatus');
    const section = document.createElement('section');
    section.id = 'v17PlannerSection';
    section.className = 'wrap v17-planner-section';
    section.setAttribute('aria-labelledby','v17PlannerSectionTitle');
    section.innerHTML = `<div class="section-heading"><div><p class="eyebrow">予定を一括管理</p><h2 id="v17PlannerSectionTitle">わたしの手続き計画</h2><p>期限、優先度、今日やることを全ての案内からまとめます。</p></div><button type="button" data-v17-open>予定管理を開く</button></div>
      <div class="v17-dashboard-grid"><button type="button" data-v17-open data-v17-preset="pending"><small>未完了</small><strong id="v17DashPending">0</strong><span>残っている全項目</span></button><button type="button" data-v17-open data-v17-preset="overdue"><small>期限超過</small><strong id="v17DashOverdue">0</strong><span>先に確認が必要</span></button><button type="button" data-v17-open data-v17-preset="soon"><small>7日以内</small><strong id="v17DashSoon">0</strong><span>近い予定</span></button><button type="button" data-v17-open data-v17-preset="high"><small>優先度・高</small><strong id="v17DashHigh">0</strong><span>自分で指定した重要項目</span></button></div>`;
    release?.before(section);
    section.addEventListener('click', e => {
      const button = e.target.closest('[data-v17-open]'); if (!button) return;
      const preset = button.dataset.v17Preset;
      const filters = preset === 'overdue' ? {status:'pending',due:'overdue'} : preset === 'soon' ? {status:'pending',due:'soon'} : preset === 'high' ? {status:'pending',priority:'high',due:'all'} : {status:'pending',priority:'all',due:'all'};
      openPlanner(filters);
    });
    refreshDashboard();
  }
  function refreshDashboard() {
    const tasks = allTasks(); const pending = tasks.filter(t => t.status === 'pending');
    if ($('#v17DashPending')) $('#v17DashPending').textContent = pending.length;
    if ($('#v17DashOverdue')) $('#v17DashOverdue').textContent = pending.filter(t => t.dueDate && daysUntil(t.dueDate) < 0).length;
    if ($('#v17DashSoon')) $('#v17DashSoon').textContent = pending.filter(t => { const d=daysUntil(t.dueDate); return d !== null && d >= 0 && d <= 7; }).length;
    if ($('#v17DashHigh')) $('#v17DashHigh').textContent = pending.filter(t => t.priority === 'high').length;
  }
  function integrateSettings() {
    const settings = $('#v16SettingsDialog'); if (!settings || $('[data-v17-settings-plan]',settings)) return;
    const nav = $('.v16-tabs',settings); const panels = $('.v16-settings-shell',settings);
    if (!nav || !panels) return;
    const tab = document.createElement('button'); tab.type='button'; tab.dataset.v16Tab='plan'; tab.dataset.v17SettingsPlan=''; tab.textContent='予定'; nav.append(tab);
    const panel = document.createElement('div'); panel.className='v16-tabpanel'; panel.dataset.v16Panel='plan'; panel.hidden=true; panel.innerHTML='<h3>予定と出力</h3><p>全手続きの期限・優先度を一か所で管理し、CSVやカレンダーへ保存できます。</p><div class="v16-actions"><button type="button" data-v17-settings-open>予定管理を開く</button><button type="button" data-v17-settings-ics>期限をカレンダー保存</button><button type="button" data-v17-settings-csv>一覧をCSV保存</button></div>';
    panels.append(panel);
    panel.addEventListener('click', e => {
      if (e.target.closest('[data-v17-settings-open]')) { settings.close(); openPlanner(); }
      if (e.target.closest('[data-v17-settings-ics]')) exportICS(allTasks());
      if (e.target.closest('[data-v17-settings-csv]')) exportCSV(allTasks());
    });
  }
  function dueBanner() {
    const pending = allTasks().filter(t => t.status === 'pending');
    const overdue = pending.filter(t => t.dueDate && daysUntil(t.dueDate) < 0).length;
    const today = pending.filter(t => daysUntil(t.dueDate) === 0).length;
    let banner = $('#v17DueBanner');
    if (!overdue && !today) { banner?.remove(); return; }
    if (!banner) { banner = document.createElement('button'); banner.id='v17DueBanner'; banner.className='v17-due-banner'; banner.type='button'; banner.addEventListener('click',()=>openPlanner({status:'pending',due:overdue?'overdue':'today'})); document.body.prepend(banner); }
    banner.textContent = overdue ? `期限を過ぎた手続きが${overdue}件あります。確認する` : `今日が期限の手続きが${today}件あります。確認する`;
  }
  function selfCheck() {
    const checks = {
      guides: typeof guides === 'object' && Object.keys(guides).length > 0,
      storage: (()=>{try{localStorage.setItem('iwate-v17-test','1');localStorage.removeItem('iwate-v17-test');return true;}catch{return false;}})(),
      dialogs: typeof HTMLDialogElement !== 'undefined',
      serviceWorker: 'serviceWorker' in navigator,
      municipalities: Boolean($('#municipalityMap') || $('#map'))
    };
    localStorage.setItem('iwate-navi-v17-selfcheck', JSON.stringify({checkedAt:new Date().toISOString(),checks}));
    return checks;
  }
  function init() {
    installDashboard(); ensureDialog(); integrateSettings(); dueBanner(); selfCheck();
    const observer = new MutationObserver(() => { integrateSettings(); refreshDashboard(); });
    observer.observe(document.body,{childList:true,subtree:true});
    document.addEventListener('iwate-task-updated',()=>{refreshDashboard();dueBanner();if(dialog?.open)render();});
    document.addEventListener('keydown',e=>{if(e.altKey&&e.key.toLowerCase()==='p'){e.preventDefault();openPlanner();}});
    setInterval(refreshDashboard,5000);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded',init) : init();
})();
