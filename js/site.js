const SITE_INDEX=[
  ["トップ","index.html","PTA問題の全体像と入口"],
  ["保護者の方へ","guide-parent.html","入会・会費・個人情報・退会"],
  ["PTA役員の方へ","guide-pta.html","役員リスクと適正化ロードマップ"],
  ["教育委員会・学校へ","guide-board.html","公私分離・職務専念義務・通知文案"],
  ["教育委員会の回答","board-responses.html","全国照会回答データベース・地図"],
  ["全国資料館","national-archive.html","原資料・PDF・Excel"],
  ["論考・調査報告","journal.html","研究ノートと調査報告"],
  ["入会手続","membership.html","みなし加入・契約意思"],
  ["個人情報提供","privacy.html","学校からPTAへの情報提供"],
  ["会費徴収","fee-collection.html","学校徴収金との混在"],
  ["教職員関与","personnel.html","職務専念義務とPTA事務"],
  ["施設利用","facilities.html","学校施設・HP・配布物"],
  ["法制度マップ","law-map.html","関連法令整理"],
  ["判例整理","cases.html","裁判例・行政実例"],
  ["総合分析レポート","report.html","構造分析"],
  ["行政資料整理","administrative-materials.html","通知・行政回答"],
  ["ご支援・寄付","donate.html","活動支援"],
  ["監査システム","audit/index.html","立場別に進む監査アプリ"],
  ["保護者向け監査","audit/parent.html","入会意思・会費・個人情報の監査"],
  ["PTA役員向け監査","audit/officer.html","会則・名簿・会計の監査"],
  ["教育委員会・学校向け監査","audit/board.html","学校徴収金・個人情報・教職員関与の監査"],
  ["研究者・記者向け監査","audit/research.html","原資料確認・引用の監査"],
  ["サイトマップ","sitemap.html","全ページ一覧"]
];
function initMobile(){const b=document.getElementById("hamburger"),o=document.getElementById("mobileOverlay"),c=document.getElementById("closeOverlay");if(!b||!o)return;b.onclick=()=>{o.classList.add("is-open");b.setAttribute("aria-expanded","true")};c&&(c.onclick=()=>{o.classList.remove("is-open");b.setAttribute("aria-expanded","false")});}
function initDropdowns(){document.querySelectorAll(".nav-item.has-dropdown>.nav-link").forEach(link=>{link.addEventListener("click",e=>{e.preventDefault();const item=link.closest(".nav-item");document.querySelectorAll(".nav-item.is-open").forEach(x=>{if(x!==item)x.classList.remove("is-open")});item.classList.toggle("is-open")})});document.addEventListener("click",e=>{if(!e.target.closest(".nav-item"))document.querySelectorAll(".nav-item.is-open").forEach(x=>x.classList.remove("is-open"))})}
function initSearch(){document.querySelectorAll(".search-input").forEach(input=>{const dd=input.parentElement.querySelector(".search-results-dropdown");if(!dd)return;input.addEventListener("input",()=>{const q=input.value.trim();if(q.length<2){dd.classList.remove("is-open");return}const hits=SITE_INDEX.filter(x=>(x[0]+x[2]).includes(q)).slice(0,8);dd.innerHTML=hits.length?hits.map(x=>`<a class="srd-item" href="${x[1]}"><div class="srd-item-title">${x[0]}</div><div class="srd-item-desc">${x[2]}</div></a>`).join(""):`<div class="srd-empty">該当なし</div>`;dd.classList.add("is-open")});});}
document.addEventListener("DOMContentLoaded",()=>{initMobile();initDropdowns();initSearch();});
