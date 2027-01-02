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
const wipe=async(p,i,r)=>{if(i===id)told='';for(const x of['/l_','/y_'])await call(p,x+i,{method:'DELETE'}).catch(()=>{});await Promise.all(Object.keys(r||{}).filter(o=>o!==i).flatMap(o=>['/x_'+o+'_'+i,'/x_'+i+'_'+o]).map(x=>call(p,x,{method:'DELETE'}).catch(()=>{})));await call(p,'/'+i,{method:'DELETE'})};
const keepRaw=()=>{if(cur){const g=more.find(g=>g.id===cur);if(g){g.raw=raw;put('gf-more',more)}}else put('gf-duo',raw)};
const WHO=/^u_[a-z0-9]{10,40}$/,read=v=>{const o={};for(const i of Object.keys(plain(v)?v:{}).filter(i=>WHO.test(i)).slice(0,20))try{const d=JSON.parse(v[i]);if(plain(d))o[i]=d}catch{}return o};
const fire=()=>{for(const f of subs)f(list(raw,pair&&!fresh))};
/* Duos: one short line per person under l_<id>, next to their own entry. Older versions skip these keys. */
let lines={},lsubs=[];const LK=/^l_(u_[a-z0-9]{10,40})$/;
const line=(k,v,first)=>{const i=LK.exec(k)?.[1];if(!i)return false;if(v==null){delete lines[i];return true}try{const d=JSON.parse(v);if(plain(d)&&JSON.stringify(lines[i]?.d)!==JSON.stringify(d))lines[i]={d,got:Date.now(),old:!lines[i]&&!!first}}catch{}return true};
const linesOf=v=>{for(const i in lines)if(!plain(v)||!('l_'+i in v))delete lines[i];for(const k in plain(v)?v:{})line(k,v[k],true);for(const f of lsubs)f()};
/* A change to one person's entry arrives with its text, so there's no need to fetch everyone's again. */
const heard=e=>{try{const{path,data}=JSON.parse(e.data),k=/^\/([a-z0-9_]+)$/.exec(path)?.[1];if(k&&line(k,data)){for(const f of lsubs)f();return}
  if(k&&fresh&&/^u_[a-z0-9]{10,40}$/.test(k)&&k!==id&&!out.some(x=>x.i===k)){if(data===null)delete raw[k];else Object.assign(raw,read({[k]:data}));keepRaw();fire();return}}catch{}soon()};
/* Taking someone out of a group. They know its code, so the group moves to a new one. The old place keeps one note under z_m:
   who is out, who did it, and the new code for each person who stays, locked so that only that person's phone can open it.
   Each phone makes a pair of keys for this. The open half goes next to its entry under y_<id>, and the first one seen counts.
   A phone that finds the note follows it, or forgets the group if it's the one that's out.
   While someone who stays has a version too old for a key, the group keeps its code. z_o lists who is out, and any newer
   phone takes them out again if they come back. Once everyone who stays has a key, the first phone to see that moves the
   group. y and z come after u, so older versions never have to go past them. */
const SUB=window.crypto?.subtle,EC={name:'ECDH',namedCurve:'P-256'},to64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),bytes=t=>Uint8Array.from(t,c=>c.charCodeAt(0));
let pins=get('gf-pins',{}),key=null,told='';
const myKey=()=>key??=(async()=>{let k=get('gf-key',null);if(!k?.p||!k.s){const g=await SUB.generateKey(EC,true,['deriveKey']);k={p:to64(await SUB.exportKey('raw',g.publicKey)),s:await SUB.exportKey('jwk',g.privateKey)};put('gf-key',k)}return{p:k.p,s:await SUB.importKey('jwk',k.s,EC,false,['deriveKey'])}})().catch(()=>{key=null;return null});
const between=async pub=>SUB.deriveKey({name:'ECDH',public:await SUB.importKey('raw',un64(pub),EC,false,[])},(await myKey()).s,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const learn=all=>{let c=false;for(const k in plain(all)?all:{}){const i=k.slice(2);if(k[0]==='y'&&WHO.test(i)&&i!==id&&!pins[i]){const t=/^"([A-Za-z0-9+/=]{80,100})"$/.exec(all[k])?.[1];if(t){pins[i]=t;c=true}}}if(c)put('gf-pins',pins)};
const showKey=async(p,all)=>{const k=await myKey();if(k&&all?.['y_'+id]!==JSON.stringify(k.p)&&told!==p.c){told=p.c;call(p,'/y_'+id,{method:'PUT',body:JSON.stringify(JSON.stringify(k.p))}).catch(()=>{told=''})}};
const noteOf=t=>{try{const z=JSON.parse(t);return plain(z)&&Array.isArray(z.o)&&WHO.test(z.by)?z:null}catch{return null}};
const outs=all=>{try{const l=JSON.parse(all?.z_o);return Array.isArray(l)?l.filter(x=>plain(x)&&WHO.test(x.i)).map(x=>({i:x.i,n:String(x.n||'').slice(0,24)})).slice(0,20):[]}catch{return[]}};let out=[];
const follow=async(p,t,l=[])=>{if(l.some(x=>x.i===id))return{k:'out'};const z=noteOf(t);if(!z)return null;if(z.o.includes(id))return{k:'out'};const e=z.k?.[id],pub=z.by===id?(await myKey())?.p:pins[z.by];
  if(e&&pub)try{const c=String.fromCharCode(...new Uint8Array(await SUB.decrypt({name:'AES-GCM',iv:un64(e[0]),additionalData:bytes(p.c)},await between(pub),un64(e[1]))));if(/^[a-z0-9]{32}$/.test(c))return{k:'go',c,o:z.o}}catch{}return{k:'ask'}};
/* Point a group at its new code. p is the pair it had. */
const repoint=(p,c)=>{p.gone=true;const g=more.find(x=>x===p);if(g){const n={...g,c};delete n.gone;more=more.map(x=>x===p?n:x);put('gf-more',more);return n}const n={u:p.u,c};put('gf-pair',n);return n};
const settle=(p,c,o,v)=>{const mine=raw[id];live?.close();live=null;pair=repoint(p,c);raw=v;if(mine)raw[id]=mine;for(const i of o)delete raw[i];lines={};out=[];fresh=true;keepRaw();fire();listen();return mine};
const move=async(p,f,was)=>{
  if(f.k==='go'){const np={u:p.u,c:f.c},v=read(await call(np,''));if(p!==pair)return;const n=f.o.map(i=>was[i]?.name).filter(Boolean),own_=settle(p,f.c,f.o,v);if(own_)call(np,'/'+id,{method:'PUT',body:JSON.stringify(JSON.stringify(own_))}).catch(()=>{});
    wipe(p,id,{}).catch(()=>{});for(const i of f.o)if(WHO.test(i))call(p,'/'+i,{method:'DELETE'}).catch(()=>{});return api.moved?.({k:'go',o:f.o,n})}
  p.gone=true;wipe(p,id,raw).catch(()=>{});
  if(cur){const i=cur;api.beta.go('');more=more.filter(g=>g.id!==i);put('gf-more',more);return api.moved?.(f)}
  api.leave();const g=more.shift();if(g){put('gf-more',more);pair={u:g.u,c:g.c};raw=g.raw;put('gf-pair',pair);keepRaw();fire();listen()}else put('gf-why',f.k);api.moved?.(f)};
/* The move itself. gone_ are the people who are out. */
let sealing=false;const reseat=async(p,l)=>{if(sealing)throw err('moved');sealing=true;try{await reseat_(p,l)}finally{sealing=false;setTimeout(pull)}};
const reseat_=async(p,gone_)=>{const all=await call(p,'');if(p!==pair||noteOf(all?.z_m))throw err('moved');learn(all);
  const v=read(all),c=rand(32),np={u:p.u,c},k={},stay=Object.keys(v).filter(i=>!gone_.includes(i)),me_=await myKey(),w=(q,x,t)=>call(q,x,{method:'PUT',body:JSON.stringify(t)});for(const i of gone_)delete v[i];
  for(const i of new Set([...stay,id])){const iv=crypto.getRandomValues(new Uint8Array(12));k[i]=[to64(iv),to64(await SUB.encrypt({name:'AES-GCM',iv,additionalData:bytes(p.c)},await between(i===id?me_.p:pins[i]),bytes(c)))]}
  /* Everyone who stays is in the new place before the old one points to it. */
  await Promise.all(stay.flatMap(i=>[w(np,'/'+i,all[i]),...(pins[i]?[w(np,'/y_'+i,JSON.stringify(pins[i]))]:[])]));
  if(p!==pair||noteOf((await call(p,''))?.z_m))throw err('moved');await w(p,'/z_m',JSON.stringify({o:gone_,by:id,t:Date.now(),k}));
  /* Two phones can do this at the same moment. The last note stands, and whoever wrote the other one follows it. */
  await new Promise(r=>setTimeout(r,700));const z=await call(p,'').catch(()=>null);if(z&&noteOf(z.z_m)?.by!==id)throw err('moved');
  await Promise.all(Object.keys({...all,...z}).filter(x=>x!=='z_m').map(x=>call(p,'/'+x,{method:'DELETE'}).catch(()=>call(p,'/'+x,{method:'DELETE'}).catch(()=>{}))));
  if(p===pair){settle(p,c,gone_,v);api.moved?.({k:'self',o:gone_})}};
const pull=async()=>{const p=pair,names={...raw};if(!p||sealing)return;try{let all=await call(p,'');if(p!==pair||sealing)return;
  /* A new note may still be replaced by a second one, so give it a moment. */
  if(noteOf(all?.z_m)&&Date.now()-noteOf(all.z_m).t<9e4){await new Promise(r=>setTimeout(r,1600));if(p!==pair||sealing)return;all=await call(p,'')}
  learn(all);const l=outs(all),f=await follow(p,all?.z_m,l);if(p!==pair)return;if(f)return await move(p,f,names);showKey(p,all);const v=read(all);out=l;
  for(const x of l)if(v[x.i]){delete v[x.i];wipe(p,x.i,{}).catch(()=>{})}
  if(l.length&&all['y_'+id]&&Object.keys(v).every(i=>i===id||pins[i])&&!sealing){raw=v;fresh=true;keepRaw();await reseat(p,l.map(x=>x.i)).catch(()=>{});return}
  linesOf(all);raw=v;fresh=true;keepRaw();fire()}catch{}};
const soon=()=>{clearTimeout(wait);wait=setTimeout(pull,250)};
const listen=()=>{live?.close();live=null;if(!pair||document.hidden)return;pull();try{live=new EventSource(at(pair));live.addEventListener('put',heard);live.addEventListener('patch',soon)}catch{}};
document.addEventListener('visibilitychange',listen);addEventListener('online',listen);setInterval(()=>{if(!document.hidden&&live?.readyState!==1)pull()},30000);
const duo={
  doc:i=>({get:async()=>snap(i,raw[i]),
    set:async d=>{if(!pair)throw err('invalid_argument');const p=pair,b={...clone(d),name:api.name()};await call(p,'/'+i,{method:'PUT',body:JSON.stringify(JSON.stringify(b))});if(p.gone){call(p,'/'+i,{method:'DELETE'}).catch(()=>{});throw err('unavailable')}if(p===pair){raw[i]=b;keepRaw();fire()}},
    update:async()=>{throw err('invalid_argument')},
    delete:async()=>{if(pair){await wipe(pair,i,raw)}delete raw[i];keepRaw();fire()}}),
  onSnapshot:f=>{subs.push(f);setTimeout(()=>{fire();listen()});return()=>{subs=subs.filter(x=>x!==f)}}};
const connect=async p=>{const all=await call(p,''),v=read(all);if(noteOf(all?.z_m))throw err('old');if(outs(all).some(x=>x.i===id))throw err('out');learn(all);if(Object.keys(v).filter(i=>i!==id).length>7)throw err("full");localStorage.removeItem('gf-why');pair=p;put('gf-pair',p);raw=v;fresh=true;keepRaw();fire();listen()};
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
  leave:()=>{live?.close();live=null;pair=null;raw={};lines={};out=[];fresh=false;localStorage.removeItem('gf-pair');localStorage.removeItem('gf-duo');fire()},
  why:()=>get('gf-why',''),
  /* Takes someone out. The answer says whether the group has its new code already. */
  remove:async o=>{const p=pair;if(!p||o===id)throw err('invalid_argument');const all=await call(p,'');if(p!==pair)throw err('moved');if(noteOf(all?.z_m))throw err('moved');learn(all);
    const l=[...outs(all).filter(x=>x.i!==o),{i:o,n:raw[o]?.name||''}];if(Object.keys(read(all)).every(i=>i===id||pins[i]||l.some(x=>x.i===i))&&await myKey()){await reseat(p,l.map(x=>x.i));return true}
    await call(p,'/z_o',{method:'PUT',body:JSON.stringify(JSON.stringify(l))});await wipe(p,o,raw);if(p===pair){out=l;delete raw[o];delete lines[o];keepRaw();fire()}return false},
  out:()=>out,letIn:async o=>{const p=pair,l=outs(await call(p,'')).filter(x=>x.i!==o);await call(p,'/z_o',l.length?{method:'PUT',body:JSON.stringify(JSON.stringify(l))}:{method:'DELETE'});if(p===pair)out=l},
  /* An invite also leaves a short note that only the other person's phone looks for: who asked, what for and when.
     The keys start with x so that older versions, which read the first 20 keys, never have to go past them. */
  knock:(to,k,n)=>pair?call(pair,'/x_'+to+'_'+id,{method:'PUT',body:JSON.stringify(JSON.stringify({k,n:String(n).slice(0,40),f:api.name(),t:Date.now()}))}).catch(()=>{}):null,
  watch:N?.watch?on=>{const f=cur?home.p:pair,l=on&&f?[f,...(get('gf-beta',false)===true?more:[])]:[];N.watch(JSON.stringify(l.map(p=>at(p)+'?orderBy=%22%24key%22&startAt=%22x_'+id+'_%22&endAt=%22x_'+id+'_~%22')))}:null,
  live:{get:()=>lines,on:f=>{lsubs.push(f)},set:async d=>{if(!pair)throw err('invalid_argument');const v=JSON.stringify(d);await call(pair,'/l_'+id,{method:'PUT',body:JSON.stringify(v)});line('l_'+id,v)}},
  beta:{on:()=>get('gf-beta',false)===true,turn:v=>put('gf-beta',!!v),cur:()=>cur,
    list:()=>pair?[{id:'',name:'First group',n:Object.keys(cur?home.raw:raw).length},...more.map(g=>({id:g.id,name:g.name,n:Object.keys(g.id===cur?raw:g.raw).length}))]:[],
    go:i=>{if(i===cur||i&&!more.some(g=>g.id===i))return;live?.close();live=null;keepRaw();if(!cur)home={p:pair,raw};cur=i;const g=more.find(g=>g.id===i);pair=g||home.p;raw=g?g.raw:home.raw;fresh=false;lines={};out=[];fire();listen()},
    /* A new group lives in the same database as the first, under a code of its own. */
    start:async name=>api.beta.add({u:(cur?home.p:pair).u,c:rand(32)},name),
    join:async(t,name)=>api.beta.add(parse(t),name),
    add:async(p,name)=>{const f=cur?home.p:pair;if(!f)throw err('invalid_argument');if([f,...more].some(g=>g.c===p.c))throw err('same');if(more.length>4)throw err('many');const all=await call(p,''),v=read(all);if(noteOf(all?.z_m))throw err('old');if(outs(all).some(x=>x.i===id))throw err('out');learn(all);if(Object.keys(v).filter(i=>i!==id).length>7)throw err('full');
      const g={id:rand(4),u:p.u,c:p.c,name:String(name||'').trim().slice(0,24)||'Group '+(more.length+2),raw:v};more.push(g);put('gf-more',more);api.beta.go(g.id);return g.id},
    drop:async i=>{const g=more.find(g=>g.id===i);if(!g)return;await wipe(g,id,i===cur?raw:g.raw);if(cur===i)api.beta.go('');more=more.filter(x=>x!==g);put('gf-more',more)},
    own:i=>{const o=i===cur?raw:i?more.find(g=>g.id===i)?.raw:home?.raw;return o?.[id]&&clone(o[id])},
    /* This person's own entry in a group that isn't on screen. */
    put:async(i,d)=>{let g=i?more.find(g=>g.id===i):null,p=g||home?.p;if(!p||i===cur)return;
      const f=await follow(p,await call(p,'/z_m'),outs({z_o:await call(p,'/z_o')}));if(f){if(f.k!=='go'||i===cur)return;const n=repoint(p,f.c);if(g)g=n;else home.p=n;p=n;api.moved?.({k:'quiet'})}const b={...clone(d),name:api.name()};await call(p,'/'+id,{method:'PUT',body:JSON.stringify(JSON.stringify(b))});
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
  /* New versions of the app, which the phone fetches and installs. */
  updates:N?.update?{get:()=>JSON.parse(N.update()),now:()=>N.updateNow(),page:()=>N.updatePage()}:null,
  video:N?.video?(id,t)=>N.video(id,t):null,
  /* Hikes. The phone counts the steps, leaves out stops and drives, and ends a hike that's over. An iPhone only keeps time. */
  hike:N?.hike||WEB?{get:()=>{const h=get('gf-hike',null);if(!h||!(h.t>0))return null;const o={t:h.t,count:!!h.count,steps:h.steps||0,seen:typeof h.seen==='string'?h.seen:''};if(h.count)try{const s=JSON.parse(N.hike());if(h.more>Date.now()-5e3)delete s.ended;if(s.on||s.ended){o.steps=s.steps;for(const k of['ms','stop','ended','cut'])if(s[k])o[k]=s[k];if(s.ms===0)o.ms=0}if(o.steps!==h.steps)put('gf-hike',{...h,steps:o.steps})}catch{}return o},
    start:async()=>{const was=api.hike.get();if(was&&!was.ended)return;let count=!!N&&N.canCount();if(count&&!N.mayCount())count=await new Promise(ok=>{api.counted=v=>{api.counted=null;ok(!!v)};N.askCount()});put('gf-hike',{t:Date.now(),count,steps:0});if(count)N.hikeStart()},
    seen:i=>{const h=get('gf-hike',null);if(h)put('gf-hike',{...h,seen:i})},more:()=>{const h=get('gf-hike',null);if(h){delete h.seen;put('gf-hike',{...h,more:Date.now()})}N?.hikeMore?.()},
    end:()=>{const h=api.hike.get();localStorage.removeItem('gf-hike');N?.hikeEnd();return h},able:()=>!!N&&N.canCount(),settings:()=>N?.appSettings()}:null,
  back:()=>{if(!document.querySelector('#won')?.hidden){document.querySelector('#won [data-shut]')?.click();return true}const h=location.hash;if(!h||h==='#home')return false;const b=document.querySelector('#app a.back,#app [data-w=quit]');if(b)b.click();else location.hash='home';return true}};
if(N)Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{N.keepOn(true);return{release:async()=>N.keepOn(false)}}}});
window.claude={use:async n=>n==='db'?{collection:p=>p==='duo'?duo:own(p)}:n==='user'?{id:async()=>id,isOwner:async()=>true,profiles:async ids=>Object.fromEntries(ids.map(i=>[i,{name:i===id?api.name():raw[i]?.name||''}]))}:null};
}
