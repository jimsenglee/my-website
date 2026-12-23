const STORAGE_KEY = "family-tv-shows-v7";
const LEGACY_STORAGE_KEYS = ["family-tv-shows-v6", "family-tv-shows-v5", "family-tv-shows-v4", "family-tv-shows-v3"];

const DEFAULT_SHOWS = [
  {id:"show-doctorx",title:"DoctorX：白色黑手党时代",category:"china",url:"https://haopianwang.com/vodplay/35181-1-1.html",detailUrl:"https://haopianwang.com/voddetail/35181.html",image:"https://p.lzp261211.com/upload/vod/20261010-1/241cefd350adc82909dd849f12d17af4.webp",added:"2026-12-10"},
  {id:"show-kankanya",title:"此刻的生活",category:"china",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",detailUrl:"https://www.kankanya.me/detail/Pamhhk.html",image:"https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp",added:"2026-12-20"},
  {id:"show-kanmovie",title:"拾遗",category:"china",url:"https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line",detailUrl:"https://www.kanmovie.com/detail/www.ryzyw.com~93292",image:"https://www.kanmovie.com/api/image?url=https%3A%2F%2Fpic.ry-pic.com%2Fupload%2Fvod%2F20261220-1%2F9ddef52e9e8413b36a13b10f594a5683.jpg&w=480&ref=https%3A%2F%2Fwww.ryzyw.com%2F",added:"2026-12-15"},
  {id:"show-dduo",title:"唐朝诡事录之长安",category:"china",url:"https://dduotv01.top/play/86255#sid=BBA&nid=1",image:"https://pic8.iqiyipic.com/image/20251106/fb/43/a_100594050_m_601_m5_560_760.jpg",added:"2026-11-12"}
];
const KNOWN_URLS = [
  {pattern:/^https?:\/\/(?:www\.)?haopianwang\.com\/(?:vodplay|voddetail)\/35181(?:-\d+-\d+)?\.html(?:[?#].*)?$/i,show:DEFAULT_SHOWS[0]},
  {pattern:/^https?:\/\/(?:www\.)?dduotv01\.top\/(?:play|detail)\/86255(?:[/?#]|$)/i,show:DEFAULT_SHOWS[3]},
  {pattern:/^https?:\/\/(?:www\.)?kankanya\.me\/(?:play|detail)\/(?:Pamhhk|xMmh)(?:-\d+-\d+)?(?:\.html)?(?:[?#].*)?$/i,show:DEFAULT_SHOWS[1]},
  {pattern:/^https?:\/\/(?:www\.)?kanmovie\.com\/(?:video|detail)\/www\.ryzyw\.com~93292(?:$|[?#])/i,show:DEFAULT_SHOWS[2]}
];
const LEGACY_IDS={"show-1":"show-doctorx","show-3":"show-kankanya","show-5":"show-kanmovie","show-2":"show-dduo"};
const LEGACY_DEFAULTS={
  "show-1":{title:"DoctorX：白色黑手党时代",url:"https://haopianwang.com/vodplay/35181-1-1.html",dates:["2026-12-21","2026-10-10"],images:["","https://haopianwang.com/img-proxy/?url=https%3A%2F%2Fp.lzp261211.com%2Fupload%2Fvod%2F20261010-1%2F241cefd350adc82909dd849f12d17af4.webp&w=720&output=webp&q=85"]},
  "show-3":{title:"此刻的生活",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",dates:["2026-12-21","2026-10-20"],images:["","https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp"]},
  "show-5":{title:"拾遗",url:"https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line",dates:["2026-12-21","2026-12-15"],images:["","https://www.kanmovie.com/api/image?url=https%3A%2F%2Fhhmage.com%2Fcover%2Fce0d4554dd0bc7f9fba742d2827ffc63.jpg&w=960"]},
  "show-2":{title:"什么意思夫妇",url:"https://dduotv01.top/play/169979#sid=BBA&nid=1",dates:["2026-12-21","2026-11-12"],images:[""]}
};

let shows=loadShows();
let currentCategory="china";
let editingId=null;
let draggedId=null;
let reorderMode=false;
let orderBeforeReorder=null;
let lastPrefillUrl="";
let prefillPromise=null;
const $=selector=>document.querySelector(selector);
const categoryNames={china:"中国戏",korea:"韩国戏",hongkong:"香港戏"};

function clone(value){return JSON.parse(JSON.stringify(value));}
function escapeHtml(value){return String(value??"").replace(/[&<>\'"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));}
function validDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value||"")?value:new Date().toISOString().slice(0,10);}
function monthKey(value){return validDate(value).slice(0,7);}
function monthLabel(key){const [year,month]=key.split("-");return `${month} - ${year}`;}
function formatDate(value){const [year,month,day]=validDate(value).split("-");return `${year}年${month}月${day}日`;}
function categoryFallback(category){const prefix=categoryNames[category]||"节目";const names=new Set(shows.filter(show=>show.category===category).map(show=>show.title));let number=1;while(names.has(`${prefix} ${number}`))number++;return `${prefix} ${number}`;}
function saveShows(){localStorage.setItem(STORAGE_KEY,JSON.stringify(shows));}

function migrateLegacy(saved){
  const migrated=[];
  for(const original of saved){
    const item={...original,added:validDate(original.added)};
    if(item.url==="https://tv.lxyy.club/#detail")continue;
    const oldDefault=LEGACY_DEFAULTS[item.id];
    if(oldDefault&&item.id==="show-2"&&item.title===oldDefault.title&&item.url===oldDefault.url&&item.category==="china"&&oldDefault.dates.includes(item.added)&&oldDefault.images.includes(item.image||""))continue;
    const newId=LEGACY_IDS[item.id];
    const newDefault=DEFAULT_SHOWS.find(show=>show.id===newId);
    if(oldDefault&&newDefault&&item.title===oldDefault.title&&item.url===oldDefault.url&&item.category==="china"&&oldDefault.dates.includes(item.added)&&oldDefault.images.includes(item.image||"")){
      Object.assign(item,{id:newDefault.id,title:newDefault.title,url:newDefault.url,image:newDefault.image,added:newDefault.added,detailUrl:newDefault.detailUrl});
    }else if(newDefault){
      item.id=newDefault.id;
      if(!item.detailUrl)item.detailUrl=newDefault.detailUrl;
    }
    migrated.push(item);
  }
  for(const seed of DEFAULT_SHOWS){
    const item=migrated.find(show=>show.id===seed.id||show.url===seed.url);
    if(!item){migrated.push(clone(seed));continue;}
    if(!item.image)item.image=seed.image;
    if(!item.detailUrl&&seed.detailUrl)item.detailUrl=seed.detailUrl;
  }
  localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));
  return migrated;
}
function loadShows(){
  try{
    const current=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(Array.isArray(current))return current.filter(item=>{
      if(item.url==="https://tv.lxyy.club/#detail")return false;
      return !(item.id==="show-2"&&item.title==="什么意思夫妇"&&item.category==="china"&&item.url===LEGACY_DEFAULTS["show-2"].url&&["2026-12-21","2026-11-12"].includes(validDate(item.added))&&["",LEGACY_DEFAULTS["show-2"].images[0]].includes(item.image||""));
    }).map(item=>({...item,added:validDate(item.added)}));
    for(const key of LEGACY_STORAGE_KEYS){const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))return migrateLegacy(saved);}
  }catch(error){console.warn("无法读取已保存的节目资料",error);}
  const initial=clone(DEFAULT_SHOWS);localStorage.setItem(STORAGE_KEY,JSON.stringify(initial));return initial;
}
function resolveKnownUrl(value){try{const url=new URL(value);return KNOWN_URLS.find(item=>item.pattern.test(url.href))?.show||null;}catch{return null;}}
function normalizeImage(value,base){if(!value)return "";try{return new URL(value.replaceAll("&amp;","&"),base).href;}catch{return "";}}
async function readHtmlMetadata(url,signal){
  const response=await fetch(url,{signal,headers:{Accept:"text/html"}});
  if(!response.ok)throw new Error(`来源网站返回 HTTP ${response.status}`);
  const html=await response.text();
  if(/人机验证|captcha|verifyBox/i.test(html))throw new Error("来源网站要求人机验证");
  const documentPage=new DOMParser().parseFromString(html,"text/html");
  const get=(...selectors)=>{for(const selector of selectors){const element=documentPage.querySelector(selector);const value=element?.getAttribute("content")||element?.getAttribute("data-original")||element?.getAttribute("src")||element?.textContent;if(value?.trim())return value.trim();}return "";};
  const rawTitle=get('meta[property="og:title"]','meta[name="twitter:title"]','h1','.title h1','.vod-detail-title')||documentPage.title;
  return {title:rawTitle.replace(/\s*[-_|｜].*$/,'').replace(/\s*\([^)]*\)\s*$/,'').trim(),image:normalizeImage(get('meta[property="og:image"]','meta[name="twitter:image"]','img[data-original]','img.lazyloaded','img.is-is-cached'),url)};
}
async function fetchDduoDetails(url,signal){
  const match=url.match(/\/play\/(\d+)/i);if(!match)throw new Error("无法识别多多影视编号");
  const response=await fetch(`https://dduotv01.top/api.php/web/vod/get_detail?vod_id=${encodeURIComponent(match[1])}`,{signal,headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error(`多多影视接口返回 HTTP ${response.status}`);
  const result=await response.json();const item=result.data?.[0];
  if(result.code!==200||!item)throw new Error(result.msg||"多多影视没有返回节目资料");
  return {title:item.vod_name||"",image:normalizeImage(item.vod_pic,url)};
}
function status(message,isError=false){$("#metadataStatus").textContent=message;$("#metadataStatus").classList.toggle("error",isError);}

function resetForm(){editingId=null;lastPrefillUrl="";prefillPromise=null;$("#adminForm").reset();$("#categoryInput").value=currentCategory;$("#dateInput").value=new Date().toISOString().slice(0,10);$("#titleInput").required=false;status("");}
function fillForm(show){editingId=show.id;lastPrefillUrl=show.url;$("#titleInput").value=show.title;$("#categoryInput").value=show.category;$("#dateInput").value=validDate(show.added);$("#urlInput").value=show.url;$("#imageInput").value=show.image||"";$("#adminForm").scrollIntoView({behavior:"smooth",block:"start"});}
function updateUrlPreview(){
  const input=$("#urlInput").value.trim();if(!input)return;
  const known=resolveKnownUrl(input);
  if(known){$("#titleInput").value=known.title;$("#imageInput").value=known.image;$("#categoryInput").value=known.category;if(!editingId)$("#dateInput").value=known.added;status(`已识别“${known.title}”，标题和海报已填入。保存时使用播放器网址。`);return;}
  const fallback=categoryFallback($("#categoryInput").value);$("#titleInput").value=fallback;$("#imageInput").value="";
  status(`网址已记录。点击“自动读取标题和缩略图”重试；无资料时将保存为“${fallback}”，海报显示该名称。`);
}
async function prefillFromUrl(force=false){
  const input=$("#urlInput").value.trim();if(!input)return false;
  let url;try{url=new URL(input);if(!["http:","https:"].includes(url.protocol))throw new Error();}catch{status("请输入有效的网址。",true);return false;}
  if(!force&&lastPrefillUrl===url.href&&$("#titleInput").value.trim())return prefillPromise||true;
  lastPrefillUrl=url.href;
  const known=resolveKnownUrl(url.href);
  const fallback=known?.title||categoryFallback($("#categoryInput").value);
  if(known){
    $("#titleInput").value=known.title;$("#imageInput").value=known.image;$("#categoryInput").value=known.category;
    if(!editingId)$("#dateInput").value=known.added;
    if(/\/(?:detail|voddetail)\//i.test(url.pathname)){
      const playerUrl=/(^|\.)kankanya\.me$/i.test(url.hostname)?url.href.replace(/\/detail\/([^/?#]+)(?:\.html)?/i,"/play/$1-1-1.html"):known.url;
      $("#urlInput").value=playerUrl;
    }
    status("已识别节目，标题和海报已填入。保存时使用播放器网址。",false);return true;
  }
  const button=$("#fetchButton");button.disabled=true;button.textContent="正在读取，请稍候…";status("正在尝试读取节目资料；网址已自动保留，读取结束后会显示结果。");
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);
  prefillPromise=(async()=>{
    try{
      let metadata={title:"",image:""};
      try{
        if(/(^|\.)dduotv01\.top$/i.test(url.hostname))metadata=await fetchDduoDetails(url.href,controller.signal);
        else if(/(^|\.)haopianwang\.com$/i.test(url.hostname)||/(^|\.)kanmovie\.com$/i.test(url.hostname))metadata=await readHtmlMetadata(url.href,controller.signal);
        else if(/(^|\.)kankanya\.me$/i.test(url.hostname)){throw new Error("看看看页面要求人机验证");}
      }catch(error){if(error.name==="AbortError")throw error;}
      if(!metadata.title&&!metadata.image){
        const serviceUrl=`https://api.microlink.io/?url=${encodeURIComponent(url.href)}&data.title=true&data.image.url=true`;
        const response=await fetch(serviceUrl,{signal:controller.signal});const result=await response.json();
        if(!response.ok||result.status!=="success")throw new Error(result.message||`读取服务 HTTP ${response.status}`);
        metadata={title:result.data?.title||"",image:normalizeImage(result.data?.image?.url,url.href)};
      }
      const title=metadata.title||fallback;const image=metadata.image||"";
      $("#titleInput").value=title;$("#imageInput").value=image;
      status(metadata.title?(image?"已自动读取标题和海报。":"已读取标题；海报会显示节目名称。"):"没有读取到标题，已填写分类备用名称。");return true;
    }catch(error){
      $("#titleInput").value=fallback;$("#imageInput").value="";
      status(`${error.name==="AbortError"?"读取超时":"未能读取公开资料"}；已填入“${fallback}”，海报将显示这个名称。`,true);return false;
    }finally{clearTimeout(timeout);button.disabled=false;button.textContent="自动读取标题和缩略图";prefillPromise=null;}
  })();
  return prefillPromise;
}

function cardMarkup(show){
  const title=show.title||categoryFallback(show.category);const image=show.image?`<img class="show-image" src="${escapeHtml(show.image)}" alt="" loading="lazy">`:"";
  return `<article class="show-card${reorderMode?" reorder-card":""}" data-id="${escapeHtml(show.id)}" data-open="${escapeHtml(show.url)}"${reorderMode?' draggable="true"':''} tabindex="0" role="link" aria-label="打开 ${escapeHtml(title)}"><div class="poster">${image}<div class="poster-fallback"><span>${escapeHtml(title)}</span></div></div><div class="show-body"><h3>${escapeHtml(title)}</h3></div></article>`;
}
function render(){
  const query=$("#searchInput").value.trim().toLowerCase();const filtered=shows.filter(show=>show.category===currentCategory&&(!query||show.title.toLowerCase().includes(query)));
  const months=new Map();filtered.forEach(show=>{const key=monthKey(show.added);if(!months.has(key))months.set(key,[]);months.get(key).push(show);});
  $("#cards").innerHTML=[...months.entries()].sort(([a],[b])=>b.localeCompare(a)).map(([key,items])=>`<section class="month-section" data-month="${key}"><h2 class="month-heading">${monthLabel(key)}</h2><div class="cards">${items.map(cardMarkup).join("")}</div></section>`).join("");
  $("#emptyState").classList.toggle("hidden",filtered.length>0);$("#categoryTitle").textContent=categoryNames[currentCategory];$("#countLabel").textContent=`${filtered.length} 部`;
  document.querySelectorAll(".category").forEach(button=>button.classList.toggle("active",button.dataset.category===currentCategory));
  document.querySelectorAll(".show-image").forEach(image=>image.addEventListener("error",()=>image.classList.add("image-error"),{once:true}));
  $("#reorderBanner").classList.toggle("hidden",!reorderMode);renderManageList();
}
function renderManageList(){
  $("#manageList").innerHTML=shows.length?shows.map(show=>`<div class="manage-row" data-id="${escapeHtml(show.id)}"><span class="manage-info"><strong>${escapeHtml(show.title)}</strong><small>${categoryNames[show.category]} · ${formatDate(show.added)}</small></span><button class="edit" data-edit="${escapeHtml(show.id)}" type="button">编辑</button><button class="delete" data-delete="${escapeHtml(show.id)}" type="button">删除</button></div>`).join(""):"<p class='hint'>暂无节目</p>";
}
function openAdmin(){$("#adminDialog").showModal();renderManageList();}
function startReorder(){orderBeforeReorder=clone(shows);reorderMode=true;$("#adminDialog").close();render();}
function finishReorder(){orderBeforeReorder=null;reorderMode=false;saveShows();render();}
function cancelReorder(){if(orderBeforeReorder)shows=orderBeforeReorder;orderBeforeReorder=null;reorderMode=false;render();}
function reorder(dragId,targetId){
  if(!reorderMode||!dragId||dragId===targetId)return;const from=shows.findIndex(show=>show.id===dragId);const to=shows.findIndex(show=>show.id===targetId);
  if(from<0||to<0||shows[from].category!==shows[to].category||monthKey(shows[from].added)!==monthKey(shows[to].added))return;
  const [item]=shows.splice(from,1);shows.splice(shows.findIndex(show=>show.id===targetId),0,item);render();
}
function clearDrag(){document.querySelectorAll(".dragging,.drop-target").forEach(node=>node.classList.remove("dragging","drop-target"));draggedId=null;}

$("#cards").addEventListener("dragstart",event=>{if(!reorderMode)return;const card=event.target.closest(".show-card");if(!card)return;draggedId=card.dataset.id;card.classList.add("dragging");event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",draggedId);});
$("#cards").addEventListener("dragover",event=>{if(!reorderMode||!draggedId)return;const target=event.target.closest(".show-card");if(!target||target.dataset.id===draggedId)return;const source=shows.find(show=>show.id===draggedId);const destination=shows.find(show=>show.id===target.dataset.id);if(!source||!destination||source.category!==destination.category||monthKey(source.added)!==monthKey(destination.added))return;event.preventDefault();document.querySelectorAll(".drop-target").forEach(node=>node.classList.remove("drop-target"));target.classList.add("drop-target");});
$("#cards").addEventListener("drop",event=>{if(!reorderMode)return;event.preventDefault();const target=event.target.closest(".show-card");if(target)reorder(draggedId,target.dataset.id);clearDrag();});
$("#cards").addEventListener("dragend",clearDrag);
document.addEventListener("click",event=>{
  const category=event.target.closest(".category");if(category){currentCategory=category.dataset.category;render();return;}
  const card=event.target.closest("[data-open]");if(card){if(!reorderMode)window.open(card.dataset.open,"_blank","noopener");return;}
  const edit=event.target.closest("[data-edit]");if(edit){const show=shows.find(item=>item.id===edit.dataset.edit);if(show)fillForm(show);return;}
  const remove=event.target.closest("[data-delete]");if(remove&&confirm("确定删除这个节目吗？")){shows=shows.filter(show=>show.id!==remove.dataset.delete);saveShows();render();}
});
document.addEventListener("keydown",event=>{const card=event.target.closest("[data-open]");if(card&&!reorderMode&&(event.key==="Enter"||event.key===" ")){event.preventDefault();window.open(card.dataset.open,"_blank","noopener");}});

$("#adminButton").addEventListener("click",openAdmin);$("#closeAdmin").addEventListener("click",()=>$("#adminDialog").close());
$("#startReorder").addEventListener("click",startReorder);$("#finishReorder").addEventListener("click",finishReorder);$("#cancelReorder").addEventListener("click",cancelReorder);
$("#fetchButton").addEventListener("click",()=>prefillFromUrl(true));
$("#urlInput").addEventListener("input",()=>{lastPrefillUrl="";prefillPromise=null;updateUrlPreview();});
$("#urlInput").addEventListener("change",()=>prefillFromUrl());
$("#urlInput").addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();prefillFromUrl(true);}});
$("#urlInput").addEventListener("blur",()=>{if($("#urlInput").value.trim())prefillFromUrl();});
$("#resetButton").addEventListener("click",resetForm);$("#searchInput").addEventListener("input",render);
$("#today").textContent=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"long",day:"numeric"}).format(new Date());
$("#adminForm").addEventListener("submit",event=>{event.preventDefault();const title=$("#titleInput").value.trim()||categoryFallback($("#categoryInput").value);const data={title,category:$("#categoryInput").value,added:validDate($("#dateInput").value),url:$("#urlInput").value.trim(),image:$("#imageInput").value.trim()};if(!data.url)return;if(editingId)shows=shows.map(show=>show.id===editingId?{...show,...data}:show);else shows.push({id:`show-${Date.now()}`,...data});saveShows();render();resetForm();});

resetForm();render();
