const STORAGE_KEY = "family-tv-shows-v7";
const LEGACY_STORAGE_KEYS = ["family-tv-shows-v6", "family-tv-shows-v5", "family-tv-shows-v4", "family-tv-shows-v3"];

const DEFAULT_SHOWS = [
  {id:"show-ibao-64159",title:"无与伦比的美丽",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/64159/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64159.html",image:"https://ibaotv.com/upload/poster/49/4983c187be01e08f49212620fee0dcc1.jpg",added:"2026-03-28"},
  {id:"show-ibao-61989",title:"低智商犯罪",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61989/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61989.html",image:"https://ibaotv.com/upload/poster/48/4863c63c1610227d12b94ccc40ea2a8b.webp",added:"2026-11-08"},
  {id:"show-ibao-61835",title:"百花杀",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61835/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61835.html",image:"https://ibaotv.com/upload/poster/6c/6cf16b63609f94fbaf277b07896ce5dc.webp",added:"2026-11-08"},
  {id:"show-ibao-61732",title:"早春晴朗",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61732/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61732.html",image:"https://ibaotv.com/upload/poster/fd/fd8ef7673f543d1e8ead191c3b5e99d1.jpg",added:"2026-11-08"},
  {id:"show-ibao-10776",title:"耀眼",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/10776/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/10776.html",image:"https://ibaotv.com/upload/poster/15/15444b3ba239e1aa07e2d8e64abe2a96.jpg",added:"2026-09-06"},
  {id:"show-ibao-61814",title:"这一秒过火",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61814/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61814.html",image:"https://ibaotv.com/upload/poster/27/27eaaf8dbbda4af74cdd2623006cba5b.webp",added:"2026-10-06"},
  {id:"show-ibao-61785",title:"九门",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61785/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61785.html",image:"https://ibaotv.com/upload/poster/b0/b0f2330c2fb47c24548041c58bf2042d.webp",added:"2026-09-06"},
  {id:"show-ibao-61845",title:"野狗骨头",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61845/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61845.html",image:"https://ibaotv.com/upload/poster/dc/dc2b8b30c9ed668965e1bc2bcb44f8bd.webp",added:"2026-12-24"},
  {id:"show-ibao-61975",title:"迟迟春欲晚",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61975/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61975.html",image:"https://ibaotv.com/upload/poster/a6/a69fdedcb5b07accd23e8c36a2fc13ac.jpg",added:"2026-06-10"},
  {id:"show-ibao-62038",title:"白日提灯",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/62038/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/62038.html",image:"https://ibaotv.com/upload/poster/84/84f4e62202c583f1f1af12cf28c2d75f.webp",added:"2026-06-05"},
  {id:"show-ibao-64341",title:"你给我的喜欢",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/64341/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64341.html",image:"https://ibaotv.com/upload/poster/51/51755a36591e4475dfb835ab23e516f6.jpg",added:"2026-05-31"},
  {id:"show-ibao-61962",title:"良陈美锦",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61962/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61962.html",image:"https://ibaotv.com/upload/poster/9d/9d80e5fa83d3882e51bc4cd7936118f3.webp",added:"2026-05-29"},
  {id:"show-ibao-61993",title:"佳偶天成",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/61993/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/61993.html",image:"https://ibaotv.com/upload/poster/cb/cbbbb7c2c7cdf6d6bd546bd91f0e23b6.webp",added:"2026-05-21"},
  {id:"show-ibao-62232",title:"玉茗茶骨",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/62232/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/62232.html",image:"https://ibaotv.com/upload/poster/4e/4e2576c348599a91525e7c4bf31acfd8.webp",added:"2026-05-13"},
  {id:"show-ibao-62719",title:"桃花映江山",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/62719/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/62719.html",image:"https://ibaotv.com/upload/poster/11/116b12f4dbe4a1cabba54e4e848f586b.webp",added:"2026-06-10"},
  {id:"show-ibao-62969",title:"心灵迷雾",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/62969/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/62969.html",image:"https://ibaotv.com/upload/poster/90/90a94c770af426d76f53421f73bf55ec.webp",added:"2026-04-25"},
  {id:"show-ibao-64453",title:"步步倾心",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/64453/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64453.html",image:"https://ibaotv.com/upload/poster/45/4597f6f942b69a0448e3fbabfc815c5b.jpg",added:"2026-05-23"},
  {id:"show-ibao-43357",title:"偷偷藏不住",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/43357/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/43357.html",image:"https://ibaotv.com/upload/poster/29/292fb89fd53ef2c209d30ed6feef27e9.jpg",added:"2026-04-15"},
  {id:"show-ibao-62988",title:"千朵桃花一世开",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/62988/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/62988.html",image:"https://ibaotv.com/upload/poster/56/5675c8385d5f468b24b0c682a1ab0844.webp",added:"2026-03-28"},
  {id:"show-ibao-63060",title:"永夜星河",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/63060/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/63060.html",image:"https://ibaotv.com/upload/poster/87/879f05f01a72092da0147bfe6c884d69.webp",added:"2026-03-28"},
  {id:"show-ibao-63075",title:"你的谎言也动听",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/63075/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/63075.html",image:"https://ibaotv.com/upload/poster/70/70753e8bafdeb21e7152b6901f03863e.webp",added:"2026-03-28"},
  {id:"show-ibao-62820",title:"亲爱的仇敌",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/62820/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/62820.html",image:"https://ibaotv.com/upload/poster/93/933e3f0bccec9affe0e2a8e6e92be9c7.webp",added:"2026-03-28"},
  {id:"show-ibao-63092",title:"七夜雪",category:"china",url:"https://ibaotv.com/index.php/vod/play/id/63092/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/63092.html",image:"https://ibaotv.com/upload/poster/db/db089fae1e10f88c5aac8cf9c4a7bfbb.jpg",added:"2026-03-28"},
  {id:"show-ibao-80404",title:"再婚皇后",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/80404/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/80404.html",image:"https://ibaotv.com/upload/poster/02/02f009c13d184ab3a91eeb7198fa6662.webp",added:"2026-12-02"},
  {id:"show-ibao-79933",title:"心动制造所",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/79933/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/79933.html",image:"https://ibaotv.com/upload/poster/31/31b112bf78b144f21cee3904804effdd.webp",added:"2026-11-08"},
  {id:"show-ibao-65045",title:"苦尽柑来遇见你",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65045/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65045.html",image:"https://ibaotv.com/upload/poster/f2/f2bb1a312e74d0cf14dd64d02686071b.jpg",added:"2026-08-22"},
  {id:"show-ibao-64877",title:"订阅男友",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64877/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64877.html",image:"https://ibaotv.com/upload/poster/02/0202da9a9e6a8972381679e9cf958481.webp",added:"2026-08-22"},
  {id:"show-ibao-65066",title:"我的完美秘书",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65066/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65066.html",image:"https://ibaotv.com/upload/poster/86/86f3eb66964cba08966f2b410fa5b7d6.webp",added:"2026-06-02"},
  {id:"show-ibao-64875",title:"卧底洪小姐",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64875/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64875.html",image:"https://ibaotv.com/upload/poster/6f/6f52b040d4f28640a9cc06c0532048be.webp",added:"2026-05-21"},
  {id:"show-ibao-64865",title:"在你的灿烂季节",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64865/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64865.html",image:"https://ibaotv.com/upload/poster/ba/bac51db15ab140f62c70701104132429.webp",added:"2026-05-21"},
  {id:"show-ibao-65012",title:"血谜拼图",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65012/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65012.html",image:"https://ibaotv.com/upload/poster/ec/ec25bc5469add4b1d2e155faaf7f49ca.webp",added:"2026-03-28"},
  {id:"show-ibao-65121",title:"爱过之后来临",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65121/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65121.html",image:"https://ibaotv.com/upload/poster/0b/0b1225b7dea5edc2d0086681ab4b85ac.jpg",added:"2026-03-28"},
  {id:"show-ibao-64920",title:"操控游戏",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64920/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64920.html",image:"https://ibaotv.com/upload/poster/86/86e67eb93921f2f06161356b5dd2862d.jpg",added:"2026-03-28"},
  {id:"show-ibao-64922",title:"台风商社",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64922/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64922.html",image:"https://ibaotv.com/upload/poster/25/25f28e8e4e9de71847fa44fa62557a0d.webp",added:"2026-03-28"},
  {id:"show-ibao-65099",title:"一箱情缘",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65099/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65099.html",image:"https://ibaotv.com/upload/poster/2b/2b9d31219fed3e007943f8cb4b5e0423.webp",added:"2026-03-28"},
  {id:"show-ibao-65063",title:"揭密最前线",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65063/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65063.html",image:"https://ibaotv.com/upload/poster/ca/ca2f1725eb0b296cf0d797b56e581dbe.webp",added:"2026-03-28"},
  {id:"show-ibao-65114",title:"从地狱来的法官",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65114/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65114.html",image:"https://ibaotv.com/upload/poster/dc/dc51c7d9eebf86427ae06507f0ba8e54.jpg",added:"2026-03-28"},
  {id:"show-ibao-65130",title:"妈妈朋友的儿子",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/65130/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/65130.html",image:"https://ibaotv.com/upload/poster/ed/ed750f39ef4d424f469ee53a06cf3629.jpg",added:"2026-03-28"},
  {id:"show-ibao-64896",title:"爱情怎么翻译",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64896/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64896.html",image:"https://ibaotv.com/upload/poster/0e/0e7c767b4e9de1342a35a0fc479d36e4.webp",added:"2026-03-28"},
  {id:"show-ibao-64873",title:"给你宇宙",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64873/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64873.html",image:"https://ibaotv.com/upload/poster/ae/aebfbee20624a7eb1ba4515c8ce04d25.webp",added:"2026-03-28"},
  {id:"show-ibao-64888",title:"莎拉的真伪人生",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64888/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64888.html",image:"https://ibaotv.com/upload/poster/6c/6c81a7bb6237de1bdd26578d22b2a1e2.webp",added:"2026-03-28"},
  {id:"show-ibao-64883",title:"亲爱的盗贼大人",category:"korea",url:"https://ibaotv.com/index.php/vod/play/id/64883/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64883.html",image:"https://ibaotv.com/upload/poster/38/38dba976591c51522b52bd180e3d49c6.webp",added:"2026-03-28"},
  {id:"show-ibao-64582",title:"刑侦12",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/64582/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64582.html",image:"https://ibaotv.com/upload/poster/7d/7dffea530bfbdb63a482d33b90f58706.webp",added:"2026-03-14"},
  {id:"show-ibao-64532",title:"夫妻的博弈",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/64532/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64532.html",image:"https://ibaotv.com/upload/poster/85/859afe4b561b1a1b5aca7ac91a7b17e9.webp",added:"2026-10-06"},
  {id:"show-ibao-80456",title:"玫瑰战争",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/80456/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/80456.html",image:"https://ibaotv.com/upload/poster/7f/7f9620eee0128fa67116a5ec99768739.webp",added:"2026-11-08"},
  {id:"show-ibao-79848",title:"璀璨之城",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/79848/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/79848.html",image:"https://ibaotv.com/upload/poster/0b/0bbf56c16a43c97f67088ecd0524342c.webp",added:"2026-11-08"},
  {id:"show-ibao-64545",title:"重案解密",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/64545/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64545.html",image:"https://ibaotv.com/upload/poster/59/5937b4c53ba84f082495b75cfe2b9188.webp",added:"2026-07-31"},
  {id:"show-ibao-64554",title:"非常检控观",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/64554/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64554.html",image:"https://ibaotv.com/upload/poster/de/dea83da44cdb6fd8c475352dc6330c19.webp",added:"2026-03-14"},
  {id:"show-ibao-64536",title:"飞常日志2",category:"hongkong",url:"https://ibaotv.com/index.php/vod/play/id/64536/sid/1/nid/1.html",detailUrl:"https://ibaotv.com/index.php/vod/detail/id/64536.html",image:"https://ibaotv.com/upload/poster/9d/9dff7fe6f8367821c308479538262054.webp",added:"2026-07-31"},
  {id:"show-doctorx",title:"DoctorX：白色黑手党时代",category:"china",url:"https://haopianwang.com/vodplay/35181-1-1.html",detailUrl:"https://haopianwang.com/voddetail/35181.html",image:"https://p.lzp261211.com/upload/vod/20261010-1/241cefd350adc82909dd849f12d17af4.webp",added:"2026-12-10"},
  {id:"show-kankanya",title:"此刻的生活",category:"china",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",detailUrl:"https://www.kankanya.me/detail/Pamhhk.html",image:"https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp",added:"2026-12-20"},
  {id:"show-dduo",title:"唐朝诡事录之长安",category:"china",url:"https://dduotv01.top/play/170318#sid=BBA&nid=1",image:"",added:"2026-11-12"},
  {id:"show-kanmovie-243400",title:"大小姐，请出马",category:"china",url:"https://www.kanmovie.com/video/xinlangapi.com~243400?from=0&ep=1&mode=auto&line=%5B%22xinlangapi.com%22%2C243400%2C%22xlyun%22%5D",detailUrl:"https://www.kanmovie.com/detail/xinlangapi.com~243400",image:"https://www.kanmovie.com/api/image?url=https%3A%2F%2Fxl.xltupian.com%2Fcover%2F9011e2602f1475135ddedb72daf6049d.jpg&w=960",added:"2026-12-23"},
  {id:"show-jisuzhuiju-578",title:"交锋",category:"china",url:"https://jisuzhuiju.com/vodplay/578-qq-10.html",detailUrl:"https://jisuzhuiju.com/detail/578.html",image:"https://vcover-vt-pic.puui.qpic.cn/vcover_vt_pic/0/mzc00200jtsx0ds1767925678519/0",added:"2026-12-23"}
];
const KNOWN_URLS = [
  {pattern:/^https?:\/\/(?:www\.)?haopianwang\.com\/(?:vodplay|voddetail)\/35181(?:-\d+-\d+)?\.html(?:[?#].*)?$/i,id:"show-doctorx"},
  {pattern:/^https?:\/\/(?:www\.)?dduotv01\.top\/(?:play|detail)\/170318(?:[/?#]|$)/i,id:"show-dduo"},
  {pattern:/^https?:\/\/(?:www\.)?kankanya\.me\/(?:play|detail)\/Pamhhk(?:-\d+-\d+)?(?:\.html)?(?:[?#].*)?$/i,id:"show-kankanya"},
  {pattern:/^https?:\/\/(?:www\.)?jisuzhuiju\.com\/(?:vodplay|detail)\/578(?:-[^/]+)?(?:\.html)?(?:[?#].*)?$/i,id:"show-jisuzhuiju-578"},
  {pattern:/^https?:\/\/(?:www\.)?kanmovie\.com\/(?:video|detail)\/xinlangapi\.com~243400(?:$|[?#])/i,id:"show-kanmovie-243400"}
];
const LEGACY_IDS={"show-1":"show-doctorx","show-3":"show-kankanya","show-5":"show-kanmovie","show-2":"show-dduo"};
const LEGACY_DEFAULTS={
  "show-1":{title:"DoctorX：白色黑手党时代",url:"https://haopianwang.com/vodplay/35181-1-1.html",dates:["2026-12-21","2026-10-10"],images:["","https://haopianwang.com/img-proxy/?url=https%3A%2F%2Fp.lzp261211.com%2Fupload%2Fvod%2F20261010-1%2F241cefd350adc82909dd849f12d17af4.webp&w=720&output=webp&q=85"]},
  "show-3":{title:"此刻的生活",url:"https://www.kankanya.me/play/Pamhhk-1-1.html",dates:["2026-12-21","2026-10-20"],images:["","https://lovetvshow.co/pi/720/letE5tAM1yn4ethQZiOfmW/Cmh0dHBzOi8vaW1nLmR5dHQtdHVwaWFuLmNvbS91cGxvYWQvdm9kLzIwMjYxMjAzLTEvZTRlYTg1MWUxMmVhZWMyMGE2NWExMDhhNWNiMjIyMWQud2VicApoZDE.webp"]},
  "show-5":{title:"拾遗",url:"https://www.kanmovie.com/video/www.ryzyw.com~93292?from=0&ep=1&mode=auto&line",dates:["2026-12-21","2026-12-15"],images:["","https://www.kanmovie.com/api/image?url=https%3A%2F%2Fhhmage.com%2Fcover%2Fce0d4554dd0bc7f9fba742d2827ffc63.jpg&w=960"]},
  "show-2":{title:"什么意思夫妇",url:"https://dduotv01.top/play/169979#sid=BBA&nid=1",dates:["2026-12-21","2026-11-12"],images:[""]}
};

let shows=[];
const AUDIT_STORAGE_KEY="family-tv-watch-audit-v1";
const AUDIT_PENDING_KEY="family-tv-watch-audit-pending-v1";
const AUDIT_MIGRATED_KEY="family-tv-watch-audit-migrated-v1";
const supabaseReady=Boolean(window.supabase&&window.SUPABASE_URL&&!window.SUPABASE_URL.includes("YOUR_PROJECT_REF")&&window.SUPABASE_ANON_KEY&&!window.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_"));
const supabaseClient=supabaseReady?window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY):null;
let currentUser=null;
let cloudShowSnapshot=new Map();
let showsSyncPromise=null;
let showRevision=0;
let cloudShowsReady=Promise.resolve();
let catalogLoaded=false;
let pendingShowChanges=0;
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
function loadPendingAudit(){try{const value=JSON.parse(localStorage.getItem(AUDIT_PENDING_KEY));return Array.isArray(value)?value:[];}catch{return [];}}
function saveAudit(){localStorage.setItem(AUDIT_STORAGE_KEY,JSON.stringify(watchAudit));}
function queueAuditEvent(event){const pending=loadPendingAudit();if(!pending.some(item=>item.id===event.id)){pending.push(event);localStorage.setItem(AUDIT_PENDING_KEY,JSON.stringify(pending));}}
let auditSyncPromise=null;
let auditSyncRequested=false;
let auditClearing=false;
function auditSyncError(error){
  if(error.code==="42501"||/row-level security/i.test(error.message||""))return "云端权限尚未允许免登录共享，请应用观看记录数据库迁移。此设备未上传的记录会保留并重试。";
  return `观看记录同步失败：${error.message||"网络暂时不可用"}。未上传的记录已保留，联网后会重试。`;
}
async function syncAuditOnce(){
  setAuditStatus("正在同步所有设备的观看记录…");
  if(!localStorage.getItem(AUDIT_MIGRATED_KEY)){
    loadAudit().forEach(queueAuditEvent);
    localStorage.setItem(AUDIT_MIGRATED_KEY,"true");
  }
  let uploadError=null;
  const pending=loadPendingAudit();
  for(let offset=0;offset<pending.length;offset+=100){
    const batch=pending.slice(offset,offset+100);
    const {data,error}=await supabaseClient.from("watch_history").upsert(batch.map(event=>({id:event.id,user_id:null,show_id:event.showId,title:event.title,category:event.category,watched_at:event.watchedAt})),{onConflict:"id"}).select("id");
    if(error){uploadError=error;break;}
    const confirmed=new Set((data||[]).map(row=>row.id));
    // A click may have queued another event while this request was in flight.
    // Remove only the IDs the server acknowledged, never the entire current queue.
    localStorage.setItem(AUDIT_PENDING_KEY,JSON.stringify(loadPendingAudit().filter(event=>!confirmed.has(event.id))));
    if(batch.some(event=>!confirmed.has(event.id))){uploadError=new Error("云端未确认所有观看记录");break;}
  }
  const rows=[];
  for(let offset=0;offset<5000;offset+=1000){
    const {data,error}=await supabaseClient.from("watch_history").select("id,show_id,title,category,watched_at").order("watched_at",{ascending:false}).order("id",{ascending:false}).range(offset,offset+999);
    if(error)throw error;
    rows.push(...(data||[]));
    if((data||[]).length<1000)break;
  }
  const merged=new Map(rows.map(row=>[row.id,{id:row.id,showId:row.show_id,title:row.title,category:row.category,watchedAt:row.watched_at}]));
  loadPendingAudit().forEach(event=>merged.set(event.id,event));
  watchAudit=[...merged.values()];
  saveAudit();renderAudit();
  if(uploadError)throw uploadError;
  const waiting=loadPendingAudit().length;
  if(waiting)setAuditStatus(`已读取共享记录；还有 ${waiting} 条本机记录等待上传。`);
  else setAuditStatus(`已同步所有设备的观看记录（共 ${rows.length} 条）；无需登录。`);
}
function syncAudit(){
  if(!supabaseClient){setAuditStatus("云端未连接，当前记录仅保存在此设备，尚未共享。",true);return Promise.resolve();}
  if(auditClearing)return Promise.resolve();
  auditSyncRequested=true;
  if(auditSyncPromise)return auditSyncPromise;
  auditSyncPromise=(async()=>{
    do{auditSyncRequested=false;await syncAuditOnce();}while(auditSyncRequested&&!auditClearing);
  })().catch(error=>{setAuditStatus(auditSyncError(error),true);throw error;}).finally(()=>{auditSyncPromise=null;});
  return auditSyncPromise;
}
function refreshAudit(){syncAudit().catch(error=>console.error("观看记录云端同步失败",error));}
function recordWatch(show){
  const event={id:`watch-${crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2,12)}`}`,showId:show.id,title:show.title,category:show.category,watchedAt:new Date().toISOString()};
  watchAudit.push(event);saveAudit();renderAudit();
  queueAuditEvent(event);refreshAudit();
}
function formatWatchTime(value){const date=new Date(value);if(Number.isNaN(date.getTime()))return "";const day=String(date.getDate()).padStart(2,"0"),month=String(date.getMonth()+1).padStart(2,"0"),year=date.getFullYear();let hour=date.getHours();const suffix=hour>=12?"PM":"AM";hour=hour%12||12;return `${day}/${month}/${year} ${String(hour).padStart(2,"0")}:${String(date.getMinutes()).padStart(2,"0")} ${suffix}`;}
function escapeHtml(value){return String(value??"").replace(/[&<>\'"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));}
function validDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value||"")?value:new Date().toISOString().slice(0,10);}
function monthKey(value){return validDate(value).slice(0,7);}
function monthLabel(key){const [year,month]=key.split("-");return `${month} - ${year}`;}
function formatDate(value){const [year,month,day]=validDate(value).split("-");return `${year}年${month}月${day}日`;}
function categoryFallback(category){const prefix=categoryNames[category]||"节目";const names=new Set(shows.filter(show=>show.category===category).map(show=>show.title));let number=1;while(names.has(`${prefix} ${number}`))number++;return `${prefix} ${number}`;}
function saveShows(){localStorage.setItem(STORAGE_KEY,JSON.stringify(shows));}
function setAdminStatus(message,isError=false){const node=$("#adminStatus");if(node){node.textContent=message;node.classList.toggle("error",isError);}}
function hasAdminAccess(){return true;}
function updateAdminAccess(){const ready=Boolean(supabaseClient&&catalogLoaded);$("#adminForm").classList.toggle("admin-locked",!ready);$("#adminForm").querySelectorAll("input,select,button").forEach(control=>control.disabled=!ready);$("#startReorder").disabled=!ready;$("#manageList").querySelectorAll("button").forEach(button=>button.disabled=!ready);}
function showToRow(show,index){return {id:show.id,title:show.title,category:show.category,url:show.url,detail_url:show.detailUrl||null,image:show.image||null,added:validDate(show.added),sort_order:index};}
function rowToShow(row){return {id:row.id,title:row.title,category:row.category,url:row.url,detailUrl:row.detail_url||"",image:row.image||"",added:validDate(row.added)};}
async function syncShowsFromCloud(){
  if(!supabaseClient)return;
  const revisionAtStart=showRevision;
  const {data,error}=await supabaseClient.from("shows").select("id,title,category,url,detail_url,image,added,sort_order").order("added",{ascending:false}).order("sort_order",{ascending:true});
  if(error)throw error;
  if(revisionAtStart!==showRevision||pendingShowChanges)return;
  shows=(data||[]).map(rowToShow);
  catalogLoaded=true;
  saveShows();render();
}
function queueCloudSave(change){
  if(!supabaseClient||!catalogLoaded){setAdminStatus("云端尚未连接，请稍后重试。",true);return;}
  const revision=++showRevision;
  pendingShowChanges++;
  setAdminStatus("正在同步节目清单…");
  showsSyncPromise=(showsSyncPromise||Promise.resolve()).catch(()=>{}).then(async()=>{
    let saved=false;
    try{
      await cloudShowsReady;
      const {data,error}=await change();
      if(error)throw error;
      if(Array.isArray(data)&&!data.length)throw new Error("云端未确认修改，请重试。");
      saved=true;
    }catch(error){
      console.error("节目清单同步失败",error);
      if(revision===showRevision)setAdminStatus(`云端同步失败：${error.message}`,true);
    }finally{pendingShowChanges--;}
    if(!pendingShowChanges){
      try{await syncShowsFromCloud();if(saved&&revision===showRevision)setAdminStatus("节目清单已保存并同步到所有设备。");}
      catch(error){console.error("读取最新节目清单失败",error);if(revision===showRevision)setAdminStatus(`无法确认最新清单：${error.message}`,true);}
    }
  });
}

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
      }).map(item=>{const normalized={...item,added:validDate(item.added)};if(normalized.id==="show-dduo"&&normalized.title==="唐朝诡事录之长安")normalized.image="";return normalized;});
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
function resolveKnownUrl(value){try{const url=new URL(value);const entry=KNOWN_URLS.find(item=>item.pattern.test(url.href));return entry?DEFAULT_SHOWS.find(show=>show.id===entry.id)||null:null;}catch{return null;}}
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
async function fetchIbaoDetails(url,signal){
  const match=url.match(/\/vod\/(?:play|detail)\/id\/(\d+)/i);if(!match)throw new Error("无法识别小宝影院编号");
  const detailUrl=`https://ibaotv.com/index.php/vod/detail/id/${match[1]}.html`;
  const serviceUrl=`https://api.microlink.io/?url=${encodeURIComponent(detailUrl)}`;
  try{
    const response=await fetch(serviceUrl,{signal});
    if(!response.ok)throw new Error(`海报读取服务返回 HTTP ${response.status}`);
    const result=await response.json();
    if(result.status!=="success")throw new Error(result.message||"海报读取服务未返回节目资料");
    const title=(result.data?.title||"").replace(/\s*[-_|｜].*$/," ").trim();
    const image=normalizeImage(result.data?.image?.url,detailUrl);
    if(!title&&!image)throw new Error("小宝影院详情页没有返回标题或海报");
    return {title,image,source:"小宝影院详情页",detailUrl};
  }catch(error){
    if(error.name==="AbortError")throw error;
    const fallback=await readThroughPublicProxy(detailUrl,signal);
    return {...fallback,detailUrl};
  }
}
function isShowPageUrl(value){
  try{
    const url=new URL(value);
    if(!supportedPageUrl(value))return false;
    if(/(^|\.)ibaotv\.com$/i.test(url.hostname))return /\/vod\/(?:play|detail)\/id\/\d+/i.test(url.pathname);
    // Other supported sites also have short share-page URLs (for example /a/...), not just /detail/.
    return !/\.(?:avif|gif|jpe?g|png|webp|svg)$/i.test(url.pathname)&&!/^\/api\/image\b/i.test(url.pathname);
  }catch{return false;}
}
function posterUrlFromPaste(value,html=""){
  const pasted=String(value||"").trim();
  const plain=pasted.match(/https?:\/\/[^\s<>"']+/i)?.[0]?.replace(/[),.;]+$/g,"")||"";
  const direct=plain.match(/^https?:\/\/.+\.(?:avif|gif|jpe?g|png|webp|svg)(?:[?#].*)?$/i)?.[0]||"";
  const documentPage=html?new DOMParser().parseFromString(html,"text/html"):null;
  const image=documentPage?.querySelector("img[src],img[data-src],img[data-original]");
  const imageValue=image?.getAttribute("src")||image?.getAttribute("data-src")||image?.getAttribute("data-original")||"";
  const candidate=direct||imageValue||plain||pasted.match(/\]\((https?:\/\/[^\s)]+)\)/i)?.[1]||pasted.match(/^<((?:https?:\/\/)[^>]+)>$/i)?.[1]||pasted;
  if(!candidate)return "";
  try{const url=new URL(candidate,location.href);if(["http:","https:"].includes(url.protocol))return url.href;}catch{}
  return candidate;
}
let pastedPosterData="";
let posterProcessing=false;
let posterPasteRevision=0;
function setPosterPreview(image="",message=""){
  const preview=$("#posterPreview");
  preview.hidden=!image;
  preview.querySelector("img").src=image||"";
  preview.querySelector("span").textContent=message;
}
function clearPastedPoster(){
  posterPasteRevision++;
  pastedPosterData="";
  posterProcessing=false;
  $("#saveButton").disabled=false;
  $("#posterFileInput").value="";
  setPosterPreview();
}
async function compressPoster(file){
  if(!file.type.startsWith("image/"))throw new Error("剪贴板没有图片");
  if(file.size>15*1024*1024)throw new Error("图片太大，请选择小于 15 MB 的图片");
  const bitmap=await createImageBitmap(file);
  try{
    const canvas=document.createElement("canvas");
    const context=canvas.getContext("2d");
    if(!context)throw new Error("浏览器无法处理这张图片");
    // Keep inline posters small enough to sync in the existing cloud catalogue without extra storage setup.
    for(const maxWidth of [420,320,240,180]){
      const scale=Math.min(1,maxWidth/bitmap.width,630/bitmap.height);
      canvas.width=Math.max(1,Math.round(bitmap.width*scale));
      canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      context.drawImage(bitmap,0,0,canvas.width,canvas.height);
      for(const quality of [0.72,0.5,0.3]){
        const result=canvas.toDataURL("image/webp",quality);
        if(result.startsWith("data:image/webp;")&&result.length<=80000)return result;
      }
    }
    throw new Error("这张图片无法压缩到云端允许的大小，请改用图片网址");
  }finally{bitmap.close();}
}
async function usePosterFile(file){
  const revision=++posterPasteRevision;
  posterProcessing=true;
  $("#saveButton").disabled=true;
  status("正在处理粘贴的图片，请稍候…");
  try{
    const data=await compressPoster(file);
    if(revision!==posterPasteRevision)return;
    pastedPosterData=data;
    $("#imageInput").value="";
    setPosterPreview(data,"已粘贴图片；点击“保存节目”后会同步到所有设备。");
    status("图片已准备好；点击“保存节目”后会同步到所有设备。");
  }catch(error){
    if(revision!==posterPasteRevision)return;
    status(`图片粘贴失败：${error.message}`,true);
  }finally{
    if(revision===posterPasteRevision){posterProcessing=false;$("#saveButton").disabled=false;}
  }
}
function handlePosterPaste(event){
  const clipboard=event.clipboardData;
  const file=Array.from(clipboard?.items||[]).find(item=>item.kind==="file"&&item.type.startsWith("image/"))?.getAsFile()||Array.from(clipboard?.files||[]).find(item=>item.type.startsWith("image/"));
  if(file){event.preventDefault();usePosterFile(file);return;}
  const pasted=posterUrlFromPaste(clipboard?.getData("text/plain"),clipboard?.getData("text/html"));
  if(/^https?:\/\//i.test(pasted)){
    event.preventDefault();
    clearPastedPoster();
    const input=event.currentTarget;
    input.value=pasted;
    input.dispatchEvent(new Event("input",{bubbles:true}));
    return;
  }
  event.preventDefault();
  status("没有检测到图片或图片网址。请复制图片本身，或粘贴以 http 开头的图片网址。",true);
}
function inspectImageInput(){
  if(pastedPosterData||posterProcessing)clearPastedPoster();
  const value=$("#imageInput").value.trim();
  if(isShowPageUrl(value))status("这是节目网页，不是图片。点击“读取节目名称和海报”尝试读取；若来源网站阻止读取，请粘贴图片本身或图片网址。",false);
  else if(value)status("海报网址已填写。保存后会使用此图片；若图片不可访问，卡片会显示节目名称。",false);
}

function status(message,isError=false){const node=$("#metadataStatus");if(!node)return;node.textContent=message;node.classList.toggle("error",isError);}
function resetForm(){clearPastedPoster();editingId=null;$("#adminForm").reset();$("#categoryInput").value=currentCategory;$("#dateInput").value=new Date().toISOString().slice(0,10);$("#titleInput").required=false;status("可直接保存观看网址；需要自动填写时，点击“读取节目名称和海报”。");}
function fillForm(show){clearPastedPoster();editingId=show.id;$("#titleInput").value=show.title;$("#categoryInput").value=show.category;$("#dateInput").value=validDate(show.added);$("#urlInput").value=show.url;$("#imageInput").value=show.image?.startsWith("data:image/")?"":show.image||"";if(show.image?.startsWith("data:image/"))setPosterPreview(show.image,"当前海报是已保存的图片。留空会保留；粘贴新图片或网址可替换。");$("#adminForm").scrollIntoView({behavior:"smooth",block:"start"});}
function supportedPageUrl(value){try{const url=new URL(value);return ["haopianwang.com","dduotv01.top","kankanya.me","kanmovie.com","jisuzhuiju.com","ibaotv.com"].some(host=>url.hostname.toLowerCase()===host||url.hostname.toLowerCase()===`www.${host}`);}catch{return false;}}
function updateUrlPreview(){
  const input=$("#urlInput").value.trim();
  if(input)status("网址已保留。可直接保存；需要读取名称和海报时请点击按钮，已有名称和海报不会因换网址而清空。");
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
async function prefillFromUrl(){
  const watchUrl=$("#urlInput").value.trim();
  const pastedPage=$("#imageInput").value.trim();
  // A page pasted in the poster field is an explicit metadata source, even when a player URL is already present.
  const fromImageField=isShowPageUrl(pastedPage);
  const input=fromImageField?pastedPage:watchUrl;
  if(!input){status("请先输入观看网址；海报栏需要图片直链。",true);return false;}
  let url;try{url=new URL(input);if(!["http:","https:"].includes(url.protocol))throw new Error();}catch{status("请先输入有效的节目网址。",true);return false;}
  const originalEditingId=editingId;
  const button=$("#fetchButton");button.disabled=true;button.textContent="正在读取…";status("正在读取公开的节目名称和海报…");
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
  try{
    let metadata={title:"",image:"",source:""};
    const known=resolveKnownUrl(url.href);
    if(known)metadata={title:known.title,image:known.image,source:"已确认的公开资料"};
    else if(/(^|\.)ibaotv\.com$/i.test(url.hostname)&&/\/vod\/(?:play|detail)\/id\/\d+/i.test(url.pathname))metadata=await fetchIbaoDetails(url.href,controller.signal);
    else if(/(^|\.)dduotv01\.top$/i.test(url.hostname)&&/\/play\/\d+/i.test(url.pathname))metadata=await fetchDduoDetails(url.href,controller.signal);
    else metadata=await readThroughPublicProxy(url.href,controller.signal);
    const unchanged=fromImageField?$("#imageInput").value.trim()===input:$("#urlInput").value.trim()===input;
    if(!unchanged||editingId!==originalEditingId){status("网址或编辑内容已更改，忽略旧的读取结果。");return false;}
    if(metadata.title&&!editingId&&(!$("#titleInput").value.trim()||/^(?:中国戏|韩国戏|香港戏) \d+$/.test($("#titleInput").value.trim())))$("#titleInput").value=metadata.title;
    if(metadata.image&&(!$("#imageInput").value.trim()||isShowPageUrl($("#imageInput").value.trim())))$("#imageInput").value=metadata.image;
    if(known&&!editingId)$("#dateInput").value=known.added;
    if(fromImageField){
      if(!$("#urlInput").value.trim())$("#urlInput").value=/(^|\.)ibaotv\.com$/i.test(url.hostname)&&/\/vod\/detail\/id\/(\d+)\.html/i.test(url.pathname)?url.href.replace(/\/vod\/detail\/id\/(\d+)\.html/i,"/vod/play/id/$1/sid/1/nid/1.html"):playerUrlForPage(url,known);
    }else if(/\/vod\/detail\/id\/\d+\.html/i.test(url.pathname)&&/(^|\.)ibaotv\.com$/i.test(url.hostname))$("#urlInput").value=url.href.replace(/\/vod\/detail\/id\/(\d+)\.html/i,"/vod/play/id/$1/sid/1/nid/1.html");
    else if(/\/(?:detail|voddetail)\//i.test(url.pathname))$("#urlInput").value=playerUrlForPage(url,known);
    status(metadata.title&&metadata.image?"读取成功：已找到节目名称和海报；已有内容会保留。":metadata.title||metadata.image?"已取得部分资料；其他内容可手动填写，网址可直接保存。":"没有取得资料；可手动填写，也可以直接保存网址。",!metadata.title&&!metadata.image);
    return Boolean(metadata.title||metadata.image);
  }catch(error){if((fromImageField?$("#imageInput").value.trim():$("#urlInput").value.trim())===input)status(`${error.name==="AbortError"?"读取超时":"读取失败"}：${error.message||"来源网站暂时无法访问"}。已有名称和海报会保留；可以直接保存观看网址。`,true);return false;
  }finally{clearTimeout(timeout);button.disabled=false;button.textContent="读取节目名称和海报";}
}

function showView(view){const history=view==="history";$("#browseView").classList.toggle("hidden",history);$("#historyView").classList.toggle("hidden",!history);document.querySelectorAll(".header-tab").forEach(button=>button.classList.toggle("active",button.dataset.view===view));if(history){$("#historyPanelMount").appendChild($("#auditPanel"));$("#auditPanel").classList.remove("hidden");renderAudit();refreshAudit();}else{$("#auditPanel").classList.add("hidden");$("#adminDialog").appendChild($("#auditPanel"));}}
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
function openAdmin(){if($("#auditPanel").parentElement===$("#historyPanelMount"))$("#adminDialog").appendChild($("#auditPanel"));$("#auditPanel").classList.add("hidden");$("#adminDialog").showModal();renderManageList();setAdminStatus(catalogLoaded?"无需登录即可管理节目；节目清单会同步到所有设备。":"正在读取云端节目清单…",false);}
function startReorder(){orderBeforeReorder=clone(shows);reorderMode=true;$("#adminDialog").close();render();}
function finishReorder(){orderBeforeReorder=null;reorderMode=false;saveShows();render();const rows=shows.map(showToRow);queueCloudSave(()=>supabaseClient.from("shows").upsert(rows,{onConflict:"id"}).select("id"));}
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
  const edit=event.target.closest("[data-edit]");if(edit){const show=shows.find(item=>item.id===edit.dataset.edit);if(show)fillForm(show);return;}
  const remove=event.target.closest("[data-delete]");if(remove&&catalogLoaded&&confirm("确定删除这个节目吗？")){const id=remove.dataset.delete;shows=shows.filter(show=>show.id!==id);saveShows();render();queueCloudSave(()=>supabaseClient.from("shows").delete().eq("id",id).select("id"));return;}
});
document.addEventListener("keydown",event=>{const card=event.target.closest("[data-open]");if(card&&!reorderMode&&(event.key==="Enter"||event.key===" ")){event.preventDefault();openShowCard(card);}});

$("#adminButton").addEventListener("click",openAdmin);$("#closeAdmin").addEventListener("click",()=>$("#adminDialog").close());
$("#toggleAudit").addEventListener("click",()=>showView("history"));
$("#startReorder").addEventListener("click",startReorder);$("#finishReorder").addEventListener("click",finishReorder);$("#cancelReorder").addEventListener("click",cancelReorder);
$("#fetchButton").addEventListener("click",()=>prefillFromUrl(true));
$("#urlInput").addEventListener("input",updateUrlPreview);
$("#imageInput").addEventListener("input",inspectImageInput);
$("#imageInput").addEventListener("paste",handlePosterPaste);
$("#posterFileInput").addEventListener("change",event=>{const file=event.target.files?.[0];if(file)usePosterFile(file);});
$("#resetButton").addEventListener("click",resetForm);$("#searchInput").addEventListener("input",render);
$("#today").textContent=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"long",day:"numeric"}).format(new Date());
$("#adminForm").addEventListener("submit",event=>{
  event.preventDefault();
  if(!catalogLoaded){setAdminStatus("正在读取云端节目清单，请稍后保存。",true);return;}
  if(posterProcessing){status("图片还在处理，请稍候再保存。",true);return;}
  const url=$("#urlInput").value.trim();if(!url)return;
  const pastedImage=$("#imageInput").value.trim();
  const previousImage=editingId?shows.find(show=>show.id===editingId)?.image||"":"";
  const image=pastedPosterData|| (isShowPageUrl(pastedImage)?previousImage:pastedImage|| (previousImage.startsWith("data:image/")?previousImage:""));
  if(isShowPageUrl(pastedImage))status("海报栏是节目网页而非图片；已保存观看网址，并保留原海报（如有）。",true);
  const title=$("#titleInput").value.trim()||categoryFallback($("#categoryInput").value);
  const data={title,category:$("#categoryInput").value,added:validDate($("#dateInput").value),url,image};
  const known=resolveKnownUrl(url);
  const existing=editingId?shows.find(show=>show.id===editingId):shows.find(show=>show.url===url||show.detailUrl===url);
  const changed=existing?{...existing,...data,detailUrl:known?.detailUrl||existing.detailUrl||""}:{id:`show-${crypto.randomUUID?crypto.randomUUID():Date.now()}`,...data,detailUrl:known?.detailUrl||""};
  if(existing)shows=shows.map(show=>show.id===existing.id?changed:show);else shows.push(changed);
  saveShows();render();const row=showToRow(changed,shows.findIndex(show=>show.id===changed.id));
  queueCloudSave(()=>supabaseClient.from("shows").upsert(row,{onConflict:"id"}).select("id"));resetForm();
});

function setAuditStatus(message,isError=false){const node=$("#auditSyncStatus");if(node){node.textContent=message;node.classList.toggle("error",isError);}}
$("#refreshAudit").addEventListener("click",refreshAudit);
$("#clearAudit").addEventListener("click",async()=>{
  if(!watchAudit.length||auditClearing||!confirm("确定清空所有家庭设备上的观看记录吗？节目清单不会删除。"))return;
  auditClearing=true;$("#clearAudit").disabled=true;
  try{
    await auditSyncPromise?.catch(()=>{});
    if(supabaseClient){const {error}=await supabaseClient.from("watch_history").delete().neq("id","");if(error)throw error;}
    localStorage.removeItem(AUDIT_PENDING_KEY);
    localStorage.setItem(AUDIT_MIGRATED_KEY,"true");
    watchAudit=[];saveAudit();renderAudit();
    setAuditStatus(supabaseClient?"已清空所有设备的观看记录。":"已清空此设备的本地记录；云端未连接。");
  }catch(error){setAuditStatus(`清空失败：${error.message}`,true);}
  finally{auditClearing=false;$("#clearAudit").disabled=false;}
});
window.addEventListener("online",refreshAudit);
window.addEventListener("focus",refreshAudit);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")refreshAudit();});
// Realtime may disconnect while a phone sleeps. Polling also recovers missed updates.
setInterval(()=>{if(document.visibilityState==="visible")refreshAudit();},15000);
if(supabaseClient){
  supabaseClient.channel("family-tv-shows-live").on("postgres_changes",{event:"*",schema:"public",table:"shows"},()=>{if(!pendingShowChanges)syncShowsFromCloud().catch(error=>console.error("节目实时同步失败",error));}).subscribe();
  supabaseClient.channel("family-tv-watch-history-live").on("postgres_changes",{event:"*",schema:"public",table:"watch_history"},refreshAudit).subscribe(state=>{if(state==="SUBSCRIBED")refreshAudit();});
  cloudShowsReady=syncShowsFromCloud().catch(error=>{console.error("读取节目云端清单失败",error);setAdminStatus(`云端读取失败：${error.message}`,true);});
  refreshAudit();
}else{
  setAuditStatus("云端未连接，当前记录仅保存在此设备，尚未共享。",true);
}
updateAdminAccess();

resetForm();render();
