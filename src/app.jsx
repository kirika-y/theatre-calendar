const { useState, useEffect, useMemo, useRef, useLayoutEffect } = React;

const STORAGE_KEY = "theatre-calendar-shows-v2";
const GENRES = ["ミュージカル","演劇","歌舞伎","宝塚","オペラ","バレエ","落語・演芸","コンサート","その他"];
const SHIKI_NAMES = ["JR東日本四季劇場〔春〕","JR東日本四季劇場〔秋〕","電通四季劇場〔海〕","有明四季劇場","大阪四季劇場","MTG名古屋四季劇場","名古屋四季劇場","自由劇場"];


const SHIKI_PRESETS = ["ライオンキング","アナと雪の女王","美女と野獣","キャッツ","オペラ座の怪人","マンマ・ミーア！","ウィキッド","ノートルダムの鐘","ロボット・イン・ザ・ガーデン","バケモノの子","チェーザレ","ジーザス・クライスト＝スーパースター","天使にラブ・ソングを…","夢から醒めた夢","エビータ","ソング＆ダンス"];

const EVENT_TYPES = {
  show:    { label:"観劇",   color:"#e8c55a", bg:"#2a1e08", border:"#6a4e20", textColor:"#f5e080" },
  sale:    { label:"発売日", color:"#5ab4e8", bg:"#081a2a", border:"#1a5080", textColor:"#80d0f5" },
  opening: { label:"初日",   color:"#70e870", bg:"#0a2a0a", border:"#206020", textColor:"#90f090" },
  closing: { label:"千秋楽", color:"#e87060", bg:"#2a0808", border:"#801818", textColor:"#f09080" },
};

const SHOW_EMOJI = {
  "ライオンキング":"🦁","アナと雪の女王":"❄️","美女と野獣":"🥀","オペラ座の怪人":"🎭",
  "アラジン":"🧞‍♂️","ウィキッド":"🧙","マンマ・ミーア！":"🇬🇷","キャッツ":"🐱",
  "ゴースト＆レディ":"👻","バック・トゥ・ザ・フューチャー":"⚡","カモメに飛ぶことを教えた猫":"🕊️",
  "恋におちたシェイクスピア":"🪶","赤毛のアン":"👒","ふたりのロッテ":"👭","王子と少年":"👑",
  "はじまりの樹の神話～こそあどの森の物語～":"🌳","ジーザス・クライスト＝スーパースター［エルサレム］":"✝️",
  "浅利演出事務所主催公演『思い出を売る男』":"🎷",
  "浅利演出事務所主催公演『ユタと不思議な仲間たち』":"🌾",
  "浅利演出事務所主催公演『ミュージカル李香蘭』":"🇨🇳",
};

// 演目ごとのアイコン（ユーザー設定）。設定がなければ既定のアイコン、それもなければ 🎭
const ICON_KEY = "theatre-calendar-title-icons";
let TITLE_ICONS = {};
try { TITLE_ICONS = JSON.parse(localStorage.getItem(ICON_KEY)||"{}")||{}; } catch(e) {}
function saveTitleIcons(map) {
  TITLE_ICONS = map;
  try { localStorage.setItem(ICON_KEY, JSON.stringify(map)); } catch(e) {}
}
function defaultShowEmoji(title) {
  if (SHOW_EMOJI[title]) return SHOW_EMOJI[title];
  const key = Object.keys(SHOW_EMOJI).find(k => title.includes(k) || k.includes(title));
  return key ? SHOW_EMOJI[key] : "🎭";
}
// 長い演目名の表示：「〜…〜」「―…」の副題を分け、語の途中で折り返さないようにする。
// 折り返してよいのは「・」「〜」の前後と空白だけ（それでも入らない長い語は途中で折る）。
function splitTitle(title) {
  const t=String(title||"");
  const m=/^(.{2,}?)\s*([〜～―].+)$/.exec(t);
  return m?[m[1],m[2]]:[t,""];
}
const TITLE_WRAP={wordBreak:"keep-all",overflowWrap:"anywhere",lineBreak:"strict"};
function TitleBreaks({ text }) {
  // 区切り文字の前後で分ける（古いSafariでも動くよう、後読みの正規表現は使わない）
  const parts=[]; let cur="";
  for (const ch of String(text||"")) {
    if (/[〜～―]/.test(ch) && cur) { parts.push(cur); cur=""; }
    cur+=ch;
    if (/[・･\s〜～―]/.test(ch)) { parts.push(cur); cur=""; }
  }
  if (cur) parts.push(cur);
  return <>{parts.map((p,i)=><React.Fragment key={i}>{i>0&&<wbr/>}{p}</React.Fragment>)}</>;
}
// 演目名（副題は小さく）。block=true で副題を次の行に。
function TitleText({ title, subSize="0.72em", block=false, subColor }) {
  const [main,sub]=splitTitle(title);
  return <>
    <TitleBreaks text={main}/>
    {sub&&<span style={{display:block?"block":"inline",fontSize:subSize,fontWeight:400,letterSpacing:"0.5px",marginLeft:block?0:"0.4em",marginTop:block?"1px":0,color:subColor,opacity:subColor?1:0.85}}><TitleBreaks text={sub}/></span>}
  </>;
}

function getShowEmoji(title) {
  return TITLE_ICONS[title] || defaultShowEmoji(title||"");
}
// 題名の先頭に入っている絵文字（例：🤖ロボット・イン・ザ・ガーデン）
const LEADING_EMOJI = /^((?:\p{Regional_Indicator}{2}|\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*)+)\s*/u;
// 題名の先頭の絵文字を取り除き、その演目のアイコンとして保存する
// 劇場名の別表記を、選択肢と同じ正式な表記にそろえる
const VENUE_ALIASES = { "名古屋MTG四季劇場":"MTG名古屋四季劇場" };

// ── 設定（⚙ の画面で変えるもの）──
// 劇場の一覧・ジャンルの一覧・劇場名の言い換え・演目の色・一覧の表示を保存する。
// 劇場・ジャンル・言い換えは、上の既定値の配列・オブジェクトをその場で書き換えて使う
const SETTINGS_KEY = "theatre-calendar-settings";
const DEFAULT_LISTS = { venues:[...SHIKI_NAMES], genres:[...GENRES], venueAliases:{...VENUE_ALIASES} };
let SETTINGS = {};
try { SETTINGS = JSON.parse(localStorage.getItem(SETTINGS_KEY)||"{}")||{}; } catch(e) { SETTINGS = {}; }
function applySettings() {
  const s = SETTINGS;
  const okList = v => Array.isArray(v) && v.length && v.every(x=>typeof x==="string");
  SHIKI_NAMES.splice(0, SHIKI_NAMES.length, ...(okList(s.venues) ? s.venues : DEFAULT_LISTS.venues));
  GENRES.splice(0, GENRES.length, ...(okList(s.genres) ? s.genres : DEFAULT_LISTS.genres));
  Object.keys(VENUE_ALIASES).forEach(k=>delete VENUE_ALIASES[k]);
  Object.assign(VENUE_ALIASES, s.venueAliases && typeof s.venueAliases==="object" && !Array.isArray(s.venueAliases) ? s.venueAliases : DEFAULT_LISTS.venueAliases);
}
function saveSettings(next) {
  SETTINGS = (next && typeof next==="object" && !Array.isArray(next)) ? {...next} : {};
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(SETTINGS)); } catch(e) {}
  applySettings();
}
function updateSettings(patch) {
  const next = {...SETTINGS, ...patch};
  Object.keys(next).forEach(k=>{ if (next[k]===undefined) delete next[k]; });
  saveSettings(next);
}
applySettings();

// ── 役者の旧名 ──
// 改名した役者の「旧名 → 今の名前」を設定に持つ（SETTINGS.actorAliases）。
// 記録は当時の名前のまま残し、集計・役者ページ・写真では同じ人として扱う
function actorAliasMap() {
  const m = SETTINGS.actorAliases;
  return m && typeof m==="object" && !Array.isArray(m) ? m : {};
}
// 今の名前（旧名が続けて改名されていても最後までたどる）
function actorKey(name) {
  const m = actorAliasMap(); let n = name; const seen = new Set();
  while (m[n] && !seen.has(n)) { seen.add(n); n = m[n]; }
  return n;
}
// その人の旧名の一覧
function actorOldNames(name) {
  return Object.keys(actorAliasMap()).filter(o=>o!==name && actorKey(o)===name);
}
// 記録の中で、その人（旧名を含む）として出ている名前
function castNameFor(show, person) {
  return (show.castTags||[]).find(n=>actorKey(n)===person) || null;
}
function showHasActor(show, person) { return !!castNameFor(show, person); }
function roleOfActor(show, person) {
  const n = castNameFor(show, person); return n ? (show.castRoles||{})[n] : undefined;
}

// 最終バックアップ日（設定とは別に保存：古いバックアップを戻しても日付が巻き戻らないように）
const LAST_BACKUP_KEY = "theatre-calendar-last-backup";
const BACKUP_SNOOZE_KEY = "theatre-calendar-backup-snooze";
const BACKUP_REMIND_DAYS = 30;
function lastBackupDays() {
  const t = Number(localStorage.getItem(LAST_BACKUP_KEY)||0);
  return t ? Math.floor((Date.now()-t)/86400000) : null;
}
function markBackedUp() { try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); localStorage.removeItem(BACKUP_SNOOZE_KEY); } catch(e) {} }
function backupReminderDue(nShows) {
  if (!nShows) return false;
  const snooze = Number(localStorage.getItem(BACKUP_SNOOZE_KEY)||0);
  if (snooze && Date.now() < snooze) return false;
  const d = lastBackupDays();
  return d===null || d>=BACKUP_REMIND_DAYS;
}
function snoozeBackupReminder() { try { localStorage.setItem(BACKUP_SNOOZE_KEY, String(Date.now()+7*86400000)); } catch(e) {} }
// iPhone/iPad の Safari で、ホーム画面に追加せずに開いているか
function isIOSBrowserTab() {
  const ua = navigator.userAgent||"";
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  return ios && !navigator.standalone && !(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches);
}
function backupAgeText(d) { return d===null ? "まだ保存していません" : d===0 ? "今日" : `${d}日前`; }
function normalizeVenues(arr) {
  let changed=false;
  const fix = v => VENUE_ALIASES[(v||"").trim()] || v;
  const out = arr.map(s=>{
    const vs=fix(s.venueShiki), vo=fix(s.venueOther);
    if (vs===s.venueShiki && vo===s.venueOther) return s;
    changed=true;
    // 「その他」に正式な四季劇場名が入っていたら四季劇場として扱う
    if (s.venueType==="other" && SHIKI_NAMES.includes(vo)) return {...s, venueType:"shiki", venueShiki:vo, venueOther:""};
    return {...s, venueShiki:vs, venueOther:vo};
  });
  return {arr:out, changed};
}
function moveTitleEmojiToIcons(arr) {
  let changed=false; const icons={...TITLE_ICONS};
  const out = arr.map(s=>{
    const m = (s.title||"").match(LEADING_EMOJI);
    if (!m || m[0].length===s.title.length) return s;
    changed=true;
    const title = s.title.slice(m[0].length);
    if (!icons[title]) icons[title]=m[1];
    return {...s, title};
  });
  if (changed) saveTitleIcons(icons);
  return {arr:out, changed};
}

const emptyForm = {
  title:"", date:"", time:"",
  venueType:"shiki", venueShiki:"", venueOther:"",
  genre:"ミュージカル",
  seatFloor:"", seatRow:"", seatBlock:"", seatNum:"",
  castTags:[], castRoles:{}, memo:"", rating:0, eventType:"show",
};


// 役者の写真：localStorage の "actor-photo-名前" に保存。
// 中身は写真1枚のdata URL（以前の形）か、複数枚のdata URLのJSON配列。
const PHOTO_PREFIX = "actor-photo-";
function parsePhotos(v) {
  if (!v) return [];
  if (v.startsWith("[")) { try { const a=JSON.parse(v); return Array.isArray(a)?a.filter(x=>typeof x==="string"&&x):[]; } catch(e) { return []; } }
  return [v];
}
function getActorPhotos(name) {
  try { return parsePhotos(localStorage.getItem(PHOTO_PREFIX+name)); } catch(e) { return []; }
}
// 保存できたら true。容量オーバーなどで失敗したら false
function setActorPhotos(name, list) {
  try {
    if (!list.length) localStorage.removeItem(PHOTO_PREFIX+name);
    else localStorage.setItem(PHOTO_PREFIX+name, list.length===1?list[0]:JSON.stringify(list));
    return true;
  } catch(e) { return false; }
}
// 保存されている全員の写真 {名前:[data URL,…]}
function collectAllPhotos() {
  const out={};
  try {
    for (let i=0;i<localStorage.length;i++) {
      const k=localStorage.key(i);
      if (k&&k.startsWith(PHOTO_PREFIX)) { const l=parsePhotos(localStorage.getItem(k)); if(l.length) out[k.slice(PHOTO_PREFIX.length)]=l; }
    }
  } catch(e) {}
  return out;
}
// 写真をまとめて書き込む。replace=true なら今ある写真を全部消してから。保存できなかった人数を返す
function writeAllPhotos(map, replace) {
  if (replace) {
    try {
      const ks=[]; for (let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith(PHOTO_PREFIX)) ks.push(k); }
      ks.forEach(k=>localStorage.removeItem(k));
    } catch(e) {}
  }
  let failed=0;
  Object.entries(map||{}).forEach(([name,l])=>{
    const list=(Array.isArray(l)?l:[l]).filter(x=>typeof x==="string"&&x.startsWith("data:"));
    if (list.length && !setActorPhotos(name,list)) failed++;
  });
  return failed;
}
// 写真を長い辺 800px の JPEG に縮めて、容量を節約する
function shrinkImage(dataUrl) {
  return new Promise(res=>{
    const img=new Image();
    img.onload=()=>{
      const max=800, sc=Math.min(1,max/Math.max(img.width,img.height));
      const c=document.createElement("canvas"); c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
      try { c.getContext("2d").drawImage(img,0,0,c.width,c.height); res(c.toDataURL("image/jpeg",0.85)); } catch(e) { res(dataUrl); }
    };
    img.onerror=()=>res(dataUrl);
    img.src=dataUrl;
  });
}

function formatSeat(f) {
  const parts = [f.seatFloor, f.seatBlock&&`${f.seatBlock}ブロック`, f.seatRow, f.seatNum&&`${f.seatNum}番`];
  return parts.filter(Boolean).join(" ");
}

// ── ActorPhoto ──
// 1人につき写真を何枚でも登録できる。表示するたびにランダムで1枚出す
// 今の名前の写真＋旧名で登録した写真。どの名前で保存されているかも持つ
function personPhotos(name) {
  return [name, ...actorOldNames(name)].flatMap(k=>getActorPhotos(k).map(src=>({src,key:k})));
}
function ActorPhoto({ name }) {
  const [items, setItems] = React.useState(()=>personPhotos(name));
  const photos = items.map(x=>x.src);
  const [cur, setCur] = React.useState(()=>Math.floor(Math.random()*Math.max(1,photos.length)));
  const [enlarged, setEnlarged] = React.useState(null); // 拡大表示中の番号
  const [busy, setBusy] = React.useState(false);
  const galleryRef = React.useRef(null);
  React.useEffect(()=>{
    const l=personPhotos(name); setItems(l);
    setCur(Math.floor(Math.random()*Math.max(1,l.length))); setEnlarged(null);
  },[name]);
  const photo = photos[Math.min(cur, photos.length-1)] || null;
  const readFile = file => new Promise(res=>{ const r=new FileReader(); r.onload=ev=>res(ev.target.result); r.onerror=()=>res(null); r.readAsDataURL(file); });
  const handleFile = async e => {
    const files=[...e.target.files]; e.target.value="";
    if (!files.length) return;
    setBusy(true);
    const added=[];
    for (const f of files) { const d=await readFile(f); if (d) added.push(await shrinkImage(d)); }
    setBusy(false);
    // 新しい写真は今の名前で保存する
    const own=getActorPhotos(name);
    if (setActorPhotos(name, [...own, ...added])) { const l=personPhotos(name); setItems(l); setCur(l.length-1); }
    else alert("写真を保存できませんでした（端末の保存容量がいっぱいです）。枚数を減らして試してください。");
  };
  const removeAt = i => {
    if (!window.confirm("この写真を削除しますか？")) return;
    const it=items[i]; if (!it) return;
    const rest=getActorPhotos(it.key); const at=rest.indexOf(it.src);
    if (at>=0) rest.splice(at,1);
    setActorPhotos(it.key, rest);
    const next=personPhotos(name); setItems(next);
    setCur(c=>Math.max(0,Math.min(c,next.length-1)));
    if (!next.length) setEnlarged(null); else setEnlarged(Math.min(i,next.length-1));
  };
  React.useEffect(()=>{
    if (enlarged==null||!galleryRef.current) return;
    const g=galleryRef.current; g.scrollTo({left:g.clientWidth*enlarged});
  },[enlarged===null]);
  const onGalleryScroll = e => { const g=e.currentTarget; const i=Math.round(g.scrollLeft/Math.max(1,g.clientWidth)); if (i!==enlarged) setEnlarged(i); };
  const go = d => { const g=galleryRef.current; if(!g) return; const i=Math.max(0,Math.min(photos.length-1,enlarged+d)); g.scrollTo({left:g.clientWidth*i,behavior:"smooth"}); };
  const btn = {background:"rgba(20,14,4,0.85)",border:"1px solid #5a4020",color:"#e8c55a",cursor:"pointer",fontSize:"13px",padding:"8px 14px",borderRadius:"4px"};
  return (
    <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
      <div onClick={()=>photo&&setEnlarged(Math.min(cur,photos.length-1))}
        style={{position:"relative",width:"64px",height:"64px",flexShrink:0,cursor:photo?"pointer":"default"}}>
        <div style={{width:"64px",height:"64px",borderRadius:"50%",overflow:"hidden",
          border:"2px solid #5a4020",background:"#1a1408",boxSizing:"border-box",
          display:"flex",alignItems:"center",justifyContent:"center"}}>
          {photo
            ? <img src={photo} alt={`${name}の写真`} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            : <span style={{fontSize:"24px",color:"#a08858"}}>🎭</span>
          }
        </div>
        {photos.length>1&&<span style={{position:"absolute",right:"-4px",bottom:"-2px",background:"#2a1e08",
          border:"1px solid #5a4020",color:"#e8c55a",fontSize:"10px",borderRadius:"8px",padding:"0 5px",lineHeight:"16px"}}>{photos.length}</span>}
      </div>
      <label title="写真を追加" style={{width:"26px",height:"26px",background:"#2a1e08",border:"1px solid #5a4020",
        color:"#c09840",cursor:"pointer",fontSize:"13px",borderRadius:"50%",
        display:"flex",alignItems:"center",justifyContent:"center",opacity:busy?0.5:1}}>
        {busy?"…":"📷"}<input type="file" accept="image/*" multiple onChange={handleFile} disabled={busy} style={{display:"none"}}/>
      </label>
      {enlarged!=null&&photos.length>0&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.97)",zIndex:2000,display:"flex",flexDirection:"column"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",color:"#e8c55a",fontSize:"13px"}}>
            <span>{name}　{enlarged+1} / {photos.length}</span>
            <button onClick={()=>setEnlarged(null)} aria-label="閉じる" style={btn}>✕</button>
          </div>
          <div ref={galleryRef} onScroll={onGalleryScroll}
            style={{flex:1,display:"flex",overflowX:"auto",scrollSnapType:"x mandatory",overscrollBehavior:"contain"}}>
            {photos.map((p,i)=>(
              <div key={i} onClick={()=>setEnlarged(null)} style={{flex:"0 0 100%",scrollSnapAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px",boxSizing:"border-box"}}>
                <img src={p} alt={`${name}の写真 ${i+1}`} style={{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",borderRadius:"6px"}}/>
              </div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"center",gap:"10px",padding:"12px 14px 20px"}}>
            {photos.length>1&&<button onClick={()=>go(-1)} disabled={enlarged===0} aria-label="前の写真" style={{...btn,opacity:enlarged===0?0.4:1}}>‹</button>}
            <button onClick={()=>removeAt(enlarged)} style={{...btn,color:"#e87060",borderColor:"#801818"}}>この写真を削除</button>
            {photos.length>1&&<button onClick={()=>go(1)} disabled={enlarged===photos.length-1} aria-label="次の写真" style={{...btn,opacity:enlarged===photos.length-1?0.4:1}}>›</button>}
          </div>
        </div>
      )}
    </div>
  );
}

function collectActors(shows) {
  const s = new Set();
  shows.forEach(show => (show.castTags||[]).forEach(n => n.trim() && s.add(actorKey(n.trim()))));
  return [...s].sort((a,b) => a.localeCompare(b, "ja"));
}

// ── キャスト表の貼り付け取り込み ──
// 劇団四季の週間キャスト表をコピー（またはスクショのテキスト認識でコピー）した文章から
// 「役名・俳優名・出演日の注記」を読み取る
function normalizeCastText(t) {
  return t.replace(/\r/g,"")
    .replace(/[　\t]/g," ")
    .replace(/\(/g,"（").replace(/\)/g,"）")
    .replace(/[〜~\-－−]/g,"～")
    .replace(/[,、，]/g,"，")
    .replace(/ *（ */g,"（").replace(/ *）/g,"）")
    .replace(/ +/g," ");
}
// 括弧の注記（入れ子1段まで）を手前の語にくっつけて語に分ける
function castTokens(line) {
  const out=[]; let cur=""; let depth=0;
  for (const ch of line) {
    if (ch==="（") { depth++; cur+=ch; continue; }
    if (ch==="）") { depth=Math.max(0,depth-1); cur+=ch; continue; }
    if (ch===" " && depth===0) { if(cur) out.push(cur); cur=""; continue; }
    cur+=ch;
  }
  if (cur) out.push(cur);
  // 「（…）」だけの語は直前の語の注記にする
  const merged=[];
  out.forEach(t=>{ if(t.startsWith("（")&&merged.length) merged[merged.length-1]+=t; else merged.push(t); });
  return merged.map(t=>{
    const i=t.indexOf("（");
    return i<0 ? {word:t, note:""} : {word:t.slice(0,i), note:t.slice(i+1).replace(/）$/,"")};
  }).filter(x=>x.word||x.note);
}
// 注記（例：2日，4日，5日（夜） / 2日～5日 / 5日（昼））が、その公演日に当てはまるか
function castNoteMatches(note, day, slot) {
  if (!note) return true;
  if (!day) return true;
  const items = note.split("，").map(s=>s.trim()).filter(Boolean);
  let parsedAny=false;
  for (const it of items) {
    const m = it.match(/^(\d+)日?(?:～(\d+)日?)?(?:（?(昼|夜|マチネ|ソワレ)）?)?$/);
    if (!m) continue;
    parsedAny=true;
    const a=+m[1], b=m[2]?+m[2]:a;
    const s = m[3]==="マチネ"?"昼":m[3]==="ソワレ"?"夜":m[3];
    if (day>=a && day<=b && (!s || !slot || s===slot)) return true;
  }
  return !parsedAny; // 読めない注記は対象として残す
}
// knownRoles：同じ演目の過去の記録にある役名。行の先頭がこれと一致したら役名として読む
// （例：「カトウ　カイサー」を、前の役の2人目「カトウカイサー」と読まないように）
function parseCastText(text, knownRoles=[]) {
  const known = new Set((knownRoles||[]).filter(r=>r && !/\d+枠$/.test(r)));
  const entries=[]; let role=""; let ensemble=false; let heads=[];
  const lines = normalizeCastText(text).split("\n").map(l=>l.trim());
  for (const line of lines) {
    if (!line) continue;
    if (/^[─━\-ー＿_=＝・～]{3,}$/.test(line)) { role=""; ensemble=false; continue; }
    if (/キャスト|更新|※/.test(line) && !/【/.test(line)) continue;
    const h = [...line.matchAll(/【([^】]+)】/g)].map(m=>m[1]);
    if (h.length) {
      heads = h; role = h[0]; ensemble = true;
      const rest = line.replace(/【[^】]+】/g," ").trim();
      if (!rest) continue;
    }
    let toks = castTokens(line.replace(/【[^】]+】/g," ").trim());
    if (!toks.length) continue;
    // 1語だけの行：役名（注記なし）
    // 1語だけの行：役名（アンサンブルの後でも、ここから役の欄に戻る）
    if (toks.length===1 && !toks[0].note) { role=toks[0].word; ensemble=false; heads=[]; continue; }
    // 先頭が過去の記録にある役名なら、その役の行（続く語は俳優名）
    let roleTaken=false;
    if (toks.length>=2 && !toks[0].note && known.has(toks[0].word)) {
      role=toks[0].word; ensemble=false; heads=[]; toks=toks.slice(1); roleTaken=true;
    }
    // 奇数語なら先頭は役名（例：エルサ 中原 詩乃）
    // 奇数語なら先頭は役名（例：ヤングエルサ 〇〇 〇〇）。区切り線はコピーで消えるので、
    // アンサンブルの後にこの形の行が来たら役の欄に戻る
    if (!roleTaken && toks.length%2===1 && !toks[0].note) { role=toks[0].word; ensemble=false; heads=[]; toks=toks.slice(1); }
    // 2列のアンサンブル表は、行の中の k 人目を k 列目の見出しに割り当てる
    let k=0;
    const roleFor = ()=> ensemble&&heads.length>1 ? heads[Math.min(k,heads.length-1)] : role;
    for (let i=0;i<toks.length;i+=2) {
      const a=toks[i], b=toks[i+1];
      const e = (b && !a.note) ? {role:roleFor(), name:`${a.word} ${b.word}`, note:b.note}
                               : {role:roleFor(), name:a.word, note:a.note};
      if (!(b && !a.note)) i--;
      if (ensemble) e.ens = true;
      entries.push(e);
      k++;
    }
  }
  numberEnsembleSlots(entries);
  return entries;
}
// 注記を日付の範囲に分解（読めないときは null）
function castNoteRanges(note) {
  const out=[];
  for (const it of note.split("，").map(s=>s.trim()).filter(Boolean)) {
    const m = it.match(/^(\d+)日?(?:～(\d+)日?)?(?:（?(昼|夜|マチネ|ソワレ)）?)?$/);
    if (!m) return null;
    const s = m[3]==="マチネ"?"昼":m[3]==="ソワレ"?"夜":m[3]||null;
    out.push({a:+m[1], b:m[2]?+m[2]:+m[1], s});
  }
  return out.length ? out : null;
}
function castNotesOverlap(n1, n2) {
  const r1=castNoteRanges(n1), r2=castNoteRanges(n2);
  if (!r1||!r2) return true;
  return r1.some(x=>r2.some(y=>x.a<=y.b && y.a<=x.b && (!x.s||!y.s||x.s===y.s)));
}
// アンサンブルを見出しごとに上から「男性1枠」「女性2枠」…と番号付けする。
// 出演日が重ならない人が続くときは、交代で同じ枠に入っているとみなして同じ番号にする
function numberEnsembleSlots(entries) {
  const state = {};
  entries.forEach(e=>{
    if (!e.ens) return;
    const head = e.role;
    const st = state[head] ||= {n:0, notes:null};
    const sameSlot = st.notes && e.note && st.notes.every(n=>!castNotesOverlap(n, e.note));
    if (sameSlot) st.notes.push(e.note);
    else { st.n++; st.notes = e.note ? [e.note] : null; }
    const prefix = head.replace(/アンサンブル$/,"") || head;
    e.role = `${prefix}${st.n}枠`;
    e.head = head;
    delete e.ens;
  });
  // 2列表で交互に並んだアンサンブルを、見出しの順（男性→女性）にまとめ直す
  const heads = [...new Set(entries.filter(e=>e.head).map(e=>e.head))];
  for (let s=0; s<entries.length; ) {
    if (!entries[s].head) { s++; continue; }
    let t=s; while (t<entries.length && entries[t].head) t++;
    const run = entries.slice(s,t).map((e,i)=>({e,i}))
      .sort((x,y)=>heads.indexOf(x.e.head)-heads.indexOf(y.e.head) || x.i-y.i).map(x=>x.e);
    entries.splice(s, t-s, ...run);
    s=t;
  }
}

// アンサンブルの枠番号を、同じ演目の過去の記録で使っている番号にそろえる。
// 例：過去が 男性2,3,4,5,7,8枠 なら、通し番号の 1〜6枠 を 2,3,4,5,7,8枠 に置き換える
// （役名のある人が兼ねる枠は飛ばして番号が付いているため）。
// 過去の記録ごとに使っている番号の組を調べ、いちばん多く使われている組を採用する
// （同数なら新しい記録の組）。番号がずれた記録が少し混ざっていても引きずられない。
// pastSets: [{date, roles:[役名…]}]。過去の記録がなければ通し番号のまま
function ensembleSlotPlan(pastSets) {
  const tally = {}; // prefix -> key -> {nums,count,date}
  (pastSets||[]).forEach(({date,roles})=>{
    const per = {};
    (roles||[]).forEach(r=>{ const m=/^(男性|女性)(\d+)枠$/.exec(r); if (m) (per[m[1]] ||= new Set()).add(Number(m[2])); });
    Object.entries(per).forEach(([p,set])=>{
      const nums=[...set].sort((a,b)=>a-b), key=nums.join(",");
      const t=(tally[p] ||= {})[key] ||= {nums,count:0,date:""};
      t.count++; if ((date||"")>t.date) t.date=date||"";
    });
  });
  const plan = {};
  Object.entries(tally).forEach(([p,ks])=>{
    plan[p] = Object.values(ks).sort((a,b)=>b.count-a.count || b.nums.length-a.nums.length || (b.date>a.date?1:-1))[0].nums;
  });
  return plan;
}
function alignEnsembleSlots(entries, plan) {
  return entries.map(e=>{
    const m = e.head && /^(.+?)(\d+)枠$/.exec(e.role||"");
    const nums = m && (plan||{})[m[1]];
    if (!nums || !nums.length) return e;
    const k = Number(m[2]);
    const n = k<=nums.length ? nums[k-1] : nums[nums.length-1] + (k-nums.length);
    return {...e, role:`${m[1]}${n}枠`};
  });
}

// 役名付きの出演者表記（例：エルサ 中原 詩乃）
function castLabel(show, name) {
  const r=(show.castRoles||{})[name];
  return r ? `${r} ${name}` : name;
}
// 既存の役者名の書き方（スペースの有無）に合わせる
// 役者名は姓と名の間のスペースなしで統一する
function plainActorName(name) { return (name||"").replace(/[ 　]/g,""); }
function matchActorName(name) { return plainActorName(name); }
// 保存済みの記録の役者名をスペースなしにそろえる（同じ人の重複もまとめる）
function normalizeShowsActors(arr) {
  let changed=false; const renamed={};
  const out = arr.map(s=>{
    const tags=s.castTags||[], roles=s.castRoles||{};
    if (!tags.some(n=>/[ 　]/.test(n)) && !Object.keys(roles).some(n=>/[ 　]/.test(n))) return s;
    changed=true;
    const newTags=[]; tags.forEach(n=>{ const p=plainActorName(n); if(p!==n) renamed[n]=p; if(p&&!newTags.includes(p)) newTags.push(p); });
    const newRoles={}; Object.entries(roles).forEach(([n,r])=>{ const p=plainActorName(n); if(!newRoles[p]) newRoles[p]=r; });
    return {...s, castTags:newTags, castRoles:newRoles};
  });
  // 役者の写真も新しい名前に引き継ぐ
  Object.entries(renamed).forEach(([from,to])=>{
    try {
      const ph=localStorage.getItem(`actor-photo-${from}`);
      if (ph && !localStorage.getItem(`actor-photo-${to}`)) localStorage.setItem(`actor-photo-${to}`, ph);
      if (ph) localStorage.removeItem(`actor-photo-${from}`);
    } catch(e){}
  });
  return {arr:out, changed};
}
function showSlot(time) { return time ? (time<"16:00"?"昼":"夜") : null; }

function CastImport({ form, allActors, pastSets, onAdd, onClose }) {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState({});
  const day = form.date ? Number(form.date.slice(8,10)) : null;
  const slot = showSlot(form.time);
  const plan = ensembleSlotPlan((pastSets||[]).filter(x=>x.id!==form.id));
  const knownRoles = [...new Set((pastSets||[]).flatMap(x=>x.roles||[]))];
  const entries = text.trim() ? alignEnsembleSlots(parseCastText(text, knownRoles), plan) : [];
  const hasEns = entries.some(e=>e.head);
  const keyOf = (e,i)=>`${i}:${e.name}`;
  const isOn = (e,i)=> checked[keyOf(e,i)] ?? castNoteMatches(e.note, day, slot);
  const picked = entries.filter(isOn);
  const groups = [];
  entries.forEach((e,i)=>{
    const g = groups.find(x=>x.role===e.role);
    if (g) g.items.push([e,i]); else groups.push({role:e.role, items:[[e,i]]});
  });
  const btn = {background:"none",border:"1px solid #3a2e1e",color:"#c09840",cursor:"pointer",fontSize:"12px",padding:"4px 10px"};
  return (
    <div style={{marginTop:"8px",border:"1px solid #5a4520",background:"#110d05",padding:"10px"}}>
      <div style={{fontSize:"11px",color:"#c09840",lineHeight:1.7,marginBottom:"6px"}}>
        週間キャスト表の文章を貼り付けてください。スクショの場合は、写真アプリで文字を長押しして選択・コピーできます。
        {day
          ? <><br/>この公演（{form.date.slice(5).replace("-","/")}{slot?`・${slot}`:""}）の出演者を自動で選びます。</>
          : <><br/>日付を入れると、その日の出演者だけを自動で選びます。</>}
        {hasEns&&<><br/>{Object.keys(plan).length
          ? `アンサンブルの枠番号は過去の記録に合わせます（${Object.entries(plan).map(([p,n])=>`${p} ${n.join(",")}枠`).join("／")}）。`
          : `「${form.title||"（演目名なし）"}」の過去の記録に枠番号がないので、上から通し番号を付けます。`}</>}
      </div>
      <textarea value={text} onChange={e=>{setText(e.target.value);setChecked({});}} placeholder={"エルサ　〇〇 〇〇\nアナ　〇〇 〇〇（2日～5日）\n…"}
        style={{width:"100%",minHeight:"90px",background:"#0d0900",border:"1px solid #3a2e1e",color:"#d4b87a",
          fontSize:"13px",padding:"8px",outline:"none",resize:"vertical",lineHeight:1.6,boxSizing:"border-box"}}/>
      {entries.length>0&&(
        <div style={{marginTop:"8px",maxHeight:"260px",overflowY:"auto",overscrollBehavior:"contain",borderTop:"1px solid #2a2010"}}>
          {groups.map((g,gi)=>(
            <div key={gi} style={{display:"flex",gap:"8px",padding:"5px 0",borderBottom:"1px solid #1a1408",minWidth:0}}>
              <div style={{width:"6.5em",flexShrink:0,fontSize:"11px",color:"#c09840",paddingTop:"2px",overflowWrap:"anywhere"}}>{g.role||"（役名なし）"}</div>
              <div style={{flex:1,minWidth:0,display:"grid",gap:"3px"}}>
                {g.items.map(([e,i])=>{
                  const on=isOn(e,i);
                  return (
                    <label key={i} style={{display:"flex",alignItems:"baseline",gap:"6px",cursor:"pointer",minWidth:0}}>
                      <input type="checkbox" checked={on} onChange={()=>setChecked(c=>({...c,[keyOf(e,i)]:!on}))}/>
                      <span style={{fontSize:"13px",color:on?"#e8c55a":"#a08858"}}>{plainActorName(e.name)}</span>
                      {e.note&&<span style={{fontSize:"10px",color:on?"#b89660":"#9a8060",overflowWrap:"anywhere"}}>（{e.note}）</span>}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={{display:"flex",gap:"8px",justifyContent:"flex-end",marginTop:"8px"}}>
        <button onClick={onClose} style={btn}>閉じる</button>
        <button disabled={picked.length===0} onClick={()=>onAdd(picked.map(e=>({name:matchActorName(e.name),role:e.role})))}
          style={{...btn,border:"none",fontWeight:"700",
            background:picked.length?"linear-gradient(135deg,#8a6520,#c9a84c)":"#2a2010",
            color:picked.length?"#1a1008":"#a08858",cursor:picked.length?"pointer":"default"}}>
          {picked.length}人を出演者に追加
        </button>
      </div>
    </div>
  );
}

function exportToICS(show) {
  const et = EVENT_TYPES[show.eventType||"show"];
  const venue = show.venueType==="shiki" ? show.venueShiki : show.venueOther;
  const seat = formatSeat(show);
  const [y,m,d] = show.date.split("-").map(Number);
  const pad = n => String(n).padStart(2,"0");
  let dtStart, dtEnd;
  if (show.time) {
    const [hh,mm] = show.time.split(":").map(Number);
    dtStart = `${y}${pad(m)}${pad(d)}T${pad(hh)}${pad(mm)}00`;
    dtEnd   = `${y}${pad(m)}${pad(d)}T${pad(hh+2)}${pad(mm)}00`;
  } else {
    dtStart = `${y}${pad(m)}${pad(d)}`;
    dtEnd   = `${y}${pad(m)}${pad(d)}`;
  }
  const title = encodeURIComponent(`【${et.label}】${show.title}`);
  const details = encodeURIComponent([
    venue && `会場: ${venue}`,
    seat  && `座席: ${seat}`,
    (show.castTags||[]).length>0 && `出演: ${show.castTags.map(n=>castLabel(show,n)).join("、")}`,
    show.memo && `感想: ${show.memo}`,
  ].filter(Boolean).join("\n"));
  const location = encodeURIComponent(venue||"");
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dtStart}/${dtEnd}&details=${details}&location=${location}`;
  window.open(url, "_blank");
}

function copyShow(show) {
  const et = EVENT_TYPES[show.eventType||"show"];
  const venue = show.venueType==="shiki" ? show.venueShiki : show.venueOther;
  const seat = formatSeat(show);
  const lines = [`【${et.label}】${show.title}`,
    `${show.date}${show.time?" "+show.time:""}${venue?" / "+venue:""}`,
    seat&&`座席: ${seat}`, (show.castTags||[]).length>0&&`出演: ${show.castTags.map(n=>castLabel(show,n)).join("、")}`,
    show.memo&&`感想: ${show.memo}`].filter(Boolean);
  navigator.clipboard.writeText(lines.join("\n")).then(()=>{
    const el = document.getElementById("copy-toast");
    if(el){ el.style.opacity="1"; setTimeout(()=>el.style.opacity="0",1500); }
  });
}

// ── StarRating ──
function StarRating({ value, onChange, readonly=false }) {
  return (
    <div style={{display:"flex",gap:"4px"}}>
      {[1,2,3,4,5].map(s=>(
        <span key={s} onClick={()=>!readonly&&onChange(s)}
          style={{cursor:readonly?"default":"pointer",fontSize:readonly?"14px":"22px",
            color:s<=value?"#e8c55a":"#9a8060",userSelect:"none"}}>★</span>
      ))}
    </div>
  );
}

// ── CastInput ──
function CastInput({ tags, onChange, allActors, roles={}, onRolesChange, roleSuggestions=[] }) {
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);   // 役名を編集中の俳優名
  const [roleInput, setRoleInput] = useState("");
  const setRole = (name, role) => {
    if (!onRolesChange) return;
    const next = {...roles}; const r = (role||"").trim();
    if (r) next[name] = r; else delete next[name];
    onRolesChange(next);
  };
  const startEdit = name => { if(!onRolesChange) return; setEditing(name); setRoleInput(roles[name]||""); };
  const finishEdit = () => { if (editing) setRole(editing, roleInput); setEditing(null); };
  const suggestions = input.trim()
    ? allActors.filter(a=>a.includes(input.trim())&&!tags.includes(a))
    : allActors.filter(a=>!tags.includes(a));
  const addTag = raw => {
    let n=raw.trim(), r="";
    const m = n.match(/^(.+?)[：:](.+)$/);   // 「役名：名前」の形でも追加できる
    if (m && onRolesChange) { r=m[1].trim(); n=m[2].trim(); }
    n = plainActorName(n);
    if (n && !tags.includes(n)) onChange([...tags,n]);
    if (n && r) setRole(n, r);
    setInput(""); setOpen(false);
  };
  const removeTag = name => onChange(tags.filter(t=>t!==name));
  const handleKey = e => {
    if((e.key==="Enter"||e.key===",")&&input.trim()){ e.preventDefault(); addTag(input.replace(/,/g,"")); }
    else if(e.key==="Backspace"&&!input&&tags.length>0) removeTag(tags[tags.length-1]);
  };
  return (
    <div style={{position:"relative"}}>
      <div style={{minHeight:"38px",background:"#110d05",border:"1px solid #3a2e1e",borderRadius:"2px",
        padding:"4px 8px",display:"flex",flexWrap:"wrap",gap:"4px",alignItems:"center"}}
        onClick={()=>document.getElementById("cast-input-field")?.focus()}>
        {tags.map(name=>(
          <span key={name} style={{display:"flex",alignItems:"center",gap:"4px",fontSize:"12px",
            color:"#e8c55a",background:"#2a1e08",border:"1px solid #5a4020",padding:"1px 8px",borderRadius:"10px"}}>
            <span onClick={e=>{e.stopPropagation();startEdit(name);}} title="タップで役名を設定"
              style={{cursor:onRolesChange?"pointer":"default",display:"inline-flex",gap:"4px",alignItems:"baseline"}}>
              {roles[name]
                ? <span style={{fontSize:"10px",color:"#c09840"}}>{roles[name]}</span>
                : onRolesChange&&<span style={{fontSize:"10px",color:"#a08858"}}>＋役</span>}
              {name}
            </span>
            <span onClick={e=>{e.stopPropagation();removeTag(name);}} style={{cursor:"pointer",color:"#a88a58",fontSize:"11px"}}>✕</span>
          </span>
        ))}
        <input id="cast-input-field" value={input}
          onChange={e=>{setInput(e.target.value);setOpen(true);}}
          onFocus={()=>setOpen(true)} onBlur={()=>setTimeout(()=>setOpen(false),150)}
          onKeyDown={handleKey} placeholder={tags.length===0?"名前を入力、Enterで追加":""}
          style={{flex:1,minWidth:"80px",background:"none",border:"none",outline:"none",
            color:"#d4b87a",fontSize:"13px",padding:"2px 0"}}/>
      </div>
      {open&&suggestions.length>0&&(
        <div style={{position:"absolute",top:"100%",left:0,right:0,zIndex:100,
          background:"#1a1408",border:"1px solid #5a4020",borderTop:"none",maxHeight:"160px",overflowY:"auto"}}>
          {suggestions.slice(0,20).map(name=>(
            <div key={name} onMouseDown={e=>{e.preventDefault();addTag(name);}}
              style={{padding:"7px 12px",fontSize:"13px",color:"#c8a850",cursor:"pointer",borderBottom:"1px solid #2a2010"}}>
              {name}
            </div>
          ))}
        </div>
      )}
      {editing&&(
        <div style={{marginTop:"6px",padding:"8px",border:"1px solid #5a4520",background:"#1a1408",display:"flex",
          gap:"6px",alignItems:"center",flexWrap:"wrap",minWidth:0}}>
          <span style={{fontSize:"12px",color:"#e8c55a",flexShrink:0}}>{editing} の役名</span>
          <input autoFocus value={roleInput} list="cast-role-options" onChange={e=>setRoleInput(e.target.value)}
            onKeyDown={e=>{ if(e.key==="Enter"){ e.preventDefault(); finishEdit(); } if(e.key==="Escape") setEditing(null); }}
            placeholder="例：エルサ、男性1枠"
            style={{flex:1,minWidth:"8em",background:"#110d05",border:"1px solid #3a2e1e",color:"#d4b87a",
              fontSize:"13px",padding:"5px 8px",outline:"none"}}/>
          <datalist id="cast-role-options">{roleSuggestions.map(r=><option key={r} value={r}/>)}</datalist>
          <button onClick={finishEdit} style={{background:"linear-gradient(135deg,#8a6520,#c9a84c)",border:"none",
            color:"#1a1008",fontSize:"12px",fontWeight:"700",padding:"5px 12px",cursor:"pointer"}}>決定</button>
          {roles[editing]&&<button onClick={()=>{setRole(editing,"");setEditing(null);}} style={{background:"none",
            border:"1px solid #3a2e1e",color:"#c09840",fontSize:"12px",padding:"5px 8px",cursor:"pointer"}}>役名を外す</button>}
        </div>
      )}
      <p style={{margin:"4px 0 0",fontSize:"10px",color:"#9a8060",letterSpacing:"1px",lineHeight:1.6}}>
        Enter・カンマで追加 / 過去の記録から候補を表示{onRolesChange&&<><br/>名前をタップで役名を設定 /「役名：名前」でも追加できます</>}
      </p>
    </div>
  );
}

// ── ShowCard ──
function ShowCard({ show, onEdit, onDelete, onActorClick, onDuplicate, onTitleClick, onShowClick, focusActor=null, cardMode=false, readonly=false }) {
  const openDetail = onShowClick ? ()=>onShowClick(show) : onTitleClick ? ()=>onTitleClick(show.title) : null;
  const isPast = new Date(show.date) < new Date(new Date().toDateString());
  const isToday = new Date(show.date).toDateString() === new Date().toDateString();
  const venue = show.venueType==="shiki" ? show.venueShiki : show.venueOther;
  const seat = formatSeat(show);
  const et = EVENT_TYPES[show.eventType||"show"];
  const isInfo = show.eventType && show.eventType !== "show";
  if (!cardMode) {
    return (
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
        padding:"10px 10px",gap:"8px",borderBottom:"1px solid #1e1a10",minWidth:0,
        borderLeft:`3px solid ${et.color}`,background:isToday?`${et.color}11`:"transparent"}}>
        <div onClick={()=>openDetail&&openDetail()}
          style={{minWidth:0,flex:1,cursor:openDetail?"pointer":"default"}}>
          <div style={{display:"flex",alignItems:"baseline",gap:"8px",minWidth:0}}>
            <span style={{fontSize:"9px",padding:"1px 5px",flexShrink:0,
              background:et.bg,color:et.color,border:`1px solid ${et.border}`}}>{et.label}</span>
            {isToday&&<span style={{background:et.color,color:"#0d0900",fontSize:"8px",padding:"1px 5px",fontWeight:"700",flexShrink:0}}>TODAY</span>}
            <span style={{fontSize:"14px",fontWeight:"700",color:isPast?"#d4b870":et.textColor,minWidth:0,lineHeight:1.35,
              display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",...TITLE_WRAP}}>{getShowEmoji(show.title)} <TitleText title={show.title} subSize="11px"/></span>
          </div>
          <div style={{fontSize:"12px",color:"#c0a050",marginTop:"2px",minWidth:0,
            whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
            {focusActor&&roleOfActor(show,focusActor)&&<span style={{color:"#e8c55a",fontWeight:"700",marginRight:"8px"}}>{roleOfActor(show,focusActor)}</span>}
            {show.date.replace(/-/g,"/")}{show.time?` ${show.time}`:""}
            {venue&&<span style={{color:"#b89660"}}>{"　"}{venue}</span>}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div onClick={()=>openDetail&&openDetail()} style={{background:isInfo?"#0a0e14":isPast?"#191310":"#1c1608",
      border:`1px solid ${isToday?et.color:isPast?"#2a2218":et.border}`,
      borderRadius:"4px",padding:"12px 14px",position:"relative",cursor:openDetail?"pointer":"default",
      borderLeft:`3px solid ${et.color}`}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"4px"}}>
        <span style={{fontSize:"9px",padding:"1px 6px",
          background:et.bg,color:et.color,border:`1px solid ${et.border}`}}>
          {et.label}{isToday&&" · TODAY"}
        </span>
      </div>
      <div style={{opacity:isPast?0.85:1}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"8px",marginBottom:"6px"}}>
          <div style={{minWidth:0,flex:1}}>
            {show.genre&&!["ミュージカル","コンサート"].includes(show.genre)&&<span style={{fontSize:"9px",letterSpacing:"2px",color:"#b08838"}}>{show.genre}</span>}
            <h3 style={{margin:"2px 0 0",fontSize:"15px",fontWeight:"700",
              cursor:openDetail?"pointer":"default",
              color:isPast?"#e8c870":"#f5e080",letterSpacing:"0.5px",lineHeight:1.3,...TITLE_WRAP}}>{getShowEmoji(show.title)} <TitleText title={show.title} block subSize="12px"/></h3>
          </div>

        </div>
        <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"6px"}}>
          <span style={{fontSize:"11px",color:"#c0a045"}}>{show.date}{show.time?` ${show.time}`:""}</span>
          {venue&&<span style={{fontSize:"12px",color:"#c8a848",fontWeight:"600"}}>· {venue}</span>}
          {seat&&<span style={{fontSize:"10px",color:"#e8c55a",fontFamily:"monospace",
            background:"#140f04",padding:"0 5px",border:"1px solid #2a2010"}}>{seat}</span>}
          {focusActor ? (
            <span style={{fontSize:"13px",color:"#e8c55a",fontWeight:"700"}}>
              <span style={{fontSize:"10px",color:"#c09840",fontWeight:"400",marginRight:"4px"}}>役</span>
              {roleOfActor(show,focusActor)||<span style={{color:"#a08858",fontWeight:"400"}}>未登録</span>}
            </span>
          ) : (show.castTags||[]).map(name=>(
            <span key={name} onClick={e=>{e.stopPropagation();onActorClick&&onActorClick(name);}}
              style={{fontSize:"12px",color:"#d0aa50",fontStyle:"italic",fontWeight:"600",
                cursor:onActorClick?"pointer":"default"}}>{name}</span>
          ))}
        </div>
        {show.memo&&!cardMode&&(
          <p style={{margin:"6px 0 0",fontSize:"12px",color:"#c8a858",
            borderTop:"1px solid #221c10",paddingTop:"6px",fontStyle:"italic",lineHeight:1.5}}>
            "{show.memo}"
          </p>
        )}
      </div>
    </div>
  );
}

// ── Modal ──
function Modal({ show, onClose, onSave, onDelete, allActors, allTitles, allRoles, roleSets, history=[] }) {
  const [form, setForm] = useState(show ? {...show, castTags:show.castTags||[], castRoles:show.castRoles||{}} : {...emptyForm, venueShiki:SHIKI_NAMES[0]||"", genre:GENRES.includes("ミュージカル")?"ミュージカル":(GENRES[0]||"")});
  const [castImport, setCastImport] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  // 同じ演目の過去の記録（新しい順）
  const sameTitle = useMemo(()=>{
    const t=(form.title||"").trim(); if(!t) return [];
    return history.filter(s=>s.title===t&&s.id!==form.id&&(s.eventType||"show")==="show")
      .sort((a,b)=>b.date.localeCompare(a.date)||(b.time||"").localeCompare(a.time||""));
  },[form.title, history]);
  // よく使う時間：この演目の記録から上位3つ（なければ全体から）
  const timeChips = useMemo(()=>{
    const src = sameTitle.length ? sameTitle : history.filter(s=>(s.eventType||"show")==="show");
    const c={}; src.forEach(s=>{ if(s.time) c[s.time]=(c[s.time]||0)+1; });
    return Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3).map(([t])=>t).sort();
  },[sameTitle, history]);
  const [prefilled, setPrefilled] = useState(null);
  // 新しい記録で演目名が過去の記録と一致したら、劇場とジャンルを前回の記録から入れる
  const setTitle = v => {
    const t=v.trim();
    const last = form.id ? null : history.filter(s=>s.title===t&&(s.eventType||"show")==="show").sort((a,b)=>b.date.localeCompare(a.date))[0];
    setPrefilled(last ? t : null);
    setForm(f=> last ? {...f, title:v, venueType:last.venueType||"shiki", venueShiki:last.venueShiki||f.venueShiki,
        venueOther:last.venueOther||"", genre:last.genre||f.genre} : {...f, title:v});
  };
  const inp = {width:"100%",background:"#110d05",border:"1px solid #3a2e1e",borderRadius:"2px",
    color:"#d4b87a",padding:"8px 10px",fontSize:"13px",outline:"none",boxSizing:"border-box"};
  const lbl = {display:"block",fontSize:"10px",letterSpacing:"2px",color:"#a88a58",marginBottom:"4px",textTransform:"uppercase"};
  const canSave = form.title && form.date;
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",
      display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:"16px"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"linear-gradient(160deg,#1a1408,#221808)",border:"1px solid #5a4520",
        borderRadius:"4px",padding:"24px",width:"100%",maxWidth:"520px",maxHeight:"92vh",overflowY:"auto",overscrollBehavior:"contain",
        boxShadow:"0 20px 60px rgba(0,0,0,0.8)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px"}}>
          <h2 style={{margin:0,fontSize:"20px",color:"#e8c55a",letterSpacing:"2px"}}>{show&&show.id?"公演を編集":"公演を追加"}</h2>
          <button onClick={onClose} style={{background:"none",border:"none",color:"#a08858",fontSize:"18px",cursor:"pointer"}}>✕</button>
        </div>
        <div style={{display:"grid",gap:"14px"}}>
          <div>
            <label style={lbl}>種別</label>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"6px"}}>
              {Object.entries(EVENT_TYPES).map(([k,et])=>(
                <button key={k} onClick={()=>set("eventType",k)} style={{padding:"6px 0",textAlign:"center",
                  fontSize:"12px",cursor:"pointer",background:form.eventType===k?et.bg:"none",
                  border:`1px solid ${form.eventType===k?et.color:"#2a2010"}`,
                  color:form.eventType===k?et.color:"#a08858"}}>{et.label}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={lbl}>公演タイトル *</label>
            <input style={inp} value={form.title} onChange={e=>setTitle(e.target.value)}
              placeholder="例: ライオンキング" list="title-suggestions"/>
            {prefilled&&prefilled===(form.title||"").trim()&&<div style={{fontSize:"11px",color:"#a88a58",marginTop:"4px"}}>劇場とジャンルを前回の記録から入れました</div>}
            <datalist id="title-suggestions">
              {[...new Set([...SHIKI_PRESETS,...(allTitles||[])])].map(p=><option key={p} value={p}/>)}
            </datalist>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)",gap:"12px"}}>
            <div style={{minWidth:0}}><label style={lbl}>日付 *</label>
              <input type="date" style={{...inp,minWidth:0,maxWidth:"100%",WebkitAppearance:"none",appearance:"none",display:"block",minHeight:"36px"}}
                value={form.date} onChange={e=>set("date",e.target.value)}/></div>
            <div style={{minWidth:0}}><label style={lbl}>時間</label>
              <input type="time" style={{...inp,minWidth:0,maxWidth:"100%",WebkitAppearance:"none",appearance:"none",display:"block",minHeight:"36px"}}
                value={form.time} onChange={e=>set("time",e.target.value)}/></div>
          </div>
          {timeChips.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"6px",alignItems:"center",marginTop:"-6px"}}>
            <span style={{fontSize:"11px",color:"#a88a58"}}>よく使う時間</span>
            {timeChips.map(t=>(
              <button key={t} onClick={()=>set("time",t)} style={{padding:"5px 12px",fontSize:"13px",cursor:"pointer",borderRadius:"14px",
                background:form.time===t?"#3a2a10":"none",border:`1px solid ${form.time===t?"#8a6520":"#3a2e1e"}`,
                color:form.time===t?"#e8c55a":"#c09840"}}>{t}</button>
            ))}
          </div>}
          <div><label style={lbl}>ジャンル</label>
            <select style={inp} value={form.genre} onChange={e=>set("genre",e.target.value)}>
              {GENRES.map(g=><option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label style={lbl}>劇場・会場</label>
            <div style={{display:"flex",gap:"8px",marginBottom:"8px"}}>
              {[["shiki","四季劇場"],["other","その他"]].map(([v,l])=>(
                <button key={v} onClick={()=>set("venueType",v)} style={{padding:"3px 12px",cursor:"pointer",
                  background:form.venueType===v?"#3a2a10":"none",fontSize:"11px",letterSpacing:"1px",
                  border:`1px solid ${form.venueType===v?"#8a6520":"#3a2e1e"}`,
                  color:form.venueType===v?"#e8c55a":"#a88a58"}}>{l}</button>
              ))}
            </div>
            {form.venueType==="shiki"
              ? <select style={inp} value={form.venueShiki} onChange={e=>set("venueShiki",e.target.value)}>
                  {form.venueShiki&&!SHIKI_NAMES.includes(form.venueShiki)&&<option value={form.venueShiki}>{form.venueShiki}</option>}
                  {SHIKI_NAMES.map(n=><option key={n} value={n}>{n}</option>)}
                </select>
              : <div>
                  <input style={inp} value={form.venueOther} onChange={e=>set("venueOther",e.target.value)}
                    placeholder="劇場名を入力" list="past-venues"/>
                  <datalist id="past-venues">
                    {[...new Set((allTitles?.__venues||[]))].map(v=><option key={v} value={v}/>)}
                  </datalist>
                </div>
            }
          </div>
          <div>
            <label style={lbl}>座席</label>
            <div style={{display:"grid",gridTemplateColumns:"80px 1fr 1fr 1fr",gap:"8px"}}>
              <div><label style={{...lbl,marginBottom:"2px"}}>階</label>
                <select style={inp} value={form.seatFloor} onChange={e=>set("seatFloor",e.target.value)}>
                  <option value="">-</option><option>1階</option><option>2階</option><option>3階</option>
                </select></div>
              <div><label style={{...lbl,marginBottom:"2px"}}>ブロック</label>
                <select style={inp} value={form.seatBlock} onChange={e=>set("seatBlock",e.target.value)}>
                  <option value="">-</option><option>センター</option><option>左サイド</option><option>右サイド</option>
                </select></div>
              <div><label style={{...lbl,marginBottom:"2px"}}>列</label>
                <input style={inp} value={form.seatRow} onChange={e=>set("seatRow",e.target.value)} placeholder="K"/></div>
              <div><label style={{...lbl,marginBottom:"2px"}}>番号</label>
                <input style={inp} value={form.seatNum} onChange={e=>set("seatNum",e.target.value)} placeholder="24"/></div>
            </div>
          </div>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}>
              <label style={lbl}>出演者</label>
              {!castImport&&<button onClick={()=>setCastImport(true)} style={{background:"none",border:"none",
                color:"#c9a84c",cursor:"pointer",fontSize:"12px",padding:0}}>📋 キャスト表から取り込み</button>}
            </div>
            <CastInput tags={form.castTags||[]} roles={form.castRoles||{}} allActors={allActors}
              onRolesChange={roles=>setForm(f=>({...f, castRoles:roles}))}
              roleSuggestions={(()=>{
                const same=(allRoles||{})[form.title]||[]; const all=(allRoles||{}).__all||[];
                return [...new Set([...same,...all])];
              })()}
              onChange={tags=>setForm(f=>{
                const roles={}; Object.entries(f.castRoles||{}).forEach(([n,r])=>{ if(tags.includes(n)) roles[n]=r; });
                return {...f, castTags:tags, castRoles:roles};
              })}/>
            {castImport&&<CastImport form={form} allActors={allActors} pastSets={(roleSets||{})[(form.title||"").trim()]} onClose={()=>setCastImport(false)}
              onAdd={list=>{
                setForm(f=>{
                  const tags=[...(f.castTags||[])]; const roles={...(f.castRoles||{})};
                  list.forEach(({name,role})=>{ if(!tags.includes(name)) tags.push(name); if(role) roles[name]=role; });
                  return {...f, castTags:tags, castRoles:roles};
                });
                setCastImport(false);
              }}/>}
          </div>
          <div><label style={lbl}>感想メモ</label>
            <textarea style={{...inp,resize:"vertical",minHeight:"80px",lineHeight:1.7}}
              value={form.memo} onChange={e=>set("memo",e.target.value)} placeholder="感想、印象に残ったシーンなど..."/>
          </div>
        </div>
        <div style={{display:"flex",gap:"10px",marginTop:"18px",justifyContent:"flex-end",flexWrap:"wrap"}}>
          {show&&show.id&&onDelete&&<button onClick={()=>onDelete(show.id)} style={{padding:"8px 14px",background:"none",
            border:"1px solid #5a2020",color:"#e87060",cursor:"pointer",fontSize:"13px",letterSpacing:"1px",marginRight:"auto"}}>削除</button>}
          <button onClick={onClose} style={{padding:"8px 14px",background:"none",border:"1px solid #3a2e1e",
            color:"#c09848",cursor:"pointer",fontSize:"13px",letterSpacing:"1px"}}>キャンセル</button>
          <button onClick={()=>canSave&&onSave(form)} style={{padding:"8px 18px",
            background:canSave?"linear-gradient(135deg,#8a6520,#c9a84c)":"#2a2010",
            border:"none",color:canSave?"#1a1008":"#9a8060",
            cursor:canSave?"pointer":"not-allowed",fontSize:"13px",letterSpacing:"1px",fontWeight:"700"}}>保存する</button>
        </div>
      </div>
    </div>
  );
}

// ── App ──
const DAY_MS = 24*60*60*1000;
function parseYMD(s) { const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); }
function daysUntil(dateStr, today) { return Math.round((parseYMD(dateStr)-today)/DAY_MS); }
function fmtYMD(s) { return s ? s.replace(/-/g,"/") : "未定"; }
function showVenue(s) { return s.venueType==="shiki" ? s.venueShiki : s.venueOther; }

// 初日・千秋楽・発売日の登録を「演目＋劇場」ごとにまとめる
function buildRuns(shows, today) {
  const groups = {};
  shows.filter(s=>s.eventType&&s.eventType!=="show"&&s.title&&s.date).forEach(s=>{
    const venue = showVenue(s)||"";
    const key = `${s.title}\u0000${venue}`;
    (groups[key] ||= {title:s.title, venue, venueType:s.venueType, venueShiki:s.venueShiki, venueOther:s.venueOther, openings:[], closings:[], sales:[]});
    if (s.eventType==="opening") groups[key].openings.push(s);
    if (s.eventType==="closing") groups[key].closings.push(s);
    if (s.eventType==="sale") groups[key].sales.push(s);
  });
  const byDate = (a,b)=>a.date.localeCompare(b.date);
  return Object.values(groups).map(g=>{
    g.openings.sort(byDate); g.closings.sort(byDate); g.sales.sort(byDate);
    const opening = g.openings[0]||null;
    const closing = g.closings[g.closings.length-1]||null;
    const nextSale = g.sales.find(s=>daysUntil(s.date,today)>=0)||null;
    const myShows = shows.filter(s=>(s.eventType||"show")==="show"&&s.title===g.title);
    const seen = myShows.filter(s=>parseYMD(s.date)<today).length;
    const nextShow = myShows.filter(s=>parseYMD(s.date)>=today).sort(byDate)[0]||null;
    let status;
    if (opening && daysUntil(opening.date,today)>0) status="upcoming";
    else if (closing && daysUntil(closing.date,today)<0) status="ended";
    else if (opening || closing) status="running";
    else status="saleOnly";
    let progress = null;
    if (status==="running" && opening && closing) {
      const total = daysUntil(closing.date,parseYMD(opening.date));
      const done = daysUntil(ymdOf(today),parseYMD(opening.date));
      progress = total>0 ? Math.min(1,Math.max(0,done/total)) : 1;
    }
    return {...g, opening, closing, nextSale, seen, nextShow, status, progress};
  });
}
function ymdOf(d) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }

const RUN_STATUS = {
  running:  { label:"上演中",   color:"#70e870", border:"#206020" },
  upcoming: { label:"上演予定", color:"#5ab4e8", border:"#1a5080" },
  saleOnly: { label:"発売予定", color:"#5ab4e8", border:"#1a5080" },
  ended:    { label:"終了",     color:"#a89a80", border:"#3a2e1e" },
};

function RunCard({ run, today, onEdit, onAdd, onTitleClick }) {
  const st = RUN_STATUS[run.status];
  const ended = run.status==="ended";
  const chip = (s, et, text) => (
    <button key={s.id} onClick={()=>onEdit(s)} title="クリックで編集" style={{background:"none",cursor:"pointer",
      border:`1px solid ${EVENT_TYPES[et].border}`,color:EVENT_TYPES[et].textColor,
      padding:"2px 8px",fontSize:"12px",letterSpacing:"0.5px"}}>{text}</button>
  );
  let headline = null;
  if (run.status==="upcoming") {
    const n = daysUntil(run.opening.date,today);
    headline = `初日まで あと${n}日`;
  } else if (run.status==="running") {
    if (run.closing) {
      const n = daysUntil(run.closing.date,today);
      headline = n===0 ? "本日 千秋楽" : `千秋楽まで あと${n}日`;
    } else headline = run.opening && daysUntil(run.opening.date,today)===0 ? "本日 初日" : "ロングラン";
  }
  const saleDays = run.nextSale ? daysUntil(run.nextSale.date,today) : null;
  return (
    <div style={{padding:"12px 10px",borderBottom:"1px solid #2a2010",opacity:ended?0.8:1}}>
      <div style={{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"}}>
        <span style={{fontSize:"20px"}}>{getShowEmoji(run.title)}</span>
        <span onClick={()=>onTitleClick&&onTitleClick(run.title)} style={{fontSize:"16px",fontWeight:"700",color:"#f0dc90",letterSpacing:"1px",cursor:"pointer",minWidth:0,...TITLE_WRAP}}><TitleText title={run.title} subSize="12px"/></span>
        <span style={{fontSize:"11px",color:st.color,border:`1px solid ${st.border}`,padding:"1px 8px",letterSpacing:"1px"}}>{st.label}</span>
      </div>
      {headline&&<div style={{fontSize:"17px",color:"#f5e080",fontWeight:"700",letterSpacing:"1px",margin:"4px 0 0 30px"}}>{headline}</div>}
      {run.venue&&<div style={{fontSize:"12px",color:"#b89660",margin:"4px 0 0 30px"}}>{run.venue}</div>}
      {(run.opening||run.closing)&&<div style={{display:"flex",gap:"6px",flexWrap:"wrap",alignItems:"center",margin:"8px 0 0 30px"}}>
        {run.opening&&chip(run.opening,"opening",`初日 ${fmtYMD(run.opening.date)}`)}
        {run.opening&&run.closing&&<span style={{color:"#a08858"}}>─</span>}
        {run.closing&&chip(run.closing,"closing",`千秋楽 ${fmtYMD(run.closing.date)}`)}
      </div>}
      {run.progress!==null&&(
        <div style={{height:"4px",background:"#2a2010",margin:"8px 0 0 30px"}}>
          <div style={{height:"100%",width:`${Math.round(run.progress*100)}%`,background:"linear-gradient(90deg,#8a6520,#c9a84c)"}}/>
        </div>
      )}
      <div style={{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"center",margin:"8px 0 0 30px",fontSize:"12px",color:"#b08838"}}>
        {run.nextSale ? (
          <span style={{display:"inline-flex",gap:"6px",alignItems:"center"}}>
            {chip(run.nextSale,"sale",`次の発売日 ${fmtYMD(run.nextSale.date)}${run.nextSale.time?" "+run.nextSale.time:""}`)}
            <span style={{color:saleDays<=3?"#f09080":"#80d0f5",fontWeight:"700"}}>{saleDays===0?"本日発売":`あと${saleDays}日`}</span>
          </span>
        ) : null}
        <span>観劇 {run.seen}回</span>
        {run.nextShow&&<span>次の観劇 {fmtYMD(run.nextShow.date)}</span>}
        {!ended&&<button onClick={()=>onAdd(run)} style={{marginLeft:"auto",background:"none",cursor:"pointer",
          border:"1px solid #3a2e1e",color:"#c09840",padding:"2px 8px",fontSize:"12px"}}>＋ 日程</button>}
      </div>
    </div>
  );
}

function RunsView({ shows, today, onEdit, onAdd, onTitleClick }) {
  const [showEnded, setShowEnded] = useState(false);
  const runs = buildRuns(shows, today);
  const far = "9999-12-31";
  const active = runs.filter(r=>r.status!=="ended").sort((a,b)=>{
    const rank = {running:0, upcoming:1, saleOnly:2};
    if (rank[a.status]!==rank[b.status]) return rank[a.status]-rank[b.status];
    if (a.status==="running") return (a.closing?.date||far).localeCompare(b.closing?.date||far);
    if (a.status==="upcoming") return a.opening.date.localeCompare(b.opening.date);
    return (a.nextSale?.date||far).localeCompare(b.nextSale?.date||far);
  });
  const ended = runs.filter(r=>r.status==="ended").sort((a,b)=>b.closing.date.localeCompare(a.closing.date));
  return (
    <div>
      <p style={{fontSize:"12px",color:"#c09840",letterSpacing:"1px",lineHeight:1.7,marginBottom:"12px"}}>
        「＋ 追加」で種別を<span style={{color:"#90f090"}}>初日</span>・<span style={{color:"#f09080"}}>千秋楽</span>・<span style={{color:"#80d0f5"}}>発売日</span>にして登録すると、演目と劇場ごとにここにまとまります。
      </p>
      {active.length===0
        ? <div style={{textAlign:"center",padding:"40px 20px",color:"#9a8060",fontSize:"14px",letterSpacing:"2px"}}>
            <div style={{fontSize:"32px",marginBottom:"12px"}}>🗓️</div>上演中・上演予定の演目はありません
          </div>
        : active.map(r=><RunCard key={r.title+r.venue} run={r} today={today} onEdit={onEdit} onAdd={onAdd} onTitleClick={onTitleClick}/>)}
      {ended.length>0&&(
        <div style={{marginTop:"16px"}}>
          <button onClick={()=>setShowEnded(v=>!v)} style={{background:"none",border:"none",color:"#c09840",
            cursor:"pointer",fontSize:"13px",letterSpacing:"1px"}}>{showEnded?"▾":"▸"} 終了した演目（{ended.length}）</button>
          {showEnded&&ended.map(r=><RunCard key={r.title+r.venue} run={r} today={today} onEdit={onEdit} onAdd={onAdd} onTitleClick={onTitleClick}/>)}
        </div>
      )}
    </div>
  );
}


function PastRow({ s, num, onClick }) {
  const venue=showVenue(s); const seat=formatSeat(s);
  return (
    <div onClick={onClick?()=>onClick(s):undefined} role={onClick?"button":undefined}
      style={{padding:"6px 10px 6px 12px",borderBottom:"1px solid #1a1408",minWidth:0,cursor:onClick?"pointer":"default"}}>
      <div style={{display:"flex",alignItems:"baseline",gap:"8px",minWidth:0}}>
        {num!=null&&<span style={{fontSize:"11px",color:"#a88a58",flexShrink:0,minWidth:"2.2em",textAlign:"right"}}>{num}</span>}
        <span style={{fontSize:"14px",color:"#c8a850",fontWeight:"700",letterSpacing:"1px"}}>{s.date.replace(/-/g,"/")}</span>
        {s.time&&<span style={{fontSize:"12px",color:"#b89660"}}>{s.time}</span>}
        {onClick&&<span style={{fontSize:"12px",color:"#c09840",flexShrink:0,marginLeft:"auto"}}>›</span>}
      </div>
      {(venue||seat)&&(
        <div style={{fontSize:"11px",color:"#b89660",margin:num!=null?"2px 0 0 calc(2.2em + 8px)":"2px 0 0",lineHeight:1.5,overflowWrap:"anywhere"}}>
          {[venue,seat].filter(Boolean).join("　")}
        </div>
      )}
    </div>
  );
}

// 1回分の観劇の詳細（表示専用）
// 演目ごとの色味（詳細カード用）。演目名に含まれる言葉で選ぶ。どれにも当たらなければ金色
const TITLE_THEMES = [
  [/アナと雪/,      {id:"ice", paletteName:"氷の青", accent:"#8fd0f4", title:"#e6f4ff", name:"#d4ecfb", text:"#c4dced", label:"#7fb4d4", dim:"#7e9db2", bg1:"#0f1a26", bg2:"#0a121b", border:"#2e4a62", line:"#24384a", rule:"#18283a", glow:"rgba(143,208,244,0.14)"}],
  [/ライオン/,      {id:"savanna", paletteName:"サバンナ", accent:"#f0a848", title:"#fbe2b4", name:"#f4d6a0", text:"#e6c890", label:"#d49a4c", dim:"#a8845a", bg1:"#22140a", bg2:"#170d06", border:"#6a4220", line:"#4a2e16", rule:"#2e1c0c", glow:"rgba(240,168,72,0.15)"}],
  [/美女と野獣/,    {id:"rose", paletteName:"バラ", accent:"#e88a9a", title:"#fbe0c8", name:"#f2d6b0", text:"#e6c8a8", label:"#d4909a", dim:"#a8848a", bg1:"#200e14", bg2:"#16090d", border:"#6a2e3a", line:"#4a2430", rule:"#2e161e", glow:"rgba(232,138,154,0.14)"}],
  [/アラジン/,      {id:"turquoise", paletteName:"ターコイズ", accent:"#5fd4cc", title:"#fbe6a8", name:"#f0dca0", text:"#d8d0a8", label:"#58b8b2", dim:"#7a9e9c", bg1:"#0c1a20", bg2:"#081216", border:"#24545a", line:"#1e3e44", rule:"#14282c", glow:"rgba(95,212,204,0.14)"}],
  [/ゴースト/,      {id:"lavender", paletteName:"淡い紫", accent:"#a8b4ec", title:"#ecebfa", name:"#dcdcf4", text:"#cacbe4", label:"#9aa2d4", dim:"#8a8eaa", bg1:"#13132a", bg2:"#0c0c1c", border:"#3a3e6a", line:"#2c2e50", rule:"#1c1e36", glow:"rgba(168,180,236,0.14)"}],
  [/オペラ座/,      {id:"crimson", paletteName:"深紅", accent:"#e05060", title:"#f6e2c0", name:"#eed6ac", text:"#dcc6a0", label:"#c86a70", dim:"#a08070", bg1:"#1c0a0c", bg2:"#120607", border:"#5e1e24", line:"#44181c", rule:"#2a0f12", glow:"rgba(224,80,96,0.14)"}],
  [/ウィキッド/,    {id:"green", paletteName:"緑", accent:"#8ad468", title:"#e8f6d8", name:"#d8ecc4", text:"#c8dcb4", label:"#7cb862", dim:"#8a9e7c", bg1:"#0f1a0c", bg2:"#0a1208", border:"#2e5424", line:"#22401c", rule:"#162a12", glow:"rgba(138,212,104,0.14)"}],
  [/マンマ/,        {id:"med", paletteName:"地中海の青", accent:"#58b4f0", title:"#fff2c8", name:"#f6e6b4", text:"#e4d8b0", label:"#6aaedc", dim:"#8a9cae", bg1:"#0c1824", bg2:"#08101a", border:"#24486a", line:"#1c3650", rule:"#122436", glow:"rgba(88,180,240,0.14)"}],
  [/バック・トゥ/,  {id:"flame", paletteName:"炎", accent:"#ff9a40", title:"#fff0d8", name:"#fde0b8", text:"#ecd0a8", label:"#e8904a", dim:"#ae8a68", bg1:"#1c1008", bg2:"#120a05", border:"#6a3a18", line:"#4a2a12", rule:"#2e1a0a", glow:"rgba(255,154,64,0.15)"}],
  [/シェイクスピア/,{id:"dusty", paletteName:"くすんだバラ", accent:"#d88aa0", title:"#f6e4d0", name:"#eed8bc", text:"#dccab0", label:"#c48a98", dim:"#a48890", bg1:"#1c0e14", bg2:"#13090d", border:"#5a2a3a", line:"#42202c", rule:"#2a141c", glow:"rgba(216,138,160,0.13)"}],
  [/カモメ/,        {id:"sea", paletteName:"海の青", accent:"#7cc4e0", title:"#eef6fa", name:"#dcecf4", text:"#c8dce6", label:"#78b0c8", dim:"#88a0ac", bg1:"#0e1820", bg2:"#091117", border:"#2c4a5a", line:"#223a46", rule:"#16262e", glow:"rgba(124,196,224,0.14)"}],
  [/はじまりの樹|こそあど/,{id:"forest", paletteName:"森の緑", accent:"#a8cc70", title:"#f0f0d4", name:"#e4e6c0", text:"#d2d6ae", label:"#98b468", dim:"#94a07c", bg1:"#12180c", bg2:"#0c1108", border:"#3c5226", line:"#2c3e1c", rule:"#1c2812", glow:"rgba(168,204,112,0.14)"}],
];
const DEFAULT_THEME = {id:"gold", paletteName:"金", accent:"#e8c55a", title:"#f4e2a0", name:"#f0dc90", text:"#e8d090", label:"#c09840", dim:"#a08858", bg1:"#1c150a", bg2:"#161008", border:"#5a4520", line:"#3a2e1e", rule:"#241a0c", glow:"rgba(232,197,90,0.08)"};
// 演目に結びつかない、設定で選ぶための色（基本の色）
const EXTRA_PALETTES = [
  {id:"red", paletteName:"赤", accent:"#eb4d47", title:"#f1e5e4", name:"#e5d2d2", text:"#d5c3c3", label:"#c97673", dim:"#ad8685", bg1:"#1e0c0b", bg2:"#140808", border:"#5d2927", line:"#42201f", rule:"#281615", glow:"rgba(235,77,71,0.10)"},
  {id:"blue", paletteName:"青", accent:"#638dee", title:"#e4e8f1", name:"#d2d7e5", text:"#c3c8d5", label:"#738dc9", dim:"#8591ad", bg1:"#0b111e", bg2:"#080c14", border:"#27385d", line:"#1f2942", rule:"#151b28", glow:"rgba(99,141,238,0.10)"},
  {id:"navy", paletteName:"紺", accent:"#909ed5", title:"#e6e8ef", name:"#d4d7e3", text:"#c5c8d3", label:"#8690b6", dim:"#8c91a6", bg1:"#0d132b", bg2:"#090d1e", border:"#243060", line:"#1d2544", rule:"#141829", glow:"rgba(144,158,213,0.10)"},
  {id:"yellow", paletteName:"黄", accent:"#f4d434", title:"#f1efe4", name:"#e5e2d2", text:"#d5d2c3", label:"#cebe6e", dim:"#afa883", bg1:"#1d1a0c", bg2:"#141208", border:"#5a522a", line:"#403b21", rule:"#272416", glow:"rgba(244,212,52,0.10)"},
  {id:"lime", paletteName:"黄緑", accent:"#a0da4e", title:"#ecf1e4", name:"#dde5d2", text:"#ced5c3", label:"#a4c17b", dim:"#9caa88", bg1:"#161d0c", bg2:"#0f1408", border:"#465a2a", line:"#334021", rule:"#202716", glow:"rgba(160,218,78,0.10)"},
  {id:"purple", paletteName:"紫", accent:"#bb81e4", title:"#ece4f1", name:"#ddd2e5", text:"#cec3d5", label:"#a47bc1", dim:"#9c88aa", bg1:"#160c1d", bg2:"#0f0814", border:"#462a5a", line:"#332140", rule:"#201627", glow:"rgba(187,129,228,0.10)"},
  {id:"pink", paletteName:"ピンク", accent:"#f47bb8", title:"#f1e4eb", name:"#e5d2db", text:"#d5c3cc", label:"#cb719e", dim:"#ae8499", bg1:"#1d0c14", bg2:"#14080e", border:"#5a2a42", line:"#402130", rule:"#27161f", glow:"rgba(244,123,184,0.10)"},
  {id:"orange", paletteName:"オレンジ", accent:"#fa8d2e", title:"#f1eae4", name:"#e5dbd2", text:"#d5cbc3", label:"#d19b6b", dim:"#b09782", bg1:"#1e140b", bg2:"#140e08", border:"#5d4127", line:"#422f1f", rule:"#281e15", glow:"rgba(250,141,46,0.10)"},
  {id:"brown", paletteName:"茶", accent:"#c48c64", title:"#efeae6", name:"#e3dad4", text:"#d3cbc5", label:"#b69a86", dim:"#a6978c", bg1:"#1c130d", bg2:"#130d09", border:"#573f2d", line:"#3e2e23", rule:"#261d17", glow:"rgba(196,140,100,0.10)"},
  {id:"gray", paletteName:"グレー", accent:"#b2b8bd", title:"#eaebeb", name:"#dadbdd", text:"#cbcccd", label:"#9a9ea2", dim:"#93999f", bg1:"#131416", bg2:"#0d0e0f", border:"#3f4246", line:"#2e3033", rule:"#1d1f20", glow:"rgba(178,184,189,0.10)"},
  {id:"black", paletteName:"黒", accent:"#f2f2f2", title:"#ffffff", name:"#ececec", text:"#d8d8d8", label:"#a8a8a8", dim:"#9a9a9a", bg1:"#121212", bg2:"#080808", border:"#3a3a3a", line:"#2a2a2a", rule:"#1c1c1c", glow:"rgba(242,242,242,0.10)"},
];
// 選べる色の組（設定画面の色の選択肢）
const THEME_PALETTES = [DEFAULT_THEME, ...TITLE_THEMES.map(([,t])=>t), ...EXTRA_PALETTES];
// 演目名から決まる既定の色（設定で選んでいないとき）
function defaultTitleTheme(title) {
  const hit = TITLE_THEMES.find(([re])=>re.test(title||""));
  return hit ? hit[1] : DEFAULT_THEME;
}
function titleTheme(title) {
  const id = (SETTINGS.titleColors||{})[title];
  return (id && THEME_PALETTES.find(t=>t.id===id)) || defaultTitleTheme(title);
}

// 1行に収まらない短い文字（役名など）は、文字を小さくして全部見せる。
// 最小サイズでも収まらないときだけ2行にする。
function FitLine({ text, size=10, min=7, style }) {
  const ref=useRef(null);
  const [fs,setFs]=useState(size);
  const [wrap,setWrap]=useState(false);
  useLayoutEffect(()=>{
    const el=ref.current; if (!el) return;
    el.style.fontSize=size+"px"; el.style.whiteSpace="nowrap";
    const w=el.clientWidth, sw=el.scrollWidth;
    if (!w || sw<=w) { setFs(size); setWrap(false); return; }
    const next=Math.max(min, Math.floor(size*w/sw*10)/10);
    el.style.fontSize=next+"px";
    setFs(next); setWrap(el.scrollWidth>el.clientWidth);
  },[text,size,min]);
  return <div ref={ref} style={{...style,fontSize:fs+"px",whiteSpace:wrap?"normal":"nowrap",overflow:"hidden",overflowWrap:"anywhere"}}>{text}</div>;
}

function ShowDetail({ show, onClose, onEdit, onDuplicate }) {
  const [menu, setMenu] = useState(false);
  const venue=showVenue(show);
  const th=titleTheme(show.title);
  const roles=show.castRoles||{};
  const cast=show.castTags||[];
  const wd=(()=>{ const d=new Date(show.date+"T00:00:00"); return isNaN(d)?"":"日月火水木金土"[d.getDay()]; })();
  // 出演者を「役」「アンサンブル（男性・女性）」「役名なし」に分ける
  const principals=[], ens={}, others=[];
  cast.forEach(n=>{
    const r=roles[n]; const m=r&&/^(男性|女性)(\d+)枠$/.exec(r);
    if (m) (ens[m[1]] ||= []).push({n, num:Number(m[2])});
    else if (r) principals.push({n,r}); else others.push(n);
  });
  Object.values(ens).forEach(l=>l.sort((a,b)=>a.num-b.num));
  const seat=formatSeat(show);
  const gold=th.name, dim=th.dim, line=th.line;
  const section=(label,children)=>(
    <div style={{marginTop:"10px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"4px"}}>
        <span style={{fontSize:"11px",letterSpacing:"3px",color:th.label}}>{label}</span>
        <span style={{flex:1,height:"1px",background:line}}/>
      </div>
      {children}
    </div>
  );
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",
      alignItems:"center",justifyContent:"center",zIndex:1100,padding:"10px"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:`linear-gradient(170deg,${th.bg1} 0%,${th.bg2} 100%)`,border:`1px solid ${th.border}`,
        borderRadius:"10px",width:"100%",maxWidth:"480px",maxHeight:"calc(100dvh - 20px)",overflowY:"auto",overscrollBehavior:"contain",
        boxShadow:"0 24px 70px rgba(0,0,0,0.85)",minWidth:0}}>
        {/* 見出し */}
        <div style={{position:"relative",padding:"12px 16px 9px",background:`linear-gradient(180deg,${th.glow},transparent)`}}>
          <div style={{position:"absolute",top:"10px",right:"10px",display:"flex",gap:"8px"}}>
            {onEdit&&<button onClick={()=>setMenu(m=>!m)} aria-label="その他の操作" aria-expanded={menu} title="その他の操作" style={{width:"32px",height:"32px",
              borderRadius:"50%",background:menu?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.3)",border:`1px solid ${line}`,color:th.label,fontSize:"15px",cursor:"pointer",lineHeight:1}}>…</button>}
            {onEdit&&<button onClick={()=>onEdit(show)} aria-label="編集" title="編集" style={{width:"32px",height:"32px",
              borderRadius:"50%",background:"rgba(0,0,0,0.3)",border:`1px solid ${line}`,color:th.label,fontSize:"15px",cursor:"pointer"}}>✎</button>}
            <button onClick={onClose} aria-label="閉じる" style={{width:"32px",height:"32px",
              borderRadius:"50%",background:"rgba(0,0,0,0.3)",border:`1px solid ${line}`,color:th.label,fontSize:"14px",cursor:"pointer"}}>✕</button>
          </div>
          <div style={{fontSize:"11px",letterSpacing:"3px",color:th.accent,paddingRight:onEdit?"120px":"44px",minHeight:"32px",display:"flex",alignItems:"center"}}>
            <span>{show.date.replace(/-/g,".")}{wd&&` (${wd})`}{show.time&&<span style={{marginLeft:"10px"}}>{show.time}</span>}</span>
          </div>
          <h2 style={{margin:"2px 0 0",fontSize:splitTitle(show.title)[0].length>13?"16px":"18px",color:th.title,letterSpacing:"1px",lineHeight:1.35,...TITLE_WRAP}}>
            <span style={{marginRight:"8px"}}>{getShowEmoji(show.title)}</span><TitleText title={show.title} block subSize="13px" subColor={th.label}/>
          </h2>
          {(venue||seat)&&<div style={{marginTop:"3px",display:"flex",flexWrap:"wrap",alignItems:"baseline",columnGap:"12px",rowGap:"1px",fontSize:"13px",lineHeight:1.5,minWidth:0}}>
            {venue&&<span style={{color:th.label}}>{venue}</span>}
            {seat&&<span style={{color:gold,overflowWrap:"anywhere"}}><span style={{fontSize:"10px",letterSpacing:"2px",color:dim,marginRight:"6px"}}>SEAT</span>{seat}</span>}
          </div>}
          {menu&&<div role="menu" style={{margin:"10px 0 2px",
            background:"rgba(0,0,0,0.25)",border:`1px solid ${th.border}`,borderRadius:"8px",overflow:"hidden"}}>
            {[
              ["＋ 同じ演目で新しく追加", ()=>onDuplicate&&onDuplicate(show)],
              ["📅 カレンダーアプリに追加", ()=>exportToICS(show)],
              ["📋 内容をコピー", ()=>copyShow(show)],
            ].map(([l,fn],i)=>(
              <button key={l} role="menuitem" onClick={()=>{ setMenu(false); fn(); }} style={{display:"block",width:"100%",textAlign:"left",
                padding:"12px 14px",background:"none",border:"none",borderTop:i?`1px solid ${line}`:"none",color:th.text,fontSize:"14px",cursor:"pointer"}}>{l}</button>
            ))}
          </div>}
        </div>
        {/* チケットの切り取り線 */}
        <div style={{position:"relative",height:"0",borderTop:`1px dashed ${line}`,margin:"0 14px"}}/>
        <div style={{padding:"0 16px 14px"}}>
          {cast.length>0&&section("CAST", <>
            {principals.length>0&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",columnGap:"10px"}}>
              {principals.map(({n,r})=>(
                <div key={n} style={{padding:"3px 0",borderBottom:`1px solid ${th.rule}`,minWidth:0}}>
                  <FitLine text={r} style={{color:dim,lineHeight:1.25}}/>
                  <div style={{fontSize:"14px",color:th.name,lineHeight:1.35,overflowWrap:"anywhere"}}>{n}</div>
                </div>
              ))}
            </div>}
            {Object.entries(ens).map(([g,l])=>(
              <div key={g} style={{marginTop:"7px"}}>
                <div style={{fontSize:"10px",color:th.label,letterSpacing:"2px",marginBottom:"1px"}}>{g}アンサンブル</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:"0 6px"}}>
                  {l.map(({n,num})=>(
                    <div key={n} style={{display:"flex",alignItems:"baseline",gap:"3px",minWidth:0}}>
                      <span style={{fontSize:"10px",color:th.accent,flexShrink:0}}>{num}</span>
                      <span style={{fontSize:"13px",color:th.text,overflowWrap:"anywhere",lineHeight:1.5}}>{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {others.length>0&&<div style={{marginTop:principals.length||Object.keys(ens).length?"7px":0,display:"flex",flexWrap:"wrap",gap:"1px 12px"}}>
              {others.map(n=><span key={n} style={{fontSize:"13px",color:th.text,lineHeight:1.5}}>{n}</span>)}
            </div>}
          </>)}
          {section("MEMO", show.memo
            ? <div style={{whiteSpace:"pre-wrap",fontSize:"14px",lineHeight:1.7,color:th.text,borderLeft:`2px solid ${th.accent}`,
              padding:"2px 0 2px 12px",overflowWrap:"anywhere"}}>{show.memo}</div>
            : <div style={{fontSize:"13px",color:dim}}>感想はまだありません。編集画面から書けます。</div>)}
        </div>
      </div>
    </div>
  );
}

// 演目詳細（表示専用）
const ICON_PICKS = ["🎭","🦁","❄️","🌹","🐱","👻","🧞‍♂️","🧙","🎩","🕊️","🌳","🤖","👑","🔔","⚡","🪶","👒","👭","✝️","🎷","🌾","⭐","🎪","🌙"];
function TitleIconEditor({ title, onDone }) {
  const [val, setVal] = useState(TITLE_ICONS[title]||"");
  const save = v => {
    const next={...TITLE_ICONS}; const t=(v||"").trim();
    if (t) next[title]=[...t].slice(0,3).join(""); else delete next[title];
    saveTitleIcons(next); onDone();
  };
  return (
    <div style={{marginTop:"10px",padding:"10px",border:"1px solid #5a4520",background:"#110d05"}}>
      <div style={{fontSize:"11px",color:"#c09840",marginBottom:"6px",letterSpacing:"1px"}}>アイコンを選ぶか、絵文字を入力</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:"4px",marginBottom:"8px"}}>
        {ICON_PICKS.map(e=>(
          <button key={e} onClick={()=>save(e)} style={{fontSize:"20px",width:"38px",height:"38px",cursor:"pointer",
            background:getShowEmoji(title)===e?"#3a2a10":"none",border:`1px solid ${getShowEmoji(title)===e?"#8a6520":"#2a2010"}`}}>{e}</button>
        ))}
      </div>
      <div style={{display:"flex",gap:"6px",alignItems:"center",flexWrap:"wrap"}}>
        <input value={val} onChange={e=>setVal(e.target.value)} placeholder="絵文字" aria-label="アイコンの絵文字"
          onKeyDown={e=>{ if(e.key==="Enter"){ e.preventDefault(); save(val); } }}
          style={{width:"5em",background:"#0d0900",border:"1px solid #3a2e1e",color:"#d4b87a",fontSize:"16px",padding:"4px 8px",outline:"none"}}/>
        <button onClick={()=>save(val)} style={{background:"linear-gradient(135deg,#8a6520,#c9a84c)",border:"none",
          color:"#1a1008",fontSize:"12px",fontWeight:"700",padding:"6px 12px",cursor:"pointer"}}>決定</button>
        {TITLE_ICONS[title]&&<button onClick={()=>save("")} style={{background:"none",border:"1px solid #3a2e1e",
          color:"#c09840",fontSize:"12px",padding:"6px 10px",cursor:"pointer"}}>既定に戻す（{defaultShowEmoji(title)}）</button>}
        <button onClick={onDone} style={{background:"none",border:"none",color:"#c09840",fontSize:"12px",cursor:"pointer",marginLeft:"auto"}}>閉じる</button>
      </div>
    </div>
  );
}

function TitleDetail({ title, shows, today, onClose, onShowClick, onIconChange }) {
  const [editIcon, setEditIcon] = useState(false);
  const isShow = s=>(s.eventType||"show")==="show"&&s.title===title;
  const byDate = (a,b)=>a.date.localeCompare(b.date)||(a.time||"").localeCompare(b.time||"");
  const past = shows.filter(s=>isShow(s)&&parseYMD(s.date)<today).sort(byDate).reverse();
  const upcoming = shows.filter(s=>isShow(s)&&parseYMD(s.date)>=today).sort(byDate);
  const runs = buildRuns(shows, today).filter(r=>r.title===title);
  const sec = {fontSize:"11px",letterSpacing:"2px",color:"#c09840",margin:"18px 0 6px",paddingBottom:"4px",borderBottom:"1px solid #2a2010"};
  const stat = (label,value)=>(
    <div style={{flex:1,minWidth:0,textAlign:"center",padding:"6px 4px",background:"#110d05",border:"1px solid #2a2010"}}>
      <div style={{fontSize:"10px",color:"#c09840",letterSpacing:"1px"}}>{label}</div>
      <div style={{fontSize:"15px",color:"#e8c55a",fontWeight:"700",whiteSpace:"nowrap"}}>{value}</div>
    </div>
  );
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",
      alignItems:"center",justifyContent:"center",zIndex:1000,padding:"16px"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"linear-gradient(160deg,#1a1408,#221808)",border:"1px solid #5a4520",
        borderRadius:"4px",padding:"20px 16px",width:"100%",maxWidth:"520px",maxHeight:"88vh",overflowY:"auto",overscrollBehavior:"contain",
        boxShadow:"0 20px 60px rgba(0,0,0,0.8)",minWidth:0}}>
        <div style={{display:"flex",alignItems:"flex-start",gap:"10px"}}>
          <button onClick={()=>setEditIcon(v=>!v)} title="タップでアイコンを変更" aria-label="アイコンを変更"
            style={{fontSize:"24px",lineHeight:1.2,background:"none",border:"1px dashed #5a4520",cursor:"pointer",padding:"0 4px",flexShrink:0}}>{getShowEmoji(title)}</button>
          <h2 style={{margin:0,flex:1,minWidth:0,fontSize:"19px",color:"#f0dc90",letterSpacing:"1px",lineHeight:1.3,...TITLE_WRAP}}><TitleText title={title} block subSize="13px"/></h2>
          <button onClick={onClose} style={{background:"none",border:"none",color:"#c09840",fontSize:"18px",cursor:"pointer",flexShrink:0}}>✕</button>
        </div>
        {editIcon&&<TitleIconEditor title={title} onDone={()=>{setEditIcon(false); onIconChange&&onIconChange();}}/>}
        <div style={{display:"flex",gap:"6px",marginTop:"14px"}}>
          {stat("観劇",`${past.length}回`)}
          {stat("最終観劇",past.length?past[0].date.slice(0,7).replace("-","/"):"―")}
          {stat("初観劇",past.length?past[past.length-1].date.slice(0,7).replace("-","/"):"―")}
        </div>
        {runs.length>0&&(<>
          <div style={sec}>上演情報</div>
          {runs.map(r=>{
            const st=RUN_STATUS[r.status];
            return (
              <div key={r.venue} style={{fontSize:"12px",color:"#b08838",padding:"4px 0",lineHeight:1.7}}>
                <span style={{color:st.color,border:`1px solid ${st.border}`,padding:"0 6px",fontSize:"11px",marginRight:"6px"}}>{st.label}</span>
                {r.venue}<br/>
                初日 {fmtYMD(r.opening?.date)} ─ 千秋楽 {fmtYMD(r.closing?.date)}
                {r.nextSale&&<><br/><span style={{color:"#80d0f5"}}>次の発売日 {fmtYMD(r.nextSale.date)}{r.nextSale.time?" "+r.nextSale.time:""}</span></>}
              </div>
            );
          })}
        </>)}
        {upcoming.length>0&&(<>
          <div style={sec}>これからの観劇（{upcoming.length}）</div>
          {upcoming.map(s=><PastRow key={s.id} s={s} onClick={onShowClick}/>)}
        </>)}
        <div style={sec}>観劇済み（{past.length}）</div>
        {past.length===0
          ? <div style={{fontSize:"12px",color:"#a08858",padding:"8px 0"}}>まだ記録がありません</div>
          : past.map((s,i)=><PastRow key={s.id} s={s} num={past.length-i} onClick={onShowClick}/>)}
      </div>
    </div>
  );
}

// 役名×役名：2つの役を演じた俳優の組み合わせごとに、観た回数を数える
function roleSortKey(r) {
  const m = r.match(/^(.*?)(\d+)枠$/);   // アンサンブル（男性N枠・女性N枠）は役の後ろに番号順で並べる
  return m ? [1, m[1], Number(m[2])] : [0, "", 0];
}
function RolePairStats({ shows, today, onShowClick }) {
  const MAX_ROLES = 4;
  const past = shows.filter(s=>(s.eventType||"show")==="show" && parseYMD(s.date)<today);
  const withRoles = past.filter(s=>Object.keys(s.castRoles||{}).length>0);
  const titles = [...new Set(withRoles.map(s=>s.title))]
    .sort((a,b)=>withRoles.filter(s=>s.title===b).length-withRoles.filter(s=>s.title===a).length);
  const [title, setTitle] = useState(titles[0]||"");
  const [picked, setPicked] = useState(["",""]);   // 選んだ役（2〜4つ）
  const [open, setOpen] = useState(null);
  const t = titles.includes(title) ? title : (titles[0]||"");
  const ts = withRoles.filter(s=>s.title===t).sort((a,b)=>b.date.localeCompare(a.date)||(b.time||"").localeCompare(a.time||""));
  // 役の並び：直近の公演での登録順を基本に、アンサンブルは番号順で後ろへ
  const order = [];
  ts.forEach(s=>(s.castTags||[]).forEach(n=>{ const r=(s.castRoles||{})[n]; if(r&&!order.includes(r)) order.push(r); }));
  ts.forEach(s=>Object.values(s.castRoles||{}).forEach(r=>{ if(!order.includes(r)) order.push(r); }));
  const roles = order.map((r,i)=>({r,i,k:roleSortKey(r)}))
    .sort((x,y)=>x.k[0]-y.k[0] || (x.k[0]? (x.k[1].localeCompare(y.k[1]) || x.k[2]-y.k[2]) : x.i-y.i)).map(x=>x.r);
  // 未選択・重複・その演目にない役は、まだ使われていない役で埋める
  const sel = [];
  picked.forEach(r=>{
    const v = roles.includes(r) && !sel.includes(r) ? r : roles.find(x=>!sel.includes(x) && !picked.slice(sel.length+1).includes(x));
    if (v) sel.push(v);
  });
  const n = sel.length;
  const actorsOf = (s, role) => Object.entries(s.castRoles||{}).filter(([,r])=>r===role).map(([nm])=>actorKey(nm));
  const combos = {}; let missing = 0;
  ts.forEach(s=>{
    const lists = sel.map(r=>actorsOf(s,r));
    if (lists.some(l=>!l.length)) { missing++; return; }
    // 同じ役に複数人いる場合は、すべての組み合わせを数える
    lists.reduce((acc,l)=>acc.flatMap(c=>l.map(x=>[...c,x])), [[]]).forEach(c=>{
      const k=c.join("\u0000"); (combos[k] ||= {names:c, list:[]}).list.push(s);
    });
  });
  const rows = Object.values(combos).sort((p,q)=>q.list.length-p.list.length || p.names.join().localeCompare(q.names.join()));
  const counted = ts.length - missing;
  const setRole = (i, r) => { setPicked(p=>{ const next=[...sel]; next[i]=r; return next; }); setOpen(null); };
  const addRole = () => { setPicked([...sel, ""]); setOpen(null); };
  const removeRole = i => { setPicked(sel.filter((_,j)=>j!==i)); setOpen(null); };
  const selStyle = {width:"100%",minWidth:0,background:"#110d05",border:"1px solid #3a2e1e",color:"#d4b87a",
    fontSize:"16px",padding:"6px 8px",outline:"none",borderRadius:"2px"};
  const lbl = {display:"block",fontSize:"10px",letterSpacing:"2px",color:"#c09840",marginBottom:"4px"};
  const cols = `repeat(${n}, minmax(0,1fr)) 3.2em`;
  const nameSize = n>=4 ? "12px" : n===3 ? "13px" : "14px";
  if (!titles.length) return (
    <div style={{textAlign:"center",padding:"40px 20px",color:"#a08858",fontSize:"13px",lineHeight:1.8}}>
      役名の付いた観劇記録がまだありません。<br/>出演者に役名を登録すると、ここで組み合わせごとの回数が見られます。
    </div>
  );
  return (
    <div>
      <div style={{display:"grid",gap:"10px",marginBottom:"14px"}}>
        <div><label style={lbl}>演目</label>
          <select style={selStyle} value={t} onChange={e=>{setTitle(e.target.value);setPicked(["",""]);setOpen(null);}}>
            {titles.map(x=><option key={x} value={x}>{getShowEmoji(x)} {x}</option>)}
          </select></div>
        <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) minmax(0,1fr)",gap:"8px 10px"}}>
          {sel.map((r,i)=>(
            <div key={i} style={{minWidth:0}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}>
                <label style={lbl}>役{i+1}</label>
                {n>2&&<button onClick={()=>removeRole(i)} aria-label={`役${i+1}を外す`} style={{background:"none",border:"none",
                  color:"#a08858",cursor:"pointer",fontSize:"12px",padding:"0 2px"}}>✕</button>}
              </div>
              <select style={selStyle} value={r} onChange={e=>setRole(i,e.target.value)}>
                {roles.filter(x=>x===r||!sel.includes(x)).map(x=><option key={x} value={x}>{x}</option>)}
              </select>
            </div>
          ))}
        </div>
        {n<MAX_ROLES && n<roles.length && (
          <button onClick={addRole} style={{justifySelf:"start",background:"none",border:"1px solid #3a2e1e",
            color:"#c09840",cursor:"pointer",fontSize:"12px",padding:"5px 12px"}}>＋ 役を追加（最大{MAX_ROLES}つ）</button>
        )}
      </div>
      <div style={{fontSize:"11px",color:"#c09840",letterSpacing:"1px",marginBottom:"6px",lineHeight:1.6}}>
        {sel.join(" × ")}：{rows.length}組・{counted}回
        {missing>0&&<span style={{color:"#a08858"}}>（どれかの役が未登録の {missing}回 は除く）</span>}
      </div>
      {rows.length===0
        ? <div style={{fontSize:"12px",color:"#a08858",padding:"16px 0"}}>選んだ役がそろって登録された公演はありません</div>
        : <div style={{display:"grid",gap:"4px"}}>
            <div style={{display:"grid",gridTemplateColumns:cols,gap:"6px",fontSize:"10px",color:"#c09840",letterSpacing:"1px",padding:"0 10px"}}>
              {sel.map(r=><span key={r} style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r}</span>)}
              <span style={{textAlign:"right"}}>回数</span>
            </div>
            {rows.map(p=>{
              const k=p.names.join("\u0000"); const isOpen=open===k;
              return (
                <div key={k} style={{minWidth:0}}>
                  <div onClick={()=>setOpen(isOpen?null:k)} role="button" aria-expanded={isOpen}
                    style={{display:"grid",gridTemplateColumns:cols,gap:"6px",alignItems:"baseline",
                      padding:"8px 10px",cursor:"pointer",background:isOpen?"#221808":"#161008",
                      border:`1px solid ${isOpen?"#5a4520":"#2a2010"}`,borderLeft:"3px solid #8a6520"}}>
                    {p.names.map((nm,i)=><span key={i} style={{fontSize:nameSize,color:"#f0d870",fontWeight:"700",overflowWrap:"anywhere",lineHeight:1.35}}>{nm}</span>)}
                    <span style={{fontSize:"16px",color:"#e8c55a",fontWeight:"700",textAlign:"right"}}>
                      {p.list.length}<span style={{fontSize:"10px",color:"#c09840",marginLeft:"1px"}}>回</span></span>
                  </div>
                  {isOpen&&(
                    <div style={{border:"1px solid #5a4520",borderTop:"none",background:"#110d05",padding:"2px 0 6px"}}>
                      {p.list.map((s,i)=><PastRow key={s.id} s={s} num={p.list.length-i} onClick={onShowClick}/>)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>}
    </div>
  );
}

// ── 設定画面 ──
function storageUsageKB() {
  let n=0;
  try { for (let i=0;i<localStorage.length;i++){ const k=localStorage.key(i)||""; n+=k.length+(localStorage.getItem(k)||"").length; } } catch(e) {}
  return Math.round(n*2/1024); // 1文字2バイトとして
}
const SET_GOLD="#e8c55a", SET_DIM="#a08858", SET_LINE="#3a2e1e";
const SET_BTN = {background:"none",border:`1px solid ${SET_LINE}`,color:"#c09840",cursor:"pointer",fontSize:"13px",padding:"6px 12px",borderRadius:"4px"};
const SetSection = ({title, note, children}) => (
  <section style={{marginTop:"22px"}}>
    <h3 style={{margin:"0 0 4px",fontSize:"14px",letterSpacing:"3px",color:SET_GOLD,display:"flex",alignItems:"center",gap:"10px"}}>
      {title}<span style={{flex:1,height:"1px",background:SET_LINE}}/>
    </h3>
    {note&&<p style={{margin:"0 0 10px",fontSize:"12px",color:SET_DIM,lineHeight:1.6}}>{note}</p>}
    {children}
  </section>
);
const SetSub = ({label, onReset, resetShown, children}) => (
  <div style={{marginTop:"14px"}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"6px"}}>
      <span style={{fontSize:"13px",color:"#c8a860"}}>{label}</span>
      {resetShown&&<button onClick={onReset} style={{...SET_BTN,fontSize:"11px",padding:"3px 8px"}}>初期値に戻す</button>}
    </div>
    {children}
  </div>
);
const SetChip = ({children, onRemove, label}) => (
  <span style={{display:"inline-flex",alignItems:"center",gap:"4px",border:`1px solid #5a4520`,color:"#e8d090",fontSize:"13px",padding:"3px 4px 3px 10px",borderRadius:"14px",maxWidth:"100%"}}>
    <span style={{overflowWrap:"anywhere"}}>{children}</span>
    <button onClick={onRemove} aria-label={`${label}を外す`} style={{background:"none",border:"none",color:"#c09840",cursor:"pointer",fontSize:"12px",padding:"2px 6px"}}>✕</button>
  </span>
);
function SettingsScreen({ shows, displayMode, onDisplayMode, onClose, onChanged, onVenueAliasesChanged, onBackup, onRestore, onPaste }) {
  const [, bump] = useState(0);
  const refresh = () => { bump(v=>v+1); onChanged&&onChanged(); };
  const [openTitle, setOpenTitle] = useState(null);
  const [allTitles, setAllTitles] = useState(false);
  const [iconText, setIconText] = useState("");
  const [newVenue, setNewVenue] = useState("");
  const [newGenre, setNewGenre] = useState("");
  const [aliasFrom, setAliasFrom] = useState("");
  const [aliasTo, setAliasTo] = useState("");
  const [oldName, setOldName] = useState("");
  const [newName, setNewName] = useState("");
  const gold="#e8c55a", dim="#a08858", line="#3a2e1e";
  // 演目は記録の多い順
  const titles = (()=>{ const c={}; shows.forEach(s=>{ if(s.title) c[s.title]=(c[s.title]||0)+1; }); return Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"ja")).map(([t,n])=>({t,n})); })();
  const setIcon = (title, v) => {
    const next={...TITLE_ICONS}; const t=(v||"").trim();
    if (t) next[title]=t; else delete next[title];
    saveTitleIcons(next); refresh();
  };
  const setColor = (title, id) => {
    const tc={...(SETTINGS.titleColors||{})};
    if (id) tc[title]=id; else delete tc[title];
    updateSettings({titleColors: Object.keys(tc).length?tc:undefined}); refresh();
  };
  const setList = (key, list) => { updateSettings({[key]: list}); refresh(); };
  const resetList = key => { updateSettings({[key]: undefined}); refresh(); if (key==="venueAliases") onVenueAliasesChanged&&onVenueAliasesChanged(); };
  const isDefault = key => SETTINGS[key]===undefined;
  const btn = {background:"none",border:`1px solid ${line}`,color:"#c09840",cursor:"pointer",fontSize:"13px",padding:"6px 12px",borderRadius:"4px"};
  const input = {flex:1,minWidth:0,background:"#0d0900",border:`1px solid ${line}`,color:"#e8d090",fontSize:"16px",padding:"6px 8px",borderRadius:"4px"};
  const addTo = (key, list, v, clear) => { const t=(v||"").trim(); if(!t||list.includes(t)) { clear(""); return; } setList(key,[...list,t]); clear(""); };
  const removeFrom = (key, list, v, what) => {
    if (list.length<=1) { alert(`${what}は1つ以上必要です。`); return; }
    setList(key, list.filter(x=>x!==v));
  };
  const aliases = Object.entries(VENUE_ALIASES);
  const usage = storageUsageKB();
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.88)",zIndex:950,display:"flex",justifyContent:"center",padding:"10px"}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:"linear-gradient(170deg,#1c150a,#141008)",border:"1px solid #5a4520",borderRadius:"10px",
        width:"100%",maxWidth:"560px",maxHeight:"calc(100dvh - 20px)",overflowY:"auto",overscrollBehavior:"contain",
        padding:"16px 16px 24px",boxShadow:"0 24px 70px rgba(0,0,0,0.85)",minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <h2 style={{margin:0,fontSize:"19px",color:"#f4e2a0",letterSpacing:"3px"}}>⚙ 設定</h2>
          <button onClick={onClose} aria-label="閉じる" style={{width:"32px",height:"32px",borderRadius:"50%",background:"rgba(0,0,0,0.3)",border:`1px solid ${line}`,color:"#c09840",fontSize:"14px",cursor:"pointer"}}>✕</button>
        </div>

        <SetSection title="演目" note="演目ごとのアイコンと、詳細カードの色を選べます。行をタップすると変更できます。">
          {titles.length===0&&<div style={{fontSize:"13px",color:dim}}>まだ記録がありません。</div>}
          {(allTitles?titles:titles.slice(0,8)).map(({t,n})=>{
            const th=titleTheme(t); const open=openTitle===t;
            const colorId=(SETTINGS.titleColors||{})[t];
            return (
              <div key={t} style={{borderBottom:"1px solid #241a0c"}}>
                <button onClick={()=>{ setOpenTitle(open?null:t); setIconText(""); }} aria-expanded={open}
                  style={{width:"100%",display:"flex",alignItems:"center",gap:"10px",background:"none",border:"none",cursor:"pointer",padding:"9px 2px",textAlign:"left",minWidth:0}}>
                  <span style={{fontSize:"20px",width:"1.4em",textAlign:"center",flexShrink:0}}>{getShowEmoji(t)}</span>
                  <span style={{flex:1,minWidth:0,fontSize:"14px",color:"#f0dc90",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t}</span>
                  <span style={{fontSize:"11px",color:dim,flexShrink:0}}>{n}件</span>
                  <span title={th.paletteName} style={{width:"18px",height:"18px",borderRadius:"50%",flexShrink:0,background:`linear-gradient(135deg,${th.accent} 50%,${th.bg1} 50%)`,border:`1px solid ${th.border}`}}/>
                  <span style={{color:dim,fontSize:"12px",flexShrink:0}}>{open?"▴":"▾"}</span>
                </button>
                {open&&(
                  <div style={{padding:"4px 2px 14px"}}>
                    <div style={{fontSize:"12px",color:"#c8a860",margin:"4px 0 6px"}}>アイコン</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:"4px"}}>
                      {ICON_PICKS.map(ic=>(
                        <button key={ic} onClick={()=>setIcon(t,ic)} aria-label={`アイコン ${ic}`}
                          style={{width:"38px",height:"38px",fontSize:"19px",background:getShowEmoji(t)===ic?"#3a2a10":"#110d05",
                            border:`1px solid ${getShowEmoji(t)===ic?"#c9a84c":line}`,borderRadius:"6px",cursor:"pointer"}}>{ic}</button>
                      ))}
                    </div>
                    <div style={{display:"flex",gap:"6px",marginTop:"8px"}}>
                      <input value={iconText} onChange={e=>setIconText(e.target.value)} placeholder="ほかの絵文字を入力" style={input}/>
                      <button onClick={()=>{ if(iconText.trim()){ setIcon(t,iconText); setIconText(""); } }} style={btn}>使う</button>
                      {TITLE_ICONS[t]&&<button onClick={()=>setIcon(t,"")} style={btn}>既定</button>}
                    </div>
                    <div style={{fontSize:"12px",color:"#c8a860",margin:"14px 0 6px"}}>カードの色</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
                      <button onClick={()=>setColor(t,null)} aria-pressed={!colorId}
                        style={{...btn,fontSize:"12px",padding:"5px 10px",borderColor:!colorId?"#c9a84c":line,color:!colorId?gold:"#c09840"}}>
                        自動（{defaultTitleTheme(t).paletteName}）
                      </button>
                      {THEME_PALETTES.map(p=>(
                        <button key={p.id} onClick={()=>setColor(t,p.id)} aria-pressed={colorId===p.id} title={p.paletteName}
                          style={{display:"inline-flex",alignItems:"center",gap:"6px",padding:"5px 10px 5px 6px",cursor:"pointer",fontSize:"12px",
                            background:`linear-gradient(170deg,${p.bg1},${p.bg2})`,color:p.name,borderRadius:"14px",
                            border:`1px solid ${colorId===p.id?p.accent:p.border}`,boxShadow:colorId===p.id?`0 0 0 1px ${p.accent}`:"none"}}>
                          <span style={{width:"12px",height:"12px",borderRadius:"50%",background:p.accent}}/>{p.paletteName}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {titles.length>8&&<button onClick={()=>setAllTitles(v=>!v)} style={{...SET_BTN,marginTop:"10px",width:"100%"}}>
            {allTitles?"記録の多い8演目だけ表示":`すべての演目を表示（${titles.length}）`}</button>}
        </SetSection>

        <SetSection title="表示">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"10px"}}>
            <span style={{fontSize:"13px",color:"#c8a860"}}>一覧の表示</span>
            <div style={{display:"flex",border:`1px solid ${line}`,borderRadius:"6px",overflow:"hidden"}}>
              {[["list","☰ リスト"],["card","⊞ カード"]].map(([m,l])=>(
                <button key={m} onClick={()=>onDisplayMode(m)} aria-pressed={displayMode===m}
                  style={{padding:"7px 14px",fontSize:"13px",cursor:"pointer",border:"none",
                    background:displayMode===m?"#3a2a10":"none",color:displayMode===m?gold:"#c09840"}}>{l}</button>
              ))}
            </div>
          </div>
          <p style={{margin:"6px 0 0",fontSize:"12px",color:dim}}>一覧の右上で切り替えたときも、ここに覚えておきます。</p>
        </SetSection>

        <SetSection title="入力の選択肢" note="公演を登録・編集するときの選択肢です。">
          <SetSub label="劇場の一覧（四季劇場）" resetShown={!isDefault("venues")} onReset={()=>resetList("venues")}>
            <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
              {SHIKI_NAMES.map(v=><SetChip key={v} label={v} onRemove={()=>removeFrom("venues",[...SHIKI_NAMES],v,"劇場")}>{v}</SetChip>)}
            </div>
            <div style={{display:"flex",gap:"6px",marginTop:"8px"}}>
              <input value={newVenue} onChange={e=>setNewVenue(e.target.value)} placeholder="劇場名を追加" style={input}
                onKeyDown={e=>{ if(e.key==="Enter") addTo("venues",[...SHIKI_NAMES],newVenue,setNewVenue); }}/>
              <button onClick={()=>addTo("venues",[...SHIKI_NAMES],newVenue,setNewVenue)} style={btn}>追加</button>
            </div>
          </SetSub>
          <SetSub label="劇場名の言い換え" resetShown={!isDefault("venueAliases")} onReset={()=>resetList("venueAliases")}>
            <p style={{margin:"0 0 6px",fontSize:"12px",color:dim,lineHeight:1.6}}>左の書き方で登録された劇場名を、右の書き方にそろえます。今ある記録にもすぐ反映します。</p>
            {aliases.length===0&&<div style={{fontSize:"12px",color:dim}}>言い換えはありません。</div>}
            {aliases.map(([a,b])=>(
              <div key={a} style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"13px",color:"#e8d090",padding:"4px 0",borderBottom:"1px solid #241a0c"}}>
                <span style={{flex:1,minWidth:0,overflowWrap:"anywhere"}}>{a}</span><span style={{color:dim}}>→</span>
                <span style={{flex:1,minWidth:0,overflowWrap:"anywhere"}}>{b}</span>
                <button onClick={()=>{ const m={...VENUE_ALIASES}; delete m[a]; setList("venueAliases",m); }} aria-label={`${a}の言い換えを外す`}
                  style={{background:"none",border:"none",color:"#c09840",cursor:"pointer",fontSize:"12px",padding:"2px 6px"}}>✕</button>
              </div>
            ))}
            <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto minmax(0,1fr)",gap:"6px",alignItems:"center",marginTop:"8px"}}>
              <input value={aliasFrom} onChange={e=>setAliasFrom(e.target.value)} placeholder="別の書き方" style={input}/>
              <span style={{color:dim}}>→</span>
              <input value={aliasTo} onChange={e=>setAliasTo(e.target.value)} placeholder="そろえる名前" style={input}/>
            </div>
            <div style={{display:"flex",justifyContent:"flex-end",marginTop:"6px"}}>
              <button onClick={()=>{
                const a=aliasFrom.trim(), b=aliasTo.trim(); if(!a||!b||a===b) return;
                setList("venueAliases",{...VENUE_ALIASES,[a]:b}); setAliasFrom(""); setAliasTo("");
                onVenueAliasesChanged&&onVenueAliasesChanged();
              }} style={btn}>追加</button>
            </div>
          </SetSub>
          <SetSub label="ジャンルの一覧" resetShown={!isDefault("genres")} onReset={()=>resetList("genres")}>
            <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
              {GENRES.map(g=><SetChip key={g} label={g} onRemove={()=>removeFrom("genres",[...GENRES],g,"ジャンル")}>{g}</SetChip>)}
            </div>
            <div style={{display:"flex",gap:"6px",marginTop:"8px"}}>
              <input value={newGenre} onChange={e=>setNewGenre(e.target.value)} placeholder="ジャンルを追加" style={input}
                onKeyDown={e=>{ if(e.key==="Enter") addTo("genres",[...GENRES],newGenre,setNewGenre); }}/>
              <button onClick={()=>addTo("genres",[...GENRES],newGenre,setNewGenre)} style={btn}>追加</button>
            </div>
          </SetSub>
          <p style={{margin:"10px 0 0",fontSize:"12px",color:dim,lineHeight:1.6}}>一覧から外しても、今ある記録の劇場名・ジャンルは変わりません。</p>
        </SetSection>

        <SetSection title="役者の旧名" note="改名した役者の旧名を登録すると、記録は当時の名前のまま、観た回数・役者ページ・役の組合せ・写真では同じ人として扱います。">
          {(()=>{
            const m=actorAliasMap(); const rows=Object.entries(m).sort((a,b)=>a[1].localeCompare(b[1],"ja"));
            const rawNames=[...new Set(shows.flatMap(s=>s.castTags||[]))].sort((a,b)=>a.localeCompare(b,"ja"));
            const count=n=>shows.filter(s=>(s.castTags||[]).includes(n)).length;
            const add=()=>{
              const o=plainActorName(oldName.trim()), n=plainActorName(newName.trim());
              if (!o||!n||o===n) return;
              if (actorKey(n)===o) { alert(`「${n}」はすでに「${o}」の旧名として登録されています。`); return; }
              updateSettings({actorAliases:{...m,[o]:n}}); setOldName(""); setNewName(""); refresh();
            };
            return (<>
              {rows.length===0&&<div style={{fontSize:"12px",color:dim}}>登録された旧名はありません。</div>}
              {rows.map(([o,n])=>(
                <div key={o} style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"13px",color:"#e8d090",padding:"4px 0",borderBottom:"1px solid #241a0c"}}>
                  <span style={{flex:1,minWidth:0,overflowWrap:"anywhere"}}>{o}<span style={{color:dim,fontSize:"11px"}}>（{count(o)}件）</span></span>
                  <span style={{color:dim}}>→</span>
                  <span style={{flex:1,minWidth:0,overflowWrap:"anywhere"}}>{n}</span>
                  <button onClick={()=>{ const x={...m}; delete x[o]; updateSettings({actorAliases:Object.keys(x).length?x:undefined}); refresh(); }}
                    aria-label={`${o}の旧名の登録を外す`} style={{background:"none",border:"none",color:"#c09840",cursor:"pointer",fontSize:"12px",padding:"2px 6px"}}>✕</button>
                </div>
              ))}
              <datalist id="actor-raw-names">{rawNames.map(n=><option key={n} value={n}/>)}</datalist>
              <div style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto minmax(0,1fr)",gap:"6px",alignItems:"center",marginTop:"8px"}}>
                <input value={oldName} onChange={e=>setOldName(e.target.value)} placeholder="旧名（例：記録にある名前）" list="actor-raw-names" aria-label="旧名" style={input}/>
                <span style={{color:dim}}>→</span>
                <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="今の名前" list="actor-raw-names" aria-label="今の名前" style={input}/>
              </div>
              <div style={{display:"flex",justifyContent:"flex-end",marginTop:"6px"}}>
                <button onClick={add} style={btn}>追加</button>
              </div>
            </>);
          })()}
        </SetSection>

        <SetSection title="データ" note="記録・役者の写真・演目のアイコンと色・この設定を、まとめてファイルに保存・復元できます。">
          <div style={{display:"grid",gap:"8px"}}>
            <button onClick={onBackup} style={{...btn,textAlign:"left",padding:"10px 12px"}}>💾 バックアップを保存</button>
            <label style={{...btn,textAlign:"left",padding:"10px 12px",display:"block"}}>
              📂 ファイルから復元（今のデータは上書きされます）
              <input type="file" accept=".json" onChange={onRestore} style={{display:"none"}}/>
            </label>
            <button onClick={onPaste} aria-label="貼り付けで読み込み" style={{...btn,textAlign:"left",padding:"10px 12px"}}>📋 貼り付けで読み込み</button>
          </div>
          <p style={{margin:"10px 0 0",fontSize:"13px",color:lastBackupDays()===null||lastBackupDays()>=BACKUP_REMIND_DAYS?"#e8a050":"#c09840"}}>最終バックアップ：{backupAgeText(lastBackupDays())}</p>
          {isIOSBrowserTab()&&<p style={{margin:"6px 0 0",fontSize:"12px",color:dim,lineHeight:1.6}}>Safari で開いている場合、しばらく開かないとサイトのデータが消されることがあります。共有ボタンから「ホーム画面に追加」して使うと安心です。</p>}
          <p style={{margin:"10px 0 0",fontSize:"12px",color:dim}}>この端末で使っている容量：約{usage>=1024?`${(usage/1024).toFixed(1)}MB`:`${usage}KB`}（ブラウザの上限はおよそ5MB）</p>
        </SetSection>
      </div>
    </div>
  );
}

function App() {
  const [shows, setShows] = useState([]);
  const [view, setView] = useState("upcoming");
  const [modal, setModal] = useState(null);
  const [filter, setFilter] = useState("全て");
  const [calMonth, setCalMonth] = useState(new Date());
  const [pastQuery, setPastQuery] = useState("");
  const [calDay, setCalDay] = useState(null);
  const [selectedActor, setSelectedActor] = useState(null);
  const [displayMode, setDisplayModeState] = useState(SETTINGS.displayMode==="card"?"card":"list");
  // 一覧の表示（リスト／カード）は設定に覚えておく
  const setDisplayMode = m => { setDisplayModeState(m); updateSettings({displayMode:m}); };
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [backupTick, setBackupTick] = useState(0);
  const [, setSettingsVersion] = useState(0);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [photoVersion, setPhotoVersion] = useState(0);
  const [pasteText, setPasteText] = useState("");
  const [statsTab, setStatsTab] = useState("title");
  const [actorSearch, setActorSearch] = useState("");
  const [openTitle, setOpenTitle] = useState(null);
  const [detailTitle, setDetailTitle] = useState(null);
  const [detailShow, setDetailShow] = useState(null);
  const [, setIconVersion] = useState(0);

  // 画面の上に重ねる画面（登録・詳細など）を開いている間は、後ろのページをスクロールさせない
  const overlayOpen = !!(modal||detailTitle||detailShow||pasteOpen||settingsOpen);
  useEffect(()=>{
    if (!overlayOpen) return;
    const y = window.scrollY;
    const b = document.body.style;
    const prev = {position:b.position, top:b.top, left:b.left, right:b.right, width:b.width};
    Object.assign(b, {position:"fixed", top:`-${y}px`, left:"0", right:"0", width:"100%"});
    return ()=>{ Object.assign(b, prev); window.scrollTo(0, y); };
  },[overlayOpen]);

  useEffect(()=>{
    try {
      const s=localStorage.getItem(STORAGE_KEY);
      if(s){
        const a=normalizeShowsActors(JSON.parse(s));
        const b=moveTitleEmojiToIcons(a.arr);
        const c=normalizeVenues(b.arr);
        setShows(c.arr);
        if(a.changed||b.changed||c.changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(c.arr));
      }
    } catch(e){}
  },[]);



  const backup = () => {
    // 記録・役者の写真・演目アイコンをまとめて1つのJSONに
    const json = JSON.stringify({app:"観劇帖", version:2, shows, photos:collectAllPhotos(), titleIcons:TITLE_ICONS, settings:SETTINGS}, null, 2);
    const blob = new Blob([json], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date().toISOString().slice(0,10);
    a.href = url; a.download = `観劇帖_backup_${date}.json`; a.click();
    URL.revokeObjectURL(url);
    markBackedUp(); setBackupTick(t=>t+1);
  };

  const restore = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const raw = JSON.parse(ev.target.result);
        // 古いバックアップは記録の配列だけ。新しいものは {shows, photos, titleIcons}
        const data = Array.isArray(raw) ? raw : raw&&Array.isArray(raw.shows) ? raw.shows : null;
        if (!data) throw new Error();
        const photos = !Array.isArray(raw)&&raw.photos&&typeof raw.photos==="object" ? raw.photos : null;
        const nPhoto = photos ? Object.keys(photos).length : 0;
        const msg = `${data.length}件の記録${nPhoto?`と${nPhoto}人分の写真`:""}を復元します。現在のデータは上書きされます。`
          + (photos?"":"\n（このバックアップには写真が入っていないので、今ある写真はそのまま残ります）") + "\nよろしいですか？";
        if (window.confirm(msg)) {
          let failed = 0;
          if (photos) failed = writeAllPhotos(photos, true);
          if (!Array.isArray(raw)&&raw.titleIcons&&typeof raw.titleIcons==="object") { saveTitleIcons({...raw.titleIcons}); setIconVersion(v=>v+1); }
          if (!Array.isArray(raw)&&raw.settings&&typeof raw.settings==="object"&&!Array.isArray(raw.settings)) {
            saveSettings(raw.settings); setDisplayModeState(SETTINGS.displayMode==="card"?"card":"list"); setSettingsVersion(v=>v+1);
          }
          persist(normalizeVenues(moveTitleEmojiToIcons(normalizeShowsActors(data).arr).arr).arr);
          setPhotoVersion(v=>v+1);
          alert(failed ? `復元しました。ただし${failed}人分の写真は、端末の保存容量がいっぱいで戻せませんでした。` : "復元しました！");
        }
      } catch {
        alert("ファイルの形式が正しくありません。");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // 貼り付けた記録を読み込む：同じidは項目を上書き、新しいidは追加。消すことはしない
  const pastePlan = (()=>{
    const t=pasteText.trim(); if(!t) return null;
    let data; try { data=JSON.parse(t); } catch { return {error:"形式が正しくありません。コピーした文章をそのまま貼り付けてください。"}; }
    if(data&&!Array.isArray(data)&&Array.isArray(data.shows)) data=data.shows;
    if(!Array.isArray(data)) data=[data];
    const ids=new Set(shows.map(s=>s.id));
    const upd=[], add=[]; let bad=0;
    data.forEach(x=>{
      if(!x||typeof x!=="object") { bad++; return; }
      if(x.id!=null&&ids.has(x.id)) upd.push(x);
      else if(x.title&&x.date) add.push(x);
      else bad++;
    });
    if(!upd.length&&!add.length) return {error:"読み込める記録がありません。"};
    return {upd,add,bad};
  })();
  const applyPaste = () => {
    if(!pastePlan||pastePlan.error) return;
    const byId=new Map(pastePlan.upd.map(x=>[x.id,x]));
    let next=shows.map(s=>byId.has(s.id)?{...s,...byId.get(s.id)}:s);
    next=[...next,...pastePlan.add.map((x,i)=>({castTags:[],memo:"",eventType:"show",...x,id:(x.id!=null&&!next.some(s=>s.id===x.id))?x.id:Date.now()+i}))];
    persist(normalizeVenues(moveTitleEmojiToIcons(normalizeShowsActors(next).arr).arr).arr);
    setPasteOpen(false); setPasteText("");
  };

  const persist = arr => {
    setShows(arr);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch(e){}
  };

  const handleSave = form => {
    if(modal==="new"||!form.id) persist([...shows,{...form,id:Date.now()}]);
    else persist(shows.map(s=>s.id===form.id?form:s));
    setModal(null);
  };
  const handleDelete = id => { if(window.confirm("この公演を削除しますか？")) persist(shows.filter(s=>s.id!==id)); };
  const handleDuplicate = show => {
    setModal({...show,id:null,date:"",time:"",seatFloor:"",seatRow:"",seatBlock:"",seatNum:"",rating:0,memo:""});
  };
  const selectActor = name => { setSelectedActor(actorKey(name)); setView("actor"); setActorSearch(""); };

  const today = new Date(new Date().toDateString());
  const upcoming = shows.filter(s=>new Date(s.date)>=today).sort((a,b)=>new Date(a.date)-new Date(b.date));
  const past = shows.filter(s=>new Date(s.date)<today&&(s.eventType||"show")==="show").sort((a,b)=>new Date(b.date)-new Date(a.date));
  const genres = ["全て",...GENRES.filter(g=>shows.some(s=>s.genre===g))];
  const filtered = list => filter==="全て"?list:list.filter(s=>s.genre===filter);

  const yr=calMonth.getFullYear(), mo=calMonth.getMonth();
  const firstDay=new Date(yr,mo,1).getDay(), dim=new Date(yr,mo+1,0).getDate();
  const calDays=Array.from({length:firstDay+dim},(_,i)=>i>=firstDay?i-firstDay+1:null);
  const inMonth=shows.filter(s=>{const d=new Date(s.date);return d.getFullYear()===yr&&d.getMonth()===mo;});

  const actorData = selectedActor ? (()=>{
    const all=shows.filter(s=>showHasActor(s,selectedActor));
    const pastS=all.filter(s=>new Date(s.date)<today);
    const upS=all.filter(s=>new Date(s.date)>=today);
    return {all:all.sort((a,b)=>new Date(b.date)-new Date(a.date)),pastS,upS};
  })():null;

  const tabStyle = active => ({
    padding:"5px 0",textAlign:"center",cursor:"pointer",
    background:active?"linear-gradient(135deg,#8a6520,#c9a84c)":"none",
    border:active?"none":"1px solid #2a2010",
    color:active?"#1a1008":"#b08838",fontSize:"13px",letterSpacing:"1px",
  });

  const empty = (msg,icon) => (
    <div style={{textAlign:"center",padding:"60px 20px",color:"#9a8060",fontSize:"14px",letterSpacing:"2px"}}>
      <div style={{fontSize:"32px",marginBottom:"12px"}}>{icon}</div>{msg}
    </div>
  );

  // 鑑賞済は1回分の詳細カード、予定は演目詳細を開く
  const showList = (list) => (
    <div style={displayMode==="card"
      ?{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"10px"}
      :{display:"grid",gridTemplateColumns:"minmax(0,1fr)",gap:"0"}}>
      {list.map(s=>(
        <ShowCard key={s.id} show={s} onEdit={setModal} onDelete={handleDelete}
          onTitleClick={setDetailTitle} onShowClick={setDetailShow}
          onActorClick={selectActor} onDuplicate={handleDuplicate} cardMode={displayMode==="card"}/>
      ))}
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at top,#1a1005 0%,#0d0900 60%)"}}>

      <header id="app-header" style={{padding:"6px 12px 0",paddingTop:"20px"}}>
        <div style={{maxWidth:"800px",margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"8px"}}>
            <div style={{display:"flex",alignItems:"baseline",gap:"7px"}}>
              <h1 style={{margin:0,fontSize:"18px",letterSpacing:"2px",fontWeight:"700",fontStyle:"italic",
                color:"#e8c55a"}}>観劇帖</h1>
              <span style={{fontSize:"9px",letterSpacing:"2px",color:"#b8903a"}}>JOURNAL</span>
            </div>
            <div style={{display:"flex",gap:"6px",alignItems:"center"}}>
              <button onClick={()=>setModal("new")} style={{padding:"4px 10px",
                background:"linear-gradient(135deg,#8a6520,#c9a84c)",border:"none",color:"#1a1008",
                cursor:"pointer",fontSize:"12px",letterSpacing:"0.5px",fontWeight:"700"}}>＋ 追加</button>
              <button onClick={()=>setSettingsOpen(true)} title="設定" aria-label="設定" style={{padding:"4px 9px",
                background:"none",border:"1px solid #3a2e1e",color:"#c09840",cursor:"pointer",fontSize:"14px"}}>⚙</button>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:"4px",paddingBottom:"10px"}}>
            {[["upcoming","予定"],["past","鑑賞済"],["runs","演目"],["calendar","暦"],["actor","役者"],["stats","統計"]].map(([k,l])=>(
              <button key={k} onClick={()=>{setView(k);if(k!=="actor")setSelectedActor(null);}}
                style={tabStyle(view===k)}>{l}</button>
            ))}
          </div>
        </div>
      </header>

      <main id="main-content" style={{maxWidth:"800px",margin:"0 auto",padding:"16px"}}>

        {view!=="calendar"&&view!=="actor"&&view!=="stats"&&view!=="runs"&&(
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"8px",marginBottom:"14px"}}>
            <div style={{display:"flex",gap:"6px",flexWrap:"wrap"}}>
              {genres.length>1&&genres.map(g=>(
                <button key={g} onClick={()=>setFilter(g)} style={{padding:"3px 12px",
                  background:filter===g?"#3a2a10":"none",border:`1px solid ${filter===g?"#8a6520":"#2a2010"}`,
                  color:filter===g?"#e8c55a":"#b08838",cursor:"pointer",fontSize:"12px",letterSpacing:"1px"}}>{g}</button>
              ))}
            </div>
            <div style={{display:"flex",gap:"4px"}}>
              {[["list","☰"],["card","⊞"]].map(([m,icon])=>(
                <button key={m} onClick={()=>setDisplayMode(m)} style={{padding:"3px 10px",
                  background:displayMode===m?"#3a2a10":"none",border:`1px solid ${displayMode===m?"#8a6520":"#2a2010"}`,
                  color:displayMode===m?"#e8c55a":"#c09840",cursor:"pointer",fontSize:"13px"}}>{icon}</button>
              ))}
            </div>
          </div>
        )}

        {view==="upcoming"&&backupTick>=0&&backupReminderDue(shows.length)&&(()=>{ const d=lastBackupDays(); return (
          <div role="status" style={{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap",margin:"0 0 10px",padding:"10px 12px",
            border:"1px solid #5a4520",borderRadius:"6px",background:"#1c1608",fontSize:"13px",color:"#d4b87a"}}>
            <span style={{flex:"1 1 180px",lineHeight:1.5}}>
              {d===null?"まだバックアップがありません。":`最後のバックアップから${d}日たちました。`}
              {isIOSBrowserTab()&&<span style={{display:"block",fontSize:"11px",color:"#a88a58"}}>Safari はしばらく開かないサイトのデータを消すことがあります。ホーム画面に追加すると安心です。</span>}
            </span>
            <span style={{display:"flex",gap:"8px"}}>
            <button onClick={backup} style={{padding:"6px 12px",fontSize:"13px",cursor:"pointer",borderRadius:"4px",
              background:"linear-gradient(135deg,#8a6520,#c9a84c)",border:"none",color:"#1a1008",fontWeight:"700"}}>💾 今すぐ保存</button>
            <button onClick={()=>{ snoozeBackupReminder(); setBackupTick(t=>t+1); }} style={{padding:"6px 10px",fontSize:"12px",cursor:"pointer",
              background:"none",border:"1px solid #3a2e1e",color:"#a88a58",borderRadius:"4px"}}>あとで</button>
            </span>
          </div>); })()}
        {view==="upcoming"&&(filtered(upcoming).length===0?empty("予定している公演はありません","🎭"):showList(filtered(upcoming)))}
        {view==="past"&&(()=>{
          const all=filtered(past);
          if (all.length===0) return empty("鑑賞済みの記録はありません","📖");
          const q=pastQuery.trim().toLowerCase().replace(/[\s　]+/g,"");
          const hit=s=>!q||[s.title,showVenue(s),s.memo,...(s.castTags||[]),...(s.castTags||[]).map(actorKey),...Object.values(s.castRoles||{})]
            .some(v=>v&&String(v).toLowerCase().replace(/[\s　]+/g,"").includes(q));
          const list=all.filter(hit);
          const years=[]; list.forEach(s=>{ const y=s.date.slice(0,4); const last=years[years.length-1]; if(last&&last.y===y) last.items.push(s); else years.push({y,items:[s]}); });
          return (<div>
            <div style={{position:"relative",marginBottom:"10px"}}>
              <input type="search" value={pastQuery} onChange={e=>setPastQuery(e.target.value)} aria-label="鑑賞済を検索"
                placeholder="演目・劇場・役者・役名で探す"
                style={{width:"100%",boxSizing:"border-box",background:"#110d05",border:"1px solid #3a2e1e",borderRadius:"4px",
                  color:"#d4b87a",padding:"9px 12px",fontSize:"16px",outline:"none"}}/>
            </div>
            {q&&<div style={{fontSize:"12px",color:"#b08838",margin:"0 0 8px"}}>{list.length}件 見つかりました</div>}
            {list.length===0?empty("見つかりませんでした","🔍"):years.map(({y,items})=>(
              <div key={y} style={{marginBottom:"14px"}}>
                <div style={{display:"flex",alignItems:"baseline",gap:"10px",margin:"4px 0 6px",padding:"6px 2px",borderBottom:"1px solid #3a2e1e"}}>
                  <span style={{fontSize:"16px",fontWeight:"700",color:"#e8c55a",letterSpacing:"2px"}}>{y}年</span>
                  <span style={{fontSize:"12px",color:"#b08838"}}>{items.length}回</span>
                </div>
                {showList(items)}
              </div>
            ))}
          </div>);
        })()}

        {view==="runs"&&(
          <RunsView shows={shows} today={today} onEdit={setModal} onTitleClick={setDetailTitle}
            onAdd={r=>setModal({...emptyForm,id:null,title:r.title,eventType:"sale",
              venueType:r.venueType||"shiki",venueShiki:r.venueShiki||SHIKI_NAMES[0],venueOther:r.venueOther||""})}/>
        )}

        {view==="actor"&&(
          <div>
            {!selectedActor?(
              <div>
                <div style={{marginBottom:"12px"}}>
                  <input
                    value={actorSearch||""}
                    onChange={e=>setActorSearch(e.target.value)}
                    placeholder="役者名を検索..."
                    style={{width:"100%",background:"#110d05",border:"1px solid #3a2e1e",
                      borderRadius:"2px",color:"#d4b87a",padding:"8px 12px",fontSize:"14px",
                      outline:"none",boxSizing:"border-box"}}
                  />
                </div>
                {collectActors(shows).length===0?empty("公演に役者を登録するとここに表示されます","🎭"):(
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px"}}>
                    {collectActors(shows)
                      .map(name=>({name,cnt:shows.filter(s=>showHasActor(s,name)).length}))
                      .sort((a,b)=>b.cnt-a.cnt)
                      .filter(({name})=>!actorSearch||name.includes(actorSearch))
                      .map(({name,cnt})=>(
                        <button key={name} onClick={()=>setSelectedActor(name)}
                          style={{padding:"7px 10px",background:"#1e1608",border:"1px solid #3a2e1e",
                            color:"#e8c55a",cursor:"pointer",fontSize:"14px",textAlign:"left",
                            display:"flex",alignItems:"center",justifyContent:"space-between",gap:"6px",minWidth:0}}>
                          <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flex:1}}>{name}</span>
                          <span style={{fontSize:"10px",color:"#c09848",background:"#110d05",
                            padding:"1px 6px",borderRadius:"8px",fontFamily:"monospace",flexShrink:0}}>{cnt}</span>
                        </button>
                      ))}
                  </div>
                )}
              </div>
            ):(
              <div>
                <button onClick={()=>setSelectedActor(null)} style={{background:"none",border:"1px solid #3a2e1e",
                  color:"#c4a84a",cursor:"pointer",padding:"5px 14px",fontSize:"13px",letterSpacing:"1px",marginBottom:"20px"}}>‹ 役者一覧</button>
                <div style={{marginBottom:"20px",paddingBottom:"16px",borderBottom:"1px solid #3a2810"}}>
                  <p style={{margin:"0 0 2px",fontSize:"10px",letterSpacing:"4px",color:"#c09840"}}>ACTOR</p>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
                      <ActorPhoto key={photoVersion} name={selectedActor}/>
                      <div>
                        <h2 style={{margin:0,fontSize:"26px",fontWeight:"700",fontStyle:"italic",color:"#e8d5a0",letterSpacing:"2px"}}>{selectedActor}</h2>
                        {actorData&&(
                          <div style={{fontSize:"13px",color:"#b08838",letterSpacing:"1px",marginTop:"4px"}}>
                            <span>鑑賞済 {actorData.pastS.length}本</span>
                            {actorData.upS.length>0&&<span style={{color:"#c8a848",marginLeft:"10px"}}>予定 {actorData.upS.length}本</span>}
                          </div>
                        )}
                        {actorData&&actorData.pastS.length>0&&(()=>{
                          // 鑑賞済みの演目ごとの回数（多い順）。例：❄️10 👻5
                          const by={}; actorData.pastS.forEach(s=>{ by[s.title]=(by[s.title]||0)+1; });
                          return <div style={{display:"flex",flexWrap:"wrap",gap:"2px 10px",marginTop:"3px",fontSize:"12px",color:"#c8a860"}}>
                            {Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([t,n])=>(
                              <span key={t} title={t} aria-label={`${t} ${n}回`} style={{whiteSpace:"nowrap"}}>
                                <span style={{fontSize:"13px",marginRight:"2px"}}>{getShowEmoji(t)}</span>{n}
                              </span>
                            ))}
                          </div>;
                        })()}
                      </div>
                    </div>
                    <div style={{display:"flex",gap:"4px",flexShrink:0}}>
                      {[["list","☰"],["card","⊞"]].map(([m,icon])=>(
                        <button key={m} onClick={()=>setDisplayMode(m)} style={{padding:"3px 10px",
                          background:displayMode===m?"#3a2a10":"none",border:`1px solid ${displayMode===m?"#8a6520":"#2a2010"}`,
                          color:displayMode===m?"#e8c55a":"#c09840",cursor:"pointer",fontSize:"13px"}}>{icon}</button>
                      ))}
                    </div>
                  </div>
                </div>
<div style={displayMode==="card"
                  ?{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"10px"}
                  :{display:"grid",gap:"0"}}>
                  {(actorData?.all||[]).map(s=>(
                    <ShowCard key={s.id} show={s} onEdit={setModal} onDelete={handleDelete} onShowClick={setDetailShow} focusActor={selectedActor}
                      onActorClick={selectActor} onDuplicate={handleDuplicate}
                      cardMode={displayMode==="card"} readonly={true}/>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {view==="calendar"&&(
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px"}}>
              <button onClick={()=>setCalMonth(new Date(yr,mo-1))} style={{background:"none",border:"1px solid #3a2e1e",color:"#c4a84a",cursor:"pointer",padding:"4px 12px",fontSize:"16px"}}>‹</button>
              <h2 style={{margin:0,fontSize:"18px",letterSpacing:"3px",color:"#e8c55a"}}>{yr}年 {mo+1}月</h2>
              <button onClick={()=>setCalMonth(new Date(yr,mo+1))} style={{background:"none",border:"1px solid #3a2e1e",color:"#c4a84a",cursor:"pointer",padding:"4px 12px",fontSize:"16px"}}>›</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"2px",marginBottom:"2px"}}>
              {["日","月","火","水","木","金","土"].map((d,i)=>(
                <div key={d} style={{textAlign:"center",fontSize:"10px",
                  color:i===0?"#e07070":i===6?"#6a9ad8":"#c0a060",padding:"6px 0",fontWeight:"600"}}>{d}</div>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"2px"}}>
              {calDays.map((day,i)=>{
                if(!day) return <div key={`e-${i}`}/>;
                const ds=`${yr}-${String(mo+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
                const ds2=inMonth.filter(s=>s.date===ds);
                const now=new Date(); const todayStr=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`; const isT=ds===todayStr;
                const dow=(firstDay+day-1)%7;
                const isSel=calDay===ds;
                const tapDay=()=>{
                  if (ds2.length===0) { setCalDay(null); setModal({...emptyForm, venueShiki:SHIKI_NAMES[0]||"", genre:GENRES.includes("ミュージカル")?"ミュージカル":(GENRES[0]||""), date:ds}); return; }
                  if (ds2.length===1) { setCalDay(null); const s=ds2[0]; ((s.eventType||"show")==="show")?setDetailShow(s):setModal(s); return; }
                  setCalDay(isSel?null:ds);
                };
                return (
                  <div key={day} onClick={tapDay} role="button" aria-label={`${mo+1}月${day}日${ds2.length?`（${ds2.length}件）`:"（予定なし・追加）"}`}
                    style={{background:isSel?"rgba(201,168,76,0.18)":isT?"rgba(201,168,76,0.1)":"rgba(255,255,255,0.02)",
                    border:isSel||isT?"1px solid #c9a84c":"1px solid #1e1808",minHeight:"60px",padding:"4px",cursor:"pointer",
                    minWidth:0,overflow:"hidden"}}>
                    <span style={{fontSize:"13px",fontWeight:"700",color:isT?"#e8c55a":dow===0?"#e07070":dow===6?"#6a9ad8":"#c8a84a"}}>{day}</span>
                    <div style={{marginTop:"2px",display:"flex",flexDirection:"column",gap:"1px"}}>
                      {ds2.map(s=>{
                        const et=EVENT_TYPES[s.eventType||"show"];
                        return (
                          <div key={s.id} title={`[${et.label}] ${s.title}`}
                            style={{fontSize:"14px",background:et.bg,color:et.color,padding:"0 2px",
                              cursor:"pointer",borderLeft:`2px solid ${et.color}`,
                              textAlign:"center",lineHeight:"1.4",overflow:"hidden"}}>
                            {getShowEmoji(s.title)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            {calDay&&(()=>{
              const items=inMonth.filter(s=>s.date===calDay).sort((a,b)=>(a.time||"").localeCompare(b.time||""));
              if (!items.length) return null;
              const d=new Date(calDay+"T00:00:00");
              return (<div style={{marginTop:"12px"}}>
                <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"6px"}}>
                  <span style={{fontSize:"14px",fontWeight:"700",color:"#e8c55a",letterSpacing:"1px"}}>{d.getMonth()+1}月{d.getDate()}日（{"日月火水木金土"[d.getDay()]}）</span>
                  <button onClick={()=>setModal({...emptyForm, venueShiki:SHIKI_NAMES[0]||"", genre:GENRES.includes("ミュージカル")?"ミュージカル":(GENRES[0]||""), date:calDay})}
                    style={{marginLeft:"auto",background:"none",border:"1px solid #3a2e1e",color:"#c09840",cursor:"pointer",padding:"4px 10px",fontSize:"12px"}}>＋ この日に追加</button>
                </div>
                {items.map(s=>(
                  <ShowCard key={s.id} show={s} onEdit={setModal} onDelete={handleDelete}
                    onShowClick={x=>((x.eventType||"show")==="show")?setDetailShow(x):setModal(x)}
                    onActorClick={selectActor} onDuplicate={handleDuplicate}/>
                ))}
              </div>);
            })()}
            <p style={{fontSize:"11px",color:"#a08858",marginTop:"10px"}}>日付をタップすると、その日の公演を開きます。予定のない日は、その日付で追加できます。</p>
          </div>
        )}

        {view==="stats"&&(()=>{
          const pastOnly=shows.filter(s=>new Date(s.date)<today&&(s.eventType||"show")==="show");
          const titleMap={};
          pastOnly.forEach(s=>{
            if(!titleMap[s.title]) titleMap[s.title]={count:0,ratings:[]};
            titleMap[s.title].count++;
            if(s.rating>0) titleMap[s.title].ratings.push(s.rating);
          });
          const titleStats=Object.entries(titleMap).sort((a,b)=>b[1].count-a[1].count);
          const yearMap={};
          pastOnly.forEach(s=>{
            const y=s.date.slice(0,4);
            if(!yearMap[y]) yearMap[y]=[];
            yearMap[y].push(s);
          });
          const years=Object.keys(yearMap).sort((a,b)=>b-a);
          return (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"4px",marginBottom:"16px"}}>
                {[["title","演目別"],["year","年別"],["pair","役の組合せ"]].map(([k,l])=>(
                  <button key={k} onClick={()=>setStatsTab(k)} style={tabStyle(statsTab===k)}>{l}</button>
                ))}
              </div>
              {statsTab==="title"&&(
                <div style={{display:"grid",gap:"4px"}}>
                  {titleStats.map(([title,stat])=>{
                    const isOpen=openTitle===title;
                    const list=isOpen?pastOnly.filter(s=>s.title===title).sort((a,b)=>b.date.localeCompare(a.date)||(b.time||"").localeCompare(a.time||"")):[];
                    return (
                      <div key={title} style={{minWidth:0}}>
                      <div onClick={()=>setOpenTitle(isOpen?null:title)} role="button" aria-expanded={isOpen}
                        style={{display:"flex",alignItems:"center",gap:"8px",padding:"7px 10px",cursor:"pointer",
                        background:isOpen?"#221808":"#161008",border:`1px solid ${isOpen?"#5a4520":"#2a2010"}`,minWidth:0,
                        borderLeft:`3px solid ${stat.count>=10?"#e8c55a":stat.count>=5?"#c0a045":"#6a5020"}`}}>
                        <span style={{fontSize:"11px",color:"#c09840",flexShrink:0,width:"10px"}}>{isOpen?"▾":"▸"}</span>
                        <span style={{fontSize:"14px",color:"#f0d870",fontWeight:"700",flex:1,
                          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{getShowEmoji(title)} {title}</span>
                        <span style={{fontSize:"16px",color:"#e8c55a",fontWeight:"700",flexShrink:0,minWidth:"3em",textAlign:"right"}}>
                          {stat.count}<span style={{fontSize:"10px",color:"#c09840",marginLeft:"1px"}}>回</span>
                        </span>
                      </div>
                      {isOpen&&(
                        <div style={{border:"1px solid #5a4520",borderTop:"none",background:"#110d05",padding:"2px 0 6px"}}>
                          {list.map((s,i)=><PastRow key={s.id} s={s} num={list.length-i} onClick={setDetailShow}/>)}
                        </div>
                      )}
                      </div>
                    );
                  })}
                </div>
              )}
              {statsTab==="pair"&&<RolePairStats shows={shows} today={today} onShowClick={setDetailShow}/>}
              {statsTab==="year"&&(
                <div style={{display:"grid",gap:"20px"}}>
                  {years.map(year=>{
                    const ys=yearMap[year].sort((a,b)=>new Date(b.date)-new Date(a.date));
                    return (
                      <div key={year}>
                        <div style={{display:"flex",alignItems:"baseline",gap:"10px",marginBottom:"8px",
                          paddingBottom:"6px",borderBottom:"1px solid #2a2010"}}>
                          <span style={{fontSize:"20px",color:"#e8c55a",fontWeight:"700",letterSpacing:"2px"}}>{year}</span>
                          <span style={{fontSize:"12px",color:"#c09840"}}>{ys.length}本</span>
                        </div>
                        <div style={{display:"grid",gap:"0"}}>
                          {ys.map(s=>{
                            const venue=s.venueType==="shiki"?s.venueShiki:s.venueOther;
                            return (
                              <div key={s.id} onClick={()=>setDetailTitle(s.title)} style={{display:"flex",alignItems:"baseline",gap:"8px",
                                padding:"5px 8px",borderBottom:"1px solid #1a1408",minWidth:0,cursor:"pointer"}}>
                                <span style={{fontSize:"14px",color:"#c8a850",flexShrink:0,fontWeight:"700",letterSpacing:"1px"}}>{s.date.slice(5).replace("-","–")}</span>
                                <span style={{fontSize:"14px",color:"#f0dc90",fontWeight:"700",flex:1,
                                  whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{getShowEmoji(s.title)} {s.title}</span>
                                {venue&&<span style={{fontSize:"11px",color:"#b89660",flexShrink:1,minWidth:0,maxWidth:"40%",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{venue}</span>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}

      </main>

      <div id="copy-toast" style={{position:"fixed",bottom:"30px",left:"50%",transform:"translateX(-50%)",
        background:"#2a3a20",color:"#70e870",padding:"8px 20px",borderRadius:"20px",fontSize:"13px",
        opacity:"0",transition:"opacity 0.3s",pointerEvents:"none",zIndex:2000,border:"1px solid #206020"}}>
        コピーしました
      </div>

      {pasteOpen&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",display:"flex",
          alignItems:"center",justifyContent:"center",zIndex:1000,padding:"16px"}}
          onClick={e=>e.target===e.currentTarget&&setPasteOpen(false)}>
          <div style={{background:"linear-gradient(160deg,#1a1408,#221808)",border:"1px solid #5a4520",
            borderRadius:"4px",padding:"20px",width:"100%",maxWidth:"480px",boxShadow:"0 20px 60px rgba(0,0,0,0.8)"}}>
            <h2 style={{margin:"0 0 8px",fontSize:"17px",color:"#e8c55a",letterSpacing:"2px"}}>貼り付けで読み込み</h2>
            <p style={{fontSize:"12px",color:"#c09840",lineHeight:1.7,margin:"0 0 10px"}}>
              コピーした記録の文章を貼り付けます。同じ公演は書いてある項目だけ上書きし、新しい公演は追加します。ほかの記録は消えません。
            </p>
            <textarea value={pasteText} onChange={e=>setPasteText(e.target.value)} placeholder="ここに貼り付け"
              style={{width:"100%",boxSizing:"border-box",height:"160px",background:"#110d05",border:"1px solid #5a4520",
                color:"#e8d8b0",fontSize:"16px",padding:"8px",fontFamily:"monospace",resize:"vertical"}}/>
            <div style={{fontSize:"12px",minHeight:"1.6em",margin:"8px 0 12px",color:pastePlan?.error?"#e07070":"#c8a850"}}>
              {pastePlan&&(pastePlan.error||`更新 ${pastePlan.upd.length}件・追加 ${pastePlan.add.length}件${pastePlan.bad?`（読み込めない ${pastePlan.bad}件は無視）`:""}`)}
              {pastePlan&&!pastePlan.error&&pastePlan.upd.slice(0,3).map(x=>{const s=shows.find(y=>y.id===x.id);return <div key={x.id} style={{color:"#b89660"}}>・{s.date.replace(/-/g,"/")} {s.title}</div>;})}
            </div>
            <div style={{display:"flex",gap:"10px",justifyContent:"flex-end"}}>
              <button onClick={()=>setPasteOpen(false)} style={{padding:"8px 18px",background:"none",
                border:"1px solid #3a2e1e",color:"#c09840",cursor:"pointer",fontSize:"13px"}}>キャンセル</button>
              <button onClick={applyPaste} disabled={!pastePlan||!!pastePlan.error} style={{padding:"8px 22px",
                background:"linear-gradient(135deg,#8a6520,#c9a84c)",border:"none",color:"#1a1008",cursor:"pointer",
                fontSize:"13px",fontWeight:"700",opacity:(!pastePlan||pastePlan.error)?0.4:1}}>読み込む</button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen&&<SettingsScreen shows={shows} displayMode={displayMode} onDisplayMode={setDisplayMode}
        onClose={()=>setSettingsOpen(false)}
        onChanged={()=>{ setSettingsVersion(v=>v+1); setIconVersion(v=>v+1); }}
        onVenueAliasesChanged={()=>{ const r=normalizeVenues(shows); if (r.changed) persist(r.arr); }}
        onBackup={backup} onRestore={e=>{ restore(e); }}
        onPaste={()=>{ setSettingsOpen(false); setPasteOpen(true); }}/>}

      {detailTitle&&<TitleDetail title={detailTitle} shows={shows} today={today} onClose={()=>setDetailTitle(null)} onShowClick={setDetailShow} onIconChange={()=>setIconVersion(v=>v+1)}/>}
      {detailShow&&<ShowDetail show={detailShow} onClose={()=>setDetailShow(null)}
        onDuplicate={s=>{ setDetailShow(null); handleDuplicate(s); }}
        onEdit={s=>{ setDetailShow(null); setModal(shows.find(x=>x.id===s.id)||s); }}/>}

      {modal&&<Modal show={modal==="new"?null:modal} onClose={()=>setModal(null)} onSave={handleSave}
        onDelete={id=>{ if(window.confirm("この予定を削除しますか？")){ persist(shows.filter(s=>s.id!==id)); setModal(null); } }}
        allActors={collectActors(shows)} history={shows}
        roleSets={(()=>{
          const by={};
          shows.forEach(s=>{ const r=Object.values(s.castRoles||{}); if(r.length) (by[(s.title||"").trim()] ||= []).push({id:s.id,date:s.date,roles:r}); });
          return by;
        })()}
        allRoles={(()=>{
          const by={__all:new Set()};
          shows.forEach(s=>Object.values(s.castRoles||{}).forEach(r=>{ (by[s.title] ||= new Set()).add(r); by.__all.add(r); }));
          return Object.fromEntries(Object.entries(by).map(([k,v])=>[k,[...v]]));
        })()}
        allTitles={Object.assign([...new Set(shows.map(s=>s.title).filter(Boolean))].sort(),
          {__venues:[...new Set(shows.filter(s=>s.venueType==="other").map(s=>s.venueOther).filter(Boolean))].sort()}
        )}/>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
