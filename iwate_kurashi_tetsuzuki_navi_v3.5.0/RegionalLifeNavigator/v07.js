'use strict';
(() => {
  const VERSION = 7;
  const PREFIX = 'iwate-navi-v07';
  const statusKey = (guideKey,index) => `${PREFIX}-status-${guideKey}-${index}`;
  const noteKey = guideKey => `${PREFIX}-note-${guideKey}`;
  const allowed = new Set(['pending','completed','notApplicable']);
  const safeStatus = value => allowed.has(value) ? value : 'pending';
  const getStatus = (guideKey,index) => {
    const stored = localStorage.getItem(statusKey(guideKey,index));
    if (stored) return safeStatus(stored);
    return localStorage.getItem(`iwate-navi-${guideKey}-${index}`)==='yes' ? 'completed' : 'pending';
  };
  const setStatus = (guideKey,index,status) => {
    const normalized = safeStatus(status);
    localStorage.setItem(statusKey(guideKey,index),normalized);
    localStorage.setItem(`iwate-navi-${guideKey}-${index}`,normalized==='completed'?'yes':'no');
  };
  const progressFor = guideKey => {
    const guide = guides[guideKey];
    if (!guide) return {completed:0,total:0,excluded:0,pending:0,percentage:100,nextIndex:-1};
    const statuses=guide.items.map((_,index)=>getStatus(guideKey,index));
    const total=statuses.filter(status=>status!=='notApplicable').length;
    const completed=statuses.filter(status=>status==='completed').length;
    const excluded=statuses.filter(status=>status==='notApplicable').length;
    const nextIndex=statuses.findIndex(status=>status==='pending');
    return {completed,total,excluded,pending:Math.max(total-completed,0),percentage:total?Math.round(completed/total*100):100,nextIndex};
  };
  function enhanceGuide(){
    if(!active || !guides[active]) return;
    const guide=guides[active];
    document.querySelectorAll('#guideContent .guide-list li').forEach((li,index)=>{
      const checkbox=li.querySelector('[data-item]');
      const current=getStatus(active,index);
      li.dataset.v07Status=current;
      if(checkbox) checkbox.checked=current==='completed';
      let controls=li.querySelector('.v07-status');
      if(!controls){
        controls=document.createElement('div');controls.className='v07-status';controls.setAttribute('role','group');controls.setAttribute('aria-label',`${guide.items[index][0]}の状態`);
        controls.innerHTML=`<button type="button" data-status="pending">○ 未完了</button><button type="button" data-status="completed">✓ 完了</button><button type="button" data-status="notApplicable">－ 該当なし</button>`;
        li.querySelector('label')?.append(controls);
      }
      controls.querySelectorAll('[data-status]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.status===current)));
    });
    let note=document.querySelector('#guideContent .v07-note');
    if(!note){
      note=document.createElement('section');note.className='v07-note';note.innerHTML=`<label for="v07GuideNote">自分用メモ</label><textarea id="v07GuideNote" maxlength="2000" rows="5" placeholder="必要なものや確認した内容を記録できます"></textarea><div class="v07-note-footer"><span id="v07NoteState" aria-live="polite"></span><span><b id="v07NoteLength">0</b> / 2000</span></div>`;
      document.querySelector('#guideContent .guide-actions')?.before(note);
    }
    const textarea=note.querySelector('textarea');textarea.value=localStorage.getItem(noteKey(active))||'';note.querySelector('#v07NoteLength').textContent=String(textarea.value.length);
    refreshProgress();
  }
  const originalOpenGuide=openGuide;
  openGuide=function(key){originalOpenGuide(key);enhanceGuide();};
  refreshProgress=function(){
    if(!active || !guides[active]) return;
    const p=progressFor(active);
    const progressText=document.querySelector('#progressText');const progressBar=document.querySelector('#progressBar');const next=document.querySelector('#nextAction');
    if(progressText) progressText.textContent=`${p.completed} / ${p.total}`;
    if(progressBar) progressBar.style.width=`${p.percentage}%`;
    let meta=document.querySelector('#guideContent .v07-progress-meta');if(!meta&&progressBar){meta=document.createElement('small');meta.className='v07-progress-meta';progressBar.parentElement?.after(meta)}
    if(meta) meta.textContent=`進捗 ${p.percentage}% ・ 該当なし ${p.excluded}件`;
    if(next){if(p.nextIndex>=0){next.className='next-action';next.innerHTML=`<small>次にやること</small><strong>${guides[active].items[p.nextIndex][0]}</strong>`}else{next.className='next-action is-complete';next.innerHTML='<small>確認完了</small><strong>対象となる項目をすべて確認しました</strong>'}}
    document.querySelector('#focusNextItem')?.toggleAttribute('disabled',p.nextIndex<0);
    document.querySelector('#completeAllItems')?.toggleAttribute('disabled',p.pending===0);
    renderContinueHub?.();renderTodayDashboard?.();
  };
  document.addEventListener('click',event=>{
    const statusButton=event.target.closest('.v07-status [data-status]');
    if(statusButton){const li=statusButton.closest('li');const index=[...li.parentElement.children].indexOf(li);setStatus(active,index,statusButton.dataset.status);li.dataset.v07Status=statusButton.dataset.status;li.querySelectorAll('[data-status]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===statusButton)));const checkbox=li.querySelector('[data-item]');if(checkbox)checkbox.checked=statusButton.dataset.status==='completed';refreshProgress();return;}
    if(event.target.closest('#focusNextItem')){const p=progressFor(active);if(p.nextIndex>=0){const li=document.querySelectorAll('#guideContent .guide-list li')[p.nextIndex];li?.scrollIntoView({behavior:'smooth',block:'center'});li?.querySelector('[data-status="completed"]')?.focus();}}
    if(event.target.closest('#completeAllItems')){guides[active].items.forEach((_,i)=>{if(getStatus(active,i)==='pending')setStatus(active,i,'completed')});enhanceGuide();message('未完了の項目をすべて完了にしました。');}
  },true);
  let noteTimer;
  document.addEventListener('input',event=>{if(event.target.id!=='v07GuideNote')return;const value=event.target.value.slice(0,2000);event.target.value=value;document.querySelector('#v07NoteLength').textContent=String(value.length);const state=document.querySelector('#v07NoteState');state.textContent='入力中…';clearTimeout(noteTimer);noteTimer=setTimeout(()=>{localStorage.setItem(noteKey(active),value);state.textContent='保存しました';setTimeout(()=>{if(state.textContent==='保存しました')state.textContent=''},1500)},300)});
  const originalGetProcedureProgress=getProcedureProgress;
  getProcedureProgress=function(){return Object.entries(guides).map(([key,guide])=>{const p=progressFor(key);return {key,guide,done:p.completed,total:p.total,excluded:p.excluded,ratio:p.total?p.completed/p.total:1}})};
  function injectDataTools(){
    if(document.querySelector('#v07DataTools'))return;
    const section=document.createElement('section');section.id='v07DataTools';section.className='wrap v07-data-tools';section.setAttribute('aria-labelledby','v07DataTitle');section.innerHTML=`<p class="eyebrow">端末内データ</p><h2 id="v07DataTitle">進捗のバックアップ</h2><p>手続き状態、メモ、よく見る地域、最近見た市町村、相談前メモをJSONファイルに保存できます。</p><div class="v07-data-actions"><button id="v07Export" type="button">バックアップを保存</button><button id="v07Import" type="button">バックアップから復元</button><button id="v07Reset" class="danger" type="button">手続き進捗とメモを削除</button><input id="v07ImportFile" type="file" accept="application/json,.json" hidden></div><p id="v07DataStatus" class="v07-status-message" aria-live="polite"></p>`;
    document.querySelector('.how')?.before(section);
    const dialog=document.createElement('dialog');dialog.id='v07Confirm';dialog.className='v07-confirm';dialog.innerHTML='<div class="v07-confirm-inner"><h2>確認</h2><p id="v07ConfirmText"></p><div class="v07-confirm-actions"><button type="button" data-v07-cancel>キャンセル</button><button type="button" class="danger" data-v07-accept>実行する</button></div></div>';document.body.append(dialog);
  }
  const backupObject=()=>{const data={};for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&key.startsWith('iwate-navi'))data[key]=localStorage.getItem(key)}return {app:'いわて地域くらし手続きナビ',schemaVersion:VERSION,exportedAt:new Date().toISOString(),data}};
  function exportBackup(){const backup=backupObject();const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`iwate-kurashi-navi-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);setDataStatus('バックアップを保存しました。');}
  const setDataStatus=text=>{const node=document.querySelector('#v07DataStatus');if(node)node.textContent=text};
  function confirmAction(text,action){const dialog=document.querySelector('#v07Confirm');dialog.querySelector('#v07ConfirmText').textContent=text;dialog._action=action;dialog.showModal();dialog.querySelector('[data-v07-cancel]').focus();}
  function resetProgressV07(){const keys=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&(key.startsWith(`${PREFIX}-status-`)||key.startsWith(`${PREFIX}-note-`)||/^iwate-navi-[^-]+-\d+$/.test(key)))keys.push(key)}keys.forEach(key=>localStorage.removeItem(key));renderContinueHub?.();renderTodayDashboard?.();setDataStatus('手続き進捗とメモを削除しました。');}
  async function importBackup(file){if(!file||file.size>2*1024*1024)throw new Error('2MB以下のJSONファイルを選択してください。');const backup=JSON.parse(await file.text());if(backup?.app!=='いわて地域くらし手続きナビ'||backup?.schemaVersion!==VERSION||!backup.data||typeof backup.data!=='object')throw new Error('有効なv0.7バックアップではありません。');confirmAction('現在の端末内データを、選択したバックアップで置き換えます。',()=>{Object.entries(backup.data).forEach(([key,value])=>{if(key.startsWith('iwate-navi')&&typeof value==='string')localStorage.setItem(key,value)});location.reload()});}
  document.addEventListener('click',event=>{if(event.target.closest('#v07Export'))exportBackup();if(event.target.closest('#v07Import'))document.querySelector('#v07ImportFile')?.click();if(event.target.closest('#v07Reset'))confirmAction('すべての手続き状態と自分用メモを削除します。よく見る地域などは残ります。',resetProgressV07);if(event.target.closest('[data-v07-cancel]'))document.querySelector('#v07Confirm')?.close();if(event.target.closest('[data-v07-accept]')){const dialog=document.querySelector('#v07Confirm');const action=dialog._action;dialog.close();if(typeof action==='function')action();}});
  document.addEventListener('change',event=>{if(event.target.id==='v07ImportFile'){const file=event.target.files?.[0];event.target.value='';importBackup(file).catch(error=>setDataStatus(error.message||'復元できませんでした。'));}});
  injectDataTools();
  renderContinueHub?.();renderTodayDashboard?.();
})();
