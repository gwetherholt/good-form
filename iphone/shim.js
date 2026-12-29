/* The Android app's own storage and sharing. It answers the same calls the web version makes to Claude,
   so the rest of the app is the same code. Everything stays on this phone, apart from what Together shares. */
{
const N=window.Native,WEB=window.goodformWeb,get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{throw err('unavailable')}};
const err=code=>Object.assign(new Error(code),{code}),clone=o=>JSON.parse(JSON.stringify(o));
const rand=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghijkmnpqrstuvwxyz23456789'[b&31]).join('');
let id=get('gf-id','');if(!id){id='u_'+rand(22);put('gf-id',id)}
const snap=(i,d,cached)=>({id:i,exists:d!==undefined,data:()=>d===undefined?undefined:clone(d),metadata:{fromCache:!!cached,hasPendingWrites:false}});
const list=(o,cached)=>({docs:Object.keys(o).map(i=>snap(i,o[i],cached)),metadata:{fromCache:!!cached,hasPendingWrites:false}});
const plain=o=>o&&typeof o==='object'&&!Array.isArray(o),merge=(a,b)=>{for(const k in b)a[k]=plain(b[k])&&plain(a[k])?merge(a[k],b[k]):b[k];return a};

/* This person's own data: only ever on this phone. */
const own=path=>{const key='gf-db:'+path,all=()=>get(key,{});return{
  doc:i=>({get:async()=>snap(i,all()[i]),set:async d=>{const a=all();a[i]=clone(d);put(key,a)},update:async d=>{const a=all();if(!a[i])throw err('invalid_argument');merge(a[i],clone(d));put(key,a)},delete:async()=>{const a=all();delete a[i];put(key,a)}}),
  onSnapshot:f=>{setTimeout(()=>f(list(all())));return()=>{}}}};

/* Together: one line of text per person, in the group's own Firebase Realtime Database, under a long random code. */
let pair=get('gf-pair',null),raw=get('gf-duo',{}),fresh=false,subs=[],live=null,wait=0;
/* Beta: more groups than one. gf-pair and gf-duo are always the first group, and the app always opens there, so nothing
   here can reach it. cur is the group on screen ('' is the first), home keeps the first while another is on screen. */
let more=[],cur='',home=null;try{more=(get('gf-more',[])||[]).filter(g=>g&&/^[a-z0-9]{4}$/.test(g.id)&&/^[a-z0-9]{32}$/.test(g.c)&&/^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)$/.test(g.u)).map(g=>({id:g.id,u:g.u,c:g.c,name:String(g.name||'').slice(0,24),raw:g.raw&&typeof g.raw==='object'?g.raw:{}}))}catch{more=[]}
const at=(p,x='')=>`${p.u}/pairs/${p.c}/duo${x}.json`;
const call=async(p,x,o)=>{let r;try{r=await fetch(at(p,x),{...o,signal:AbortSignal.timeout(15000)})}catch{throw err('unavailable')}
  if([400,401,403,404].includes(r.status))throw err('invalid_argument');if(!r.ok)throw err('unavailable');return r.json()};
/* Leaving a group takes everything of this person's out of it: their entry, their line, and invites to or from them. */
const wipe=async(p,i,r)=>{await call(p,'/l_'+i,{method:'DELETE'}).catch(()=>{});await Promise.all(Object.keys(r||{}).filter(o=>o!==i).flatMap(o=>['/x_'+o+'_'+i,'/x_'+i+'_'+o]).map(x=>call(p,x,{method:'DELETE'}).catch(()=>{})));await call(p,'/'+i,{method:'DELETE'})};
const keepRaw=()=>{if(cur){const g=more.find(g=>g.id===cur);if(g){g.raw=raw;put('gf-more',more)}}else put('gf-duo',raw)};
const read=v=>{const o={};for(const i of Object.keys(plain(v)?v:{}).slice(0,20))if(/^u_[a-z0-9]{10,40}$/.test(i))try{const d=JSON.parse(v[i]);if(plain(d))o[i]=d}catch{}return o};
const fire=()=>{for(const f of subs)f(list(raw,pair&&!fresh))};
/* Duos: one short line per person under l_<id>, next to their own entry. Older versions skip these keys. */
let lines={},lsubs=[];const LK=/^l_(u_[a-z0-9]{10,40})$/;
const line=(k,v,first)=>{const i=LK.exec(k)?.[1];if(!i)return false;if(v==null){delete lines[i];return true}try{const d=JSON.parse(v);if(plain(d)&&JSON.stringify(lines[i]?.d)!==JSON.stringify(d))lines[i]={d,got:Date.now(),old:!lines[i]&&!!first}}catch{}return true};
const linesOf=v=>{for(const i in lines)if(!plain(v)||!('l_'+i in v))delete lines[i];for(const k in plain(v)?v:{})line(k,v[k],true);for(const f of lsubs)f()};
/* A change to one person's entry arrives with its text, so there's no need to fetch everyone's again. */
const heard=e=>{try{const{path,data}=JSON.parse(e.data),k=/^\/([a-z0-9_]+)$/.exec(path)?.[1];if(k&&line(k,data)){for(const f of lsubs)f();return}
  if(k&&fresh&&/^u_[a-z0-9]{10,40}$/.test(k)&&k!==id){if(data===null)delete raw[k];else Object.assign(raw,read({[k]:data}));keepRaw();fire();return}}catch{}soon()};
const pull=async()=>{const p=pair;if(!p)return;try{const all=await call(p,''),v=read(all);if(p!==pair)return;linesOf(all);raw=v;fresh=true;keepRaw();fire()}catch{}};
const soon=()=>{clearTimeout(wait);wait=setTimeout(pull,250)};
const listen=()=>{live?.close();live=null;if(!pair||document.hidden)return;pull();try{live=new EventSource(at(pair));live.addEventListener('put',heard);live.addEventListener('patch',soon)}catch{}};
document.addEventListener('visibilitychange',listen);addEventListener('online',listen);setInterval(()=>{if(!document.hidden&&live?.readyState!==1)pull()},30000);
const duo={
  doc:i=>({get:async()=>snap(i,raw[i]),
    set:async d=>{if(!pair)throw err('invalid_argument');const p=pair,b={...clone(d),name:api.name()};await call(p,'/'+i,{method:'PUT',body:JSON.stringify(JSON.stringify(b))});if(p===pair){raw[i]=b;keepRaw();fire()}},
    update:async()=>{throw err('invalid_argument')},
    delete:async()=>{if(pair){await wipe(pair,i,raw)}delete raw[i];keepRaw();fire()}}),
  onSnapshot:f=>{subs.push(f);setTimeout(()=>{fire();listen()});return()=>{subs=subs.filter(x=>x!==f)}}};
const connect=async p=>{const v=read(await call(p,''));if(Object.keys(v).filter(i=>i!==id).length>7)throw err("full");pair=p;put('gf-pair',p);raw=v;fresh=true;keepRaw();fire();listen()};
const address=t=>{const m=/^(?:https:\/\/)?([a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:firebaseio\.com|firebasedatabase\.app))\/?$/i.exec(String(t).trim());return m&&'https://'+m[1].toLowerCase()};
const parse=t=>{let u,c;try{[u,c]=atob(/GF1\.([A-Za-z0-9+/=]+)/.exec(t)[1]).split('|')}catch{throw err('code')}if(address(u)!==u||!/^[a-z0-9]{32}$/.test(c))throw err('code');return{u,c}};
/* Reads a Mapbox vector tile (protobuf) and keeps what the map draws, as whole numbers on a 560 by 560 board. */
function tile(b){let p=0;const txt=new TextDecoder(),num=()=>{let r=0,s=1,c;do{if(p>=b.length)throw Error('map');c=b[p++];r+=(c&127)*s;s*=128}while(c&128);return r};
  const each=(end,f)=>{while(p<end){const k=num(),w=k&7,n=k>>>3;if(w===2){const l=num(),e=p+l;if(e>b.length)throw Error('map');f(n,e,l);p=e}else if(w===0)f(n,p,0,num());else if(w===5)p+=4;else if(w===1)p+=8;else throw Error('map')}};
  const out={name:'Your area',water:[],park:[],creek:[],road:[],label:[]},ROAD={motorway:3,trunk:3,primary:2,secondary:1,tertiary:1},names=[];let left=9000;
  each(b.length,(n,e)=>{if(n!==3)return;const keys=[],vals=[],feats=[];let name='',ext=4096;
    each(e,(n,e,l,v)=>{if(n===1)name=txt.decode(b.subarray(p,e));else if(n===2)feats.push([p,e]);else if(n===3)keys.push(txt.decode(b.subarray(p,e)));else if(n===4){let x=null;each(e,(n,e,l,v)=>{x=n===1?txt.decode(b.subarray(p,e)):v===undefined?x:v});vals.push(x)}else if(n===5)ext=v||4096});
    if(!['water','waterway','park','landcover','transportation','place'].includes(name))return;
    for(const[a,z]of feats){p=a;let type=0,g=null;const tag={};each(z,(n,e,l,v)=>{if(n===3)type=v;else if(n===4)g=[p,e];else if(n===2)while(p<e){const k=keys[num()];tag[k]=vals[num()]}});if(!g)continue;
      const c=tag.class,rd=name==='transportation'&&type===2&&Object.hasOwn(ROAD,c)?ROAD[c]:0,keep=name==='place'?type===1:name==='transportation'?rd:name==='waterway'?type===2&&/^(river|canal)$/.test(c):name==='landcover'?type===3&&c==='wood':type===3;if(!keep)continue;
      const parts=[];let x=0,y=0,l=null;p=g[0];while(p<g[1]){const cmd=num(),k=cmd&7,n=cmd>>>3;if(k===7){if(l)l.push(l[0],l[1]);continue}if(k!==1&&k!==2)throw Error('map');for(let i=0;i<n&&p<g[1];i++){const u=num(),v=num();x+=u%2?-(u+1)/2:u/2;y+=v%2?-(v+1)/2:v/2;if(k===1)parts.push(l=[]);const X=Math.round(x*560/ext),Y=Math.round(y*560/ext);l.push(X,Y)}}
      if(name==='place'){if(/^(city|town|village|suburb|neighbourhood|hamlet)$/.test(c)&&parts[0]&&(tag['name:en']||tag.name))names.push([String(tag['name:en']||tag.name).slice(0,28),parts[0][0],parts[0][1],['city','town','suburb','village','hamlet','neighbourhood'].indexOf(c)*100+(+tag.rank||50)]);continue}
      for(const q of parts){/* Drop points too close together to see, and shapes too small to matter. */const s=[q[0],q[1]];let x0=q[0],x1=x0,y0=q[1],y1=y0;for(let i=2;i<q.length;i+=2){x0=Math.min(x0,q[i]);x1=Math.max(x1,q[i]);y0=Math.min(y0,q[i+1]);y1=Math.max(y1,q[i+1]);const m=s.length;if(i===q.length-2||Math.hypot(q[i]-s[m-2],q[i+1]-s[m-1])>=(type===3?3:4))s.push(q[i],q[i+1])}
        if(s.length<4||x1<0||y1<0||x0>560||y0>560||(type===3&&(s.length<6||(x1-x0)*(y1-y0)<60)))continue;if((left-=s.length)<0)return;
        if(rd)out.road.push([rd,s]);else out[name==='water'?'water':name==='waterway'?'creek':'park'].push(s)}}});
  names.sort((a,b)=>a[3]-b[3]);for(const[n,x,y]of names)if(out.label.length<8&&x>50&&x<510&&y>24&&y<545&&!out.label.some(l=>Math.abs(l[1]-x)<120&&Math.abs(l[2]-y)<34))out.label.push([n,x,y]);if(names[0])out.name=names[0][0];return out}

const api=window.goodformApp={
  rules:`{
  "rules": {
    "pairs": {
      "$code": {
        ".read": "$code.length >= 32",
        "duo": {
          "$who": {
            ".write": "$code.length >= 32",
            ".validate": "newData.isString() && newData.val().length < 200000"
          }
        }
      }
    }
  }
}`,
  name:()=>get('gf-name',''),setName:n=>put('gf-name',String(n).trim().slice(0,24)),
  paired:()=>!!pair,code:()=>pair?'GF1.'+btoa(pair.u+'|'+pair.c):'',
  create:async t=>{const u=address(t);if(!u)throw err('address');await connect({u,c:rand(32)})},
  join:async t=>connect(parse(t)),
  leave:()=>{live?.close();live=null;pair=null;raw={};lines={};fresh=false;localStorage.removeItem('gf-pair');localStorage.removeItem('gf-duo');fire()},
  /* An invite also leaves a short note that only the other person's phone looks for: who asked, what for and when.
     The keys start with x so that older versions, which read the first 20 keys, never have to go past them. */
  knock:(to,k,n)=>pair?call(pair,'/x_'+to+'_'+id,{method:'PUT',body:JSON.stringify(JSON.stringify({k,n:String(n).slice(0,40),f:api.name(),t:Date.now()}))}).catch(()=>{}):null,
  watch:N?.watch?on=>{const f=cur?home.p:pair,l=on&&f?[f,...(get('gf-beta',false)===true?more:[])]:[];N.watch(JSON.stringify(l.map(p=>at(p)+'?orderBy=%22%24key%22&startAt=%22x_'+id+'_%22&endAt=%22x_'+id+'_~%22')))}:null,
  live:{get:()=>lines,on:f=>{lsubs.push(f)},set:async d=>{if(!pair)throw err('invalid_argument');const v=JSON.stringify(d);await call(pair,'/l_'+id,{method:'PUT',body:JSON.stringify(v)});line('l_'+id,v)}},
  beta:{on:()=>get('gf-beta',false)===true,turn:v=>put('gf-beta',!!v),cur:()=>cur,
    list:()=>pair?[{id:'',name:'First group',n:Object.keys(cur?home.raw:raw).length},...more.map(g=>({id:g.id,name:g.name,n:Object.keys(g.id===cur?raw:g.raw).length}))]:[],
    go:i=>{if(i===cur||i&&!more.some(g=>g.id===i))return;live?.close();live=null;keepRaw();if(!cur)home={p:pair,raw};cur=i;const g=more.find(g=>g.id===i);pair=g||home.p;raw=g?g.raw:home.raw;fresh=false;lines={};fire();listen()},
    /* A new group lives in the same database as the first, under a code of its own. */
    start:async name=>api.beta.add({u:(cur?home.p:pair).u,c:rand(32)},name),
    join:async(t,name)=>api.beta.add(parse(t),name),
    add:async(p,name)=>{const f=cur?home.p:pair;if(!f)throw err('invalid_argument');if([f,...more].some(g=>g.c===p.c))throw err('same');if(more.length>4)throw err('many');const v=read(await call(p,''));if(Object.keys(v).filter(i=>i!==id).length>7)throw err('full');
      const g={id:rand(4),u:p.u,c:p.c,name:String(name||'').trim().slice(0,24)||'Group '+(more.length+2),raw:v};more.push(g);put('gf-more',more);api.beta.go(g.id);return g.id},
    drop:async i=>{const g=more.find(g=>g.id===i);if(!g)return;await wipe(g,id,i===cur?raw:g.raw);if(cur===i)api.beta.go('');more=more.filter(x=>x!==g);put('gf-more',more)},
    own:i=>{const o=i===cur?raw:i?more.find(g=>g.id===i)?.raw:home?.raw;return o?.[id]&&clone(o[id])},
    /* This person's own entry in a group that isn't on screen. */
    put:async(i,d)=>{const g=i?more.find(g=>g.id===i):null,p=g||home?.p;if(!p||i===cur)return;const b={...clone(d),name:api.name()};await call(p,'/'+id,{method:'PUT',body:JSON.stringify(JSON.stringify(b))});
      if(i===cur)raw[id]=b;else if(g)g.raw[id]=b;else home.raw[id]=b;if(g)put('gf-more',more);else put('gf-duo',i===cur?raw:home.raw)}},
  share:t=>N?N.share(t):WEB?WEB.share(t):navigator.clipboard?.writeText(t),copy:t=>N?N.copy(t):navigator.clipboard?.writeText(t),
  plan:N?.plan?p=>N.plan(p):null,say:N?.say?t=>N.say(String(t)):WEB?.say||null,web:!!WEB,mayNotify:()=>!!N?.mayNotify(),settings:()=>N?.settings(),
  allow:()=>new Promise(ok=>{if(N.mayNotify())return ok(true);api.allowed=v=>{api.allowed=null;ok(!!v)};N.askNotify()}),
  /* A hike under way: the start time is kept here, and the phone counts the steps. Nothing about it is shared. */
  /* The map of someone's own area. The phone hands over only the number of the map square it's in, never a position.
     The square's roads, water, parks and town names come from OpenFreeMap once, and stay on this phone. */
  map:N?.askPlace||WEB?.askPlace?{get:()=>get('gf-map',null),drop:()=>localStorage.removeItem('gf-map'),
    find:async()=>{const at=await new Promise((ok,no)=>{api.placed=(x,y)=>{api.placed=null;typeof x==='number'?ok([x,y]):no(Error(x==='no'?'no':'off'))};(N?.askPlace?N:WEB).askPlace()});
      const O='https://tiles.openfreemap.org/',t=await(await fetch(O+'planet',{signal:AbortSignal.timeout(15000)})).json(),u=String(t.tiles?.[0]||'');if(!u.startsWith(O))throw Error('map');
      const r=await fetch(u.replace('{z}',11).replace('{x}',at[0]).replace('{y}',at[1]),{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('map');let b=new Uint8Array(await r.arrayBuffer());
      if(b[0]===31&&b[1]===139)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      const m=tile(b);if(m.road.reduce((n,l)=>n+l[1].length,0)<60)throw Error('bare');put('gf-map',{id:'n'+Math.random().toString(36).slice(2,9),...m})}}:null,
  /* The home screen widget. It gets the first group only, the one the app opens in. */
  widget:N?.den?{url:()=>pair&&!cur?at(pair):'',push:j=>N.den(j),scene:(n,u)=>N.denScene(n,u),reel:(n,of,u)=>N.denReel(n,of,u),placed:()=>N.denPlaced(),can:()=>N.denCan(),pin:()=>N.denPin()}:null,
  video:N?.video?(id,t)=>N.video(id,t):null,
  hike:N?.hike?{get:()=>{const h=get('gf-hike',null);if(!h||!(h.t>0))return null;let steps=h.steps||0;if(h.count)try{const s=JSON.parse(N.hike());if(s.on&&s.steps>steps){steps=s.steps;put('gf-hike',{...h,steps})}}catch{}return{t:h.t,count:!!h.count,steps}},
    start:async()=>{if(api.hike.get())return;let count=N.canCount();if(count&&!N.mayCount())count=await new Promise(ok=>{api.counted=v=>{api.counted=null;ok(!!v)};N.askCount()});put('gf-hike',{t:Date.now(),count,steps:0});if(count)N.hikeStart()},
    end:()=>{const h=api.hike.get();localStorage.removeItem('gf-hike');N.hikeEnd();return h},able:()=>N.canCount(),settings:()=>N.appSettings()}:null,
  back:()=>{if(!document.querySelector('#won')?.hidden){document.querySelector('#won [data-shut]')?.click();return true}const h=location.hash;if(!h||h==='#home')return false;const b=document.querySelector('#app a.back,#app [data-w=quit]');if(b)b.click();else location.hash='home';return true}};
if(N)Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{N.keepOn(true);return{release:async()=>N.keepOn(false)}}}});
window.claude={use:async n=>n==='db'?{collection:p=>p==='duo'?duo:own(p)}:n==='user'?{id:async()=>id,isOwner:async()=>true,profiles:async ids=>Object.fromEntries(ids.map(i=>[i,{name:i===id?api.name():raw[i]?.name||''}]))}:null};
}
