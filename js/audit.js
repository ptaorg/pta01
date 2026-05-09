const AUDIT_BANKS={
  parent:[
    {axis:"入会",q:"入会届・申込フォームなど、本人の加入意思を示す記録がありますか。",choices:[["ある",0],["不明・確認中",2],["ないが加入扱い",5]]},
    {axis:"会費",q:"PTA会費の請求主体と金額が、学校徴収金とは別に示されていますか。",choices:[["明示されている",0],["一部曖昧",2],["学校徴収金と一体に見える",5]]},
    {axis:"個人情報",q:"学校保有の児童・保護者情報をPTAへ提供する同意を取られていますか。",choices:[["同意記録がある",0],["不明",3],["同意なく提供されている可能性",5]]},
    {axis:"非会員",q:"非会員児童に不利益な扱いがないと説明されていますか。",choices:[["説明あり",0],["不明",2],["不利益が示唆される",4]]},
    {axis:"相談導線",q:"学校・教育委員会へ確認できる窓口が明示されていますか。",choices:[["明示あり",0],["探せば分かる",1],["不明",3]]}
  ],
  officer:[
    {axis:"会則",q:"会則に加入・退会・会費・個人情報の扱いが明記されていますか。",choices:[["明記あり",0],["一部不足",2],["未整備",5]]},
    {axis:"名簿",q:"会員名簿はPTAが適法に取得した情報だけで作成していますか。",choices:[["はい",0],["学校名簿と混在",4],["学校名簿をそのまま利用",5]]},
    {axis:"会計",q:"PTA会費は学校徴収金と分離して管理していますか。",choices:[["分離済み",0],["移行中",2],["一括徴収",5]]},
    {axis:"役員選出",q:"役員選出は会員だけを対象にしていますか。",choices:[["会員のみ",0],["非会員混在の可能性",3],["全保護者対象",5]]},
    {axis:"学校依存",q:"PTA事務を教職員に恒常的に依頼していませんか。",choices:[["依頼していない",0],["一部ある",3],["恒常的",5]]}
  ],
  board:[
    {axis:"学校徴収金",q:"PTA会費と学校徴収金の分離方針がありますか。",choices:[["明確にある",0],["検討中",2],["ない",5]]},
    {axis:"個人情報",q:"学校保有情報をPTAへ提供しない方針・手順がありますか。",choices:[["ある",0],["学校判断に委ねる",3],["ない",5]]},
    {axis:"教職員",q:"勤務時間中のPTA事務従事を防ぐ運用がありますか。",choices:[["ある",0],["一部曖昧",3],["ない",5]]},
    {axis:"行政媒体",q:"学校HP・配布物でPTAを学校制度のように扱わないルールがありますか。",choices:[["ある",0],["曖昧",2],["ない",4]]},
    {axis:"是正通知",q:"各学校へ文書で周知・指導していますか。",choices:[["実施済み",0],["予定あり",2],["未実施",4]]}
  ],
  research:[
    {axis:"原資料",q:"回答本文・PDF・Excel原本を確認していますか。",choices:[["確認済み",0],["一部確認",2],["未確認",5]]},
    {axis:"引用",q:"自治体回答と当会要約を分けて引用していますか。",choices:[["分けている",0],["やや曖昧",2],["混同している",5]]},
    {axis:"時点",q:"回答日・対象年度・質問文との対応を確認していますか。",choices:[["確認済み",0],["一部確認",2],["未確認",4]]},
    {axis:"未確認表示",q:"推測・仮説・資料未確認部分を明示していますか。",choices:[["明示",0],["一部のみ",2],["していない",5]]}
  ]
};
const PROFILE_LABELS={parent:"保護者向け監査",officer:"PTA役員向け監査",board:"教育委員会・学校向け監査",research:"研究者・記者向け監査"};
const PROFILE=window.AUDIT_PROFILE||"parent";
const AUDIT_QUESTIONS=AUDIT_BANKS[PROFILE]||AUDIT_BANKS.parent;
let auditIndex=0, answers=[];
function renderAudit(){const q=AUDIT_QUESTIONS[auditIndex], box=document.getElementById("auditQuestionBox"), steps=document.getElementById("auditSteps"); if(!box||!steps)return; const title=document.getElementById("auditProfileTitle"); if(title)title.textContent=PROFILE_LABELS[PROFILE]||"監査"; steps.innerHTML=AUDIT_QUESTIONS.map((x,i)=>`<li class="${i===auditIndex?'is-active':''}">${i+1}. ${x.axis}</li>`).join(""); box.innerHTML=`<div class="audit-question">${q.q}</div><p class="section-lead">論点：${q.axis}</p>${q.choices.map((c,i)=>`<button class="audit-choice ${answers[auditIndex]?.choice===i?'is-selected':''}" data-choice="${i}">${c[0]}</button>`).join("")}<div class="audit-actions"><button class="btn-soft" id="auditPrev"${auditIndex===0?' disabled':''}>戻る</button><button class="btn-navy" id="auditNext">${auditIndex===AUDIT_QUESTIONS.length-1?'結果を見る':'次へ'}</button></div>`; document.querySelectorAll(".audit-choice").forEach(btn=>btn.onclick=()=>{answers[auditIndex]={choice:+btn.dataset.choice,score:q.choices[+btn.dataset.choice][1],text:q.choices[+btn.dataset.choice][0],axis:q.axis};renderAudit()}); document.getElementById("auditPrev").onclick=()=>{if(auditIndex>0){auditIndex--;renderAudit()}}; document.getElementById("auditNext").onclick=()=>{if(!answers[auditIndex]){alert("回答を選択してください。");return} if(auditIndex<AUDIT_QUESTIONS.length-1){auditIndex++;renderAudit()}else renderResult()}; updateProgress();}
function updateProgress(){const total=answers.reduce((s,a)=>s+(a?.score||0),0), max=AUDIT_QUESTIONS.length*5; const bar=document.getElementById("riskBar"); if(bar)bar.style.width=Math.round(total/max*100)+"%";}
function renderResult(){const total=answers.reduce((s,a)=>s+(a?.score||0),0); const level=total>=18?"高リスク":total>=9?"中リスク":"低リスク"; const cls=total>=18?"danger":total>=9?"warn":"success"; const result=document.getElementById("auditResult"); result.innerHTML=`<div class="audit-result-box"><h3>総合評価：${level}</h3><p>リスク点：${total}点</p><div class="alert ${cls}">${level==="高リスク"?"早急に記録・同意・徴収・学校関与の確認が必要です。":level==="中リスク"?"一部に不明確な運用があります。原資料と運用実態を確認してください。":"大きな危険信号は少ない状態です。ただし記録保存と継続点検が必要です。"}</div><h3>回答一覧</h3><ul>${answers.map((a,i)=>`<li>${AUDIT_QUESTIONS[i].axis}：${a.text}（${a.score}点）</li>`).join("")}</ul><div class="audit-actions"><button class="btn-navy" onclick="location.reload()">もう一度診断する</button><a class="btn-soft" href="../board-responses.html">回答DBを見る</a></div></div>`;}
document.addEventListener("DOMContentLoaded",renderAudit);