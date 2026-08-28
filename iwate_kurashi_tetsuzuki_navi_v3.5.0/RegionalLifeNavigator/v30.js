"use strict";
(() => {
  const VERSION = "3.0.0";
  const AREA_KEY = "iwate-v30-local-area";
  const FOLLOW_KEY = "iwate-v30-feed-follow";
  const $ = (s, r=document) => r.querySelector(s);
  const escapeHTML = (v='') => String(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  let areaData = {municipalities:{}};
  let feedData = {items:[],sources:[]};

  function currentMunicipality(){ return $('#municipality')?.value || localStorage.getItem('iwate-navi-municipality') || ''; }
  function selectedArea(){ try{return JSON.parse(localStorage.getItem(AREA_KEY)||'{}')}catch{return {}} }
  function saveArea(municipality, area){ localStorage.setItem(AREA_KEY, JSON.stringify({municipality,area,updatedAt:new Date().toISOString()})); }
  function formatDate(v){ if(!v)return '未取得'; const d=new Date(v); return Number.isNaN(d.getTime())?v:new Intl.DateTimeFormat('ja-JP',{dateStyle:'medium',timeStyle:'short'}).format(d); }

  function injectUI(){
    const main=$('main'); if(!main || $('#v30RegionHub')) return;
    const section=document.createElement('section');
    section.className='wrap v30-region-hub'; section.id='v30RegionHub';
    section.innerHTML=`
      <div class="section-heading"><div><p class="eyebrow">地域をもっと細かく</p><h2>地域・生活圏を選ぶ</h2></div><p>市町村の次に、普段使う地域を選ぶと検索と最新情報を絞り込めます。</p></div>
      <div class="v30-region-layout">
        <article class="v30-card"><h3>選択中の地域</h3><p id="v30RegionSummary">市町村を選択してください。</p><div id="v30AreaButtons" class="v30-area-buttons"></div><p class="v30-note">生活圏プリセットは検索用の目安です。正式な町字境界ではありません。</p></article>
        <article class="v30-card"><div class="v30-card-head"><div><h3>地域タイムライン</h3><p id="v30FeedFreshness">公式情報の取得状況を確認中</p></div><button type="button" id="v30OpenSources">情報源</button></div><div id="v30Feed" class="v30-feed" aria-live="polite"></div></article>
      </div>
      <div class="v30-five-second"><strong>5秒で探す</strong><button data-v30-action="garbage">ごみ</button><button data-v30-action="medical">病院・医療</button><button data-v30-action="disaster">防災</button><button data-v30-action="procedure">手続き</button><button data-v30-action="event">イベント</button></div>`;
    const anchor=$('.topic-section') || main.firstElementChild; main.insertBefore(section,anchor);

    const dialog=document.createElement('dialog'); dialog.id='v30SourcesDialog'; dialog.innerHTML=`<div class="dialog-header"><div><p class="dialog-eyebrow">最新情報の取り込み</p><h2>公式データ情報源</h2></div><button class="close" type="button" data-v30-close aria-label="閉じる">×</button></div><div class="v30-source-body"><p>公式RSS・オープンデータを更新スクリプトで取得し、出典と取得日時を保持します。</p><div id="v30SourceList"></div><h3>更新方法</h3><code>py scripts/update_official_feeds.py</code><p>更新後にブラウザを再読み込みしてください。取得失敗時は以前のデータを残します。</p></div>`; document.body.append(dialog);
  }

  async function loadData(){
    const [a,f]=await Promise.allSettled([fetch('./data/local-areas.json',{cache:'no-store'}).then(r=>r.json()),fetch('./data/official-feed.json',{cache:'no-store'}).then(r=>r.json())]);
    if(a.status==='fulfilled')areaData=a.value;
    if(f.status==='fulfilled')feedData=f.value;
    renderArea(); renderFeed(); renderSources();
  }

  function renderArea(){
    const municipality=currentMunicipality(); const saved=selectedArea();
    const summary=$('#v30RegionSummary'), box=$('#v30AreaButtons'); if(!summary||!box)return;
    if(!municipality){summary.textContent='地図または市町村一覧から市町村を選択してください。';box.innerHTML='';return;}
    const list=areaData.municipalities?.[municipality]||[];
    const active=saved.municipality===municipality?saved.area:'';
    summary.innerHTML=`<strong>${escapeHTML(municipality)}</strong>${active?` / ${escapeHTML(active)}`:' / 生活圏未選択'}`;
    box.innerHTML=list.length?list.map(area=>`<button type="button" data-v30-area="${escapeHTML(area)}" aria-pressed="${area===active}">${escapeHTML(area)}</button>`).join(''):'<p>この市町村の生活圏プリセットは準備中です。</p>';
  }

  function relevantItems(){
    const municipality=currentMunicipality();
    return (feedData.items||[]).filter(x=>!municipality||x.municipality==='岩手県'||x.municipality===municipality).slice(0,20);
  }
  function renderFeed(){
    const box=$('#v30Feed'), freshness=$('#v30FeedFreshness'); if(!box||!freshness)return;
    freshness.textContent=feedData.updatedAt?`最終取得：${formatDate(feedData.updatedAt)}`:'公式RSSは未取得です';
    const rows=relevantItems();
    box.innerHTML=rows.length?rows.map(item=>`<article><small>${escapeHTML(item.municipality||'公式')}・${escapeHTML(formatDate(item.publishedAt||item.fetchedAt))}</small><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title)}</a><span>情報源：${escapeHTML(item.sourceName||'公式サイト')}</span></article>`).join(''):`<div class="v30-empty"><strong>最新情報データはまだありません</strong><p><code>py scripts/update_official_feeds.py</code> を実行すると、岩手県と対応市町村の公式RSSを取得できます。</p></div>`;
  }
  function renderSources(){ const box=$('#v30SourceList'); if(!box)return; box.innerHTML=(feedData.sources||[]).map(s=>`<article><strong>${escapeHTML(s.name)}</strong><span>${escapeHTML(s.municipality)} / ${escapeHTML(s.type.toUpperCase())}</span><a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">公式配信元 ↗</a></article>`).join(''); }
  function searchAction(action){
    const labels={garbage:'ごみ 収集日 分別',medical:'病院 医療 休日診療',disaster:'防災 避難所 ハザードマップ',procedure:'行政手続き オンライン申請',event:'イベント 募集'};
    const area=selectedArea(); const place=[currentMunicipality(),area.area].filter(Boolean).join(' '); const q=`${place} ${labels[action]||''}`.trim();
    const input=$('#keyword'); if(input){input.value=q; input.scrollIntoView({behavior:'smooth',block:'center'}); input.focus(); if(typeof performSearch==='function')performSearch(q);}
  }
  function bind(){
    document.addEventListener('click',e=>{
      const area=e.target.closest('[data-v30-area]'); if(area){saveArea(currentMunicipality(),area.dataset.v30Area);renderArea();renderFeed();document.dispatchEvent(new CustomEvent('iwate-local-area-selected',{detail:selectedArea()}));}
      const action=e.target.closest('[data-v30-action]'); if(action)searchAction(action.dataset.v30Action);
      if(e.target.closest('#v30OpenSources'))$('#v30SourcesDialog')?.showModal();
      if(e.target.closest('[data-v30-close]'))$('#v30SourcesDialog')?.close();
    });
    document.addEventListener('iwate-municipality-selected',()=>{renderArea();renderFeed();});
    $('#municipality')?.addEventListener('change',()=>{renderArea();renderFeed();});
  }
  document.addEventListener('DOMContentLoaded',async()=>{injectUI();bind();await loadData(); document.documentElement.dataset.appVersion=VERSION;});
})();
