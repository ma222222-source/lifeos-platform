"use strict";
(() => {
  const find = selector => document.querySelector(selector);
  const serviceDetails = {
    resident: ["住民異動", "転出・転入・転居の届出を確認します。", "原則14日以内"],
    myNumber: ["マイナンバー", "カードの住所変更と継続利用を確認します。", "引越し後"],
    nhi: ["国民健康保険", "国保の脱退・加入または住所変更を確認します。", "原則14日以内"],
    education: ["小・中学校", "在学証明書など転校・転入学手続きを確認します。", "早めに"],
    water: ["水道", "使用停止と使用開始の申込みを確認します。", "引越し前"],
    childcare: ["子育て", "児童手当などの住所異動手続きを確認します。", "15日特例に注意"],
    elderCare: ["介護保険", "認定と資格の引継ぎを確認します。", "原則14日以内"],
    disability: ["障害福祉", "手帳・受給者証・サービスの住所異動を確認します。", "引越し前後"],
    foreignResident: ["外国人住民", "在留カードを持参して住所を届け出ます。", "原則14日以内"],
    medical: ["医療費助成", "受給者証の変更・返却・申請を確認します。", "早めに"],
    pension: ["年金", "加入区分やマイナンバー連携に応じた要否を確認します。", "引越し前後"],
    tax: ["税", "証明書・納付・課税自治体の扱いを確認します。", "必要時"],
    disaster: ["防災・避難", "避難所、警戒情報、ハザードマップを市町村の公式案内で確認します。", "平時に確認"],
    work: ["仕事・生活相談", "就労、生活費、生活困窮に関する相談窓口を確認します。", "困る前に"],
    garbage: ["ごみ・資源", "分別方法、収集日、持込み先を市町村の公式案内で確認します。", "出す前に"]
  };
  const conditionServices = {
    base: ["resident", "pension", "tax"], myNumber: ["myNumber"], nhi: ["nhi"],
    children: ["childcare", "medical"], school: ["education"], elder: ["elderCare"],
    disability: ["disability", "medical"], foreign: ["foreignResident"], water: ["water"]
  };
  const topicDefinitions = {
    moving: { title: "引越し手続きを、条件から整理", lead: "転出元・転入先と家族状況から必要な手続きを作ります。公式情報が不足する項目は推測せず、自治体への確認に分けます。", services: null },
    medical: { title: "医療の手続きを、公式情報で整理", lead: "医療費助成と国民健康保険について、選んだ市町村のEvidence状態と公式窓口をまとめます。", services: ["medical", "nhi"] },
    disaster: { title: "防災・避難情報を、公式情報で整理", lead: "避難所やハザードマップは更新されるため、推測せず選んだ市町村の公式情報へ案内します。", services: ["disaster"] },
    childcare: { title: "子育て手続きを、公式情報で整理", lead: "保育・助成・学校に関する主要手続きを、Evidence状態と公式窓口に分けて表示します。", services: ["childcare", "medical", "education"] },
    work: { title: "仕事・生活の相談先を、公式情報で整理", lead: "生活相談、年金、税に関する確認項目と公式窓口をまとめます。", services: ["work", "pension", "tax"] },
    garbage: { title: "ごみの出し方を、公式情報で整理", lead: "分別・収集日は地域ごとに異なるため、選んだ市町村の公式案内で確認できる形にします。", services: ["garbage"] },
    admin: { title: "行政手続きを、公式情報で整理", lead: "住民異動、マイナンバー、税に関する主要手続きを、Evidence状態と公式窓口に分けて表示します。", services: ["resident", "myNumber", "tax"] }
  };
  let matrix;
  let officialSites = {};
  let activeTopic = "moving";
  const escapeHtml = value => String(value ?? "").replace(/[&<>'"]/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[character]));
  const selectedConditions = () => [...document.querySelectorAll("[data-v40-condition]:checked")].map(input => input.dataset.v40Condition);
  const selectedServices = () => topicDefinitions[activeTopic].services || [...new Set([...conditionServices.base, ...selectedConditions().flatMap(key => conditionServices[key] || [])])];
  const municipalityOptions = selected => Object.keys(matrix.municipalities).map(name => `<option value="${escapeHtml(name)}" ${name === selected ? "selected" : ""}>${escapeHtml(name)}</option>`).join("");

  function syncDestination() {
    const municipality = find("#municipality")?.value;
    const destination = find("#v40To");
    if (municipality && destination && destination.value !== municipality) destination.value = municipality;
  }

  function evidenceStatus(origin, destination, service) {
    const index = matrix.services.indexOf(service);
    if (index < 0) return "VERIFIED_BLOCKED";
    if (activeTopic !== "moving") return matrix.municipalities[destination]?.[index] === "V" ? "VERIFIED" : "VERIFIED_BLOCKED";
    return matrix.municipalities[origin]?.[index] === "V" && matrix.municipalities[destination]?.[index] === "V"
      ? "VERIFIED" : "VERIFIED_BLOCKED";
  }

  function taskMarkup(task) {
    const verified = task.status === "VERIFIED";
    const links = verified
      ? [...new Set(activeTopic === "moving" ? [task.origin, task.destination] : [task.destination])].filter(Boolean).map(name => officialSites[name] ? `<a href="${escapeHtml(officialSites[name])}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}公式 →</a>` : "").join("")
      : `<a href="https://www.pref.iwate.jp/1072757/1076580.html" target="_blank" rel="noopener noreferrer">公式窓口を探す →</a>`;
    return `<article class="v40-task ${verified ? "is-verified" : "is-blocked"}"><span class="v40-status-mark" aria-hidden="true">${verified ? "✓" : "!"}</span><div><div class="v40-task-head"><h4>${escapeHtml(task.title)}</h4><span>${verified ? escapeHtml(task.timing) : "推測禁止"}</span></div><p>${verified ? escapeHtml(task.description) : "自治体固有の期限・必要書類を公式情報だけでは確定できません。公式窓口で確認してください。"}</p><div class="v40-links">${links}</div></div></article>`;
  }

  function buildPlan() {
    const origin = activeTopic === "moving" ? find("#v40From").value : "";
    const destination = find("#v40To").value;
    const tasks = selectedServices().map(service => ({ service, title: serviceDetails[service][0], description: serviceDetails[service][1], timing: serviceDetails[service][2], status: evidenceStatus(origin, destination, service), origin, destination }));
    const verified = tasks.filter(task => task.status === "VERIFIED");
    const blocked = tasks.filter(task => task.status === "VERIFIED_BLOCKED");
    localStorage.setItem("iwate-v40-evidence-plan", JSON.stringify({ topic: activeTopic, origin, destination, conditions: selectedConditions(), tasks, updatedAt: new Date().toISOString() }));
    const result = find("#v40Result");
    result.hidden = false;
    const routeTitle = activeTopic === "moving" ? `${escapeHtml(origin)} → ${escapeHtml(destination)}` : `${escapeHtml(destination)}・${escapeHtml(topicDefinitions[activeTopic].title.replace("を、公式情報で整理", ""))}`;
    result.innerHTML = `<div class="v40-result-head"><div><p class="eyebrow">Iwate v1.0 Evidence結果</p><h3>${routeTitle}</h3></div><button id="v40Print" type="button">印刷</button></div><div class="v40-summary"><div><strong>${verified.length}</strong><span>公式情報で確認済み</span></div><div><strong>${blocked.length}</strong><span>自治体への確認が必要</span></div></div><section><h4 class="v40-group-title verified">確認済み ${verified.length}件</h4>${verified.map(taskMarkup).join("") || '<p class="v40-empty">該当する手続きはありません。</p>'}</section>${blocked.length ? `<section class="v40-blocked"><h4 class="v40-group-title">公式確認が必要 ${blocked.length}件</h4>${blocked.map(taskMarkup).join("")}</section>` : ""}<p class="v40-disclaimer">完了前には、公式確認が必要な項目を含めて再確認してください。情報基準日：${escapeHtml(matrix.cutoff)}</p>`;
    result.focus();
  }

  function restorePlan() {
    try {
      const saved = JSON.parse(localStorage.getItem("iwate-v40-moving-plan"));
      if (!saved) return;
      find("#v40From").value = saved.origin || "";
      find("#v40To").value = saved.destination || "";
      document.querySelectorAll("[data-v40-condition]").forEach(input => { input.checked = (saved.conditions || []).includes(input.dataset.v40Condition); });
    } catch {}
  }

  function openTopic(topic) {
    if (!topicDefinitions[topic]) return;
    activeTopic = topic;
    const moving = topic === "moving";
    const section = find("#movingPlanner");
    section.hidden = false;
    section.classList.toggle("is-local-topic", !moving);
    find("#v40Title").textContent = topicDefinitions[topic].title;
    find("#v40Lead").textContent = topicDefinitions[topic].lead;
    find("#v40Build").textContent = moving ? "手続プランを作る" : "Evidence結果を表示する";
    find("#v40Error").textContent = moving ? "転出元と転入先を選択してください。" : "確認する市町村を選択してください。";
    find("#v40Result").hidden = true;
    const selectedMunicipality = find("#municipality")?.value;
    if (selectedMunicipality) find("#v40To").value = selectedMunicipality;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => (moving ? find("#v40From") : find("#v40To"))?.focus(), 450);
  }

  function initializeTableOfContents() {
    const links = [...document.querySelectorAll("[data-toc-link]")];
    const sections = links.map(link => document.getElementById(link.dataset.tocLink)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach(link => link.classList.toggle("is-active", link.dataset.tocLink === visible.target.id));
    }, { rootMargin: "-125px 0px -58%", threshold: [0, .15, .4] });
    sections.forEach(section => observer.observe(section));
  }

  async function initialize() {
    try {
      const [matrixData, siteData] = await Promise.all([
        fetch("./data/iwate-v1-matrix.json", { cache: "no-store" }).then(response => response.json()),
        fetch("./data/official-sites.json", { cache: "no-store" }).then(response => response.json())
      ]);
      matrix = matrixData;
      officialSites = Object.fromEntries(siteData.sites.map(site => [site.municipality, site.url]));
      find("#v40From").innerHTML = '<option value="">選択してください</option>' + municipalityOptions();
      find("#v40To").innerHTML = '<option value="">選択してください</option>' + municipalityOptions(find("#municipality")?.value || "");
      restorePlan();
      syncDestination();
      find("#v40Loading").hidden = true;
      find("#v40Form").hidden = false;
    } catch (error) {
      find("#v40Loading").textContent = "データを読み込めませんでした。再読み込みしてください。";
      console.error("Iwate v1.0 matrix load failed", error);
    }
  }

  document.addEventListener("change", event => { if (event.target.id === "municipality") syncDestination(); });
  document.addEventListener("click", event => {
    const topicButton = event.target.closest("[data-evidence-topic]");
    if (topicButton) { openTopic(topicButton.dataset.evidenceTopic); return; }
    if (event.target.closest("#v40Close")) { find("#movingPlanner").hidden = true; find("#municipalityQuick")?.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    if (event.target.closest("#v40Build")) {
      if ((activeTopic === "moving" && !find("#v40From").value) || !find("#v40To").value) { find("#v40Error").hidden = false; return; }
      find("#v40Error").hidden = true;
      buildPlan();
    }
    if (event.target.closest("#v40Print")) window.print();
  });
  initialize();
  initializeTableOfContents();
})();
