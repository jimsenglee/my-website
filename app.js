const STORAGE_KEY = "family-tv-shows-v7";
const LEGACY_STORAGE_KEYS = ["family-tv-shows-v6", "family-tv-shows-v5", "family-tv-shows-v4", "family-tv-shows-v3"];

const DEFAULT_SHOWS = [
  {id:"show-doctorx",title:"DoctorX：白色黑手党时代",category:"china",url:"https://haopianwang.com/vodplay/35181-1-1.html",detailUrl:"https://haopianwang.com/voddetail/35181.html",image:"https://p.lzp261211.com/upload/vod/20261010-1/241cefd350adc82909dd849f12d17af4.webp",added:"2026-12-10"},
  {id:"show-kankanya",title:"此刻的生活",category:"china",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",detailUrl:"https://www.kankanya.me/detail/Pamhhk.html",image:"https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp",added:"2026-12-20"},
  {id:"show-kanmovie",title:"拾遗",category:"china",url:"https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line",detailUrl:"https://www.kanmovie.com/detail/www.ryzyw.com~93292",image:"https://www.kanmovie.com/api/image?url=https%3A%2F%2Fpic.ry-pic.com%2Fupload%2Fvod%2F20261220-1%2F9ddef52e9e8413b36a13b10f594a5683.jpg&w=480&ref=https%3A%2F%2Fwww.ryzyw.com%2F",added:"2026-12-15"},
  {id:"show-dduo",title:"唐朝诡事录之长安",category:"china",url:"https://dduotv01.top/play/86255#sid=BBA&nid=1",image:"https://pic8.iqiyipic.com/image/20251106/fb/43/a_100594050_m_601_m5_560_760.jpg",added:"2026-11-12"},
  {id:"show-kanmovie-243400",title:"大小姐，请出马",category:"china",url:"https://www.kanmovie.com/video/xinlangapi.com~243400?from=0&ep=1&mode=auto&line=%5B%22xinlangapi.com%22%2C243400%2C%22xlyun%22%5D",detailUrl:"https://www.kanmovie.com/detail/xinlangapi.com~243400",image:"https://www.kanmovie.com/api/image?url=https%3A%2F%2Fxl.xltupian.com%2Fcover%2F9011e2602f1475135ddedb72daf6049d.jpg&w=960",added:"2026-12-23"},
  {id:"show-jisuzhuiju-578",title:"交锋",category:"china",url:"https://jisuzhuiju.com/vodplay/578-qq-10.html",detailUrl:"https://jisuzhuiju.com/detail/578.html",image:"https://vcover-vt-pic.puui.qpic.cn/vcover_vt_pic/0/mzc00200jtsx0ds1767925678519/0",added:"2026-12-23"}
];
const KNOWN_URLS = [
  {pattern:/^https?:\/\/(?:www\.)?haopianwang\.com\/(?:vodplay|voddetail)\/35181(?:-\d+-\d+)?\.html(?:[?#].*)?$/i,show:DEFAULT_SHOWS[0]},
  {pattern:/^https?:\/\/(?:www\.)?dduotv01\.top\/(?:play|detail)\/86255(?:[/?#]|$)/i,show:DEFAULT_SHOWS[3]},
  {pattern:/^https?:\/\/(?:www\.)?kankanya\.me\/(?:play|detail)\/(?:Pamhhk|xMmh)(?:-\d+-\d+)?(?:\.html)?(?:[?#].*)?$/i,show:DEFAULT_SHOWS[1]},
  {pattern:/^https?:\/\/(?:www\.)?kanmovie\.com\/(?:video|detail)\/www\.ryzyw\.com~93292(?:$|[?#])/i,show:DEFAULT_SHOWS[2]},
  {pattern:/^https?:\/\/(?:www\.)?jisuzhuiju\.com\/(?:vodplay|detail)\/578(?:-[^/]+)?(?:\.html)?(?:[?#].*)?$/i,show:DEFAULT_SHOWS[5]},
  {pattern:/^https?:\/\/(?:www\.)?kanmovie\.com\/(?:video|detail)\/xinlangapi\.com~243400(?:$|[?#])/i,show:DEFAULT_SHOWS[4]},
  {pattern:/^https?:\/\/(?:www\.)?jisuzhuiju\.com\/detail\/578\.html(?:[?#].*)?$/i,show:DEFAULT_SHOWS[5]}
];
const LEGACY_IDS={"show-1":"show-doctorx","show-3":"show-kankanya","show-5":"show-kanmovie","show-2":"show-dduo"};
const LEGACY_DEFAULTS={
  "show-1":{title:"DoctorX：白色黑手党时代",url:"https://haopianwang.com/vodplay/35181-1-1.html",dates:["2026-12-21","2026-10-10"],images:["","https://haopianwang.com/img-proxy/?url=https%3A%2F%2Fp.lzp261211.com%2Fupload%2Fvod%2F20261010-1%2F241cefd350adc82909dd849f12d17af4.webp&w=720&output=webp&q=85"]},
  "show-3":{title:"此刻的生活",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",dates:["2026-12-21","2026-10-20"],images:["","https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp"]},
  "show-5":{title:"拾遗",url:"https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line",dates:["2026-12-21","2026-12-15"],images:["","https://www.kanmovie.com/api/image?url=https%3A%2F%2Fhhmage.com%2Fcover%2Fce0d4554dd0bc7f9fba742d2827ffc63.jpg&w=960"]},
  "show-2":{title:"什么意思夫妇",url:"https://dduotv01.top/play/169979#sid=BBA&nid=1",dates:["2026-12-21","2026-11-12"],images:[""]}
};

let shows=loadShows();
const AUDIT_STORAGE_KEY="family-tv-watch-audit-v1";
const supabaseReady=Boolean(window.supabase&&window.SUPABASE_URL&&!window.SUPABASE_URL.includes("YOUR_PROJECT_REF")&&window.SUPABASE_ANON_KEY&&!window.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_"));
const supabaseClient=supabaseReady?window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY):null;
let currentUser=null;
let cloudShowSnapshot=new Map();
let showsSyncPromise=null;
let watchAudit=loadAudit();
let auditPage=1;
let auditPageSize=20;
let currentCategory="china";
let editingId=null;
let draggedId=null;
let reorderMode=false;
let orderBeforeReorder=null;
let lastPrefillUrl="";
let prefillPromise=null;
let urlInputTimer=null;
let lastAutoTitle="";
let lastAutoImage="";
const $=selector=>document.querySelector(selector);
const categoryNames={china:"中国戏",korea:"韩国戏",hongkong:"香港戏"};

function clone(value){return JSON.parse(JSON.stringify(value));}
function loadAudit(){try{const value=JSON.parse(localStorage.getItem(AUDIT_STORAGE_KEY));return Array.isArray(value)?value:[];}catch{return [];}}
function saveAudit(){localStorage.setItem(currentUser?`${AUDIT_STORAGE_KEY}-${currentUser.id}`:AUDIT_STORAGE_KEY,JSON.stringify(watchAudit));}
async function syncAudit(){if(!currentUser||!supabaseClient)return;const {data,error}=await supabaseClient.from("watch_history").select("id,show_id,title,category,watched_at").order("watched_at",{ascending:false}).limit(5000);if(error)throw error;let cloud=(data||[]).map(row=>({id:row.id,showId:row.show_id,title:row.title,category:row.category,watchedAt:row.watched_at}));const known=new Set(cloud.map(event=>event.id));const legacy=loadAudit().filter(event=>!known.has(event.id));if(legacy.length){const {error:uploadError}=await supabaseClient.from("watch_history").upsert(legacy.map(event=>({id:event.id,show_id:event.showId,title:event.title,category:event.category,watched_at:event.watchedAt})),{onConflict:"id"});if(uploadError)throw uploadError;cloud.push(...legacy);}watchAudit=cloud.sort((a,b)=>b.watchedAt.localeCompare(a.watchedAt));saveAudit();renderAudit();}
function recordWatch(show){const watchedAt=new Date().toISOString();const event={id:`watch-${crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2,12)}`}`,showId:show.id,title:show.title,category:show.category,watchedAt};watchAudit.push(event);saveAudit();if(currentUser&&supabaseClient)supabaseClient.from("watch_history").insert({id:event.id,show_id:event.showId,title:event.title,category:event.category,watched_at:event.watchedAt}).then(({error})=>{if(error){console.error("观看记录同步失败",error);setAuditStatus("记录暂存在本机，上传失败；请检查网络和 Supabase watch_history 表配置后重试。",true);}else setAuditStatus("观看记录已同步到您的个人账号。");});}
function formatWatchTime(value){const date=new Date(value);if(Number.isNaN(date.getTime()))return "";const day=String(date.getDate()).padStart(2,"0"),month=String(date.getMonth()+1).padStart(2,"0"),year=date.getFullYear();let hour=date.getHours();const suffix=hour>=12?"PM":"AM";hour=hour%12||12;return `${day}/${month}/${year} ${String(hour).padStart(2,"0")}:${String(date.getMinutes()).padStart(2,"0")} ${suffix}`;}
function escapeHtml(value){return String(value??"").replace(/[&<>\'"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));}
function validDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value||"")?value:new Date().toISOString().slice(0,10);}
function monthKey(value){return validDate(value).slice(0,7);}
function monthLabel(key){const [year,month]=key.split("-");return `${month} - ${year}`;}
function formatDate(value){const [year,month,day]=validDate(value).split("-");return `${year}年${month}月${day}日`;}
function categoryFallback(category){const prefix=categoryNames[category]||"节目";const names=new Set(shows.filter(show=>show.category===category).map(show=>show.title));let number=1;while(names.has(`${prefix} ${number}`))number++;return `${prefix} ${number}`;}
function saveShows(){localStorage.setItem(STORAGE_KEY,JSON.stringify(shows));}
function setAdminStatus(message,isError=false){const node=$("#adminStatus");if(node){node.textContent=message;node.classList.toggle("error",isError);}}
function hasAdminAccess(){return Boolean(currentUser?.email?.toLowerCase()==="gimsheng.lee@gmail.com");}
function updateAdminAccess(){const allowed=hasAdminAccess();$("#adminForm").classList.toggle("admin-locked",!allowed);$("#adminForm").querySelectorAll("input,select,button").forEach(control=>control.disabled=!allowed);$("#startReorder").disabled=!allowed;$("#manageList").querySelectorAll("button").forEach(button=>button.disabled=!allowed);$("#adminAuthForm").classList.toggle("hidden",allowed);$("#adminAccount").classList.toggle("hidden",!allowed);$("#adminUserEmail").textContent=currentUser?.email||"";$("#adminSignIn").disabled=!supabaseReady;$("#adminSignUp").disabled=!supabaseReady;}
function showToRow(show,index){return {id:show.id,title:show.title,category:show.category,url:show.url,detail_url:show.detailUrl||null,image:show.image||null,added:validDate(show.added),sort_order:index,created_by:currentUser?.id||null};}
function rowToShow(row){return {id:row.id,title:row.title,category:row.category,url:row.url,detailUrl:row.detail_url||"",image:row.image||"",added:validDate(row.added)};}
async function syncShowsFromCloud({seedIfEmpty=false}={}){
  if(!supabaseClient)return;
  const {data,error}=await supabaseClient.from("shows").select("id,title,category,url,detail_url,image,added,sort_order").order("added",{ascending:false}).order("sort_order",{ascending:true});
  if(error)throw error;
  if(!data?.length&&seedIfEmpty&&currentUser?.email?.toLowerCase()==="gimsheng.lee@gmail.com"){
    const {error:seedError}=await supabaseClient.from("shows").upsert(shows.map(showToRow),{onConflict:"id"});if(seedError)throw seedError;
    return syncShowsFromCloud();
  }
  if(!data?.length)return;
  shows=data.map(rowToShow);cloudShowSnapshot=new Map(shows.map(show=>[show.id,JSON.stringify(show)]));saveShows();render();
}
async function saveShowsToCloud(){
  if(!supabaseClient||!currentUser||currentUser.email?.toLowerCase()!=="gimsheng.lee@gmail.com")throw new Error("请先使用管理员账号登录。");
  const rows=shows.map(showToRow);const {error}=await supabaseClient.from("shows").upsert(rows,{onConflict:"id"});if(error)throw error;
  const ids=rows.map(row=>row.id);const stale=[...cloudShowSnapshot.keys()].filter(id=>!ids.includes(id));if(stale.length){const {error:deleteError}=await supabaseClient.from("shows").delete().in("id",stale);if(deleteError)throw deleteError;}
  cloudShowSnapshot=new Map(shows.map(show=>[show.id,JSON.stringify(show)]));saveShows();
}
function queueCloudSave(){if(!currentUser||currentUser.email?.toLowerCase()!=="gimsheng.lee@gmail.com")return;showsSyncPromise=(showsSyncPromise||Promise.resolve()).then(saveShowsToCloud).then(()=>setAdminStatus("节目清单已保存并同步到所有设备。"),error=>{console.error("节目清单同步失败",error);setAdminStatus(`云端保存失败：${error.message}`,true);});}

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
    const match=migrated.find(show=>show.id===seed.id||show.url===seed.url||show.detailUrl===seed.detailUrl);
    if(!match){migrated.push(clone(seed));continue;}
    if(!match.image)match.image=seed.image;
    if(!match.detailUrl&&seed.detailUrl)match.detailUrl=seed.detailUrl;
    if(!match.title)match.title=seed.title;
  }
  localStorage.setItem(STORAGE_KEY,JSON.stringify(migrated));
  return migrated;
}
function loadShows(){
  try{
    const current=JSON.parse(localStorage.getItem(STORAGE_KEY));
    if(Array.isArray(current)){
      const cleaned=current.filter(item=>{
        if(item.url==="https://tv.lxyy.club/#detail")return false;
        return !(item.id==="show-2"&&item.title==="什么意思夫妇"&&item.category==="china"&&item.url===LEGACY_DEFAULTS["show-2"].url&&["2026-12-21","2026-11-12"].includes(validDate(item.added))&&["",LEGACY_DEFAULTS["show-2"].images[0]].includes(item.image||""));
      }).map(item=>({...item,added:validDate(item.added)}));
      for(const seed of DEFAULT_SHOWS){
        const existing=cleaned.find(item=>item.id===seed.id||item.url===seed.url||item.detailUrl===seed.detailUrl||resolveKnownUrl(item.url)?.id===seed.id);
        if(!existing)cleaned.push(clone(seed));
        else {if(!existing.title)existing.title=seed.title;if(!existing.image)existing.image=seed.image;if(!existing.detailUrl&&seed.detailUrl)existing.detailUrl=seed.detailUrl;}
      }
      localStorage.setItem(STORAGE_KEY,JSON.stringify(cleaned));return cleaned;
    }
    for(const key of LEGACY_STORAGE_KEYS){const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))return migrateLegacy(saved);}
  }catch(error){console.warn("无法读取已保存的节目资料",error);}
  const initial=clone(DEFAULT_SHOWS);localStorage.setItem(STORAGE_KEY,JSON.stringify(initial));return initial;
}
function resolveKnownUrl(value){try{const url=new URL(value);return KNOWN_URLS.find(item=>item.pattern.test(url.href))?.show||null;}catch{return null;}}
function mergeDefaultShows(saved){
  const merged=(saved||[]).filter(item=>item.url!=="https://tv.lxyy.club/#detail").map(item=>({...item,added:validDate(item.added)}));
  for(const seed of DEFAULT_SHOWS){
    const item=merged.find(show=>show.id===seed.id||show.url===seed.url||show.detailUrl===seed.detailUrl||resolveKnownUrl(show.url)?.id===seed.id);
    if(!item){merged.push(clone(seed));continue;}
    if(!item.image)item.image=seed.image;
    if(!item.detailUrl&&seed.detailUrl)item.detailUrl=seed.detailUrl;
    if(!item.title)item.title=seed.title;
    if(item.id!==seed.id&&item.title===seed.title)item.id=seed.id;
  }
  return merged;
}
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
  const match=url.match(/\/(?:play|detail)\/(\d+)/i);if(!match)throw new Error("无法识别多多影视编号");
  const response=await fetch(`https://dduotv01.top/api.php/web/vod/get_detail?vod_id=${encodeURIComponent(match[1])}`,{signal,headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error(`多多影视接口返回 HTTP ${response.status}`);
  const result=await response.json();const item=result.data?.[0];
  if(result.code!==200||!item)throw new Error(result.msg||"多多影视没有返回节目资料");
  return {title:item.vod_name||"",image:normalizeImage(item.vod_pic,url)};
}
function inspectImageInput(){const value=$("#imageInput").value.trim();if(!value||!supportedPageUrl(value))return;$("#urlInput").value=value;$("#imageInput").value="";lastPrefillUrl="";status("检测到这里粘贴的是节目网页，不是图片；已移到“观看网址”并开始读取。",false);prefillFromUrl(true);}

function status(message,isError=false){const node=$("#metadataStatus");if(!node)return;node.textContent=message;node.classList.toggle("error",isError);}
function resetForm(){editingId=null;lastPrefillUrl="";prefillPromise=null;$("#adminForm").reset();$("#categoryInput").value=currentCategory;$("#dateInput").value=new Date().toISOString().slice(0,10);$("#titleInput").required=false;status("粘贴观看网址后会自动尝试读取；点击按钮可重新尝试。");}
function fillForm(show){editingId=show.id;lastPrefillUrl=show.url;$("#titleInput").value=show.title;$("#categoryInput").value=show.category;$("#dateInput").value=validDate(show.added);$("#urlInput").value=show.url;$("#imageInput").value=show.image||"";$("#adminForm").scrollIntoView({behavior:"smooth",block:"start"});}
function supportedPageUrl(value){try{const url=new URL(value);return ["haopianwang.com","dduotv01.top","kankanya.me","kanmovie.com","jisuzhuiju.com"].some(host=>url.hostname.toLowerCase()===host||url.hostname.toLowerCase()===`www.${host}`);}catch{return false;}}
function updateUrlPreview(){
  const input=$("#urlInput").value.trim();if(!input)return;
  const known=resolveKnownUrl(input);
  if(known){$("#titleInput").value=known.title;$("#imageInput").value=known.image;$("#categoryInput").value=known.category;if(!editingId)$("#dateInput").value=known.added;status(`已识别“${known.title}”，标题和海报已填入。`);return;}
  let valid=false;try{const u=new URL(input);valid=["http:","https:"].includes(u.protocol);}catch{}
  if(valid)status("网址已保留。正在等待读取；点击按钮可立即重试。读取失败时不会覆盖您已填写的名称或海报。");
}
function playerUrlForPage(url,known){
  if(!/\/(?:detail|voddetail)\//i.test(url.pathname))return url.href;
  const id=url.pathname.split("/").filter(Boolean).pop()?.replace(/\.html$/i,"");if(!id)return known?.url||url.href;
  if(/(^|\.)haopianwang\.com$/i.test(url.hostname))return `https://haopianwang.com/vodplay/${id}-1-1.html`;
  if(/(^|\.)dduotv01\.top$/i.test(url.hostname))return `https://dduotv01.top/play/${id}#sid=BBA&nid=1`;
  if(/(^|\.)kankanya\.me$/i.test(url.hostname))return `https://www.kankanya.me/play/${id}-1-1.html`;
  if(/(^|\.)kanmovie\.com$/i.test(url.hostname))return `https://www.kanmovie.com/video/${id}?from=0&ep=1&mode=auto&line`;
  if(/(^|\.)jisuzhuiju\.com$/i.test(url.hostname))return `https://jisuzhuiju.com/vodplay/${id}-qq-10.html`;
  return known?.url||url.href;
}
async function readThroughPublicProxy(url,signal){
  const jinaUrl=`https://r.jina.ai/http://${url.replace(/^https?:\/\//i,"")}`;
  try{
    const response=await fetch(jinaUrl,{signal,headers:{Accept:"text/plain"}});if(!response.ok)throw new Error(`Jina HTTP ${response.status}`);const text=await response.text();
    if(/人机验证|防火墙正在检查|captcha|verifyBox/i.test(text))throw new Error("来源站点返回人机验证页面");
    const titleLine=text.match(/^Title:\s*(.+)$/mi)?.[1]?.trim()||"";const heading=[...text.matchAll(/^#{1,3}\s+(.+)$/gm)].map(match=>match[1].trim()).find(value=>!/(播放列表|选集|播放源|简介|首页|站点导航)/.test(value))||"";
    const pageTitle=titleLine.replace(/\s*[-_|｜]\s*(?:西瓜影视|好片严选).*$/," ").trim();
    const usefulPageTitle=!/^(多多影视|西瓜影视|在线.*观看|影片详情.*|首页)$/i.test(pageTitle);
    const cleanHeading=heading.replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/^正在播放：\s*/i,"");
    const haopianMatch=titleLine.match(/正在播放《(.+?)》/);
    const title=(haopianMatch?.[1]||(usefulPageTitle?pageTitle:cleanHeading)).replace(/\s*[-_|｜].*$/," ").trim();
    const image=text.match(/!?\[[^\]]*\]\((https?:\/\/[^)]+?\.(?:jpg|jpeg|png|webp)(?:(?:%3F|\?|&)[^)]*)?)\)/i)?.[1]||"";
    if(title&&!/^(多多影视|西瓜影视|在线.*观看|首页|播放|加载中\.{0,3})$/i.test(title)){
      if(image)return {title,image:normalizeImage(image,url),source:"公开页面文本读取"};
      const detail=text.match(/\[查看详情\]\((https?:\/\/[^)]+\/detail\/[^)]+)\)/i)?.[1];
      if(detail){const detailResponse=await fetch(`https://r.jina.ai/http://${detail.replace(/^https?:\/\//i,"")}`,{signal,headers:{Accept:"text/plain"}});if(detailResponse.ok){const detailText=await detailResponse.text();const poster=detailText.match(/!?\[[^\]]*\]\((https?:\/\/[^)]+?\.(?:jpg|jpeg|png|webp)(?:(?:%3F|\?|&)[^)]*)?)\)/i)?.[1]||"";if(poster)return {title,image:normalizeImage(poster,detail),source:"公开详情页"};}}
      return {title,image:"",source:"公开页面文本读取"};
    }
    if(image)return {title:"",image:normalizeImage(image,url),source:"公开页面文本读取"};
    throw new Error(title?`来源只返回站点标题“${title}”，未公开节目资料`:"页面没有返回标题或海报");
  }catch(error){if(error.name==="AbortError"||error.message==="来源站点返回人机验证页面")throw error;}
  const endpoints=[`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,`https://corsproxy.io/?url=${encodeURIComponent(url)}`];
  const errors=[];
  for(const endpoint of endpoints){
    try{const response=await fetch(endpoint,{signal,headers:{Accept:"text/html"}});if(!response.ok)throw new Error(`代理返回 HTTP ${response.status}`);const html=await response.text();if(/verifyBox|captcha|人机验证/i.test(html))throw new Error("来源站点返回人机验证页面");const page=new DOMParser().parseFromString(html,"text/html");const title=(page.querySelector('meta[property="og:title"]')?.content||page.querySelector('meta[name="twitter:title"]')?.content||page.querySelector("h1")?.textContent||page.title||"").replace(/\s*[-_|｜].*$/," ").trim();const image=normalizeImage(page.querySelector('meta[property="og:image"]')?.content||page.querySelector('meta[name="twitter:image"]')?.content||page.querySelector("img[data-original]")?.getAttribute("data-original")||"",url);if(title||image)return {title,image,source:"公开页面代理"};errors.push("页面没有公开标题或海报");}catch(error){if(error.name==="AbortError")throw error;errors.push(error.message);}
  }
  throw new Error(errors.join("；")||"公开读取服务不可用");
}
async function prefillFromUrl(force=false){
  const input=$("#urlInput").value.trim();if(!input)return false;
  let url;try{url=new URL(input);if(!["http:","https:"].includes(url.protocol))throw new Error();}catch{status("请先输入有效的观看网址。",true);return false;}
  if(!force&&lastPrefillUrl===url.href)return prefillPromise||true;
  lastPrefillUrl=url.href;
  const known=resolveKnownUrl(url.href);
  if(known){
    $("#titleInput").value=known.title;$("#imageInput").value=known.image;$("#categoryInput").value=known.category;
    if(!editingId)$("#dateInput").value=known.added;
    if(/\/(?:detail|voddetail)\//i.test(url.pathname))$("#urlInput").value=playerUrlForPage(url,known);
    status("已用已确认的公开资料填写标题和海报。保存时使用播放器网址。");return true;
  }
  if(/\/(?:detail|voddetail)\//i.test(url.pathname))$("#urlInput").value=playerUrlForPage(url,null);
  const button=$("#fetchButton");button.disabled=true;button.textContent="正在读取…";status("正在从节目公开页面读取标题和海报，请稍候…");
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),18000);
  prefillPromise=(async()=>{
    let metadata={title:"",image:"",source:""};const errors=[];
    try{
      if(/(^|\.)dduotv01\.top$/i.test(url.hostname)&&/\/play\/\d+/i.test(url.pathname))try{metadata=await fetchDduoDetails(url.href,controller.signal);metadata.source="网站详情接口";}catch(error){if(error.name==="AbortError")throw error;errors.push(error.message);}
      if(!metadata.title&&!metadata.image)try{metadata=await readThroughPublicProxy(url.href,controller.signal);}catch(error){if(error.name==="AbortError")throw error;errors.push(error.message);}
      if(!metadata.title&&!metadata.image)try{const serviceUrl=`https://api.microlink.io/?url=${encodeURIComponent(url.href)}&data.title=true&data.image.url=true`;const response=await fetch(serviceUrl,{signal:controller.signal});if(!response.ok)throw new Error(`Microlink HTTP ${response.status}`);const result=await response.json();if(result.status!=="success")throw new Error(result.message||"Microlink 未返回资料");metadata={title:result.data?.title||"",image:normalizeImage(result.data?.image?.url,url.href),source:"Microlink"};}catch(error){if(error.name==="AbortError")throw error;errors.push(error.message);}
      if(/\/(?:detail|voddetail)\//i.test(url.pathname))$("#urlInput").value=playerUrlForPage(url,known);
      const expectedInput=/\/(?:detail|voddetail)\//i.test(url.pathname)?playerUrlForPage(url,known):input;
      if($("#urlInput").value.trim()!==expectedInput){status("观看网址已更改，旧读取结果已忽略。正在等待新网址的结果。",true);return false;}
      const currentTitle=$("#titleInput").value.trim();const currentImage=$("#imageInput").value.trim();
      const fallback=categoryFallback($("#categoryInput").value);
      const title=metadata.title?(currentTitle===lastAutoTitle||!currentTitle||currentTitle.startsWith(`${categoryNames[$("#categoryInput").value]} `)?metadata.title:currentTitle):(currentTitle||fallback);
      const image=metadata.image?(currentImage===lastAutoImage||!currentImage?metadata.image:currentImage):currentImage;
      $("#titleInput").value=title;$("#imageInput").value=image;lastAutoTitle=metadata.title||"";lastAutoImage=metadata.image||"";
      if(metadata.title&&metadata.image)status(`成功：已从${metadata.source||"公开页面"}读取标题和海报。`);
      else if(metadata.title)status("部分成功：已读取标题；没有取得海报，海报将显示节目名称。",true);
      else if(metadata.image)status(`部分成功：已读取海报；名称使用“${title}”。`);
      else status(`未能从公开页面取得资料（${errors.slice(0,2).join("；")||"页面未提供元数据"}）。网址已保留；名称为“${title}”，海报${image?"保留已有图片":"显示节目名称"}。`,true);
      return Boolean(metadata.title||metadata.image);
    }catch(error){const title=$("#titleInput").value.trim()||categoryFallback($("#categoryInput").value);$("#titleInput").value=title;status(`${error.name==="AbortError"?"读取超时":"读取失败"}：${error.message}。已保留观看网址及您手动填写的内容；名称使用“${title}”。`,true);return false;
    }finally{clearTimeout(timeout);button.disabled=false;button.textContent="读取节目名称和海报";prefillPromise=null;}
  })();return prefillPromise;
}

function showView(view){const history=view==="history";$("#browseView").classList.toggle("hidden",history);$("#historyView").classList.toggle("hidden",!history);document.querySelectorAll(".header-tab").forEach(button=>button.classList.toggle("active",button.dataset.view===view));if(history){$("#historyPanelMount").appendChild($("#auditPanel"));$("#auditPanel").classList.remove("hidden");renderAudit();}else{$("#auditPanel").classList.add("hidden");$("#adminDialog").appendChild($("#auditPanel"));}}
document.querySelectorAll(".header-tab").forEach(button=>button.addEventListener("click",()=>showView(button.dataset.view)));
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
  $("#reorderBanner").classList.toggle("hidden",!reorderMode);renderManageList();updateAdminAccess();
}
function renderManageList(){
  $("#manageList").innerHTML=shows.length?shows.map(show=>`<div class="manage-row" data-id="${escapeHtml(show.id)}"><span class="manage-info"><strong>${escapeHtml(show.title)}</strong><small>${categoryNames[show.category]} · ${formatDate(show.added)}</small></span><button class="edit" data-edit="${escapeHtml(show.id)}" type="button">编辑</button><button class="delete" data-delete="${escapeHtml(show.id)}" type="button">删除</button></div>`).join(""):"<p class='hint'>暂无节目</p>";
  renderAudit();
}
function renderAudit(){
  const counts=new Map();for(const event of watchAudit)counts.set(event.showId,(counts.get(event.showId)||0)+1);
  const showsWithHistory=shows.filter(show=>counts.has(show.id));
  const total=watchAudit.length;
  const pageCount=Math.max(1,Math.ceil(total/auditPageSize));
  auditPage=Math.min(Math.max(1,auditPage),pageCount);
  const recent=watchAudit.slice().sort((a,b)=>new Date(b.watchedAt)-new Date(a.watchedAt));
  const start=(auditPage-1)*auditPageSize;
  const pageEvents=recent.slice(start,start+auditPageSize);
  $("#auditSummary").innerHTML=showsWithHistory.length?`<div class="audit-summary-heading"><h2>观看概况</h2><span>${showsWithHistory.length} 部节目 · ${total} 次记录</span></div><div class="audit-summary-list">${showsWithHistory.map(show=>`<div class="audit-summary-row"><span>${escapeHtml(show.title)}</span><strong>${counts.get(show.id)} 次</strong></div>`).join("")}</div>`:"";
  if(pageEvents.length){
    const eventRows=pageEvents.map(event=>`<div class="audit-event"><span>${escapeHtml(event.title)}</span><time>${formatWatchTime(event.watchedAt)}</time></div>`).join("");
    const previousDisabled=auditPage<=1?" disabled":"";
    const nextDisabled=auditPage>=pageCount?" disabled":"";
    $("#auditEvents").innerHTML=`<div class="audit-events-heading"><h2>最近观看</h2><label>每页显示 <select id="auditPageSize" aria-label="每页显示记录数"><option value="10"${auditPageSize===10?" selected":""}>10</option><option value="20"${auditPageSize===20?" selected":""}>20</option><option value="50"${auditPageSize===50?" selected":""}>50</option></select> 条</label></div><div class="audit-event-list">${eventRows}</div><div class="audit-pagination"><span>第 ${auditPage} / ${pageCount} 页 · 共 ${total} 条</span><div><button class="secondary" id="auditPrevious" type="button"${previousDisabled}>上一页</button><button class="secondary" id="auditNext" type="button"${nextDisabled}>下一页</button></div></div>`;
  }else if(total){
    $("#auditEvents").innerHTML="";
  }else{
    $("#auditEvents").innerHTML="<div class='audit-empty'><h2>还没有观看记录</h2><p>打开节目卡片后，观看记录会显示在这里。</p></div>";
  }
  $("#auditEvents").querySelector("#auditPrevious")?.addEventListener("click",()=>{auditPage--;renderAudit();});
  $("#auditEvents").querySelector("#auditNext")?.addEventListener("click",()=>{auditPage++;renderAudit();});
  $("#auditEvents").querySelector("#auditPageSize")?.addEventListener("change",event=>{auditPageSize=Number(event.target.value);auditPage=1;renderAudit();});
  $("#clearAudit").classList.toggle("hidden",!total);
}
function openAdmin(){if($("#auditPanel").parentElement===$("#historyPanelMount"))$("#adminDialog").appendChild($("#auditPanel"));$("#auditPanel").classList.add("hidden");$("#adminDialog").showModal();renderManageList();if(!hasAdminAccess())setAdminStatus(supabaseReady?"请使用管理员账号登录后再添加、修改或删除节目。":"Supabase 尚未连接，无法登录节目管理员。",!supabaseReady);}
function startReorder(){if(!hasAdminAccess()){setAdminStatus("请先登录管理员账号再调整节目顺序。",true);return;}orderBeforeReorder=clone(shows);reorderMode=true;$("#adminDialog").close();render();}
function finishReorder(){orderBeforeReorder=null;reorderMode=false;saveShows();render();queueCloudSave();}
function cancelReorder(){if(orderBeforeReorder)shows=orderBeforeReorder;orderBeforeReorder=null;reorderMode=false;render();}
function reorder(dragId,targetId){
  if(!reorderMode||!dragId||dragId===targetId)return;const from=shows.findIndex(show=>show.id===dragId);const to=shows.findIndex(show=>show.id===targetId);
  if(from<0||to<0||shows[from].category!==shows[to].category||monthKey(shows[from].added)!==monthKey(shows[to].added))return;
  const [item]=shows.splice(from,1);shows.splice(shows.findIndex(show=>show.id===targetId),0,item);render();
}
function clearDrag(){document.querySelectorAll(".dragging,.drop-target").forEach(node=>node.classList.remove("dragging","drop-target"));draggedId=null;}
function openShowCard(card){if(reorderMode)return;const show=shows.find(item=>item.id===card.dataset.id);if(!show)return;recordWatch(show);if($("#adminDialog").open)renderAudit();window.open(card.dataset.open,"_blank","noopener");}

$("#cards").addEventListener("dragstart",event=>{if(!reorderMode)return;const card=event.target.closest(".show-card");if(!card)return;draggedId=card.dataset.id;card.classList.add("dragging");event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",draggedId);});
$("#cards").addEventListener("dragover",event=>{if(!reorderMode||!draggedId)return;const target=event.target.closest(".show-card");if(!target||target.dataset.id===draggedId)return;const source=shows.find(show=>show.id===draggedId);const destination=shows.find(show=>show.id===target.dataset.id);if(!source||!destination||source.category!==destination.category||monthKey(source.added)!==monthKey(destination.added))return;event.preventDefault();document.querySelectorAll(".drop-target").forEach(node=>node.classList.remove("drop-target"));target.classList.add("drop-target");});
$("#cards").addEventListener("drop",event=>{if(!reorderMode)return;event.preventDefault();const target=event.target.closest(".show-card");if(target)reorder(draggedId,target.dataset.id);clearDrag();});
$("#cards").addEventListener("dragend",clearDrag);
document.addEventListener("click",event=>{
  const category=event.target.closest(".category");if(category){currentCategory=category.dataset.category;render();return;}
  const card=event.target.closest("[data-open]");if(card){openShowCard(card);return;}
  const edit=event.target.closest("[data-edit]");if(edit){if(!hasAdminAccess()){setAdminStatus("请先登录管理员账号再管理节目。",true);return;}const show=shows.find(item=>item.id===edit.dataset.edit);if(show)fillForm(show);return;}
  const remove=event.target.closest("[data-delete]");if(remove){if(!hasAdminAccess()){setAdminStatus("请先登录管理员账号再管理节目。",true);return;}if(confirm("确定删除这个节目吗？")){shows=shows.filter(show=>show.id!==remove.dataset.delete);saveShows();render();queueCloudSave();}}
});
document.addEventListener("keydown",event=>{const card=event.target.closest("[data-open]");if(card&&!reorderMode&&(event.key==="Enter"||event.key===" ")){event.preventDefault();openShowCard(card);}});

$("#adminButton").addEventListener("click",openAdmin);$("#closeAdmin").addEventListener("click",()=>$("#adminDialog").close());
$("#toggleAudit").addEventListener("click",()=>showView("history"));
$("#clearAudit").addEventListener("click",async()=>{if(!confirm(currentUser?"确定清除此账号在所有设备上的观看记录吗？节目本身不会删除。":"确定清除本机的观看记录吗？节目本身不会删除。"))return;if(currentUser&&supabaseClient){const {error}=await supabaseClient.from("watch_history").delete().eq("user_id",currentUser.id);if(error){setAuditStatus(`清除失败：${error.message}`,true);return;}}watchAudit=[];saveAudit();renderAudit();});
$("#startReorder").addEventListener("click",startReorder);$("#finishReorder").addEventListener("click",finishReorder);$("#cancelReorder").addEventListener("click",cancelReorder);
$("#fetchButton").addEventListener("click",()=>prefillFromUrl(true));
$("#urlInput").addEventListener("input",()=>{lastPrefillUrl="";prefillPromise=null;updateUrlPreview();clearTimeout(urlInputTimer);if(supportedPageUrl($("#urlInput").value.trim()))urlInputTimer=setTimeout(()=>prefillFromUrl(),700);});
$("#urlInput").addEventListener("change",()=>prefillFromUrl());
$("#urlInput").addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();prefillFromUrl(true);}});
$("#urlInput").addEventListener("blur",()=>{if($("#urlInput").value.trim()&&lastPrefillUrl!==$("#urlInput").value.trim())prefillFromUrl();});
$("#titleInput").addEventListener("input",()=>{if($("#titleInput").value.trim()!==lastAutoTitle)lastAutoTitle="";});
$("#imageInput").addEventListener("input",()=>{if($("#imageInput").value.trim()!==lastAutoImage)lastAutoImage="";inspectImageInput();});
$("#resetButton").addEventListener("click",resetForm);$("#searchInput").addEventListener("input",render);
$("#today").textContent=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"long",day:"numeric"}).format(new Date());
$("#adminForm").addEventListener("submit",event=>{event.preventDefault();if(!hasAdminAccess()){setAdminStatus("请先登录管理员账号再保存节目。",true);return;}const title=$("#titleInput").value.trim()||categoryFallback($("#categoryInput").value);const url=$("#urlInput").value.trim();const data={title,category:$("#categoryInput").value,added:validDate($("#dateInput").value),url,image:$("#imageInput").value.trim()};if(!data.url)return;const known=resolveKnownUrl(url);const existing=editingId?shows.find(show=>show.id===editingId):shows.find(show=>show.url===url||show.detailUrl===url||(known&&show.id===known.id));if(existing)shows=shows.map(show=>show.id===existing.id?{...show,...data,id:show.id,detailUrl:known?.detailUrl||show.detailUrl}:show);else shows.push({id:`show-${Date.now()}`,...data,detailUrl:known?.detailUrl||""});saveShows();render();queueCloudSave();resetForm();});

function setAuditStatus(message,isError=false){const status=$("#auditAuthStatus");if(status){status.textContent=message;status.classList.toggle("error",isError);}}
function updateAuditAccount(){const configured=supabaseReady;$("#auditAuth").classList.toggle("hidden",false);$("#auditAuthForm").classList.toggle("hidden",!configured||Boolean(currentUser));$("#auditAuth").querySelector(".audit-auth > .hint").textContent=configured?"登录个人账号后，观看记录会在您的设备间自动同步；不同账号的记录彼此独立。":"请先配置 Supabase 项目网址和公开 anon key，并在 Supabase SQL Editor 执行 supabase-schema.sql 中的观看记录设置。";$("#auditAccount").classList.toggle("hidden",!currentUser);$("#auditUserEmail").textContent=currentUser?.email||"";$("#auditSignIn").disabled=!configured;$("#auditSignUp").disabled=!configured;}
$("#adminAuthForm").addEventListener("submit",async event=>{event.preventDefault();if(!supabaseClient)return;const email=$("#adminEmail").value.trim(),password=$("#adminPassword").value;$("#adminSignIn").disabled=true;setAdminStatus("正在登录管理员账号…");const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});$("#adminSignIn").disabled=false;if(error){setAdminStatus(`管理员登录失败：${error.message}`,true);return;}await applyAuditSession(data.user);if(!hasAdminAccess()){await supabaseClient.auth.signOut();await applyAuditSession(null);setAdminStatus("此账号不是节目管理员。",true);return;}setAdminStatus("管理员登录成功，节目清单正在同步。");});
$("#adminSignUp").addEventListener("click",async()=>{if(!supabaseClient)return;const email=$("#adminEmail").value.trim(),password=$("#adminPassword").value;if(email.toLowerCase()!=="gimsheng.lee@gmail.com"||password.length<6){setAdminStatus("管理员邮箱须为 gimsheng.lee@gmail.com，密码至少 6 位。",true);return;}$("#adminSignUp").disabled=true;setAdminStatus("正在创建管理员账号…");const {data,error}=await supabaseClient.auth.signUp({email,password});$("#adminSignUp").disabled=false;if(error){setAdminStatus(`创建管理员账号失败：${error.message}`,true);return;}if(data.session)await applyAuditSession(data.user);setAdminStatus(data.session?"管理员账号已创建并登录。":"账号申请已提交；请先确认邮箱，再登录管理员账号。");});
$("#adminSignOut").addEventListener("click",async()=>{if(!supabaseClient)return;const {error}=await supabaseClient.auth.signOut();if(error){setAdminStatus(`退出失败：${error.message}`,true);return;}await applyAuditSession(null);setAdminStatus("已退出管理员账号。节目清单仍可浏览。");});
async function applyAuditSession(user){currentUser=user||null;watchAudit=currentUser?[]:loadAudit();updateAdminAccess();if(currentUser){try{await syncShowsFromCloud({seedIfEmpty:hasAdminAccess()});}catch(error){console.error("读取节目云端清单失败",error);setAdminStatus(`云端清单读取失败：${error.message}`,true);}try{await syncAudit();setAuditStatus("个人观看记录已从 Supabase 同步。");}catch(error){console.error("读取观看记录失败",error);setAuditStatus(`无法读取云端观看记录：${error.message}`,true);}}else if(supabaseClient){try{await syncShowsFromCloud({seedIfEmpty:hasAdminAccess()});}catch(error){console.error("读取节目云端清单失败",error);setAdminStatus(`云端清单读取失败：${error.message}`,true);}}updateAdminAccess();updateAuditAccount();renderAudit();}
$("#auditAuthForm").addEventListener("submit",async event=>{event.preventDefault();if(!supabaseClient)return;const email=$("#auditEmail").value.trim(),password=$("#auditPassword").value;$("#auditSignIn").disabled=true;setAuditStatus("正在登录…");const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});$("#auditSignIn").disabled=false;if(error){setAuditStatus(`登录失败：${error.message}`,true);return;}await applyAuditSession(data.user);});
$("#auditSignUp").addEventListener("click",async()=>{if(!supabaseClient)return;const email=$("#auditEmail").value.trim(),password=$("#auditPassword").value;if(!email||password.length<6){setAuditStatus("请输入有效邮箱，并设置至少 6 位密码。",true);return;}$("#auditSignUp").disabled=true;setAuditStatus("正在创建账号…");const {data,error}=await supabaseClient.auth.signUp({email,password});$("#auditSignUp").disabled=false;if(error){setAuditStatus(`创建账号失败：${error.message}`,true);return;}if(data.session)await applyAuditSession(data.user);else setAuditStatus("账号已创建。请查看邮箱并确认后，再回来登录。");});
$("#auditSignOut").addEventListener("click",async()=>{if(!supabaseClient)return;const {error}=await supabaseClient.auth.signOut();if(error){setAuditStatus(`退出失败：${error.message}`,true);return;}currentUser=null;watchAudit=loadAudit();updateAuditAccount();renderAudit();setAuditStatus("已退出登录。本机记录仍保留在此浏览器。");});
if(supabaseClient){supabaseClient.channel("family-tv-shows-live").on("postgres_changes",{event:"*",schema:"public",table:"shows"},()=>{if(!hasAdminAccess())syncShowsFromCloud().catch(error=>console.error("节目实时同步失败",error));}).subscribe();supabaseClient.auth.getSession().then(async({data,error})=>{if(error){setAuditStatus(`无法读取登录状态：${error.message}`,true);return;}await applyAuditSession(data.session?.user||null);if(!data.session?.user){try{await syncShowsFromCloud();}catch(syncError){console.error("读取节目云端清单失败",syncError);}}});supabaseClient.auth.onAuthStateChange((_event,session)=>{if((session?.user?.id||null)!==(currentUser?.id||null))setTimeout(()=>applyAuditSession(session?.user||null),0);});}
updateAuditAccount();updateAdminAccess();

resetForm();render();
