const STORAGE_KEY = "family-tv-shows-v4";
const LEGACY_STORAGE_KEY = "family-tv-shows-v3";
const LEGACY_SEED_DATE = "2026-12-21";

const DEFAULT_SHOWS = [
  {id:"show-1",title:"DoctorX：白色黑手党时代",category:"china",url:"https://haopianwang.com/vodplay/35181-1-1.html",image:"https://p.lzp261211.com/upload/vod/20261010-1/241cefd350adc82909dd849f12d17af4.webp",added:"2026-10-10"},
  {id:"show-3",title:"此刻的生活",category:"china",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",image:"https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp",added:"2026-10-20"},
  {id:"show-2",title:"什么意思夫妇",category:"china",url:"https://dduotv01.top/play/169979#sid=BBA&nid=1",image:"https://image.tmdb.org/t/p/w342/uofN38bDaG3qYeLoerXynlVRHRt.jpg",added:"2026-11-12"},
  {id:"show-4",title:"小城良方",category:"china",url:"https://tv.lxyy.club/#detail",image:"https://image.tmdb.org/t/p/w342/qTWlL4MgEcrzCzEzPpavVSqmTfG.jpg",added:"2026-12-05"},
  {id:"show-5",title:"拾遗",category:"china",url:"https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line",image:"https://www.kanmovie.com/api/image?url=https%3A%2F%2Fhhmage.com%2Fcover%2Fce0d4554dd0bc7f9fba742d2827ffc63.jpg&w=960",added:"2026-12-15"}
];

let shows = loadShows();
let currentCategory = "china";
let editingId = null;
let draggedId = null;
let dragSource = null;
let suppressOpenUntil = 0;

const $ = selector => document.querySelector(selector);
const categoryNames = {china:"中国戏",korea:"韩国戏",hongkong:"香港戏"};

function clone(value){return JSON.parse(JSON.stringify(value));}
function escapeHtml(value){return String(value??"").replace(/[&<>'"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));}
function validDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value||"")?value:new Date().toISOString().slice(0,10);}
function monthKey(value){return validDate(value).slice(0,7);}
function monthLabel(key){const [year,month]=key.split("-");return `${month} - ${year}`;}
function formatDate(value){const [year,month,day]=validDate(value).split("-");return `${year}年${month}月${day}日`;}

function migrateLegacy(saved){
  const migrated = saved.map(item=>({...item,added:validDate(item.added)}));
  DEFAULT_SHOWS.forEach(seed=>{
    const item=migrated.find(entry=>entry.id===seed.id||entry.url===seed.url);
    if(!item)return;
    const isUnchangedSeed=item.title===seed.title&&item.category===seed.category&&item.added===LEGACY_SEED_DATE;
    if(!item.image)item.image=seed.image;
    if(isUnchangedSeed)item.added=seed.added;
  });
  localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));
  return migrated;
}

function loadShows(){
  try{
    const current=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(Array.isArray(current))return current.map(item=>({...item,added:validDate(item.added)}));
    const legacy=JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY));
    if(Array.isArray(legacy))return migrateLegacy(legacy);
  }catch(error){console.warn("无法读取已保存的节目资料",error);}
  const initial=clone(DEFAULT_SHOWS);
  localStorage.setItem(STORAGE_KEY,JSON.stringify(initial));
  return initial;
}

function saveShows(){localStorage.setItem(STORAGE_KEY,JSON.stringify(shows));}
function cardMarkup(show){
  const image=show.image?`<img class="show-image" src="${escapeHtml(show.image)}" alt="" loading="lazy">`:"";
  return `<article class="show-card" data-id="${escapeHtml(show.id)}" data-open="${escapeHtml(show.url)}" draggable="true" tabindex="0" role="link" aria-label="打开 ${escapeHtml(show.title)}">
    <div class="poster">${image}<div class="poster-fallback"><span>${escapeHtml(show.title)}</span></div><span class="drag-tip" aria-hidden="true">☷ 拖动排序</span></div>
    <div class="show-body"><h3>${escapeHtml(show.title)}</h3></div>
  </article>`;
}

function render(){
  const query=$("#searchInput").value.trim().toLowerCase();
  const list=shows.filter(show=>show.category===currentCategory&&(!query||show.title.toLowerCase().includes(query)));
  const groups=new Map();
  list.forEach(show=>{
    const key=monthKey(show.added);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(show);
  });
  const html=[...groups.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([key,items])=>`<section class="month-section" data-month="${key}">
    <h2 class="month-heading">${monthLabel(key)}</h2>
    <div class="cards">${items.map(cardMarkup).join("")}</div>
  </section>`).join("");
  $("#cards").innerHTML=html;
  $("#emptyState").classList.toggle("hidden",list.length>0);
  $("#categoryTitle").textContent=categoryNames[currentCategory];
  $("#countLabel").textContent=`${list.length} 部`;
  document.querySelectorAll(".category").forEach(button=>button.classList.toggle("active",button.dataset.category===currentCategory));
  document.querySelectorAll(".show-image").forEach(image=>image.addEventListener("error",()=>image.classList.add("image-error"),{once:true}));
  renderManageList();
}

function renderManageList(){
  $("#manageList").innerHTML=shows.length?shows.map(show=>`<div class="manage-row" draggable="true" data-drag="${escapeHtml(show.id)}">
    <span class="drag-handle" aria-hidden="true">☷</span><span class="manage-info"><strong>${escapeHtml(show.title)}</strong><small>${categoryNames[show.category]} · ${formatDate(show.added)}</small></span>
    <button class="edit" data-edit="${escapeHtml(show.id)}" type="button">编辑</button><button class="delete" data-delete="${escapeHtml(show.id)}" type="button">删除</button>
  </div>`).join(""):"<p class='hint'>暂无节目</p>";
}

function resetForm(){
  editingId=null;
  $("#adminForm").reset();
  $("#categoryInput").value=currentCategory;
  $("#dateInput").value=new Date().toISOString().slice(0,10);
  $("#saveButton").textContent="保存节目";
  $("#metadataStatus").textContent="";
}

function fillForm(show){
  editingId=show.id;
  $("#titleInput").value=show.title;
  $("#categoryInput").value=show.category;
  $("#dateInput").value=validDate(show.added);
  $("#urlInput").value=show.url;
  $("#imageInput").value=show.image||"";
  $("#saveButton").textContent="更新节目";
  $("#adminForm").scrollIntoView({behavior:"smooth",block:"start"});
}

async function fetchMetadata(){
  const url=$("#urlInput").value.trim();
  if(!url)return alert("请先输入观看网址");
  const button=$("#fetchButton");
  button.disabled=true;
  button.textContent="读取中…";
  try{
    const response=await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}&data.title&data.image.url`);
    const data=await response.json();
    if(data.data?.title)$("#titleInput").value=data.data.title;
    if(data.data?.image?.url)$("#imageInput").value=data.data.image.url;
    $("#metadataStatus").textContent=data.data?.title||data.data?.image?.url?"已读取资料，可以修改后保存。":"没有读到公开资料，请手动填写。";
  }catch{
    $("#metadataStatus").textContent="自动读取失败，请手动填写。";
  }finally{
    button.disabled=false;
    button.textContent="自动读取标题和缩略图";
  }
}

function openAdmin(){$("#adminDialog").showModal();renderManageList();}
function reorder(dragId,targetId,targetMonth){
  if(!dragId||dragId===targetId)return;
  const from=shows.findIndex(show=>show.id===dragId);
  const to=shows.findIndex(show=>show.id===targetId);
  if(from<0||to<0)return;
  const [item]=shows.splice(from,1);
  const targetIndex=shows.findIndex(show=>show.id===targetId);
  shows.splice(targetIndex,0,item);
  if(targetMonth&&monthKey(item.added)!==targetMonth){
    const [year,month]=targetMonth.split("-").map(Number);
    const lastDay=new Date(year,month,0).getDate();
    const day=Math.min(Number(validDate(item.added).slice(8,10)),lastDay);
    item.added=`${targetMonth}-${String(day).padStart(2,"0")}`;
  }
  saveShows();
  render();
}
function clearDrag(){
  document.querySelectorAll(".dragging,.drop-target").forEach(element=>element.classList.remove("dragging","drop-target"));
  draggedId=null;
  dragSource=null;
}

$("#cards").addEventListener("dragstart",event=>{
  const card=event.target.closest(".show-card");
  if(!card)return;
  draggedId=card.dataset.id;
  dragSource="grid";
  card.classList.add("dragging");
  event.dataTransfer.effectAllowed="move";
  event.dataTransfer.setData("text/plain",draggedId);
});
$("#cards").addEventListener("dragover",event=>{
  if(dragSource!=="grid")return;
  event.preventDefault();
  const target=event.target.closest(".show-card");
  document.querySelectorAll(".show-card.drop-target").forEach(card=>card.classList.remove("drop-target"));
  if(target&&target.dataset.id!==draggedId)target.classList.add("drop-target");
});
$("#cards").addEventListener("drop",event=>{
  event.preventDefault();
  const target=event.target.closest(".show-card");
  if(target){
    suppressOpenUntil=Date.now()+500;
    reorder(draggedId,target.dataset.id,target.closest(".month-section")?.dataset.month);
  }
  clearDrag();
});
$("#cards").addEventListener("dragend",()=>{if(draggedId)suppressOpenUntil=Date.now()+500;clearDrag();});

$("#manageList").addEventListener("dragstart",event=>{
  const row=event.target.closest("[data-drag]");
  if(!row)return;
  draggedId=row.dataset.drag;
  dragSource="manage";
  row.classList.add("dragging");
  event.dataTransfer.effectAllowed="move";
  event.dataTransfer.setData("text/plain",draggedId);
});
$("#manageList").addEventListener("dragover",event=>{if(dragSource==="manage")event.preventDefault();});
$("#manageList").addEventListener("drop",event=>{
  event.preventDefault();
  const target=event.target.closest("[data-drag]");
  if(target)reorder(draggedId,target.dataset.drag);
  clearDrag();
});
$("#manageList").addEventListener("dragend",clearDrag);

document.addEventListener("click",event=>{
  const category=event.target.closest(".category");
  if(category){currentCategory=category.dataset.category;render();return;}
  const card=event.target.closest("[data-open]");
  if(card){if(Date.now()>suppressOpenUntil)window.open(card.dataset.open,"_blank","noopener");return;}
  const edit=event.target.closest("[data-edit]");
  if(edit){const show=shows.find(item=>item.id===edit.dataset.edit);if(show)fillForm(show);return;}
  const remove=event.target.closest("[data-delete]");
  if(remove&&confirm("确定删除这个节目吗？")){shows=shows.filter(show=>show.id!==remove.dataset.delete);saveShows();render();}
});
document.addEventListener("keydown",event=>{
  const card=event.target.closest("[data-open]");
  if(card&&(event.key==="Enter"||event.key===" ")){event.preventDefault();window.open(card.dataset.open,"_blank","noopener");}
});

$("#adminButton").addEventListener("click",openAdmin);
$("#closeAdmin").addEventListener("click",()=>$("#adminDialog").close());
$("#fetchButton").addEventListener("click",fetchMetadata);
$("#resetButton").addEventListener("click",resetForm);
$("#searchInput").addEventListener("input",render);
$("#today").textContent=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"long",day:"numeric"}).format(new Date());
$("#adminForm").addEventListener("submit",event=>{
  event.preventDefault();
  const data={title:$("#titleInput").value.trim(),category:$("#categoryInput").value,added:validDate($("#dateInput").value),url:$("#urlInput").value.trim(),image:$("#imageInput").value.trim()};
  if(!data.title||!data.url)return;
  if(editingId)shows=shows.map(show=>show.id===editingId?{...show,...data}:show);
  else shows.push({id:`show-${Date.now()}`,...data});
  saveShows();
  render();
  resetForm();
});

resetForm();
render();
