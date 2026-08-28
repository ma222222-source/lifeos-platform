'use strict';
(() => {
  const VERSION = '0.8';
  const LIFE_TERMS = [
    ['引っ越した','引っ越し 住所変更 転入 転出'],
    ['子どもが生まれた','出産 出生届 児童手当 子育て'],
    ['結婚した','結婚 氏名変更 住所変更'],
    ['会社を辞めた','退職 健康保険 年金 失業'],
    ['病院を探したい','病院 夜間診療 救急 薬局'],
    ['ごみを出したい','ごみ 分別 収集日 粗大ごみ'],
    ['災害に備えたい','防災 避難所 ハザードマップ'],
    ['介護が必要になった','介護 地域包括支援センター 介護保険']
  ];

  function injectOfflineBanner(){
    if(document.querySelector('#v08OfflineBanner')) return;
    const banner=document.createElement('div');
    banner.id='v08OfflineBanner';
    banner.className='v08-offline-banner';
    banner.setAttribute('role','status');
    banner.setAttribute('aria-live','polite');
    banner.hidden=true;
    banner.innerHTML='<strong>オフラインです</strong><span>保存済みの情報を表示しています。</span>';
    document.body.prepend(banner);
    const update=()=>{banner.hidden=navigator.onLine};
    window.addEventListener('online',update);
    window.addEventListener('offline',update);
    update();
  }

  function injectLifeSearch(){
    if(document.querySelector('#v08LifeSearch')) return;
    const form=document.querySelector('#keywordForm');
    if(!form) return;
    const section=document.createElement('section');
    section.id='v08LifeSearch';
    section.className='v08-life-search';
    section.setAttribute('aria-labelledby','v08LifeSearchTitle');
    section.innerHTML=`<p id="v08LifeSearchTitle">暮らしの言葉から探す</p><div>${LIFE_TERMS.map(([label,query])=>`<button type="button" data-v08-query="${query}">${label}</button>`).join('')}</div>`;
    form.append(section);
  }

  function injectMunicipalityActions(){
    const sheet=document.querySelector('#municipalitySheet');
    if(!sheet || document.querySelector('#v08MunicipalityActions')) return;
    const section=document.createElement('section');
    section.id='v08MunicipalityActions';
    section.className='v08-municipality-actions';
    section.innerHTML=`
      <h4>公式情報と暮らしの案内</h4>
      <div class="v08-official-grid">
        <a id="v08OfficialTop" href="#" target="_blank" rel="noopener noreferrer">市町村公式サイト <span>↗</span></a>
        <button type="button" data-v08-municipality-query="行政手続き 電子申請 届出">行政手続き</button>
        <button type="button" data-v08-municipality-query="防災 避難所 ハザードマップ">防災</button>
        <button type="button" data-v08-municipality-query="ごみ 分別 収集日">ごみ</button>
        <button type="button" data-v08-municipality-query="子育て 保育園 児童手当">子育て</button>
        <button type="button" data-v08-municipality-query="医療 病院 夜間診療">医療</button>
        <button type="button" data-v08-municipality-query="移住 定住 住まい">移住</button>
      </div>
      <p class="v08-official-note">カテゴリ別ページは、検索結果から各市町村の公式情報を優先して確認してください。</p>
      <div class="v08-map-actions">
        <button type="button" id="v08ClearMunicipality">選択を解除</button>
        <button type="button" id="v08ResetMap">岩手県全体へ戻る</button>
      </div>`;
    sheet.append(section);
  }

  function syncMunicipalityPanel(){
    const name=document.querySelector('#municipality')?.value||'';
    const top=document.querySelector('#v08OfficialTop');
    if(top){
      const url=(typeof municipalityUrls!=='undefined' && municipalityUrls[name]) || '';
      top.hidden=!name || !url;
      if(url){ top.href=url; top.firstChild.textContent=`${name}公式サイト `; }
    }
    document.querySelector('#v08ClearMunicipality')?.toggleAttribute('disabled',!name);
  }

  document.addEventListener('click',event=>{
    const life=event.target.closest('[data-v08-query]');
    if(life){
      const input=document.querySelector('#keyword');
      input.value=life.dataset.v08Query;
      performSearch(life.dataset.v08Query);
      return;
    }
    const category=event.target.closest('[data-v08-municipality-query]');
    if(category){
      const name=document.querySelector('#municipality')?.value||'';
      const query=`${name ? name+' ' : ''}${category.dataset.v08MunicipalityQuery}`;
      const input=document.querySelector('#keyword');
      input.value=query;
      performSearch(query);
      return;
    }
    if(event.target.closest('#v08ClearMunicipality')){
      chooseMunicipality('');
      document.querySelector('#municipalitySheet').hidden=true;
      syncMunicipalityPanel();
      return;
    }
    if(event.target.closest('#v08ResetMap')){
      if(typeof setMapZoom==='function') setMapZoom(1);
      const map=document.querySelector('.map-card');
      map?.scrollIntoView({behavior:'smooth',block:'start'});
      message('岩手県全体を表示しました。');
    }
  });

  document.addEventListener('change',event=>{
    if(event.target.id==='municipality') setTimeout(syncMunicipalityPanel,0);
  });

  // Existing selection function is wrapped so map clicks and recent-region buttons also refresh v0.8 controls.
  if(typeof chooseMunicipality==='function'){
    const previous=chooseMunicipality;
    chooseMunicipality=function(name,announce=true){
      const result=previous(name,announce);
      setTimeout(syncMunicipalityPanel,0);
      return result;
    };
  }

  injectOfflineBanner();
  injectLifeSearch();
  injectMunicipalityActions();
  syncMunicipalityPanel();
  document.documentElement.dataset.appVersion=VERSION;
})();
