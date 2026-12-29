/* Pure rules: no page access here, so they can be tested alone. */
const TRACKS=['strength','cardio','focus'],NAME={strength:'Strength',cardio:'Cardio',focus:'Focus'};
const WEEK=7,CAP=WEEK*4,GROW=[1,1.25,1.5,1.75];
const p2=n=>String(n).padStart(2,'0');
/* A day runs from 4 AM to 4 AM, so a late workout still counts for that day. */
const dayOf=t=>{const d=new Date(t);if(d.getHours()<4)d.setDate(d.getDate()-1);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const dayStart=(day,n=0)=>{const[y,m,d]=day.split('-').map(Number);return new Date(y,m-1,d+n,4).getTime()};
/* A level is a full week: 7 good days. Level 4 holds up to 7 more, so one slip doesn't drop it. */
const levelOf=P=>{const level=Math.min(4,1+Math.floor(P/WEEK)),days=P-WEEK*(level-1);return{level,days,frac:days/WEEK,left:WEEK-days}};
const items=(log,k)=>Object.entries(log).filter(([,e])=>e&&e.k===k&&!e.gone).map(([id,e])=>({id,...e}));
const share=e=>e.need?e.sets.reduce((a,b)=>a+b,0)/e.need:0;
/* All three kinds are scored together, one day at a time, because they share the week's rest days.
   A day you train: +1. A day you skip uses up one of the week's RESTS rest days, which keeps your place, and the one right after
   a workout counts too: +1. With none left: -1.
   New ones come every Monday. If there aren't enough for one day, the kinds with the most progress get them first.
   A kind that hasn't been started, or has nothing left to lose, never uses one. Paused days don't count at all.
   These rules start on the day kept in the log as r0. Before it, the day after a workout counted, a second day off was free and
   each one after that cost one, unless all three body checks were ticked. Levels from back then stay as they were. */
const RESTS=5;
function score(log,now){
  const td=dayOf(now),calm={},st={},from=items(log,'r')[0]?.day||'9999',ps=items(log,'p');
  const off=d=>{const a=dayStart(d),z=dayStart(d,1);return ps.reduce((n,p)=>n+Math.max(0,Math.min(p.to??now,z)-Math.max(p.from,a)),0)>=432e5};
  for(const b of items(log,'b'))calm[b.day]=b.s.every(Boolean);
  for(const t of TRACKS){const ws=items(log,'w').filter(e=>e.track===t&&e.done).sort((a,b)=>a.t-b.t),got={},o=st[t]={P:0,gap:null,slips:[],gain:{},last:ws.length?ws.at(-1).t:null,got,slid:false,skip:''};
    for(const e of ws){const d=dayOf(e.t);o.gain[e.id]=0;if(!got[d]&&share(e)>=.5){got[d]=e.id;o.gain[e.id]=1}}}
  let d=TRACKS.flatMap(t=>Object.keys(st[t].got)).sort()[0],used=0,wk='';const spare={};
  const lose=(o,d)=>{o.P--;o.slid=true;o.slips.push(dayStart(d,1))};
  for(let n=0;d<=td&&n<4000;n++,d=dayOf(dayStart(d,1))){
    const mon=dayOf(weekStart(dayStart(d))),miss=[];if(mon!==wk){if(wk&&wk>=from)spare[wk]=RESTS-used;wk=mon;used=0}
    for(const t of TRACKS){const o=st[t];o.skip='';
      if(o.got[d]){o.gap=0;o.P=Math.min(CAP,o.P+1);o.slid=false}
      else if(o.gap===null)continue;
      else if(d>=from)miss.push(o);
      else if(d===td)o.gap++;
      else if(!off(d)){o.gap++;o.slid=false;if(o.gap===1)o.P=Math.min(CAP,o.P+1);else if(o.gap>2&&!calm[d]&&o.P>0)lose(o,d)}}
    if(!miss.length||d<td&&off(d))continue;
    let left=RESTS-used;for(const o of miss.sort((a,b)=>b.P-a.P)){o.gap++;if(!o.P)continue;const ok=left-->0;
      if(d===td)o.skip=ok?'rest':'lose';else if(ok){used++;o.slid=false;if(o.gap===1)o.P=Math.min(CAP,o.P+1)}else lose(o,d)}
  }
  if(wk!==dayOf(weekStart(now)))used=0;
  return{left:RESTS-used,spare,...Object.fromEntries(TRACKS.map(t=>[t,Object.assign(st[t],levelOf(st[t].P))]))};
}
const replay=(track,log,now)=>score(log,now)[track];
/* Rest days nobody used, from full weeks that are over: each one is worth a job point or PAID in job money, whichever they pick.
   Only as many count as there were days trained that week, so staying away doesn't pay. Kept in the log as z and the week's Monday. */
const PAID=500;
function payday(log,now){
  const {spare}=score(log,now),since=dayOf(dayStart(dayOf(weekStart(now)),-28));
  for(const w of Object.keys(spare).sort()){if(w<since||log['z'+w])continue;const a=dayStart(w),z=dayStart(w,7);
    const days=new Set(items(log,'w').filter(e=>e.done&&share(e)>=.5&&e.t>=a&&e.t<z).map(e=>dayOf(e.t))).size,n=Math.min(spare[w],days);if(n)return{week:w,left:spare[w],days,n,last:dayStart(w,7)===weekStart(now)}}
  return null;
}
/* The points go one by one to whichever kind has the fewest. */
const evenOut=(pts,n)=>{const p=[...pts],add=[0,0,0];while(n-->0){const i=p.indexOf(Math.min(...p));p[i]++;add[i]++}return add};
const PARTS={strength:3,cardio:3,focus:1};
const join_=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const atTime=(day,hhmm)=>{const[h,m]=hhmm.split(':').map(Number),[y,mo,d]=day.split('-').map(Number);return new Date(y,mo-1,d+(h<4?1:0),h,m).getTime()};
/* What to send if nobody trains before then: one in the morning, and one in the evening only when skipping would cost something.
   They look a few days ahead and then stop, so a phone that's been left alone goes quiet. */
function reminders(log,now,am='08:00',pm='19:00',days=5){
  if(items(log,'p').some(p=>p.to==null))return[];
  const out=[],td=dayOf(now),lots=n=>n===1?'1 rest day':n+' rest days';
  for(let i=0;i<days;i++){
    const day=dayOf(dayStart(td,i)),st=score(log,Math.max(i?0:now,dayStart(day)+36e5)),names=f=>TRACKS.filter(t=>f(st[t])).map(t=>NAME[t]);
    const up=names(s=>s.gap>0),bad=names(s=>s.skip==='lose'),a=atTime(day,am),b=atTime(day,pm);
    if(up.length&&a>now)out.push({t:a,title:'Your training window is open',text:`${join_(up)} ${up.length>1?'are':'is'} up today. ${st.left?`You have ${lots(st.left)} left this week.`:'You’re out of rest days this week.'}`});
    if(bad.length&&b>now)out.push({t:b,title:'Your training window closes tonight',text:`${st.left?'You don’t have enough rest days for all of it':'You’re out of rest days'}, so ${join_(bad)} ${bad.length>1?'lose':'loses'} a day if you skip.`});
  }
  return out.sort((x,y)=>x.t-y.t);
}
/* Heist day is Monday, and the results are the next morning. day: the Monday. mine: this person has points in it and hasn't picked yet.
   any: somebody in the group has points. seen: the results were already opened. */
function heistNotes(day,now,am,{name,mine,any,seen}){
  const a=atTime(day,am),b=atTime(dayOf(dayStart(day,1)),am),out=[];
  if(mine&&a>now)out.push({t:a,go:'crew',title:'It’s heist day',text:`${name}. You have all day to pick your part, and the results are tomorrow morning.`});
  if(any&&!seen&&b>now)out.push({t:b,go:'result',title:'The heist results are in',text:`${name}. See how it went and what your crew won.`});
  return out}
/* Challenges between people: [label, how many, what counts]. */
const DUELS={w3:['First to 3 workouts',3],w6:['First to 6 workouts',6],s2:['2 Strength workouts',2],c3:['3 Cardio workouts',3],f4:['Focus on 4 days',4],r200:['Count 200 reps',200],full:['All three in one day',3]};
function duel(kind,from,ends,log){
  const of=DUELS[kind][1],days={};let at=0,when=null;
  for(const e of log.filter(e=>e.t>=from&&e.t<ends).sort((a,b)=>a.t-b.t)){
    const d=dayOf(e.t);
    if(kind[0]==='w')at++;else if(kind==='s2')at+=e.k==='strength';else if(kind==='c3')at+=e.k==='cardio';else if(kind==='r200')at+=e.n||0;
    else if(kind==='f4'){if(e.k==='focus')days[d]=1;at=Object.keys(days).length}
    else{(days[d]??=new Set).add(e.k);at=Math.max(at,days[d].size)}
    if(at>=of&&when===null)when=e.t;
  }
  return{at:Math.min(at,of),of,when};
}
const weekStart=now=>{const d=new Date(dayStart(dayOf(now)));return dayStart(dayOf(now),-((d.getDay()+6)%7))};
/* Seven days from Monday: which kinds were done on each. */
const weekDays=(log,now)=>{const mon=dayOf(weekStart(now)),td=dayOf(now);return Array.from({length:7},(_,i)=>{const day=dayOf(dayStart(mon,i));return{day,now:day===td,did:new Set(log.filter(e=>dayOf(e.t)===day).map(e=>e.k))}})};
const weeksBack=(log,now,n=8)=>{const mon=dayOf(weekStart(now));return Array.from({length:n},(_,i)=>{const from=dayStart(mon,-7*(n-1-i)),to=dayStart(mon,-7*(n-2-i)),w=log.filter(e=>e.t>=from&&e.t<to),c={from,all:w.length};for(const t of TRACKS)c[t]=w.filter(e=>e.k===t).length;return c})};
/* Weeks in a row with a workout. This week only adds to it, so Monday never breaks a run. */
const weekRun=(log,now)=>{const mon=dayOf(weekStart(now)),has=i=>log.some(e=>e.t>=dayStart(mon,-7*i)&&e.t<dayStart(mon,-7*(i-1)));let n=0,i=has(0)?0:1;while(i<520&&has(i)){n++;i++}return n};
const paused=log=>items(log,'p').find(p=>p.to==null);
const target=(m,level)=>{const x=m.target*GROW[level-1];return m.swap?Math.round(x/m.swap/2)*m.swap*2:m.kind==='reps'?Math.round(x):m.kind==='breath'?Math.round(x/16)*16:Math.round(x/5)*5};
/* The shared weekly goal: 4 workouts for each person who trained in the last two weeks, and never less than for two.
   Someone who has stopped or hasn't started yet doesn't raise it for the rest. */
const weekGoal=(logs,now)=>4*Math.max(2,logs.filter(l=>l.some(e=>e.t>now-14*864e5)).length);
/* Badges: 15 on your own, 9 with others. x holds what the others shared: {pals:[[{k,t}]],with,cheers,duel}.
   They reward turning up, resting and coming back. Weight is never part of one. */
function badges(log,now,x={}){
  const ws=items(log,'w').filter(e=>e.done).sort((a,b)=>a.t-b.t),my=ws.map(e=>({k:e.track,t:e.t})),pals=x.pals||[];
  const S=Object.fromEntries(TRACKS.map(t=>[t,replay(t,log,now)])),lv=TRACKS.map(t=>S[t].level),reps=ws.reduce((a,e)=>a+(e.n||0),0);
  const byDay=l=>{const o={};for(const e of l)(o[dayOf(e.t)]??=new Set).add(e.k);return o},days=byDay(my),theirs=pals.map(byDay);
  const dl=Object.keys(days).sort(),num=d=>Math.round(Date.UTC(...d.split('-').map((x,i)=>i===1?x-1:+x))/864e5),hour=e=>new Date(e.t).getHours();
  const week=Math.max(0,...dl.map((d,i)=>dl.slice(i).filter(x=>num(x)-num(d)<7).length));
  let run=0,best=0,prev=null;for(const d of dl.filter(d=>days[d].has('focus'))){run=prev!==null&&num(d)-prev===1?run+1:1;prev=num(d);best=Math.max(best,run)}
  let steady=0;if(ws.length){const m=[ws[0].t,...TRACKS.flatMap(t=>S[t].slips),now].sort((a,b)=>a-b);for(let i=1;i<m.length;i++)steady=Math.max(steady,Math.floor((m[i]-m[i-1])/864e5))}
  const weeks=weekRun(my,now),same=dl.filter(d=>theirs.some(p=>p[d])),month=dayOf(now-29*864e5);
  const goal=weekGoal([my,...pals],now),sums=pals.length?weeksBack([...my,...pals.flat()],now,5).map(w=>w.all):[];
  let hit=0,roll=0;for(const n of sums){hit=n>=goal?hit+1:0;roll=Math.max(roll,hit)}
  const full=pals.length?Math.max(0,...dl.map(d=>(days[d].size===3?1:0)+(theirs.some(p=>p[d]?.size===3)?1:0))):0;
  return[
    ['spark','First spark','Finish your first workout.',ws.length,1],
    ['trio','Bit of everything','Finish one workout of each kind.',new Set(my.map(e=>e.k)).size,3],
    ['trick','Hat trick','Do all three in one day.',Math.max(0,...dl.map(d=>days[d].size)),3],
    ['week4','Four-leaf week','Train on 4 days within a week.',week,4],
    ['still','Still waters','Do Focus 5 days in a row.',best,5],
    ['slow','Slow and steady','Go 14 days without losing progress.',steady,14],
    ['reps','Rep machine','Count 500 reps.',reps,500],
    ['quarter','Quarter century','Finish 25 workouts.',ws.length,25],
    ['balance','Balancing act','Get all three to level 3.',lv.filter(l=>l>=3).length,3],
    ['top','Top of the hill','Get all three to level 4.',lv.filter(l=>l>=4).length,3],
    ['back','Boomerang','Come back after a week or more away.',dl.some((d,i)=>i&&num(d)-num(dl[i-1])>7)?1:0,1],
    ['sprout','Little sprout','Train 4 weeks in a row.',weeks,4],
    ['tree','Deep roots','Train 12 weeks in a row.',weeks,12],
    ['early','Early bird','Finish a workout before 8 AM.',ws.some(e=>hour(e)>=4&&hour(e)<8)?1:0,1],
    ['owl','Night owl','Finish a workout after 9 PM.',ws.some(e=>hour(e)>=21||hour(e)<4)?1:0,1],
    ['better','Better together','Do a workout with a partner, side by side or as a duo.',x.with||0,1,1],
    ['peas','Two peas','Do 10 workouts with a partner.',x.with||0,10,1],
    ['wave','Same wavelength','Train on the same day as a partner.',same.length,1,1],
    ['step','In step','Train on the same day as a partner, 7 times in a month.',same.filter(d=>d>=month).length,7,1],
    ['cheer','Cheer squad','Send 5 cheers in a month.',x.cheers||0,5,1],
    ['game','Game on','Take on a challenge together and see it won.',x.duel?1:0,1,1],
    ['crew','All aboard','Reach your weekly goal together.',Math.max(0,...sums),goal,1],
    ['roll','On a roll','Reach your weekly goal 3 weeks in a row.',roll,3,1],
    ['house','Full house','You and a partner do all three kinds on the same day.',full,2,1],
  ].map(([id,name,how,at,of,duo])=>({id,name,how,at:Math.min(at,of),of,got:at>=of,duo:!!duo}));
}
/* Jobs: a made-up city, made-up crew and very silly jobs. A workout earns a point of its kind, at most two a day,
   and one more when it was done with a partner. Points are worked out from the workouts themselves, so nothing can get lost.
   want: points for Strength, Cardio, Focus. at: the kind of public place, for a map later. prep: workouts to do first.
   They never expire, and each can be met without any gear. */
const ANY={s:'strength',c:'cardio',f:'focus'};
const JOBS=[
 {id:'flam',from:'Marco, the resort chef',tier:1,at:'garden',want:[3,1,1],pay:4200,perk:['suit:float','nick:whisper'],name:'Get Duchess out',brief:'There’s a flamingo called Duchess living in the resort’s pond, and she hates it here. Can you sneak her out tonight? She’s going to honk the whole time, so be quick.',win:'You got Duchess out. She rode in the front seat and honked at every red light. She lives with you now.',lose:'Duchess wouldn’t leave, and she kept one of your flip-flops.',loot:'Duchess’s kiddie pool'},
 {id:'pie',from:'your friend in the car',tier:1,at:'bakery',want:[0,3,1],pay:1100,perk:['snd:register'],name:'The last slice of pie',brief:'There’s one slice of key lime pie left and eleven people in line. I’ve got the engine running. Go get it.',win:'You got the last slice, and the whole line clapped. Now it’s too famous to eat.',lose:'A nine-year-old got the last slice. He was in front of you, so fair enough.',loot:'Key lime pie under glass'},
 {id:'sign',from:'Dolores, the night clerk',tier:1,at:'motel',want:[3,2,0],pay:3600,perk:['look:motel'],name:'Save the motel sign',brief:'The motel closes on Friday, and they’re throwing out the neon sign. I’ve sat under it for thirty years. Please take it down for me, and don’t break it.',win:'The sign came down in one piece, and it still lights up. Dolores wants you to have it.',lose:'You only got one letter off. The sign says “NO ACANCY” now.',loot:'The motel sign'},
 {id:'gnome',from:'Pat, two doors down',tier:1,at:'park',want:[2,1,1],pay:2300,perk:['suit:shirt'],name:'Get Gerald back',brief:'My neighbor stole my garden gnome and hid him with forty others. Gerald’s the one with the fishing rod. Stay low when you go in, because the guy’s a light sleeper.',win:'You found Gerald, and nobody woke up. Pat thinks he’ll be safer at your place.',lose:'You took the wrong gnome. This one has a wheelbarrow, and Pat has never seen him before.',loot:'Gerald the gnome',prep:{n:1,k:'f',any:['Stretching','Ball stretch','Yoga','Yoga class'],go:'loose',say:'You’ll be crouching a lot: one Stretching or Yoga'}},
 {id:'parrot',from:'Big Ron’s ex-partner',tier:1,at:'pawn',want:[0,1,3],pay:2900,perk:['snd:squawk','nick:snitch'],name:'Make the parrot talk',brief:'Ron owes me money, and his parrot hears everything that goes on in that pawn shop. Go sit with the bird, be nice to him, and find out where Ron keeps the cash.',win:'The parrot told you where the cash is. He also followed you home, perch and all.',lose:'The parrot told Ron your whole plan. He even did your voice.',loot:'Admiral Biscuit’s perch',prep:{n:1,k:'f',any:['Meditation','Breathing','Longer meditation','Reading','Quiet walk','Fishing'],go:'med',say:'You’ll have to sit still: one Meditation, Breathing or Reading'}},
 {id:'cart',from:'Linda, who runs the parade',tier:1,at:'station',want:[1,4,0],pay:3100,perk:['nick:cart'],name:'Golf cart roundup',brief:'We had thirty golf carts in the parade, and they all took a wrong turn. They only go fourteen miles an hour. Can you catch them before they get to the highway?',win:'You got all thirty back. Linda let you keep the one with flames on it.',lose:'They got away from you. Two of them made it to the state line.',loot:'A golf cart with flames on it'},
 {id:'gator',from:'the assistant manager',tier:2,at:'drivethru',want:[4,3,1],pay:8800,perk:['suit:gator'],name:'Gator in the drive-through',brief:'There’s a seven-foot alligator in our drive-through, and there are nine cars behind him. He won’t move. Can you get him to leave? I’ve only worked here a week.',win:'The gator went back to his canal. The kids’ meal toy that day was an inflatable gator, and they gave you the big one.',lose:'The gator wouldn’t move, so they gave him a bucket of chicken. Now he’ll be back tomorrow.',loot:'A gator, inflatable'},
 {id:'goose',from:'the groundskeeper',tier:2,at:'mansion',want:[4,1,2],pay:8200,perk:['nick:goose'],name:'Move the goose out',brief:'A goose called Mr. Pickles moved into the old mansion, and the owners are scared of him. Can you carry him out? Bring snacks, and watch your fingers.',win:'Mr. Pickles is out. He wouldn’t go without his bathtub, so you have that now too.',lose:'Mr. Pickles bit you twice. He still lives there.',loot:'Mr. Pickles’s bathtub',prep:{n:1,k:'s',any:['Pull','Bars and ball','Core','Full body','No gear','Gym session'],say:'He’s heavier than he looks: one Pull, Core, Full body or No gear workout'}},
 {id:'piano',from:'Mr. Flotsam, who owns the hotel',tier:2,at:'hotel',want:[6,1,1],pay:9700,perk:['fin:cash'],name:'Get the piano out',brief:'The piano on the ninth floor plays by itself at night, and it only knows one song. My guests are leaving. The elevator’s broken, so you’ll have to use the stairs.',win:'You got it down nine flights. It played the whole way, and now it plays at your place.',lose:'It’s stuck on the fourth floor. The fourth floor isn’t happy about it.',loot:'The one-song piano',prep:{n:3,k:'s',say:'It’s a heavy piano: any three Strength workouts'}},
 {id:'manatee',from:'a collector in a big hat',tier:2,at:'museum',want:[1,2,5],pay:12400,perk:['look:sunset'],name:'The manatee painting',brief:'The art museum has a painting of a very smug manatee, and I want it on my wall. There are lasers in that room, so watch your feet.',win:'You got the painting out. The collector hung it up, felt judged, and gave it to you.',lose:'You touched a laser and had to run. The manatee looked pleased.',loot:'The smug manatee',prep:{n:1,k:'f',any:['Balance','Yoga','Yoga class'],go:'bal',say:'You’ll need good balance for the lasers: one Balance or Yoga'}},
 {id:'trophy',from:'your shuffleboard coach',tier:2,at:'arena',want:[3,2,3],pay:7300,perk:['nick:shark'],name:'Win back the trophy',brief:'We won the title in 1998, and the other team never gave us the trophy. It’s in their clubhouse. The four women guarding it are all called Barb. Don’t let them get you talking.',win:'You got the trophy, 28 years late. The Barbs want a rematch.',lose:'The Barbs got you talking. You stayed for bingo and left without the trophy.',loot:'The 1998 trophy'},
 {id:'airboat',from:'the owner of the bait shop',tier:2,at:'swamp',want:[2,5,1],pay:10900,perk:['snd:airboat','look:swamp'],name:'The stolen airboat',brief:'Somebody stole my airboat, and they’re driving it in circles where I can see them. Can you catch them? You’ll need two people, one to steer and one to grab the rope.',win:'You got the boat back. The owner had already bought a new one, so this one’s yours.',lose:'They were faster than you. So was a heron.',loot:'An airboat, dry-docked',prep:{n:1,duo:true,say:'You need two people for this one: one workout with a partner'}},
 {id:'snack',from:'your best friend',tier:2,at:'station',want:[4,1,3],pay:6400,perk:['nick:snack'],name:'The machine that ate your dollar',brief:'The vending machine at the rest stop ate your dollar in March, and you still bring it up every week. I can’t take it anymore. Let’s just go get your dollar.',win:'You couldn’t get the dollar out, so you took the whole machine.',lose:'You gave it one more try, and it ate another dollar.',loot:'The machine itself'},
 {id:'sun',from:'a rival weatherman',tier:3,at:'tv',want:[4,3,5],pay:21000,perk:['snd:scanner'],name:'Steal the sun',brief:'Chip Tempest at Channel 9 has a giant inflatable sun on the studio roof, and he won’t do the weather without it. Take it down before Friday’s show. I want to see his face.',win:'You got the sun down. Chip did four minutes of live TV with no idea what the weather was.',lose:'You walked right behind Chip while he was on the air. You were on TV for eleven minutes.',loot:'Chip Tempest’s sun',prep:{n:2,k:'c',any:['Hill walk','Hike','Run','20 min brisk walk','No gear','Steady run','Intervals'],say:'The tower has 212 stairs: two walks, runs, hikes or No gear Cardio workouts'}},
 {id:'ball',from:'the DJ at Club Humid',tier:3,at:'club',want:[5,4,4],pay:24500,perk:['fin:flock'],name:'The mirror ball',brief:'The owner hasn’t paid me in two months, so I’m taking his mirror ball. It’s right over the middle of the dance floor. Dance your way in, and I’ll keep the music loud.',win:'You got the mirror ball. The DJ got paid the next morning and told you to keep it.',lose:'The song ended, the lights came on, and you were halfway up the ladder.',loot:'The mirror ball'},
 {id:'blimp',from:'Gator Lou',tier:3,at:'stadium',want:[4,6,4],pay:33000,perk:['nick:air'],name:'Bring back the blimp',brief:'My mattress store has a blimp, and my ex-wife parked it at the stadium. I need it back by the weekend. One of you flies it, and one of you says sorry to her.',win:'You flew it back. Lou doesn’t have room for it, so it’s parked at your place.',lose:'The wind took it. It landed on her store, right in the middle of the sale.',loot:'Parking for a blimp',prep:{n:2,duo:true,say:'You need two people for this one: two workouts with a partner'}},
 {id:'pelican',from:'somebody at town hall',tier:3,at:'townhall',want:[7,3,4],pay:41000,perk:['look:gold'],name:'The gold pelican',brief:'The mayor’s about to sell the gold pelican in our lobby, and it isn’t his to sell. Bring a hand truck, walk in like you work here, and roll it out the front door.',win:'You rolled it right out the front door. Four people held it open for you.',lose:'You took the wrong pelican. This one’s alive, and she’s the mayor’s.',loot:'The golden pelican',prep:{n:5,k:'s',say:'It’s solid gold, so it’s heavy: any five Strength workouts'}},
 {id:'lamp',from:'the last lightkeeper',tier:3,at:'lighthouse',want:[5,5,4],pay:36500,perk:['suit:mask'],name:'Save the lighthouse lamp',brief:'They’re turning my lighthouse into a T-shirt shop, and the big lamp’s going in the trash. Can you get it out for me? Watch out for the seagull on the stairs. He’s mean.',win:'You got the lamp down all those stairs. Now it lights up your whole street.',lose:'The seagull took your sandwich, and then your hat. You went home.',loot:'The lighthouse lamp'},
 {id:'vault',from:'the guard',tier:3,at:'bank',want:[7,7,7],pay:99000,perk:['nick:royal','fin:all'],name:'What’s in the vault?',brief:'I’ve guarded this vault for nine years, and nobody will tell me what’s in it. I’m going on a long break. If you get it open, I want to know.',win:'There was one tiny crown in there. The guard laughed for ten minutes and told you to keep it.',lose:'You couldn’t get it open. The guard made everybody iced tea.',loot:'The tiny crown',prep:{n:3,duo:true,say:'You can’t do this one alone: three workouts with a partner'}}];
/* Errands: tiny jobs for one or two points. They pay a little, can be done again and leave nothing in the hideout. Two are offered each week. */
const ERRANDS=[
 {id:'e_cart',from:'the kid in the parking lot',at:'store',want:[0,2,0],pay:40,name:'Return the shopping cart',brief:'Hey, can you put that cart back? It’s right over there. I can see you.',win:'You put the cart back. The kid gave you a thumbs-up.',lose:'You left it in a flower bed. The kid saw you do it.'},
 {id:'e_dale',from:'Dale’s wife',at:'street',want:[2,0,0],pay:85,name:'Get your leaf blower back',brief:'Dale still has the leaf blower you lent him in 2019. He’s home right now. Just come and ask him for it.',win:'Dale gave it back. He said he was just about to.',lose:'Dale gave you a lemonade. You went home without the leaf blower.'},
 {id:'e_barb',from:'your group chat',at:'arena',want:[0,0,2],pay:60,name:'Ten minutes with Barb',brief:'Somebody has to sit with Barb at the party, and it’s your turn. It’s only ten minutes. If she brings up the potluck, just nod.',win:'Barb had a great time. Somebody else has to do it next time.',lose:'Barb brought up the potluck, and you told her what you really thought.'},
 {id:'e_ice',from:'whoever’s at the grill',at:'station',want:[1,1,0],pay:55,name:'One bag of ice',brief:'We’re out of ice. They have some at the rest stop, but it’s ninety-four degrees out, so hurry back.',win:'You made it back, and it was still ice.',lose:'You made it back with a bag of water.'},
 {id:'e_park',from:'whoever’s in the passenger seat',at:'store',want:[0,1,1],pay:70,name:'The shady parking spot',brief:'There’s one tree in this whole parking lot, and the car under it is leaving. Go, go, go.',win:'You got the spot in the shade. Nobody’s allowed to move the car until October.',lose:'A truck got it. Now your seat belt’s too hot to touch.'},
 {id:'e_iguana',from:'the kids',at:'street',want:[1,0,1],pay:65,name:'There’s an iguana on the grill',brief:'There’s an iguana asleep on the grill, and we want burgers. Can you move him? He’s nice, so don’t scare him.',win:'You carried him over to the diving board. He never even woke up.',lose:'He wouldn’t move, so you ordered pizza. He had a slice.'}].map(e=>({...e,tier:0,perk:[],errand:true}));
const JOB=Object.fromEntries([...JOBS,...ERRANDS].map(j=>[j.id,j]));
const errandsFor=now=>{const w=Math.round(weekStart(now)/6048e5);return[ERRANDS[w*2%6],ERRANDS[(w*2+1)%6]]};
const TIERS=[0,0,3,8];
/* Everything about the jobs, from the log. from: workouts before it don't count. */
function heist(log,now,from=0){
  const ws=items(log,'w').filter(e=>e.done&&e.t>=from&&share(e)>=.5&&TRACKS.includes(e.track)).sort((a,b)=>a.t-b.t),js=items(log,'j').filter(e=>JOB[e.m]).sort((a,b)=>a.t-b.t);
  const pts=[0,0,0],day={},duo=e=>!!e.both||/^g/.test(e.id);
  for(const e of ws){const i=TRACKS.indexOf(e.track),d=dayOf(e.t)+i;day[d]=(day[d]||0)+1;if(day[d]<=2)pts[i]+=duo(e)?2:1}
  const earned=[...pts],got=new Set;let cash=0;
  for(const j of js){(j.put||[]).forEach((n,i)=>{if(i<3)pts[i]+=(j.back?.[i]||0)-n});cash+=j.pay||0;if(j.ok&&!JOB[j.m].errand)got.add(j.m)}
  for(const e of items(log,'m')){cash+=(e.c||0)-(e.f||0);(e.put||[]).forEach((n,i)=>{if(i<3)pts[i]-=n})}for(const e of items(log,'x'))cash-=e.c||0;for(const e of items(log,'q'))cash+=e.c||0;for(const e of items(log,'z')){cash+=e.c||0;(e.pts||[]).forEach((n,i)=>{if(i<3)pts[i]+=n})}cash=Math.max(0,cash);
  for(const i in pts)pts[i]=Math.max(0,pts[i]);
  const last=items(log,'w').filter(e=>e.done&&e.t<=now).reduce((a,e)=>Math.max(a,e.t),0),off=last?Math.round((dayStart(dayOf(now))-dayStart(dayOf(last)))/864e5):0;
  const heat=paused(log)?0:Math.min(3,Math.max(0,off-3)),won=got.size;
  const ready=j=>{if(!j.prep)return{at:0,of:0,ok:true};const p=j.prep,at=ws.filter(e=>p.duo?duo(e):e.track===ANY[p.k]&&(!p.any||p.any.includes(e.what))).length;return{at:Math.min(at,p.n),of:p.n,ok:at>=p.n}};
  return{pts,earned,cash,got,heat,won,js,ready,open:[...errandsFor(now),...JOBS.filter(j=>won>=TIERS[j.tier])]};
}
/* What one person's workouts earned in the week that starts on that Monday, spent or not: [Strength, Cardio, Focus].
   Same rules as above: at most two of a kind a day, and one more when it was done with a partner. e: {k,t,duo}. */
function weekPts(list,mon){const a=dayStart(mon),z=dayStart(mon,7),day={},pts=[0,0,0];
  for(const e of [...list].sort((x,y)=>x.t-y.t)){const i=TRACKS.indexOf(e.k);if(i<0||e.t<a||e.t>=z)continue;const d=dayOf(e.t)+i;day[d]=(day[d]||0)+1;if(day[d]<=2)pts[i]+=e.duo?2:1}return pts}
/* The odds: 15 in 100 for turning up, the rest for how much of what the job wants you put in, less 10 for each step of heat. */
const odds=(j,put,heat=0)=>{const all=j.want.reduce((a,b)=>a+b,0),in_=j.want.reduce((a,w,i)=>a+Math.min(w,put[i]||0),0);return Math.min(95,Math.max(5,Math.round(15+80*in_/all)-10*heat))};
/* Half the points come back when a job goes wrong, at least one. */
const giveBack=put=>{if(!put.some(Boolean))return[0,0,0];let n=Math.max(1,Math.floor(put.reduce((a,b)=>a+b,0)/2));const b=[0,0,0],p=[...put];while(n-->0){const i=p.indexOf(Math.max(...p));b[i]++;p[i]--}return b};
