"use strict";
(() => {
  const VERSION = "1.1.0";
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const announce = (m) => { const t=$("#toast"); if(!t) return; t.textContent=m; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2400); };
  const bytes = () => { let n=0,c=0; try { for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i)||""; if(k.startsWith("iwate")){const v=localStorage.getItem(k)||""; n+=new Blob([k,v]).size;c++;}} } catch{} return {n,c}; };
  const fmt=(n)=>n<1024?`${n} B`:n<1048576?`${(n/1024).toFixed(1)} KB`:`${(n/1048576).toFixed(2)} MB`;

  function makeHomeHub(){
    if($("#v16HomeHub")) return;
    const host=$("#todayDashboard")?.closest("section") || $("main");
    if(!host) return;
    const section=document.createElement("section");
    section.id="v16HomeHub";
    section.className="wrap v16-home-hub";
    section.setAttribute("aria-labelledby","v16HomeTitle");
    section.innerHTML=`<div class="section-heading"><div><p class="eyebrow">まとめて確認</p><h2 id="v16HomeTitle">今日の暮らし</h2></div><button type="button" class="secondary" data-v16-settings>設定センター</button></div>
    <div class="v16-home-grid">
      <button type="button" data-v16-target="#todayDashboard"><small>今日やること</small><strong id="v16TodayText">確認する</strong><span>優先する内容をまとめて表示</span></button>
      <button type="button" data-v16-target="#continueHub"><small>途中の手続き</small><strong id="v16ProgressText">続きから開く</strong><span>保存した進捗へ移動</span></button>
      <button type="button" data-v16-target="#municipalityPanel"><small>地域クイック操作</small><strong id="v16MunicipalityText">市町村を選ぶ</strong><span>公式情報と地域検索へ</span></button>
      <button type="button" data-v16-target="#recentSection"><small>最近見た市町村</small><strong id="v16RecentText">履歴を確認</strong><span>前回の地域へ戻る</span></button>
    </div>`;
    host.before(section);
    section.addEventListener("click",e=>{const s=e.target.closest("[data-v16-target]")?.dataset.v16Target;if(s){const el=$(s); if(el?.hidden) el.hidden=false; el?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});} if(e.target.closest('[data-v16-settings]')) openSettings();});
    refreshHomeHub();
  }
  function refreshHomeHub(){
    const muni=$("#selectedMunicipality")?.textContent?.trim() || $("#municipalityName")?.textContent?.trim();
    if($("#v16MunicipalityText")) $("#v16MunicipalityText").textContent=muni&&muni!=="未選択"?muni:"市町村を選ぶ";
    const progress=$("#todayProgressTitle")?.textContent?.trim(); if(progress&&$("#v16ProgressText")) $("#v16ProgressText").textContent=progress;
    const recents=JSON.parse(localStorage.getItem("iwate-navi-recent-municipalities")||"[]"); if($("#v16RecentText")) $("#v16RecentText").textContent=Array.isArray(recents)&&recents.length?`${recents.length}件の履歴`:"履歴を確認";
  }

  function ensureSettingsDialog(){
    let d=$("#v16SettingsDialog"); if(d) return d;
    d=document.createElement("dialog"); d.id="v16SettingsDialog"; d.className="v16-settings-dialog"; d.setAttribute("aria-labelledby","v16SettingsTitle");
    d.innerHTML=`<div class="v16-settings-shell"><header><div><p class="eyebrow">設定センター</p><h2 id="v16SettingsTitle">設定・データ・サポート</h2></div><button type="button" class="close" data-v16-close aria-label="閉じる">×</button></header>
    <nav class="v16-tabs" aria-label="設定項目"><button data-v16-tab="display" aria-pressed="true">表示</button><button data-v16-tab="data">データ</button><button data-v16-tab="support">サポート</button><button data-v16-tab="about">このアプリ</button></nav>
    <div class="v16-tabpanel" data-v16-panel="display"><h3>表示と操作</h3><div class="v16-setting-row"><span>高コントラスト</span><button type="button" data-v16-action="contrast">切替</button></div><div class="v16-setting-row"><span>動きを減らす</span><button type="button" data-v16-action="motion">切替</button></div><div class="v16-setting-row"><span>初回案内</span><button type="button" data-v16-action="onboarding">もう一度表示</button></div></div>
    <div class="v16-tabpanel" data-v16-panel="data" hidden><h3>バックアップと保存</h3><p id="v16DataSummary"></p><div class="v16-actions"><button data-v16-action="backup">バックアップ</button><button data-v16-action="restore">復元</button><button class="secondary" data-v16-action="print">印刷チェック</button><button class="danger" data-v16-action="reset">完全初期化</button></div></div>
    <div class="v16-tabpanel" data-v16-panel="support" hidden><h3>診断と復旧</h3><div class="v16-actions"><button data-v16-action="diagnostic">診断レポート</button><button data-v16-action="repair">保存データを修復</button><button class="secondary" data-v16-action="reload">再読み込み</button></div></div>
    <div class="v16-tabpanel" data-v16-panel="about" hidden><h3>いわて地域くらし手続きナビ</h3><p>バージョン ${VERSION}</p><p>進捗とメモはこの端末に保存されます。行政情報は必ず公式サイトで最終確認してください。</p><button type="button" data-v16-action="history">更新履歴</button></div></div></div>`;
    document.body.append(d);
    d.addEventListener("click",e=>{
      if(e.target.closest("[data-v16-close]")){d.close();return;}
      const tab=e.target.closest("[data-v16-tab]")?.dataset.v16Tab;
      if(tab){$$('[data-v16-tab]',d).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v16Tab===tab))); $$('[data-v16-panel]',d).forEach(p=>p.hidden=p.dataset.v16Panel!==tab); return;}
      const a=e.target.closest("[data-v16-action]")?.dataset.v16Action; if(a) runAction(a);
    });
    d.addEventListener('keydown',e=>{if(e.key==='Escape') d.close();});
    return d;
  }
  function openSettings(){ const d=ensureSettingsDialog(); const b=bytes(); $("#v16DataSummary").textContent=`保存項目 ${b.c}件・使用容量 ${fmt(b.n)}。最終バックアップ: ${localStorage.getItem('iwate-navi-last-backup')||'未実施'}`; d.showModal(); $('[data-v16-close]',d)?.focus(); }
  function clickFirst(selectors){for(const s of selectors){const el=$(s);if(el){el.click();return true;}}return false;}
  function runAction(a){
    const map={backup:['#v07Export','[data-v12-export]','[data-v14-backup]'],restore:['#v07Import','[data-v12-import]'],diagnostic:['[data-v15-diagnostic]'],repair:['[data-v15-repair]'],history:['[data-v12-history]'],reset:['[data-v14-reset]'],onboarding:['[data-v11-open-guide]'],print:['[data-v12-print]']};
    if(a==='contrast'){document.documentElement.toggleAttribute('data-high-contrast'); localStorage.setItem('iwate-v16-contrast',document.documentElement.hasAttribute('data-high-contrast')?'1':'0'); announce('高コントラスト表示を切り替えました。'); return;}
    if(a==='motion'){document.documentElement.toggleAttribute('data-reduced-motion'); localStorage.setItem('iwate-v16-motion',document.documentElement.hasAttribute('data-reduced-motion')?'1':'0'); announce('動きを減らす設定を切り替えました。'); return;}
    if(a==='reload'){location.reload();return;}
    if(!clickFirst(map[a]||[])){announce('この操作は現在の画面では利用できません。');}
  }

  function enhanceGuide(){
    const content=$("#guideContent"); if(!content || $("#v16GuideTools",content)) return;
    const list=$(".guide-list",content); if(!list) return;
    const tools=document.createElement('section'); tools.id='v16GuideTools'; tools.className='v16-guide-tools'; tools.innerHTML=`<label>手続き内検索<input type="search" id="v16GuideSearch" placeholder="例：住所、保険、学校"></label><div class="v16-guide-filters" role="group" aria-label="状態で絞り込む"><button aria-pressed="true" data-v16-filter="all">すべて</button><button aria-pressed="false" data-v16-filter="pending">未完了</button><button aria-pressed="false" data-v16-filter="completed">完了</button><button aria-pressed="false" data-v16-filter="notApplicable">該当なし</button></div><div class="v16-guide-actions"><button type="button" data-v16-sort>未完了を上へ</button><button type="button" data-v16-openall>すべて表示</button><span id="v16GuideCount" role="status" aria-live="polite"></span></div>`;
    list.before(tools);
    let filter='all',query='';
    const apply=()=>{const rows=$$('li',list);let visible=0;rows.forEach(li=>{const st=li.dataset.v07Status||'pending';const txt=li.textContent.toLowerCase();const ok=(filter==='all'||st===filter)&&(!query||txt.includes(query));li.hidden=!ok;if(ok)visible++;});$('#v16GuideCount').textContent=`${visible}件表示`;};
    tools.addEventListener('input',e=>{if(e.target.id==='v16GuideSearch'){query=e.target.value.trim().toLowerCase();apply();}});
    tools.addEventListener('click',e=>{const f=e.target.closest('[data-v16-filter]')?.dataset.v16Filter;if(f){filter=f;$$('[data-v16-filter]',tools).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v16Filter===f)));apply();}if(e.target.closest('[data-v16-sort]')){$$('li',list).sort((a,b)=>({pending:0,completed:1,notApplicable:2}[a.dataset.v07Status||'pending']-({pending:0,completed:1,notApplicable:2}[b.dataset.v07Status||'pending']))).forEach(li=>list.append(li));apply();}if(e.target.closest('[data-v16-openall]')){$$('li',list).forEach(li=>li.hidden=false);filter='all';query='';$('#v16GuideSearch').value='';$$('[data-v16-filter]',tools).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v16Filter==='all')));apply();}});
    apply();
  }

  function backupReminder(){
    const last=localStorage.getItem('iwate-navi-last-backup'); if(!last) return;
    const days=Math.floor((Date.now()-new Date(last).getTime())/86400000); if(days<30||$("#v16BackupReminder"))return;
    const p=document.createElement('button');p.id='v16BackupReminder';p.className='v16-backup-reminder';p.type='button';p.textContent=`最終バックアップから${days}日経過しています。保存する`;p.addEventListener('click',()=>runAction('backup'));document.body.prepend(p);
  }
  function applySavedSettings(){if(localStorage.getItem('iwate-v16-contrast')==='1')document.documentElement.setAttribute('data-high-contrast','');if(localStorage.getItem('iwate-v16-motion')==='1')document.documentElement.setAttribute('data-reduced-motion','');}
  function init(){applySavedSettings();makeHomeHub();ensureSettingsDialog();backupReminder();const obs=new MutationObserver(()=>{enhanceGuide();refreshHomeHub();});obs.observe(document.body,{childList:true,subtree:true});document.addEventListener('click',e=>{if(e.target.closest('[data-v16-settings]'))openSettings();});document.addEventListener('keydown',e=>{if(e.altKey&&e.key.toLowerCase()==='s'){e.preventDefault();openSettings();}});enhanceGuide();}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
