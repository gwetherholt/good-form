{
const R=(name,target,pace,cue)=>({name,kind:'reps',target,pace,cue}),T=(name,target,cue)=>({name,kind:'secs',target,cue}),B=(...a)=>({...R(...a),lb:0});
const LIB={
 strength:{'No equipment':[R('Squats',12,3,'Sit back like there’s a chair behind you.'),R('Push-ups',8,3,'On your knees or against a wall is fine.'),R('Glute bridges',12,3,'Lie down, feet flat, lift your hips.'),R('Lunges',12,3,'Swap legs each rep.'),R('Calf raises',16,2,'Up on your toes, slowly down.'),R('Chair dips',8,3,'Use a chair that won’t slide.'),T('Plank',25,'Straight line from head to heels.'),T('Side plank',30,'Switch sides halfway.')],
  'Pull-up bar':[R('Pull-ups',4,4,'Too hard? Step up to the top and lower slowly.'),R('Chin-ups',4,4,'Palms facing you. Lower slowly.'),R('Hanging knee raises',8,3,'Lift your knees without swinging.'),T('Dead hang',20,'Just hang, shoulders relaxed.')],
  'Dip bars':[R('Dips',6,3,'Keep your feet on the floor to take some weight.'),T('Bar support hold',15,'Arms straight, shoulders down.'),R('Support knee raises',8,3,'Hold yourself up and lift your knees.')],
  'Yoga ball':[R('Ball wall squats',12,3,'Ball between your back and the wall.'),R('Ball crunches',12,3,'Ball under your lower back, feet wide.'),R('Ball hamstring curls',10,3,'Heels on the ball, hips up, roll it in.'),T('Ball plank',20,'Forearms on the ball, body straight.')],
  'With dumbbells':[B('Goblet squats',10,3,'Hold one dumbbell close to your chest.'),B('Dumbbell rows',12,3,'Six on each side, flat back.'),B('Shoulder press',10,3,'Press up without arching your back.'),B('Floor press',10,3,'Lie on your back and press both up.'),B('Dumbbell deadlifts',10,3,'Flat back, weights close to your legs.'),B('Dumbbell swings',14,2,'Push from the hips, not the arms.'),B('Weighted lunges',12,3,'One in each hand, swap legs each rep.'),B('Curls',12,3,'Keep your elbows still.')]},
 cardio:{'No equipment':[R('Jumping jacks',20,1.4,'Step side to side for a gentler version.'),T('High knees',30,'March if you’d rather not jump.'),T('Shadow boxing',45,'Listen for the combo, then throw it.'),T('Mountain climbers',25,'Hands under shoulders, quick knees.'),R('Burpees',6,5,'Step back instead of jumping if you like.'),R('Step-ups',20,2,'Use a stair, swap legs each rep.'),T('Dance it out',60,'One good chorus.')],
  'On the treadmill':[T('Treadmill warm-up',180,'Easy walk. Let your breathing settle.'),T('Treadmill push',240,'Fast walk or jog, so talking is hard.'),T('Treadmill hill',300,'Raise the incline and walk tall.'),{...T('Treadmill intervals',300,'Swap between fast and easy when it beeps.'),swap:30},T('Treadmill cool-down',180,'Bring it back down to a slow walk.')]},
 focus:{'One activity':[T('Yoga flow',600,'Follow the figure, one breath for each move. Or follow a video.'),T('Sit and breathe',300,'Breathe with the circle. When your mind wanders, come back to it.'),T('Full-body stretch',360,'Eight stretches from head to toe. Follow the figure.'),{name:'Box breathing',kind:'breath',target:240,cue:'Breathe with the circle. In for 4, hold for 4, out for 4, hold for 4.'},T('Ball stretch',240,'Lie back over the ball, then to each side.'),T('One-leg balance',120,'Switch legs halfway. Look at one spot.'),T('Sun salutations',300,'Follow the figure, one breath for each move.'),T('Body scan',300,'Notice each part from feet to head.'),T('Quiet time outside',600,'No phone. Look and listen.'),T('Reading time',900,'Get comfortable and read until it beeps.')]}};
const base=(t,...n)=>({rounds:1,rest:{strength:45,cardio:30,focus:8}[t],moves:n.map(x=>Object.values(LIB[t]).flat().find(m=>m.name===x))});
const X=(name,gear,t,...n)=>({name,gear,...base(t,...n)}),TM='Treadmill ';
const WK={
 strength:{full:X('Full body','Dumbbells','strength','Goblet squats','Dumbbell rows','Shoulder press'),push:X('Push','Dip bars, dumbbells','strength','Dips','Floor press','Shoulder press'),pull:X('Pull','Pull-up bar, dumbbells','strength','Pull-ups','Dumbbell rows','Curls'),legs:X('Legs','Dumbbells','strength','Goblet squats','Dumbbell deadlifts','Weighted lunges'),bars:X('Bars and ball','No dumbbells','strength','Pull-ups','Dips','Ball wall squats'),core:X('Core','Ball, pull-up bar','strength','Ball crunches','Hanging knee raises','Ball plank'),none:X('No gear','Just you','strength','Squats','Push-ups','Glute bridges')},
 cardio:{tread:{...X('Steady run','Treadmill','cardio',TM+'warm-up',TM+'push',TM+'cool-down'),rest:5},ints:{...X('Intervals','Treadmill','cardio',TM+'warm-up',TM+'intervals',TM+'cool-down'),rest:5},hill:{...X('Hill walk','Treadmill','cardio',TM+'warm-up',TM+'hill',TM+'cool-down'),rest:5},none:X('No gear','Just you','cardio','Jumping jacks','High knees','Shadow boxing')},
 focus:{yoga:X('Yoga','10 minutes','focus','Yoga flow'),med:X('Meditation','5 minutes','focus','Sit and breathe'),loose:X('Stretching','6 minutes','focus','Full-body stretch'),calm:X('Breathing','4 minutes','focus','Box breathing'),ball:X('Ball stretch','Yoga ball','focus','Ball stretch'),bal:X('Balance','2 minutes','focus','One-leg balance'),read:X('Reading','15 minutes','focus','Reading time')}};
const OTHER={strength:['Gym session','Yoga or pilates','Heavy yard work'],cardio:['Run','Hike','Bike ride','Swim','Kayaking','Rowing','Skating','Snowshoeing','Jump rope','Punching bag','20 min brisk walk','Fast dog walk','Farm chores'],focus:['Yoga class','Longer meditation','Reading','Fishing','Quiet walk']};
const SPORT=['Baseball','Basketball','Soccer','Tennis','Pickleball','Volleyball','Another sport'];
/* Self care counts as Focus. Others in the group only see the words Self care, never which kind. */
const CARE=['Massage','Facial','Spa visit','Treatment','Long bath','Nails'];
const WHAT={strength:'Muscle work.',cardio:'Heart and lungs.',focus:'Calm and balance.'},RULES='The circle fills over a full week: 7 days takes you up a level. You earn one each day you train. When you skip, it uses a rest day. You get 5 a week to share between all three, and a rest day right after a workout counts too. Once they’re gone, each one you skip loses a day. The line shows the parts you’ve done today.';
/* Moving figures: a simple person, drawn from the side and facing right. Each pose says where the hip, hands and feet are
   and how the back leans (h, H, F, t). Elbows and knees are worked out from that, so hands and feet stay put on the floor.
   Two poses make one rep. H2 and F2 are the far arm and leg. o holds what is around: floor, bar, ball, chair, wall, weights. */
const rad=x=>x*Math.PI/180;
const limb=(p,q,l1,l2,s)=>{let dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||.01;const m=Math.min(d,l1+l2-.05);q=[p[0]+dx/d*m,p[1]+dy/d*m];const b=Math.atan2(dy,dx),a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+m*m-l2*l2)/(2*l1*m||1))));return[[p[0]+l1*Math.cos(b+s*a),p[1]+l1*Math.sin(b+s*a)],q]};
const up=[90,77],std={h:up,t:-90,H:[94,115],F:[90,127]};
const lie={t:180,H:[89,127],H2:[88.500,127],eb:-1,F:[122,127]};
const FIG={
 'Squats':[{...std,H:[118,58]},{h:[70,104],t:-56,H:[129,76],F:[90,127]}],
 'Goblet squats':[{...std,H:[103,51]},{h:[70,104],t:-60,H:[106,78],F:[90,127]},{db:'v'}],
 'Ball wall squats':[{h:[82,77],t:-90,H:[88,115],F:[100,127]},{h:[82,103],t:-90,H:[114,92],F:[104,127]},{wall:46,ball:[[62,60,15],[62,84,15]]}],
 'Push-ups':[{h:[77,105.500],t:-23.700,H:[112,128],F:[30,126],n:-8},{h:[75.500,118],t:-8,H:[112,128],F:[30,126],n:-2}],
 'Glute bridges':[{...lie,h:[88,123]},{...lie,h:[85,103],t:148,n:180,H:[92,127],H2:[91.500,127]}],
 'Lunges':[{...std,F:[92,127],F2:[88,127],H:[92,80],eb:1},{h:[90,101],t:-90,H:[92,104],F:[122,127],F2:[58,123],T2:[61,129]}],
 'Weighted lunges':[{...std,F:[92,127],F2:[88,127]},{h:[90,101],t:-90,H:[93,101],F:[122,127],F2:[58,123],T2:[61,129]},{db:'h'}],
 'Calf raises':[{...std,H:[112,60],T:[100,129]},{...std,h:[92,66],H:[112,52],F:[93,116],T:[100,129]},{wall:118}],
 'Chair dips':[{h:[88,88],t:-98,H:[72,90],F:[122,127]},{h:[88,111],t:-96,H:[72,90],F:[122,127]},{chair:[36,76,92]}],
 'Plank':[{h:[75,116],t:-12.500,H:[131,127],F:[30,126],n:-4},{h:[75,114.500],t:-10.500,H:[131,127],F:[30,126],n:-4}],
 'Side plank':[{h:[75,116],t:-12.500,H2:[131,127],F:[30,126],n:-10,H:[113,69]},{h:[75,113],t:-9,H2:[131,127],F:[30,126],n:-10,H:[113,69]}],
 'Pull-ups':[{h:[95,99],t:-86,H:[112,22],F:[76,124]},{h:[88,77],t:-81,H:[112,22],F:[66,99]},{bar:[112,22],air:1}],
 'Chin-ups':[{h:[95,99],t:-88,H:[112,22],F:[76,124]},{h:[88,77],t:-81,H:[112,22],F:[66,99]},{bar:[112,22],air:1}],
 'Hanging knee raises':[{h:[97,99],t:-88,H:[112,22],F:[95,149],eb:-1},{h:[96,99],t:-84,H:[112,22],F:[119,113],eb:-1},{bar:[112,22],air:1}],
 'Dead hang':[{h:[96,99],t:-88,H:[112,22],F:[92,149],eb:-1},{h:[102,99],t:-92,H:[112,22],F:[106,148],eb:-1},{bar:[112,22],air:1}],
 'Dips':[{h:[95,79],t:-83,H:[102,80],F:[72,111]},{h:[88,97],t:-66,H:[102,80],F:[64,128]},{rail:[66,138,82]}],
 'Bar support hold':[{h:[96,79],t:-85,H:[102,80],F:[95,128]},{h:[96,78],t:-85,H:[102,80],F:[97,127]},{rail:[66,138,82]}],
 'Support knee raises':[{h:[96,79],t:-85,H:[102,80],F:[95,128]},{h:[95,79],t:-82,H:[102,80],F:[121,96]},{rail:[66,138,82]}],
 'Ball crunches':[{h:[112,90],t:186,H:[68,74],F:[140,127],n:192},{h:[112,90],t:205,H:[73,63],F:[140,127],n:222},{ball:[[92,109,21],[92,109,21]]}],
 'Ball hamstring curls':[{h:[80,108],t:155,H:[84,127],eb:-1,F:[129,100],n:180,T:[131,91]},{h:[81,103],t:149,H:[86,127],eb:-1,F:[104,98],n:180,T:[106,89]},{ball:[[134,114,16],[109,114,16]]}],
 'Ball plank':[{h:[78,100],t:-33,H:[129,89],F:[37,126],n:-20},{h:[78,98.500],t:-31.500,H:[129,89],F:[37,126],n:-20},{ball:[[122,110,20],[122,110,20]]}],
 'Dumbbell rows':[{h:[72,84],t:-20,H:[108,109],F:[80,127],n:-8,H2:[128,106]},{h:[72,84],t:-20,H:[92,82],F:[80,127],n:-8,H2:[128,106]},{db:'h1',bench:[116,150,109]}],
 'Shoulder press':[{...std,H:[103,34]},{...std,H:[93,2]},{db:'h'}],
 'Floor press':[{...lie,h:[98,122],F:[130,127],H:[72,102],eb:1},{...lie,h:[98,122],F:[130,127],H:[62,83],eb:1},{db:'h'}],
 'Dumbbell deadlifts':[{...std,H:[97,77]},{h:[72,84],t:-12,H:[106,113],F:[88,127],n:-6},{db:'h'}],
 'Dumbbell swings':[{h:[70,88],t:-30,H:[82,100],F:[86,127],n:-14},{...std,H:[130,44]},{db:'v'}],
 'Curls':[{...std,H:[97,77]},{...std,H:[107,43]},{db:'h'}],
 'Jumping jacks':[{h:[90,78],t:-90,H:[102,77],H2:[78,77],F:[95,127],F2:[85,127],T:[104,127],T2:[76,127]},{h:[90,84.300],t:-90,H:[110.600,13.300],H2:[69.400,13.300],F:[114,127],F2:[66,127],T:[123,127],T2:[57,127]},{flat:1}],
 'High knees':[{h:[90,78],t:-88,H:[108,60],H2:[108,60],F:[93,127],F2:[88,127]},{h:[90,75],t:-87,H:[92,72],H2:[118,44],F:[106,99],F2:[89,127]}],
 'Mountain climbers':[{h:[72,99],t:-19,H:[112,128],F:[27,125],F2:[62,119],n:-6},{h:[72,97],t:-17,H:[112,128],F:[62,119],F2:[27,125],n:-4}],
 'Shadow boxing':[{h:[86,81],t:-84,H:[108,36],H2:[112,34],F:[70,126],F2:[106,127]},{h:[90,82],t:-78,H:[136,38],H2:[108,38],F:[74,125],F2:[106,127]}],
 'Reading time':[{h:[84,98],t:-97,H:[106,74],H2:[108,73],F:[108,127],F2:[112,127],n:-70},{h:[84,98],t:-96,H:[106,75.500],H2:[108,74.500],F:[108,127],F2:[112,127],n:-64},{chair:[66,108,104],book:1}],
 'One-leg balance':[{...std,H:[124,46],H2:[53,46],F2:[108,92],kb:-1},{...std,H:[124,42],H2:[53,42],F2:[108,90]}],
 'Ball stretch':[{h:[116,97],t:200,H:[48,78],F:[142,127],n:172},{h:[116,97],t:186,H:[44,104],F:[142,127],n:158},{ball:[[93,107,23],[93,107,23]]}]};
/* Boxing, seen from the right: j is a jab with the far (left) hand, c a cross with the near one, h a hook, u an uppercut, d a duck. */
const GUARD=FIG['Shadow boxing'][0],PUNCH={j:{...GUARD,h:[89,81],H2:[137,36]},c:FIG['Shadow boxing'][1],h:{...GUARD,h:[90,82],t:-80,H2:[124,33],eb:-1},u:{...GUARD,h:[90,85],t:-82,H:[116,16]},d:{...GUARD,h:[82,103],t:-66,H:[116,62],H2:[120,60]}},
 COMBO=[['Jab','j'],['Jab, cross','jc'],['Double jab','jj'],['Jab, jab, cross','jjc'],['Cross, hook','ch'],['Jab, cross, hook','jch'],['Jab, cross, duck','jcd'],['Duck, uppercut','du'],['Jab, cross, uppercut','jcu'],['Jab, cross, hook, cross','jchc']],LAST=['Last one. Jab, cross, jab, cross','jcjc'];
/* A new combo every 4 seconds. It's called first, then thrown, one punch every .42 seconds. The first three are always the easy ones. */
const ROUND=4,LEAD=1.4,HIT=.42,callAt=(t,goal,salt='')=>{const i=Math.floor(t/ROUND),n=Math.floor(goal/ROUND);if(i>=n)return null;const[say,p]=i===n-1&&n>3?LAST:COMBO[i<3?i:1+Math.floor(luck(salt+i)*(COMBO.length-1))],into=t-i*ROUND-(i===n-1&&n>3?.8:0),k=Math.floor((into-LEAD)/HIT);return{i,say,p,into,k:Math.min(k,p.length-1),hit:k>=0&&k<p.length?p[k]:''}};
/* Moves with a beat of their own: what the figure looks like t seconds in. Feet swap on every beat. */
const TEMPO={'High knees':.4,'Mountain climbers':.5},swap_=p=>({...p,H:p.H2||p.H,H2:p.H,F:p.F2,F2:p.F,T:undefined,T2:undefined});
/* One rep, the way it should feel: lower slowly, stop for a moment, then push up faster. LIFT is for moves where the second pose is the hard part. */
const DROP=new Set(['Squats','Goblet squats','Ball wall squats','Push-ups','Lunges','Weighted lunges','Chair dips','Dips','Dumbbell deadlifts']),LIFT=new Set(['Glute bridges','Calf raises','Pull-ups','Chin-ups','Hanging knee raises','Support knee raises','Ball crunches','Ball hamstring curls','Dumbbell rows','Shoulder press','Floor press','Curls']);
const repAt=(name,x)=>{const e=u=>(1-Math.cos(Math.PI*u))/2,g=(a,b,c)=>x<a?e(x/a):x<b?1:x<c?1-e((x-b)/(c-b)):0;return DROP.has(name)?g(.46,.54,.86):LIFT.has(name)?g(.32,.44,.9):(1-Math.cos(2*Math.PI*x))/2};
const beatFig=(name,t,goal,salt)=>{const f=FIG[name],s=TEMPO[name];
  /* From the front: arms and legs swing out straight, with a small hop on the way. t is in reps here. */
  if(name==='Jumping jacks'){const x=(1-Math.cos(2*Math.PI*t))/2,dx=5+19*x,y=127-Math.sqrt(49*49-dx*dx),up_=5*Math.sin(Math.PI*x),h=[90,y-up_],a=rad(72-130*x),H=[90+38.900*Math.cos(a),h[1]-38+38.900*Math.sin(a)],p={h,t:-90,H,H2:[180-H[0],H[1]],F:[90+dx,127-up_],F2:[90-dx,127-up_],T:[99+dx,127-up_],T2:[81-dx,127-up_]};return drawFig(p,p,0,f[2])}
  if(name==='High knees'){const k=Math.floor(t/s);return drawFig(f[0],k%2?swap_(f[1]):f[1],Math.sin(Math.PI*(t/s-k)))}
  if(name==='Mountain climbers')return drawFig(f[0],f[1],(1-Math.cos(Math.PI*t/s))/2);
  if(name==='Shadow boxing'){const c=callAt(t,goal,salt),b=1.6*Math.abs(Math.sin(t*3.3)),g={...GUARD,h:[GUARD.h[0],GUARD.h[1]-b]};if(!c)return drawFig(g,g,0);const x=c.into-LEAD-c.k*HIT;return c.hit?drawFig(g,PUNCH[c.hit],Math.sin(Math.PI*Math.min(1,x/HIT))):drawFig(g,g,0)}
  return''};
/* Yoga poses, used one after another. */
const YO={
 tall:{h:[95,77],t:-90,H:[99,115],F:[95,127]},arms:{h:[95,77],t:-92,H:[97,1],F:[95,127],n:-84},fold:{h:[88,79],t:42,H:[116,128],F:[95,127],n:95},half:{h:[86,79],t:-4,H:[114,110],F:[95,127],n:-10},
 plank:{h:[77,105.500],t:-23.700,H:[112,128],F:[30,126],n:-14},cobra:{h:[80,123],t:-36,H:[118,128],F:[30,126],n:-58,T:[21,127]},dog:{h:[80,85],t:37,H:[143,128],F:[48,126],n:62},
 lunge:{h:[88,104],t:-88,H:[96,28],F:[116,127],F2:[40,125],n:-86,T2:[44,129]},warrior:{h:[88,98],t:-90,H:[127,60],H2:[49,60],F:[120,127],F2:[42,126]},
 child:{h:[62,110],t:14,H:[136,127],F:[48,125],n:22,T:[39,127]},seated:{h:[62,121],t:-40,H:[112,116],F:[111,124],T:[113,114],n:-6},rest:{h:[98,124],t:180,H:[99,127],H2:[98.500,127],eb:-1,F:[147,126],T:[151,117]}};
const mixP=(a,b,f)=>{const o={},g=(x,y)=>x+(y-x)*f;for(const k of['h','H','F'])o[k]=[g(a[k][0],b[k][0]),g(a[k][1],b[k][1])];
  const far=(p,k)=>p[k+'2']||[p[k][0]-(k==='F'?5:4),p[k][1]],toe=(p,k,q)=>p[k]||[q[0]+10,q[1]+2];
  for(const k of['H','F']){const x=far(a,k),y=far(b,k);o[k+'2']=[g(x[0],y[0]),g(x[1],y[1])]}
  let x=toe(a,'T',a.F),y=toe(b,'T',b.F);o.T=[g(x[0],y[0]),g(x[1],y[1])];x=toe(a,'T2',far(a,'F'));y=toe(b,'T2',far(b,'F'));if(!a.T2&&a.T&&!a.F2)x=[a.T[0]-5,a.T[1]];if(!b.T2&&b.T&&!b.F2)y=[b.T[0]-5,b.T[1]];o.T2=[g(x[0],y[0]),g(x[1],y[1])];
  o.t=g(a.t,b.t);o.n=g(a.n??a.t,b.n??b.t);o.eb=f<.5?a.eb??1:b.eb??1;o.kb=-1;return o};
/* From one finished pose to another, turning the short way around. Used when a character goes from one thing to the next. */
const near_=(a,b)=>a+(((b-a)%360+540)%360-180),blendP=(a,b,f)=>mixP(a,{...b,t:near_(a.t,b.t),n:near_(a.n,b.n)},f);
const jump_=(a,b)=>Math.max(...['h','H','F','H2','F2'].map(k=>Math.hypot(a[k][0]-b[k][0],a[k][1]-b[k][1])),Math.abs(near_(a.t,b.t)-a.t)/3);
const topOf=p=>[p.h[0]+38*Math.cos(rad(p.t))+14.500*Math.cos(rad(p.n)),p.h[1]+38*Math.sin(rad(p.t))+14.500*Math.sin(rad(p.n))];
/* Long hair follows the head a little late, like something on a spring. hairOn is how far it's swung, in degrees. */
let hairOn=0,faceOn=null;const swingHair=(q,x,y,ts)=>{const dt=clamp((ts-(q.ts||ts))/1000,0,.05);if(dt){const c=(v,a,b)=>Math.max(a,Math.min(b,v)),to=c(c((x-q.x)/dt*.16,-26,26)+c((y-q.y)/dt*.1,-8,22),-34,38);q.v=(q.v||0)+((to-(q.a||0))*95-(q.v||0)*8)*dt;q.a=c((q.a||0)+q.v*dt,-40,44)}q.x=x;q.y=y;q.ts=ts;return q.a||0};
const P=q=>q.map(n=>n.toFixed(1)).join(' ');
/* One picture, with f from 0 (first pose) to 1 (second pose). */
let suitOn='',hatOn='',lookOn=null;
/* How a character looks: ten small numbers, each a place in one of these lists. All zeros is the plain figure. */
const TONE=['var(--text)','#fbe0cc','#f3c9a5','#e2b084','#c98f61','#a86d43','#835233','#613c26','#472c1e'],
 HUES=['#1d1814','#3e2718','#6b4327','#9a6a3a','#d9b36c','#f1e3b8','#8e3a1f','#d9703a','#8f8e96','#ecebef','#ff7fb0','#5b9dff','#45cfa3','#a07bff','#1fb5c9','#d3243b'],
 DYE=['var(--text)','#34323d','#8d8794','#cf4146','#f08a4b','#ffd166','#3f9a55','#2a9db0','#4a78d6','#34437c','#8a5cd0','#ff7fa0','#7a5236','#5c7ba6','#ff3fa4','#b6e34a','#d9a92b'],
 HAIR=['None','Buzz cut','Short','Messy','Bob','Long','Long and wavy','Curly','Ponytail','Bun','Braids','Locs','Headscarf','Mohawk','Space buns','Pigtails','Mullet'],
 BEARD=['None','Stubble','Mustache','Goatee','Beard'],SPECS=['None','Round glasses','Square glasses','Sunglasses','Heart glasses','Eye patch'],TOPS=['T-shirt','Long sleeves','Tank top','Hoodie','Striped shirt','Flannel shirt','Varsity jacket','Leather jacket','Jersey','Sunset shirt','Suit jacket'],LOWS=['Pants','Shorts','Skirt','Track pants','Ripped jeans'],DYED=['One color','Highlights','Balayage','Dip dye','Money piece','Split dye'],TALL=['Medium','Short','Tall'];
const LOOKS=[['sk',TONE],['hs',HAIR],['hc',HUES],['fh',BEARD],['gl',SPECS],['tp',TOPS],['tc',DYE],['bt',LOWS],['bc',DYE],['ht',TALL],['hk',DYED],['h2',HUES]];
const lookIn=x=>{const a=typeof x==='string'&&/^\d{1,2}(\.\d{1,2}){9}(\.\d{1,2}\.\d{1,2})?$/.test(x)?x.split('.').map(Number):[];const o={};LOOKS.forEach(([k,l],i)=>{o[k]=a[i]<l.length?a[i]:0});return o},lookOut=o=>LOOKS.map(([k])=>o[k]||0).join('.'),av_=x=>{const a=lookOut(lookIn(x)).split('.');return{av:a.slice(0,10).join('.'),ax:a.slice(10).join('.')}},plain_=o=>!o||!LOOKS.some(([k])=>!/ht|hk|h2/.test(k)&&o[k]);
const shade=(c,f=.68)=>c[0]!=='#'?'#8f8792':'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join(''),EDGE='#7d768a';
/* Hair with a second color: a paint for the whole head of hair, and for a money piece the strands around the face.
   Everything is measured from the middle of the head. tip is how far down each style reaches. */
const TIP=[7,7,8,8,14,30,30,10,14,8,30,18,14,-8,8,24,20];
const blend=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const dyed=l=>{const c=HUES[l.hc],d=HUES[l.h2],k=l.hk;if(!k||c===d||!l.hs)return[c,'',''];if(k===4)return[c,'',`<g fill="none" stroke="${d}" stroke-linecap="round"><path d="M7.500-5.500C5-3.500 1-3-2-2" stroke-width="3.200"/>${[4,5,6,10,11,15].includes(l.hs)?'<path d="M-2-2C-.5 3-1.500 8-1 14" stroke-width="3"/>':''}</g>`];
  const id=`dye${k}_${l.hc}_${l.h2}_${l.hs}`,t=TIP[l.hs],s=(o,x)=>`<stop offset="${o}" stop-color="${x}"/>`,at=(a,b,q,m='')=>`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${m}>${q}</linearGradient></defs>`;
  return[`url(#${id})`,k===1?at([0,0],[4.600,1.200],s(0,c)+s(.58,c)+s(.72,blend(c,d,.72))+s(.8,blend(c,d,.72))+s(.94,c),' spreadMethod="repeat"'):k===2?at([0,-6],[-1,t],s(.12,c)+s(.85,d)):k===3?at([0,-9],[0,t],s(.6,c)+s(.66,d)):at([-14,0],[8,0],s(.4,c)+s(.42,d)),'']};
/* Hair is drawn around a head at 0,0 that faces right. First what hangs behind it, then what sits on top. */
const hairOf=(k,c0,l)=>{const[c,def,front]=l?dyed(l):[c0,'',''],[b_,f_]=hairs(k,c);return[def&&b_?def+b_:b_,(def&&!b_?def:'')+f_+front]};
const hairs=(k,c)=>{const g=x=>`<g fill="${c}" stroke="${EDGE}" stroke-width=".9" stroke-linejoin="round">${x}</g>`,cap='<path d="M8.300-4.500A9.800 9.800 0 1 0-6.500 7.300C-3.500 5-3.800 1-2.500-1.500 1-2 5-2.500 8.300-4.500z"/>',ring=(n,at,q)=>Array.from({length:n},(_,i)=>`<circle cx="${at(i)[0].toFixed(1)}" cy="${at(i)[1].toFixed(1)}" r="${q}"/>`).join('');
 return[()=>['',''],()=>['',`<path d="M8-4.500A9.300 9.300 0 1 0-6 7C-4 4-4 1-3-1 1-2 5-3 8-4.500z" fill="${c}" opacity=".62"/>`],()=>['',g(cap)],
 ()=>['',g(ring(6,i=>[-9+i*3.600,-7-3.500*Math.sin((i+.6)/6*3.140)],3.400)+cap)],
 ()=>[g('<path d="M-1-9C-13-10-13 2-11.500 12-8 14.500-3 14-.5 11V0z"/>'),g(cap)],
 ()=>[g('<path d="M-1-9C-14-10-12 6-14 28-9 32-4 30-1.500 26 0 16 0 6 0 0z"/>'),g(cap)],
 ()=>[g('<path d="M-1-9C-14-10-10 0-14 6-17 12-11 15-14 21-16 27-8 31-3 27 0 22-3 18-.5 13 1 8 0 4 0 0z"/>'),g(cap)],
 ()=>[g('<circle cx="-4" cy="-3" r="13"/>'),g(ring(7,i=>[-10+i*2.900,-9-3*Math.sin((i+.5)/7*3.140)],3.600))],
 ()=>[g('<path d="M-7-7C-17-11-20 0-17 14-13 13-12 4-7 0z"/>'),g(cap)],
 ()=>[g('<circle cx="-7" cy="-11" r="5.500"/>'),g(cap)],
 ()=>[g(ring(7,i=>[-9-(i>2?.8:i*.3),1+i*4.300],2.900)),g(cap)],
 ()=>[`<g stroke="${EDGE}" stroke-width="4.600" stroke-linecap="round"><path d="M-9-2v18M-5 2v17M-12 0v12"/></g><g stroke="${c}" stroke-width="3.200" stroke-linecap="round"><path d="M-9-2v18M-5 2v17M-12 0v12"/></g>`,g(cap)],
 ()=>[g('<path d="M2-10.500C-13-13-14 3-11 14-6 20 4 19 6 13 8 10 4 9 3 9z"/>'),g('<path d="M7.500-6A10.300 10.300 0 1 0 1.500 10.300C5 10.300 6 9 6 8 1 8-1 4-1 0 0-4 4-6 7.500-6z"/>')],
 ()=>['',g('<path d="M8-6C9-15 3-21-3-20-1-17-2-16-6-18-5-14-7-13-11-13-8-10-9-8-12-6-9-5-9-2-10 2-5 3-5-3-2-6 1-8 5-8 8-6z"/>')],
 ()=>['',g('<circle cx="-7.500" cy="-10" r="5"/><circle cx="3" cy="-11.500" r="4.600"/>'+cap)],
 ()=>[g('<path d="M-8 0C-16 0-17 10-13 24-9 22-8 12-6 4z"/><path d="M-3 4C-8 8-7 16-5 23-1 20-1 10 0 5z"/>'),g(cap)+'<path d="M-9 2l3 3" stroke="#ff6685" stroke-width="2.500" stroke-linecap="round"/>'],
 ()=>[g('<path d="M-3-6C-13-6-11 4-15 10-17 15-13 20-7 19-3 17-3 10-1 5z"/>'),g(cap)]][k]()};
/* faceOn: shut (eyes), m (talk, joy, work or sleep) and how far open a talking mouth is. */
const faceOf=(l,c)=>{const d='#1c181d',hc=HUES[l.hc],m=faceOn||{};return`<circle cx="-1.500" cy="1.500" r="2" fill="${shade(c,.85)}"/>${m.shut?`<path d="M1.200-.6q1.800 ${m.m==='joy'?-1.800:1.500} 3.700 0M6-.6q1.200 ${m.m==='joy'?-1.600:1.300} 2.500 0" stroke="${d}" stroke-width="1.100" fill="none" stroke-linecap="round"/>`:`<g fill="#fff"><ellipse cx="3" cy="-.5" rx="1.900" ry="2.200"/><ellipse cx="7.200" cy="-.5" rx="1.400" ry="2.200"/></g><g fill="${d}"><circle cx="3.500" cy="-.4" r="1.200"/><circle cx="7.500" cy="-.4" r="1"/></g>`}${m.m==='work'?`<path d="M.8-4.200l3.800 1.300M9.300-4l-2.700 1.100" stroke="${d}" stroke-width="1.200" stroke-linecap="round"/>`:''}${l.fh===1?`<path d="M-3 3C-2 9 4 10 8 4 5 3 1 4-3 3z" fill="${hc}" opacity=".45"/>`:l.fh===4?`<path d="M-4 1C-5 12 5 14 9 5 8 3.500 6 2.500 4 3 1 3.500-1 3-1.500 0z" fill="${hc}" stroke="${EDGE}" stroke-width=".7"/>`:l.fh===3?`<path d="M3 6C3 11 8 11 8.300 5.500 7 7 5 7 3 6z" fill="${hc}"/>`:''}${l.fh>1?`<path d="M2.500 4.200C4 2.400 7 2.300 9 3.600 8 5 4.500 5.200 2.500 4.200z" fill="${hc}"/>`:''}${m.m==='talk'?`<ellipse cx="5.500" cy="5.300" rx="1.700" ry="${(.5+1.500*m.open).toFixed(1)}" fill="#5a1f2a"/>`:m.m==='joy'?`<path d="M2.800 4.100q3 .8 5.500-.2-.4 3.900-2.900 3.900-2.300 0-2.600-3.700z" fill="#5a1f2a"/><path d="M3.300 4.600q2.300.5 4.400-.1" stroke="#fff" stroke-width="1"  fill="none"/>`:m.m==='work'?`<rect x="3.200" y="4.300" width="4.500" height="1.900" rx=".8" fill="#fff" stroke="${d}" stroke-width=".6"/>`:m.m==='sleep'?'<ellipse cx="6" cy="5.200" rx="1" ry="1.200" fill="#5a1f2a"/>':`<path d="M3.500 5q2 1.700 4 .2" stroke="${l.fh===4?'#f7f1ee':shade(c[0]==='#'?c:'#b9a9a4',.45)}" stroke-width="1.100" fill="none" stroke-linecap="round"/>`}${l.gl===4?'<g fill="#ff3fa4" stroke="#fff" stroke-width=".6"><path d="M2.800 3.500C-3-1-.5-4.500 2.800-2 6-4.500 8-1 2.800 3.500z"/><path d="M8 3C4.500-1 6.500-4 8.300-2 10.500-3.800 11.500-1 8 3z"/></g><path d="M0-1H-4" stroke="#ff3fa4" stroke-width="1.200"/>':l.gl===5?`<path d="M-8-5 9-3.500" stroke="${d}" stroke-width="1.200"/><path d="M.5-3.500h6c.5 5-1.500 6-3 6S0 1.500.5-3.500z" fill="${d}"/>`:l.gl?`<g stroke="${d}" stroke-width="1.200" fill="${l.gl===3?d:'rgba(255,255,255,.25)'}">${l.gl===1?'<circle cx="3" cy="-.5" r="3"/><circle cx="8" cy="-.5" r="2.300"/>':'<rect x="0" y="-3" width="5.500" height="5" rx="1.200"/><rect x="6.300" y="-3" width="3.800" height="5" rx="1"/>'}<path d="M0-1H-3" fill="none"/></g>`:''}`};
/* Long hair hangs down, whichever way the head is turned, and rests on the floor when there's no room under it. */
const hangs=(k,hd,a)=>{if(![4,5,6,8,10,11,15,16].includes(k))return'';a=((a+180)%360+360)%360-180;const room=131-hd[1],w=Math.max(0,Math.min(1,(room-11)/9));return`<g transform="translate(${hd[0].toFixed(1)} ${hd[1].toFixed(1)}) rotate(${((Math.abs(a)>130?-80:a+hairOn)*(1-w)).toFixed(1)}) scale(1 ${Math.min(1,w?Math.max(.5,room/Math.max(room,TIP[k]*w)):1).toFixed(2)})" stroke="none">`};
/* Shirts, drawn over the body as if it stood up straight: the hip at 0,0, the shoulders at 0,-38, the front to the right. */
const SLEEVE=[1,2,0,2,1,2,2,2,0,1,2];
const shirtOn=(k,c)=>{const W='#f7f1ee',b=(y,h,f,x='')=>`<path d="M-6.500 ${y}h13v${h}h-13z" fill="${f}"${x}/>`;return[,,,,[-34,-26,-18,-10,-2].map(y=>b(y,4,c===DYE[0]?'#34437c':W)).join(''),[-35,-25,-15,-5].map(y=>b(y,4,'#17141c',' opacity=".4"')).join('')+'<path d="M-3.500-38v40M3-38v40" stroke="#17141c" stroke-width="2" opacity=".35"/>',b(-3,5,W)+`<path d="M4.500-37V-3" stroke="${W}" stroke-width="1.200"/><path d="M-3-30h5v6h-5z" fill="#ffd166"/>`,`<path d="M4-36V0" stroke="#c9c2c4" stroke-width="1.300"/><path d="M-3-36V-2" stroke="#fff" stroke-width="1.500" opacity=".25"/><path d="M0-41l7 1-3 7z" fill="${shade(c,.6)}" stroke="#c9c2c4" stroke-width=".7"/>`,`<text x="0" y="-13" text-anchor="middle" font-size="13" font-weight="800" fill="${c===DYE[0]?'#cf4146':W}">7</text>`,b(-38,10,'#8a5cd0')+b(-29,10,'#ff6685')+b(-19,10,'#f2a65a')+b(-9,11,'#ffd166')+'<circle cx="0" cy="-9" r="4.500" fill="#fff3c4"/>',`<path d="M7-39v20L0-40z" fill="${W}"/><path d="M5-37l1.500 2v12l-2-3z" fill="#cf4146"/><circle cx="4.500" cy="-13" r="1" fill="#ffd166"/>`][k]||''};
const suitPts=p=>{const sh=[p.h[0]+38*Math.cos(rad(p.t)),p.h[1]+38*Math.sin(rad(p.t))];return{h:p.h,sh,hd:[sh[0]+14.500*Math.cos(rad(p.n)),sh[1]+14.500*Math.sin(rad(p.n))],n:p.n,t:p.t}};
const drawFig=(a,b,f,o={})=>{
  const p=mixP(a,b,f),[w0,w1]=suitOn||hatOn?dressFig(suitPts(p)):['',''],TX=suitOn==='gator'?'#57b96a':'var(--text)',sh=[p.h[0]+38*Math.cos(rad(p.t)),p.h[1]+38*Math.sin(rad(p.t))],hd=[sh[0]+14.500*Math.cos(rad(p.n)),sh[1]+14.500*Math.sin(rad(p.n))];
  const arm=q=>limb(sh,q,20,19,p.eb),leg=q=>limb(p.h,q,25,25,p.kb),[e1,h1]=arm(p.H),[e2,h2]=arm(p.H2),[k1,f1]=leg(p.F),[k2,f2]=leg(p.F2);
  const ln=(c,w,...q)=>`<path d="M${q.map(P).join('L')}" stroke="${c}" stroke-width="${w}"/>`,toe=(q,f,t)=>{const x=t[0]-f[0],y=t[1]-f[1],d=Math.hypot(x,y)||1;return[f[0]+x/d*9,f[1]+y/d*9]};
  const bell=(q,v)=>v?`<g fill="var(--a)" stroke="none"><rect x="${(q[0]-7).toFixed(1)}" y="${(q[1]-9).toFixed(1)}" width="14" height="6" rx="2"/><rect x="${(q[0]-2).toFixed(1)}" y="${(q[1]-5).toFixed(1)}" width="4" height="14"/><rect x="${(q[0]-7).toFixed(1)}" y="${(q[1]+7).toFixed(1)}" width="14" height="6" rx="2"/></g>`:`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="8" fill="var(--a)" stroke="none"/><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="2.500" fill="var(--bg)" stroke="none"/>`;
  const L=lookOn&&suitOn!=='gator'?lookOn:null,sk=L&&TONE[L.sk],tc=L&&DYE[L.tc],bc=L&&DYE[L.bc],beach=suitOn==='shirt',mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
  const legIn=(k,q,t,dim)=>{const c=x=>dim?shade(x):x,w=toe(0,q,t);return ln(EDGE,11.200,p.h,k,q,w)+(L.bt===1||L.bt===2?ln(c(sk),8.500,p.h,k,q)+(L.bt===1?ln(c(bc),10,p.h,mid(p.h,k,.9)):''):ln(c(bc),9,p.h,k,q)+(L.bt===3?ln(c('#f7f1ee'),2,p.h,k,q):L.bt===4?ln(c(sk),4,mid(p.h,k,.94),mid(k,q,.08)):''))+ln(c('#f7f1ee'),8,q,w)};
  const armIn=(e,q,dim)=>{const c=x=>dim?shade(x):x,l=beach?1:SLEEVE[L.tp],y=beach?'#2a9db0':L.tp===6?'#f7f1ee':L.tp===9?'#8a5cd0':tc;return ln(EDGE,10,sh,e,q)+ln(c(sk),7.800,sh,e,q)+(l===2?ln(c(y),8.400,sh,e,mid(e,q,.72)):l?ln(c(y),9.400,sh,mid(sh,e,.7)):'')};
  const turn=`<g transform="translate(${hd[0].toFixed(1)} ${hd[1].toFixed(1)}) rotate(${(p.n+90).toFixed(1)})" stroke="none">`,bare=L&&suitOn!=='mask',[hb,hf]=bare?hairOf(L.hs,HUES[L.hc],L):['',''],drop=bare?hangs(L.hs,hd,p.n+90):'';
  const ball=o.ball&&[0,1,2].map(i=>o.ball[0][i]+(o.ball[1][i]-o.ball[0][i])*f),G='#8b838e',far=o.flat?TX:suitOn==='gator'?'#357f47':'#8f8792';
  return`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${o.air?'':ln(G,3,[14,134],[186,134])}${o.wall?ln(G,5,[o.wall,20],[o.wall,132]):''}${ball?`<circle cx="${ball[0].toFixed(1)}" cy="${ball[1].toFixed(1)}" r="${ball[2]-1}" fill="#4a4350" stroke="var(--a)" stroke-width="3"/>`:''}${o.chair?ln(G,5,[o.chair[0],o.chair[2]-34],[o.chair[0],131])+ln(G,5,[o.chair[0],o.chair[2]],[o.chair[1],o.chair[2]],[o.chair[1]-2,131]):''}${o.bench?ln(G,5,[o.bench[0],o.bench[2]],[o.bench[1],o.bench[2]])+ln(G,5,[o.bench[0]+4,o.bench[2]],[o.bench[0]+4,131])+ln(G,5,[o.bench[1]-4,o.bench[2]],[o.bench[1]-4,131]):''}
${o.db==='h'?bell(h2):''}${L?armIn(e2,h2,!o.flat)+legIn(k2,f2,p.T2,!o.flat):ln(far,8,sh,e2,h2)+ln(far,9,p.h,k2,f2,toe(p.T2,f2,p.T2))}${o.rail?ln(G,5,[o.rail[0],o.rail[2]],[o.rail[1],o.rail[2]])+ln(G,5,[o.rail[0]+6,o.rail[2]],[o.rail[0]+6,131])+ln(G,5,[o.rail[1]-6,o.rail[2]],[o.rail[1]-6,131]):''}${w0}${L?`${hb?(drop||turn)+hb+'</g>':''}${ln(EDGE,15.200,p.h,sh)}${ln(sk,7,sh,hd)}${legIn(k1,f1,p.T)}${ln(tc,13,p.h,sh)}${L.tp>3&&!beach?`<g transform="translate(${P(p.h)}) rotate(${(p.t+90).toFixed(1)})" stroke="none">${shirtOn(L.tp,tc)}</g>`:''}${L.bt===2?`<path d="M${P(p.h)}L${P(mid(p.h,k1,.8))}L${P(mid(p.h,k2,.8))}Z" fill="${bc}" stroke="${bc}" stroke-width="11"/>`:ln(bc,11,p.h,mid(p.h,k1,.2))}${L.tp===3?ln(shade(tc[0]==='#'?tc:'#c9c2c4',.85),7,[sh[0]-3,sh[1]-2],[sh[0]-7,sh[1]+4]):''}${turn}<circle r="9" fill="${sk}" stroke="${EDGE}" stroke-width=".9"/>${bare?faceOf(L,sk)+hf:''}</g>`:`${ln(TX,13,p.h,sh)}${ln(TX,9,p.h,k1,f1,toe(0,f1,p.T))}<circle cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="9" fill="${TX}"/>`}${w1}${o.db==='v'?bell(h1,1):''}${ln('var(--bg)',11,[sh[0]*.8+e1[0]*.2,sh[1]*.8+e1[1]*.2],e1,h1)}${L?armIn(e1,h1):ln(TX,8,sh,e1,h1)}${o.bar?`<circle cx="${o.bar[0]}" cy="${o.bar[1]}" r="6" fill="${G}"/>`:''}${o.db==='h'||o.db==='h1'?bell(h1):''}${o.book?`<g transform="translate(${P(h1)}) rotate(14)" stroke="${EDGE}" stroke-width="1.200"><path d="M-1 5-6-13 4-10 6 7z" fill="#f7f1ee"/><path d="M6 7 4-10 16-15 17 2z" fill="var(--a)"/></g>`:''}</g>`};
/* How to do each strength move: where to start, what to do, and what to watch or how to make it easier. */
const HOW={
 'Reading time':['Pick a book, a magazine or a comic. An audiobook counts too.','Get comfortable and read until it beeps.','Keep the app open next to you, so it can keep the time.'],
 'Jumping jacks':['Stand tall with your feet together and your arms by your sides.','Jump your feet out wide as your arms swing up over your head, then jump back in.','Land softly with your knees a little bent. Easier: step out to one side at a time.'],
 'High knees':['Stand tall with your feet under your hips.','Run on the spot and bring each knee up to about hip height, one step for every tick.','Stay on the balls of your feet and swing your arms. Easier: march instead.'],
 'Mountain climbers':['Hands on the floor under your shoulders, body in one straight line.','Pull one knee toward your chest, then swap legs, one step for every tick.','Keep your hips low. Easier: put your hands on a couch or a counter.'],
 'Shadow boxing':['Left foot in front, hands up by your chin, knees soft. Swap sides if you’re left-handed.','Listen for the combo, then throw it with the figure. Nothing to hit, only air.','Jab: front hand, straight out. Cross: back hand, straight out. Hook: front hand, around the side. Uppercut: back hand, up from below. Duck: bend your knees.'],
 'Squats':['Stand with your feet shoulder-width apart, toes turned out a little.','Push your hips back and bend your knees until your thighs are almost level, then stand up tall.','Keep your heels down and your knees in line with your toes. Easier: don’t go as low.'],
 'Push-ups':['Hands on the floor just wider than your shoulders, body in one straight line.','Bend your elbows until your chest is a few inches off the floor, then push back up.','Don’t let your hips sag. Easier: put your knees down, or your hands on a counter.'],
 'Glute bridges':['Lie on your back, knees bent, feet flat and close to your hips.','Press through your heels and lift your hips until your body is straight from shoulders to knees, then lower.','Squeeze at the top for a second. Lift with your hips, not your lower back.'],
 'Lunges':['Stand tall with your feet hip-width apart.','Take a big step forward and lower until your back knee is just above the floor, then push back to standing.','Swap legs each rep. Easier: hold on to a wall and take a smaller step.'],
 'Calf raises':['Stand tall and rest your fingertips on a wall.','Push up onto your toes as high as you can, pause, then take 2 seconds to lower your heels.','Keep your knees straight and don’t bounce.'],
 'Chair dips':['Sit on the edge of a chair that won’t slide. Hands beside your hips, then move your hips off the seat.','Bend your elbows straight back and lower your hips toward the floor, then press up.','Stop when your elbows reach a right angle. Easier: bring your feet closer.'],
 'Plank':['Forearms on the floor, elbows under your shoulders, legs straight behind you on your toes.','Hold your body in one straight line from head to heels, and keep breathing.','Tighten your belly so your hips don’t drop. Easier: put your knees down.'],
 'Side plank':['Lie on your side, elbow under your shoulder, one foot on top of the other.','Lift your hips so your body makes a straight line, and hold. Switch sides halfway.','Don’t let your hips sink. Easier: bend your knees and rest on the lower one.'],
 'Pull-ups':['Hang from the bar with your palms facing away, hands a little wider than your shoulders.','Pull your elbows down until your chin is over the bar, then take 3 seconds to lower.','Easier: step up on a chair to start at the top, and only do the slow way down.'],
 'Chin-ups':['Hang from the bar with your palms facing you, hands shoulder-width apart.','Pull your chest up toward the bar until your chin is over it, then take 3 seconds to lower.','Easier: step up on a chair to start at the top, and only do the slow way down.'],
 'Hanging knee raises':['Hang from the bar with straight arms and your legs together.','Lift your knees up to hip height, pause, then lower them slowly.','If you start to swing, stop and let your body settle.'],
 'Dead hang':['Hold the bar with your palms facing away, hands shoulder-width apart.','Let your body hang with straight arms, and breathe slowly.','Step down before your grip gives out. Easier: keep your toes on a chair.'],
 'Dips':['Hold the bars and push up until your arms are straight.','Lean forward a little and bend your elbows until they reach a right angle, then press back up.','Keep your shoulders away from your ears. Easier: keep your feet on the floor to take some weight.'],
 'Bar support hold':['Hold the bars and push up until your arms are straight.','Stay up with your shoulders pushed down, away from your ears, and hold.','Easier: rest your toes on the floor.'],
 'Support knee raises':['Hold the bars and push up until your arms are straight.','Lift both knees up to hip height, pause, then lower them slowly.','Keep your shoulders down and don’t swing.'],
 'Ball wall squats':['Put the ball between your lower back and a wall. Walk your feet forward a step.','Bend your knees and let the ball roll up your back until your thighs are almost level, then stand up.','Keep leaning on the ball the whole time, with your heels down.'],
 'Ball crunches':['Lie back with the ball under your lower back, feet flat and wide apart, fingertips by your ears.','Curl your shoulders up off the ball, pause, then lower slowly.','Look at the ceiling so you don’t pull on your neck.'],
 'Ball hamstring curls':['Lie on your back with your heels on the ball, then lift your hips.','Bend your knees to roll the ball in toward you, then straighten your legs to roll it out.','Keep your hips up the whole time. Easier: lower them between reps.'],
 'Ball plank':['Kneel behind the ball, forearms on top of it, then step your feet back.','Hold your body in one straight line from head to heels, and keep breathing.','Feet wider apart makes it steadier. Easier: keep your knees on the floor.'],
 'Goblet squats':['Hold one dumbbell upright against your chest with both hands. Feet shoulder-width apart.','Push your hips back and squat until your thighs are almost level, then stand up tall.','Keep your chest up and your heels down.'],
 'Dumbbell rows':['Rest one hand on a chair or bench and lean forward with a flat back, the dumbbell hanging below your shoulder.','Pull the dumbbell up to your hip, elbow close to your side, then lower it slowly.','Do half on each side. Don’t twist your body to lift it.'],
 'Shoulder press':['Stand tall with a dumbbell at each shoulder, palms facing forward.','Press both straight up until your arms are straight, then lower them back to your shoulders.','Tighten your belly so your lower back doesn’t arch.'],
 'Floor press':['Lie on your back, knees bent. Hold the dumbbells over your chest, upper arms resting on the floor.','Press both up until your arms are straight, then lower until your upper arms touch the floor.','Keep your wrists straight, right above your elbows.'],
 'Dumbbell deadlifts':['Stand with your feet hip-width apart, a dumbbell in each hand in front of your thighs.','Push your hips back and slide the weights down your legs to mid-shin, then stand up tall.','Keep your back flat and your knees soft. You should feel the back of your legs.'],
 'Dumbbell swings':['Feet wider than your shoulders. Hold one dumbbell by the end with both hands.','Swing it back between your legs, then snap your hips forward so it floats up to chest height.','The power comes from your hips. Your arms only guide it.'],
 'Weighted lunges':['Stand tall with a dumbbell in each hand by your sides.','Take a big step forward and lower until your back knee is just above the floor, then push back to standing.','Swap legs each rep and keep your chest up.'],
 'Curls':['Stand tall with a dumbbell in each hand, palms facing forward.','Bend your elbows to bring the weights up to your shoulders, then lower them slowly.','Keep your elbows by your sides and don’t swing.']};
const cueOf=m=>HOW[m.name]?.[1]??LIB.focus['One activity'].find(x=>x.name===m.name)?.cue??m.cue??'';
/* Focus: poses and prompts that change while the clock runs. [pose, what to do, seconds]. With even, they share the time equally. */
const SUN=[['tall','Breathe out. Stand tall.',6],['arms','Breathe in. Reach up.',5],['fold','Breathe out. Fold forward.',5],['half','Breathe in. Lift halfway, back flat.',5],['plank','Breathe out. Step back to a plank.',5],['cobra','Lower down. Breathe in and lift your chest.',6],['dog','Breathe out. Hips up and back. Stay for 3 breaths.',18]],
 HOME=[['half','Step forward. Breathe in, back flat.',6],['fold','Breathe out. Fold forward.',5],['arms','Breathe in. Come up and reach.',5]];
const GUIDE={
 'Sun salutations':{steps:[...SUN,...HOME]},
 'Yoga flow':{end:['rest','Lie down, close your eyes and rest.',45],steps:[...SUN,['lunge','Right foot forward into a low lunge. Reach up.',18],['warrior','Rise into warrior two. Look over your front hand.',18],['dog','Hands down. Back to downward dog.',10],['lunge','Left foot forward into a low lunge. Reach up.',18],['warrior','Rise into warrior two. Look over your front hand.',18],['child','Knees down. Rest in child’s pose.',18],...HOME]},
 'Full-body stretch':{even:1,steps:[['fold','Fold forward and let your head hang.'],['lunge','Right foot forward. Sink into your hips.'],['lunge','Left foot forward. Sink into your hips.'],['dog','Hips up and back. Press your heels down.'],['cobra','Lie on your front and lift your chest.'],['child','Sit back on your heels and reach forward.'],['seated','Sit with your legs out and reach for your toes.'],['rest','Lie on your back and breathe.']]},
 'Body scan':{even:1,steps:['Your feet. Let them go heavy.','Your legs and knees.','Your hips and lower back.','Your belly. Feel it rise and fall.','Your chest and shoulders.','Your arms and hands.','Your neck, jaw and face.','Your whole body, all at once.'].map(x=>['rest',x])}};
/* Breathing: seconds in, hold, out, hold. */
const BREATH={'Box breathing':[4,4,4,4],'Sit and breathe':[4,0,6,0]};
/* Videos open on YouTube. [id, title, whose, minutes] */
const VIDS={'Yoga flow':[['4pKly2JojMw','Morning full body stretch','Yoga with Kassandra','10 min'],['KsVwAs9LriQ','Flexibility full body flow','Yoga with Kassandra','10 min'],['GCIZtxfAfsY','Morning flexibility flow','Yoga with Kassandra','10 min']],
 'Full-body stretch':[['4pKly2JojMw','Morning full body stretch','Yoga with Kassandra','10 min'],['LLLwBlNabxQ','Evening wind down stretch','YouTube','10 min']],
 'Sit and breathe':[['inpok4MKVLM','Anywhere at all','Goodful','5 min','A quick reset you can do wherever you are.'],
 ['ENYYb5vIMkU','Start your day','Goodful','10 min','For the morning, before the day gets going.'],
 ['z6X5oEIg6Ak','For stress','Goodful','10 min','For when the day has been a lot.'],
 ['O-6f5wQXSu8','For anxiety','Goodful','10 min','Talked through by a mindfulness coach, to settle nerves.'],
 ['aEqlQvczMJQ','For sleep','Goodful','10 min','For bedtime, to help you drift off.'],
 ['j7d5Plai03g','An everyday one','Goodful','10 min','A steady one to come back to any day.'],
 ['U9YKY7fdwyg','For beginners','Goodful','10 min','A first one, if you’re new to this.'],
 ['Y3aQ42jveBU','A walk on the beach','Think Different','10 min','Picture the beach and let the stress go out with the tide.'],
 ['8v8Gl4wDWkc','Body scan','Yoga Upload','5 min','Head to toe, noticing one part at a time.'],
 ['jE842BeeUNI','Loving kindness','Buddha Motivation','5 min','Kind wishes for yourself, then for everyone else.'],
 ['ausxoXBrmWs','For focus','Declutter The Mind','10 min','Clear the clutter before something that needs your brain.'],
 ['4tZUu_yZizQ','For overthinking','Declutter The Mind','10 min','Only a voice, no music, for a head that won’t stop.']]};
const IC={strength:'<path d="M12 21.200C6.400 16.900 1.800 13 1.800 8.400 1.800 5.300 4.200 3 7.100 3c2 0 3.800 1 4.900 2.700C13.100 4 14.900 3 16.900 3c2.900 0 5.300 2.300 5.300 5.400 0 4.600-4.600 8.500-10.200 12.800z"/>',cardio:'<path d="M14.200 1.200 4 13.600a.7.7 0 0 0 .6 1.200h5.700L8.700 22.200c-.2.8.7 1.200 1.200.6L20 10.500a.7.7 0 0 0-.6-1.200h-5.600l1.700-7.500c.1-.8-.8-1.200-1.300-.6z"/>',focus:'<path fill-rule="evenodd" d="M12 4.500c4.800 0 8.700 2.700 10.900 6.700.3.500.3 1.100 0 1.600-2.200 4-6.100 6.700-10.900 6.700S3.300 16.800 1.100 12.800a1.700 1.700 0 0 1 0-1.600C3.300 7.200 7.200 4.500 12 4.500zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/><circle cx="12" cy="12" r="2.700"/>'};

const $=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),copy=o=>JSON.parse(JSON.stringify(o));

/* ---------- saved data: kept in this browser first, then in the account ---------- */
/* Set only in the Android app, which brings its own storage and sharing (shim.js). */
const APP=window.goodformApp;
const KEY='goodform1',VERSION='17, December 25';
let D={uid:null,log:{},cfg:{},todo:[]},col=null,sync='wait',flushing=false,retry=0;
try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&c.log)D=Object.assign(D,c)}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
const good=(r,n=3)=>r&&Array.isArray(r.moves)&&r.moves.length===n?r:null,names=r=>r.moves.map(m=>m.name).join('|');
/* cfg[track] held the one routine of the first version. It is now either an edit of a built-in workout, or "My own". */
const oldAs=t=>t!=='focus'&&good(D.cfg[t])&&Object.keys(WK[t]).find(k=>names(WK[t][k])===names(D.cfg[t]));
const own=t=>good(D.cfg[t+'_own'],PARTS[t])||(!oldAs(t)&&good(D.cfg[t],PARTS[t]))||null;
const picked=t=>{const p=D.cfg['pick_'+t];return p==='own'?own(t)?'own':Object.keys(WK[t])[0]:WK[t][p]?p:own(t)&&!p?'own':Object.keys(WK[t])[0]};
const routine=(t,k=picked(t))=>k==='own'?{name:'My own',gear:'',...own(t)}:{...WK[t][k],...(good(D.cfg[t+'_'+k],PARTS[t])||(oldAs(t)===k?D.cfg[t]:null)),name:WK[t][k].name,gear:WK[t][k].gear};
const store=(t,k,r)=>{const{name,gear,...x}=r;push('settings',{r:{[t+'_'+k]:x}})};
const slug=n=>'lb_'+n.toLowerCase().replace(/[^a-z0-9]+/g,'_').slice(0,40),weight=m=>D.cfg[slug(m.name)]??m.lb??0;
const PLATES=[5,7.5,10,12.5,15,17.5,20,22.5,25,30,35,40,45,50,52.5];
const apply=(doc,patch)=>{if(doc==='settings')Object.assign(D.cfg,patch.r);else Object.assign(D.log,patch.e)};
function push(doc,patch){patch=copy(patch);apply(doc,patch);D.todo.push({doc,patch});keep();flush();syncDuo();sendPlan();if(APP?.beta?.on())setTimeout(spread,300)}
const put=(id,e)=>push('log-'+dayOf(e.t??e.from??dayStart(e.day)).slice(0,7),{e:{[id]:e}});
/* An entry stays in the month it was first written to. */
const monthOf={};
function edit(id,change){const e={...D.log[id],...change};const doc=monthOf[id]||'log-'+dayOf(e.at??e.t??e.from??dayStart(e.day)).slice(0,7);push(doc,{e:{[id]:e}})}
async function flush(){
  if(!col||flushing)return paintSync();flushing=true;clearTimeout(retry);
  try{while(D.todo.length){const o=D.todo[0],ref=col.doc(o.doc),s=await ref.get();
      if(s.exists)await ref.update(o.patch);else if(s.metadata?.fromCache)throw{code:'unavailable'};else await ref.set(o.patch);
      D.todo.shift();keep()}sync='ok'}
  catch(e){sync=e?.code==='invalid_argument'||e?.code==='quota_exceeded'||e?.code==='revoked'?'off':'late';if(sync==='late')retry=setTimeout(flush,8000)}
  flushing=false;paintSync();
}
const SYNC={ok:APP?'Saved on this phone.':'Saved to your Claude account.',wait:'Connecting to your saved levels…',late:'Saved on this device. It will sync when you’re back online.',off:'Saved in this browser only.'};
const paintSync=()=>{const n=$('#sync');if(n){const t=SYNC[sync];n.textContent=t;n.hidden=/^Saved (on this phone|to your)/.test(t)}};
async function connect(){
  const late=setTimeout(()=>{if(sync==='wait'){sync='late';refresh();paintSync()}},10000);
  try{
    const use=n=>window.claude?.use?claude.use(n):null,[db,user]=await Promise.all([use('db'),use('user')]),id=user&&await user.id();
    if(!db||!id){sync='off';clearTimeout(late);refresh();return paintSync()}
    if(D.uid&&D.uid!==id)D={uid:id,log:{},cfg:{},todo:[]};D.uid=id;keep();
    col=db.collection('data/users/'+id);
    col.onSnapshot(q=>{
      for(const d of q.docs){const b=d.data()||{};if(d.id==='settings')Object.assign(D.cfg,b.r);else for(const k in b.e||{}){D.log[k]=b.e[k];monthOf[k]=d.id}}
      for(const o of D.todo)apply(o.doc,o.patch);
      if(!q.metadata.fromCache){loaded=true;clearTimeout(late);syncDuo();sendPlan();if(!D.todo.length)sync='ok';else flush()}
      keep();refresh();paintSync();
    },()=>{clearTimeout(late);sync='off';paintSync()});
    me=id;people=user;Promise.resolve(user.isOwner?.()).then(o=>{owner=!!o});watchDuo(db);loadNames();
    flush();
  }catch{clearTimeout(late);sync='off';refresh();paintSync()}
}
addEventListener('online',flush);

/* ---------- small helpers ---------- */
const now=()=>Date.now(),today=()=>dayOf(now());
const gauge=(f,icon,w=11,label='',parts=1,low=false)=>{
  const R=50-w/2,C=2*Math.PI*R,gap=parts>1?(w+4)/C*360:0,span=(270-gap*(parts-1))/parts,L=C*span/360;
  return`<div class="gauge"${label?` role="img" aria-label="${label}"`:''}><svg viewBox="0 0 100 100" fill="none" stroke-width="${w}" stroke-linecap="round">${Array.from({length:parts},(_,i)=>{const x=clamp(f*parts-i,0,1);return`<g transform="rotate(${135+i*(span+gap)} 50 50)"><circle class="t" cx="50" cy="50" r="${R}" stroke-dasharray="${L} 999"/><circle class="f" cx="50" cy="50" r="${R}" stroke-dasharray="${L} 999" stroke-dashoffset="${L*(1-x)}" ${x<=.005?'opacity="0"':''}/></g>`}).join('')}${icon?`<svg ${low?'x="38" y="76" width="24" height="24"':'x="24" y="24" width="52" height="52"'} viewBox="0 0 24 24" fill="currentColor">${IC[icon]}</svg>`:''}</svg></div>`};
const setGauge=(el,f)=>{const c=el.querySelector('.f'),L=parseFloat(c.getAttribute('stroke-dasharray'));c.setAttribute('stroke-dashoffset',L*(1-clamp(f,0,1)));c.setAttribute('opacity',f<=0?0:1)};
const dayName=(t,night)=>{const n=Math.round((dayStart(dayOf(t))-dayStart(today()))/864e5);return n<=0?(night?'tonight':'today'):n===1?'tomorrow':n<7?new Date(dayStart(dayOf(t))).toLocaleDateString('en-US',{weekday:'long'}):new Date(dayStart(dayOf(t))).toLocaleDateString('en-US',{month:'short',day:'numeric'})};
const hikeOn=t=>t==='cardio'&&!!APP?.hike&&D.cfg.pick_cardio==='hike',title_=t=>hikeOn(t)?'Hike':routine(t).name;
const partial=t=>hikeOn(t)?undefined:items(D.log,'w').filter(e=>e.track===t&&!e.done&&dayOf(e.t)===today()&&e.sets.length&&e.need===PARTS[t]*routine(t).rounds&&(e.wk||Object.keys(WK[t])[0])===picked(t)).sort((a,b)=>b.t-a.t)[0];
const S=t=>{
  const s=replay(t,D.log,now()),p=partial(t);
  s.t=t;s.rest=s.gap===0;s.parts=PARTS[t]*routine(t).rounds;s.done=s.rest?s.parts:p?p.sets.length:0;s.part=p;s.hold=!!paused(D.log);s.risk=!s.hold&&s.skip==='lose';
  s.txt=s.rest?'Workout complete. Time to rest and recover.':p?p.sets.length+' of '+p.need+' parts done':s.hold?'Paused':s.risk?'Loses a day if you skip':s.skip?'A rest day if you skip':'Ready when you are';
  s.next=s.level===4?`${s.days} of 7 days held`:`${s.days} of 7 days to level ${s.level+1}`;
  return s};
/* The circle is the week: one piece for each day toward the next level. The line is today: one piece for each part. */
const circle=(s,w)=>gauge(s.days/7,s.t,w,s.next,7);
const line=s=>`<div class="bits" role="img" aria-label="${s.done} of ${s.parts} part${s.parts>1?'s':''} done today">${Array.from({length:s.parts},(_,i)=>`<i${i<s.done?' class="on"':''}></i>`).join('')}</div>`;
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const clock=x=>x<100?x+' s':Math.floor(x/60)+':'+p2(x%60);
const lbs=m=>m.lb!=null&&weight(m)>0?weight(m)+' lb':'';
const amt=(m,l)=>m.kind==='reps'?target(m,l)+'':clock(target(m,l));
let loaded=false,toastT;const toast=(msg,act,fn)=>{const t=$('#toast');clearTimeout(toastT);t.textContent='';const s=document.createElement('span');s.textContent=msg;t.append(s);if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{t.hidden=true;fn()};t.append(b)}t.hidden=false;toastT=setTimeout(()=>t.hidden=true,6000)};

/* Every moving figure on the page is drawn from here, about 30 times a second, and only while the page shows one. */
const calm=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch{return false}},ease=x=>(1-Math.cos(Math.PI*x))/2;
const FRAME='viewBox="10 -14 180 170"',figSvg=(name,live='')=>FIG[name]?`<svg class="fig" ${FRAME} data-fig="${esc(name)}"${live} aria-hidden="true">${drawFig(FIG[name][0],FIG[name][1],0,FIG[name][2])}</svg>`:'';
/* Which pose or prompt a guided activity is at. */
const guideAt=(m,at,goal)=>{const g=GUIDE[m.name];if(!g)return null;const n=g.steps.length;
  if(g.even){const each=goal/n,i=Math.min(n-1,Math.floor(at/each));return{i,k:i,s:g.steps[i],b:g.steps[Math.max(0,i-1)],into:at-i*each}}
  if(g.end&&at>=goal-g.end[2])return{i:-1,k:'end',s:g.end,b:g.steps[n-1],into:at-(goal-g.end[2])};
  const all=g.steps.reduce((a,x)=>a+x[2],0),lap=Math.floor(at/all);let x=at-lap*all,i=0;while(i<n-1&&x>=g.steps[i][2]){x-=g.steps[i][2];i++}
  return{i,k:lap+'.'+i,s:g.steps[i],b:g.steps[i?i-1:lap?n-1:0],into:x}};
/* How full the breath is, 0 to 1, and which part of it this is. */
const breathAt=(name,at)=>{const b=BREATH[name];if(!b)return null;let x=at%b.reduce((a,c)=>a+c,0),i=0;while(x>=b[i]){x-=b[i];i++}
  return{i,left:Math.ceil(b[i]-x),full:i===0?ease(x/b[0]):i===1?1:i===2?1-ease(x/b[2]):0,say:['Breathe in','Hold','Breathe out','Hold'][i]}};
/* What the exercise figure's face and hair do. In the last few reps or seconds it starts to work: gritted teeth and a little sweat. */
const hairs_=new WeakMap();let wet=null;
const feel=(e,a,b,m,ts)=>{const q=hairs_.get(e)||hairs_.set(e,{}).get(e),name=e.dataset.fig,tired=m&&W.phase==='go'&&(m.kind==='reps'?count()>=W.goal-3&&W.goal>5:count()>=W.goal-8&&W.goal>19),x=TEMPO[name]?ts/1000/TEMPO[name]%1:name==='Jumping jacks'?ts/1400%1:0,f=m?.kind==='reps'?repAt(name,el()/W.pace%1):repAt(name,ts/(e.dataset.slow!==undefined?4000:2800)%1),p=mixP(a,b,f),h=topOf(p);
  hairOn=swingHair(q,h[0],h[1]-(TEMPO[name]||name==='Jumping jacks'?7*Math.abs(Math.sin(Math.PI*x)):0),ts);faceOn={shut:ts%4300<130,m:tired?'work':''};wet=tired&&W.t!=='focus'?h:null};
const unfeel=()=>{hairOn=0;faceOn=null;wet=null};
const drops_=ts=>wet?[0,1,2].map(i=>{const u=(ts/900+i/3)%1,x=wet[0]-8-i*3-12*u,y=wet[1]-8+i*3-9*Math.sin(Math.PI*u)+12*u*u;return`<path d="M0-3.200Q2.400 0 0 2.200-2.400 0 0-3.200z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" fill="#8fd3f4" opacity="${Math.min(1,(1-u)*2).toFixed(2)}"/>`}).join(''):'';
/* Done: they jump for joy, then catch their breath. */
const cheerFig=ts=>{const t=ts%3600;if(t<2100){const[a,b,f,up]=leap(t%700/700);faceOn={m:'joy',shut:t%700>200&&t%700<520};const x=`<g transform="translate(0 ${(-up*22).toFixed(1)})">${drawFig(a,b,f,{air:1})}</g>`;unfeel();return x}faceOn={m:'joy'};const x=drawFig(PUFF[0],PUFF[1],swing(t,500),{air:1});unfeel();return x};
let painted=0;
function paint(ts){
  requestAnimationFrame(paint);if(ts-painted<32||document.hidden)return;painted=ts;const still=calm();
  for(const e of document.querySelectorAll('[data-fig]')){const[a,b,o]=FIG[e.dataset.fig]||[];if(!a)continue;const m=W&&e.dataset.live!==undefined&&/^(go|hold)$/.test(W.phase)?mv():null;
    if(!still)feel(e,a,b,m,ts);if(!still&&(TEMPO[e.dataset.fig]||/^(Shadow boxing|Jumping jacks)$/.test(e.dataset.fig))){e.innerHTML=(m?beatFig(m.name,m.kind==='reps'?el()/W.pace:count(),W.goal,W.id):beatFig(e.dataset.fig,e.dataset.fig==='Jumping jacks'?ts/1400:ts/1000%32,32,'demo'))+drops_(ts);unfeel();continue}
    const at=m?.kind==='reps'?el()/W.pace%1:ts/(e.dataset.slow!==undefined?4000:2800)%1;e.innerHTML=drawFig(a,b,still?+(at>=.5):repAt(e.dataset.fig,at),o)+(still?'':drops_(ts));unfeel()}
  const g=W&&$('[data-guide]');if(g){const x=/^(go|hold)$/.test(W.phase)?guideAt(mv(),count(),W.goal):null,s=x?x.s:GUIDE[mv().name].steps[0],b=x?x.b:s;g.innerHTML=drawFig(YO[b[0]],YO[s[0]],!x||still?1:ease(Math.min(1,x.into/1.4)))}
  const yay=W&&$('[data-cheer]');if(yay)yay.innerHTML=still?drawFig(HI[1],HI[1],0,{air:1}):cheerFig(ts);
  const den=!W&&$('.hideout');if(den)stage(den,ts,still);const map=!W&&$('.map');if(map)mapStage(map,ts,still);
  const u=W&&$('.aura');if(u){const x=/^(go|hold)$/.test(W.phase)?breathAt(mv().name,count()):null,v=x?x.full:0;if(still)u.style.opacity=.35+.65*v;else u.style.transform=`scale(${(.4+.6*v).toFixed(3)})`}
}
requestAnimationFrame(paint);

/* ---------- views ---------- */
const V={};
/* Android app only: hand the phone the list of coming reminders. It shows them with the app closed. */
const remOn=()=>!!D.cfg.rem_on,hm=(k,d)=>/^\d\d:\d\d$/.test(D.cfg[k]||'')?D.cfg[k]:d,am=()=>hm('rem_am','08:00'),pm=()=>hm('rem_pm','19:00');
const say=t=>new Date(2026,0,5,...t.split(':').map(Number)).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
let sent=null;function sendPlan(){restStart();if(!APP?.plan||!loaded)return;const p=JSON.stringify([...(remOn()?reminders(D.log,now(),am(),pm()):[]),...(hdOn()?heistPlan():[])].sort((a,b)=>a.t-b.t));if(p!==sent){sent=p;APP.plan(p)}}
async function remind(on){if(on&&!await APP.allow()){refresh();if(location.hash!=='#reminders')location.hash='reminders';return toast('Android is blocking notifications for this app.')}push('settings',{r:{rem_on:on?1:0}});refresh();toast(on?'Reminders are on.':'Reminders are off.')}
/* Invites: the phone looks for them with the app closed. Someone who had reminders on gets these too, until they say otherwise. */
const invOn=()=>!!APP?.watch&&(D.cfg.inv_on===undefined?remOn():D.cfg.inv_on==='1');/* Heist day has a switch of its own. Until it's touched, it follows the other two. */
const hdOn=()=>!!APP?.plan&&(D.cfg.hd_on===undefined?remOn()||invOn():D.cfg.hd_on==='1');async function askHeist(on){if(on&&!await APP.allow()){refresh();return toast('Android is blocking notifications for this app.')}push('settings',{r:{hd_on:on?'1':'0'}});refresh();toast(on?'You’ll hear about heist day.':'No more heist notifications.')}
let watched_=null;const sendWatch=()=>{if(!APP?.watch||!loaded)return;const k=[invOn(),APP.paired(),APP.beta?.on(),APP.beta?.list().length].join();if(k!==watched_){watched_=k;APP.watch(invOn()&&APP.mayNotify())}};
async function askInvites(on){if(on&&!await APP.allow()){refresh();return toast('Android is blocking notifications for this app.')}push('settings',{r:{inv_on:on?'1':'0'}});watched_=null;sendWatch();refresh();toast(on?'You’ll hear about invites.':'No more invite notifications.')}
/* Asked once, the first time the app is open and knows whose it is. Someone who already chose about reminders is asked about invites alone. */
let asking=false;function askNotes(){if(!APP?.plan||!loaded||!D.name||D.cfg.nt_ask||asking||W||!box.hidden||route!=='home')return;const chose=D.cfg.rem_on!==undefined;if(chose&&(!APP.watch||D.cfg.inv_on!==undefined))return push('settings',{r:{nt_ask:1}});asking=true;
  popup(`<h2>${chose?'Hear about invites?':'Turn on notifications?'}</h2><p>${chose?'You can get a notification when someone in your group invites you to train or sends a challenge. Nothing when someone just trains.':`You’ll hear in the morning when it’s time to train, in the evening if skipping would cost you a day, on heist day${APP.watch?', and when someone invites you to something':''}. Nothing else.`}</p>`,`<button class="big plain" data-notes="1">Turn on</button><button class="line" data-notes="0">Not now</button>`,'Notifications')}
async function answerNotes(on){const chose=D.cfg.rem_on!==undefined,ok=on&&await APP.allow();asking=false;shut();push('settings',{r:{nt_ask:1,inv_on:ok?'1':'0',...(chose?{}:{rem_on:ok?1:0})}});watched_=null;sendWatch();refresh();toast(ok?'Notifications are on. Change them on Progress.':on?'Android is blocking notifications for this app.':'They’re off. You can turn them on from Progress.')}
/* New versions. Android has a switch that lets the app install its own. This asks about it once, after someone has trained or when a new version is out. */
let wantUp=false;const upNow=()=>{try{return APP?.updates?.get()||null}catch{return null}};
const upPop=()=>popup('<h2>Turn on automatic updates?</h2><p>New versions install by themselves while you’re not using the app. Android will show you a switch. Turn it on, then come back.</p>','<button class="big plain" data-up="on">Turn on</button><button class="line" data-shut>Not now</button>','Updates');
function askUpdates(){if(!APP?.updates||!loaded||!D.name||!D.cfg.nt_ask||D.cfg.up_ask||asking||W||!box.hidden||route!=='home')return;const u=upNow();if(!u||u.may||!u.v&&!items(D.log,'w').some(e=>e.done))return;push('settings',{r:{up_ask:1}});upPop()}
const upBanner=()=>{const u=upNow();return u?.v&&(!u.may||u.tap)&&+D.cfg.up_hide!==u.v?`<div class="banner new"><button data-up="go"><b>Good form ${esc(u.n)} is out</b><span>Tap to update. The app closes while it installs.</span></button><button data-up="hide" aria-label="Hide this">✕</button></div>`:''};
function upTap(d,bt){const u=upNow();if(!u)return;if(d==='on'){wantUp=true;if(!box.hidden)shut();return APP.updates.page()}if(d==='hide'){push('settings',{r:{up_hide:u.v}});return refresh()}if(!u.may)return upPop();
  bt.disabled=true;bt.querySelector('span').textContent='Updating. Open the app again in a few seconds.';APP.updates.now();setTimeout(()=>{if(bt.isConnected){refresh();toast('That didn’t install. Try again later.')}},3e4)}
if(APP?.updates)APP.updated=()=>{const u=upNow();if(document.hidden)return;if(wantUp){wantUp=false;if(u?.may)toast('Automatic updates are on.')}refresh()};
const nudge=()=>APP?.plan&&!box.innerHTML&&D.cfg.nt_ask===undefined&&D.cfg.rem_on===undefined&&items(D.log,'w').some(e=>e.done)?`<div class="note"><p><b>Want a reminder?</b> One in the morning, and one in the evening if skipping would cost you a day.</p><button data-remind="1">Turn on</button><button data-remind="0">Not now</button></div>`:'';
V.reminders=()=>APP?.plan?`<main class="page pad"><a class="back" href="#progress">Back</a><h1 tabindex="-1" style="margin:8px 0 18px">Notifications</h1><h3>Training windows</h3><p style="color:var(--soft)">In the morning, and again in the evening if skipping would cost you a day.</p>
${remOn()&&!APP.mayNotify()?'<div class="note" style="margin-top:18px"><p><b>Android is blocking these.</b> Allow notifications for Good form in Android’s settings.</p><button data-androidset>Open settings</button></div>':''}
<div class="weigh" style="margin-top:18px"><label for="ra">Window opens<input id="ra" type="time" value="${am()}" data-rem="rem_am"></label><label for="rp">Window closing<input id="rp" type="time" value="${pm()}" data-rem="rem_pm"></label><button class="big plain" data-remind="${remOn()?0:1}">${remOn()?'Turn off reminders':'Turn on reminders'}</button></div>
${!remOn()&&!APP.mayNotify()?'<p class="fine">Android will ask you first. If it doesn’t, <button data-androidset style="padding:0;text-decoration:underline">open its settings</button> and allow notifications.</p>':''}<section class="sec"><h3>Heist day</h3><p style="color:var(--soft)">On Monday when there’s a heist, and on Tuesday when the results are in.</p><button class="big plain" data-heistday="${hdOn()?0:1}">${hdOn()?'Turn off heist day':'Turn on heist day'}</button></section>${APP.watch?`<section class="sec"><h3>Invites</h3><p style="color:var(--soft)">When someone asks you to train together or sends a challenge.</p><button class="big plain" data-invites="${invOn()?0:1}">${invOn()?'Turn off invites':'Turn on invites'}</button><p class="fine">${joined()?'With the app closed, these can take about 15 minutes to show. None come at night.':'You need a group on Together first.'}</p></section>`:''}</main>`:V.progress();
/* Profile picture: cut to a small square on this device, then kept in this person's own settings. */
const jpeg=(v,max=4e5)=>typeof v==='string'&&v.length<max&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)?v:'';
const pic=()=>jpeg(D.cfg.pic);
/* The Android app can show a small copy of the picture on Together. It exists only while this person has that switched on. */
/* Each group has its own switch: the first group's has no ending, a beta group's ends in its id. */
const gx=()=>{const c=APP?.beta?.cur();return c?'_'+c:''};
const shownPic=(x=gx())=>APP?jpeg(D.cfg['pic_s'+x],4e4):'',picKeys=()=>Object.keys(D.cfg).filter(k=>/^pic_s(_|$)/.test(k)&&D.cfg[k]);
async function smallPic(src){const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=c.height=144;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,144,144);const o=jpeg(c.toDataURL('image/jpeg',.8),4e4);if(!o)throw 0;return o}
async function showPic(on){if(!on){push('settings',{r:{['pic_s'+gx()]:''}});refresh();return toast('Your picture is off Together.')}
  try{push('settings',{r:{['pic_s'+gx()]:await smallPic(pic())}});refresh();toast('Your picture shows on Together.')}catch{toast('That didn’t work. Choose the picture again.')}}
const face=()=>{const w=worn(),o=outfit(w,spot());return(pic()?`<img src="${pic()}" alt="" width="60" height="60">`:o?letter(myName()):NOFACE)+o};
const NOFACE='<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.200"/><path d="M3.800 20.500c0-4.200 3.700-6.800 8.200-6.800s8.200 2.600 8.200 6.800z"/></svg><b aria-hidden="true">+</b>';
const file=document.createElement('input');file.type='file';file.accept='image/*';file.style.display='none';file.id='photo';document.body.append(file);
const openImage=async f=>{try{return await createImageBitmap(f)}catch{const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),5000)}}};
file.onchange=async()=>{
  const f=file.files[0];file.value='';if(!f)return;
  try{const i=await openImage(f),w=i.width||i.naturalWidth,h=i.height||i.naturalHeight,n=Math.min(w,h),c=document.createElement('canvas');c.width=c.height=320;
    const x=c.getContext('2d');x.fillStyle='#19171b';x.fillRect(0,0,320,320);x.imageSmoothingQuality='high';x.drawImage(i,(w-n)/2,(h-n)*.4,n,n,0,0,320,320);
    const p=c.toDataURL('image/jpeg',.82);if(!jpeg(p))throw 0;const ks=APP?picKeys():[],s=ks.length?await smallPic(p):'';push('settings',{r:{pic:p,...Object.fromEntries(ks.map(k=>[k,s]))}});refresh();toast('Picture set.')}
  catch{toast('That picture couldn’t be opened. Try a JPEG or PNG.')}
};
const nameBox=()=>`<div class="name"><label for="nm">Your name<input id="nm" maxlength="24" autocomplete="given-name" value="${esc(D.name||'')}"></label><button class="big plain" data-name>Save</button></div>`;
function saveName(){const n=$('#nm').value.trim();if(!n)return toast('Type your name first.');APP.setName(n);D.name=n;if(me)called[me]=n;keep();document.activeElement?.blur();if(joined())writeDuo();location.hash==='#picture'?location.hash='home':refresh();toast('Hi, '+myName()+'.')}
/* The workout finished just now: its message pops in once, the first time Today shows it. */
let fresh=null;
/* This week's rest days as moons: the bright ones are still there to use. */
const MOON='<path d="M20.500 14.700A8.700 8.700 0 0 1 9.300 3.500a8.700 8.700 0 1 0 11.200 11.200z"/>',restWords=n=>n===1?'1 rest day left':n?`${n} rest days left`:'No rest days left';
const restRow=n=>`<button class="rests" data-rests aria-label="${restWords(n)} this week. How they work"><span aria-hidden="true">${Array.from({length:RESTS},(_,i)=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"${i<n?' class="on"':''}>${MOON}</svg>`).join('')}</span>${restWords(n)}</button>`;
/* Monday: last week's spare rest days turn into points or money. Asked once a day until they pick. */
let paid_='';const restPay=()=>{if(W||rolling||route!=='home'||!box.hidden||!(loaded||sync==='off')||paused(D.log))return;const d=payday(D.log,now());if(!d||paid_===d.week+today())return;paid_=d.week+today();
  const add=evenOut(hz().pts,d.n),many=d.n>1,when=d.last?'That was last week':'That was in the week of '+new Date(dayStart(d.week)).toLocaleDateString('en-US',{month:'short',day:'numeric'});
  popup(`<div class="moons" aria-hidden="true">${`<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor">${MOON}</svg>`.repeat(d.n)}</div><h2>You kept ${d.left} rest day${d.left>1?'s':''}</h2><p>${when}.${d.n<d.left?` You trained on ${d.days} day${d.days>1?'s':''}, so ${d.n===1?'one of them counts':d.n+' of them count'}.`:''} What do you want for ${many?'them':'it'}?</p>`,
    `<button class="big plain" data-pay="pts">${points_(d.n)}<small>${list(add.map((n,i)=>n?n+' '+NAME[TRACKS[i]]:'').filter(Boolean))}</small></button><button class="big plain" data-pay="cash">${money(d.n*PAID)}<small>job money</small></button><button class="line" data-shut>Decide later</button>`,'Rest days')};
function takePay(k){const d=payday(D.log,now());if(!d)return shut();put('z'+d.week,{k:'z',t:now(),w:d.week,n:d.n,...(k==='cash'?{c:d.n*PAID}:{pts:evenOut(hz().pts,d.n)})});shut();buzz([30,40,60]);beep(880);toast(k==='cash'?`${money(d.n*PAID)} is yours.`:`${points_(d.n)} added.`,'Jobs',()=>{location.hash='heists'});refresh()}
/* The rest day rules start on the day this is first open. What was earned before stays as it was. */
const restStart=()=>{if((loaded||sync==='off')&&!D.log.r0)put('r0',{k:'r',day:today()})};
V.home=()=>{
  if(fresh)setTimeout(()=>{fresh=null},1200);
  const st=Object.fromEntries(TRACKS.map(t=>[t,S(t)])),ws=items(D.log,'w').filter(e=>e.done),td=new Set(ws.filter(e=>dayOf(e.t)===today()).map(e=>e.track)),hold=paused(D.log);
  const risk=TRACKS.filter(t=>st[t].risk).map(t=>NAME[t]),left=score(D.log,now()).left;
  /* How you are overall: how many of the three were trained in the last few days and didn't lose anything yesterday. */
  const kept=TRACKS.filter(t=>st[t].gap!==null&&st[t].gap<4&&!st[t].slid).length,h=hold?'Paused':!ws.length?'Just starting':['Rusty','Warming up','Nearly healthy','Healthy'][kept];
  const sub=hold?'You won’t lose anything until you’re back.':!ws.length?'Pick a workout to start.':td.size===3?'That’s everything. Go rest.':risk.length?`Train ${list(risk)} today, or lose a day.`:td.size?'Nice work. More is up to you.':'Train, or use a rest day.';
  return`<header class="top pad"><div><h1 tabindex="-1">${esc(myName())}</h1><strong class="state">${h}</strong><p>${sub}</p>${ws.length&&!hold?restRow(left):''}</div><button class="me" data-me aria-label="${pic()?'Your picture. Change it':'Add your picture'}">${face()}</button></header>
<main class="today">${APP&&!D.name?`<div class="note"><p><b>Whose app is this?</b> Your name goes at the top.</p>${nameBox()}</div>`:''}${heistBanner()}${upBanner()}${hikeNote()}${nudge()}${notices()}${TRACKS.map(t=>{const s=st[t];return`<section class="row ${t}">${s.rest?`<a class="go rest" href="#${t}" aria-label="${NAME[t]} is done"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l5 5L19 7"/></svg></a>`:`<button class="go" data-start="${t}" aria-label="${s.part?'Carry on with':'Start'} ${NAME[t]}"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg></button>`}<a class="info" href="#${t}"><div><h2>${NAME[t]}</h2><strong>Level ${s.level}</strong><p>${s.days} of 7 days</p></div>${circle(s,9)}</a><div class="goal">${line(s)}<p><span>${esc(title_(t))}</span><span class="${s.risk&&!s.part?'risk':s.rest?'rested'+(fresh===t?' new':''):''}">${s.txt}</span></p></div></section>`}).join('')}</main>${tabs('home')}`};
const myLog=()=>items(D.log,'w').filter(e=>e.done).map(e=>({id:e.id,k:e.track,w:e.what||'',t:e.t,n:e.n||0}));
const letters=()=>`<div class="days" aria-hidden="true">${weekDays([],now()).map((d,i)=>`<span${d.now?' class="now"':''}>${'MTWTFSS'[i]}</span>`).join('')}</div>`;
const cells=log=>{const ds=weekDays(log,now()),n=ds.filter(d=>d.did.size).length;return`<div class="days" role="img" aria-label="Trained on ${n} of 7 days this week">${ds.map(d=>`<div class="day${d.now?' now':''}">${TRACKS.map(t=>`<i class="${t}${d.did.has(t)?' on':''}"></i>`).join('')}</div>`).join('')}</div>`};
const inWeek=log=>log.filter(e=>e.t>=weekStart(now())).length;
const person=(name,log,nick)=>`<div class="pname"><b>${esc(name)}${nick?`<small class="nick">${nick}</small>`:''}</b><span>${inWeek(log)} this week</span></div>${cells(log)}`;
const TAB={home:['Today','<path d="M4 11.500 12 4.500l8 7V20h-5.500v-5h-5v5H4z"/>'],progress:['Progress','<path d="M4 20v-6h3.500v6zM10.200 20V9.500h3.600V20zM16.500 20V4H20v16z"/>'],weight:['Weight','<path fill-rule="evenodd" d="M6.500 3h11A3.500 3.500 0 0 1 21 6.500v11a3.500 3.500 0 0 1-3.500 3.500h-11A3.500 3.500 0 0 1 3 17.500v-11A3.500 3.500 0 0 1 6.500 3zM12 5.800c-2.500 0-4.600 1.200-5.800 3l2.700 3.400h2.200l1.700-3.700 1.300.6-1.400 3.100h2.400l2.700-3.400c-1.200-1.800-3.300-3-5.800-3z"/>'],badges:['Rewards','<path fill-rule="evenodd" d="M12 2.500a7 7 0 0 1 4.700 12.200L18 21.500l-6-2.700-6 2.700 1.300-6.800A7 7 0 0 1 12 2.500zM12 6a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>'],together:['Together','<path d="M8.500 11a3.300 3.300 0 1 0 0-6.600 3.300 3.300 0 0 0 0 6.600zM16.300 11.500a2.700 2.700 0 1 0 0-5.400 2.700 2.700 0 0 0 0 5.400zM2 19.500c0-3.800 2.700-6.300 6.500-6.300s6.500 2.500 6.500 6.300zM16.600 19.500H22c0-3.300-2.200-5.700-5.700-5.700-.6 0-1.200.1-1.700.2 1.300 1.400 2 3.300 2 5.500z"/>']};
const tabs=on=>`<nav class="tabs" aria-label="Main">${Object.entries(TAB).map(([k,[l,i]])=>`<a href="#${k==='badges'?'heists':k}"${k===on?' aria-current="page"':k==='together'&&notices()?' class="dot"':''}><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">${i}</svg>${l}</a>`).join('')}</nav>`;
/* The three tab pages start at the same height as Today. */
V.progress=()=>{
  const log=myLog(),wk=weeksBack(log,now()),n=wk[7].all,last=wk[6].all,run=weekRun(log,now()),top=Math.max(4,...wk.map(w=>w.all)),hold=paused(D.log);
  return`<main class="page tabbed pad"><h1 tabindex="-1">Progress</h1>
<section class="steps">${TRACKS.map(t=>{const s=S(t);return`<a class="${t}" href="#${t}"><div class="stair" aria-hidden="true">${[1,2,3,4].map(l=>`<i style="height:${l*25}%"><u style="height:${l<s.level||s.level===4?100:l===s.level?Math.max(5,s.frac*100):0}%"></u></i>`).join('')}</div><b>${NAME[t]}</b><strong>Level ${s.level}</strong><br>${s.days+' of 7 days'}</a>`}).join('')}</section>
<section class="sec"><p class="count" style="font-size:22px">${n} workout${n===1?'':'s'} this week</p>${run>1?`<p style="color:var(--soft)">${run} weeks in a row</p>`:''}
<div class="chart" role="img" aria-label="Workouts per week, last 8 weeks: ${wk.map(w=>w.all).join(', ')}">${wk.map((w,i)=>{const d=new Date(w.from);return`<div>${w.all?`<b>${w.all}</b>`:''}${TRACKS.map(t=>w[t]?`<i class="${t}" style="flex:0 0 ${w[t]/top*122}px"></i>`:'').join('')}${w.all?'':'<i class="none"></i>'}<span${i===7?' class="now"':''}>${i===7?'Now':d.getMonth()+1+'/'+d.getDate()}</span></div>`}).join('')}</div></section>
<div class="rows"><a href="#history"><span>History</span><span>${log.length} workout${log.length===1?'':'s'}</span></a>${APP?.plan?`<a href="#reminders"><span>Notifications</span><span>${remOn()||invOn()?'On':'Off'}</span></a>`:''}${upNow()?`<button data-up="on"><span>Automatic updates</span><span>${upNow().may?'On':'Off'}</span></button>`:''}<button data-pause><span>${hold?'Start again':'Pause'}</span><span>${hold?'Paused':'Sick or away'}</span></button></div>
<p class="fine" id="sync"></p><p class="fine">${APP?(APP.web?'iPhone web app 3.7':'App 3.7'):'Version '+VERSION}</p></main>${tabs('progress')}`};

const ago=t=>{const n=Math.round((dayStart(today())-dayStart(dayOf(t)))/864e5);return n<=0?'Done today':n===1?'Done yesterday':n<14?`Done ${n} days ago`:'Done '+new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'})};
const picker=t=>{const ws=items(D.log,'w').filter(e=>e.done&&e.track===t),p=picked(t);
  return`<div class="picks" role="group" aria-label="Choose a workout">${[...Object.keys(WK[t]),...(t==='cardio'&&APP?.hike?['hike']:[]),'own'].map(k=>{if(k==='hike'){const h=Math.max(0,...ws.filter(e=>e.what==='Hike').map(e=>e.t));return`<button data-pick="hike" data-t="cardio" aria-pressed="${hikeOn(t)}"><b>Hike</b><span>${h?ago(h):'Outside'}</span></button>`}const has=k!=='own'||own(t),r=has?routine(t,k):{name:'Make my own',gear:t==='focus'?'Anything you like':'Any three parts'},l=Math.max(0,...ws.filter(e=>e.wk===k).map(e=>e.t));return`<button data-pick="${k}" data-t="${t}" aria-pressed="${k===p&&!hikeOn(t)}"><b>${esc(r.name)}</b><span>${l?ago(l):r.gear||(t==='focus'?'Anything you like':'Any three parts')}</span></button>`}).join('')}</div>`};
/* Videos: they open on YouTube, and count once the person says they did it. */
const vkey=m=>'vid_'+slug(m.name),vidId=x=>/(?:youtu\.be\/|[?&]v=|\/(?:shorts|live|embed)\/)([\w-]{11})(?![\w-])/.exec(x||'')?.[1]||'';

let watched=null;try{watched=JSON.parse(localStorage.getItem(KEY+'v'))}catch{}
const watch=x=>{watched=x;try{x?localStorage.setItem(KEY+'v',JSON.stringify(x)):localStorage.removeItem(KEY+'v')}catch{}};
const asked=()=>watched&&typeof watched.w==='string'&&dayOf(watched.t)===today()?`<div class="note"><p><b>Done with the video?</b> ${esc(watched.w)}</p><button data-seen="1">Count it</button><button data-seen="0">Not this time</button></div>`:'';
/* A person's own videos: YouTube's id, a name and a line about it. The one saved by older versions counts too. */
const myVids=m=>{let l=[];try{l=JSON.parse(D.cfg['vids_'+slug(m.name)]||'[]')}catch{}const old=vidId('?v='+(D.cfg[vkey(m)]||''));return[...(old?[{i:old,n:'My video',v:''}]:[]),...(Array.isArray(l)?l:[])].filter((x,k,a)=>x&&/^[\w-]{11}$/.test(x.i)&&a.findIndex(y=>y.i===x.i)===k).slice(0,20).map(x=>[x.i,String(x.n||'My video').slice(0,60),'Yours','',String(x.v||'').slice(0,120)])};
const pool=m=>{const own=myVids(m);return[...own,...(VIDS[m.name]||[]).filter(v=>!own.some(o=>o[0]===v[0]))]};
/* With more than four to pick from, each visit offers three, and none that were offered last time. */
let few=null;const FEW=3;function deal(m){const l=pool(m),k=KEY+'few-'+slug(m.name);if(l.length<=FEW+1)return few=null;let was=[];try{was=JSON.parse(localStorage.getItem(k)||'[]')}catch{}
  const a=l.filter(v=>!was.includes(v[0])),b=l.filter(v=>was.includes(v[0]));for(const x of[a,b])for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}
  few={m:m.name,ids:[...a,...b].slice(0,FEW).map(v=>v[0])};try{localStorage.setItem(k,JSON.stringify(few.ids))}catch{}return few}
const vidRow=([id,name,by,len,vibe],m,own)=>`<div class="vrow"><a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" data-yt="${id}" data-vid="${esc(name==='My video'?m.name+' video':name)}"><svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="var(--a)"/><path d="M17.500 13.500 31 22l-13.500 8.500z" fill="var(--bg)"/></svg><span><b>${esc(name)}</b>${vibe?`<em>${esc(vibe)}</em>`:''}<small>${[by,len].filter(Boolean).join(', ')}</small></span></a>${own?`<button class="drop" data-viddrop="${id}" aria-label="Remove ${esc(name)}">Remove</button>`:''}</div>`;
const videos=m=>{if(few?.m!==m.name)deal(m);const l=pool(m),f=few?.m===m.name&&l.length>FEW+1?few.ids.map(i=>l.find(v=>v[0]===i)).filter(Boolean):null,own=myVids(m);
  return`<section class="sec vids"><h3>${f?'Pick one for today':'Follow a video'}</h3>${asked()}${(f||l).map(v=>vidRow(v,m)).join('')}
${f?`<button class="line" style="margin-top:12px" data-deal>Show me others</button><details><summary>All ${l.length}</summary>${l.map(v=>vidRow(v,m,own.some(o=>o[0]===v[0]))).join('')}</details>`:''}
<details><summary>Add my own video</summary><div class="goalset one"><label for="vl">YouTube link<input id="vl" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://"></label><label for="vn">What to call it<input id="vn" maxlength="60" autocomplete="off" placeholder="My video"></label><label for="vv">Its vibe, if you like<input id="vv" maxlength="120" autocomplete="off" placeholder="Rain on a tent, very sleepy"></label><button class="line" data-vidsave>Save</button></div>${!f?own.map(v=>`<div class="vown"><span>${esc(v[1])}</span><button class="drop" data-viddrop="${v[0]}">Remove</button></div>`).join(''):''}</details></section>`};
const keepVids=(m,l)=>push('settings',{r:{[vkey(m)]:'',['vids_'+slug(m.name)]:JSON.stringify(l.map(v=>({i:v[0],n:v[1],v:v[4]})))}});
function dropVid(id){const m=routine('focus').moves[0],l=myVids(m);keepVids(m,l.filter(v=>v[0]!==id));if(few)few.ids=few.ids.filter(i=>i!==id);refresh();toast('Video removed.','Undo',()=>{keepVids(m,l);refresh()})}
function saveVid(){const m=routine('focus').moves[0],id=vidId($('#vl').value.trim()),l=myVids(m);if(!id)return toast('That isn’t a YouTube video link.');if(l.length>19)return toast('That’s 20 of your own. Remove one first.');const n=$('#vn').value.trim(),v=$('#vv').value.trim();keepVids(m,[[id,n||'My video','','',v],...l.filter(x=>x[0]!==id)]);if(few?.m!==m.name)deal(m);if(few)few.ids=[id,...few.ids.filter(i=>i!==id)].slice(0,FEW);document.activeElement?.blur();refresh();toast('Video saved.')}
const careCard=()=>`<section class="sec"><h3>Had some self care?</h3>${APP&&joined()?'<p style="color:var(--soft)">Your group only sees “Self care.”</p>':''}<div class="chips">${CARE.map(o=>`<button data-other="${o}" data-t="focus" data-care="1">${o}</button>`).join('')}</div></section>`;
const sportCard=()=>`<section class="sec"><h3>Played a sport?</h3><div class="chips">${SPORT.map(o=>`<button data-other="${o}" data-t="cardio">${o}</button>`).join('')}</div></section>`;
const logOther=(t,what,care)=>{const id='w'+now().toString(36),up=S(t).level;fresh=t;put(id,{k:'w',track:t,t:now(),at:now(),sets:[1],need:1,n:0,done:true,what,...(care?{sc:1}:{})});location.hash='home';const l=S(t).level;toast(l>up?`${NAME[t]} is now level ${l}.`:what+' logged.','Undo',()=>{edit(id,{gone:true});refresh()})};
const showHow=m=>popup(`${figSvg(m.name)}<h2>${esc(m.name)}</h2><ol class="steps3">${HOW[m.name].map(x=>`<li>${x}</li>`).join('')}</ol>`,'<button class="big plain" data-shut>Got it</button><button class="line" data-go="picture">Change this character</button>','How to do '+m.name);
/* Android app only: a hike with the phone's step counter. */
const count_=n=>Math.max(0,Math.round(+n||0)).toLocaleString('en-US')+(Math.round(n)===1?' step':' steps'),lasted=ms=>{const m=Math.max(1,Math.round(ms/6e4)),h=Math.floor(m/60);return h?`${h} h${m%60?` ${m%60} min`:''}`:m+' min'},timer=ms=>{const x=Math.max(0,Math.floor(ms/1000));return(x>=3600?Math.floor(x/3600)+':'+p2(Math.floor(x/60)%60):Math.floor(x/60))+':'+p2(x%60)};
const hiked=e=>[e.steps>0?count_(e.steps):'',e.ms>0?lasted(e.ms):''].filter(Boolean).join(' in '),hikes=()=>items(D.log,'w').filter(e=>e.done&&e.ms>0).sort((a,b)=>b.t-a.t);
const lastHike=()=>{const l=hikes(),top=Math.max(0,...l.map(e=>+e.steps||0));return l.length?`Last hike: ${hiked(l[0])}.${l.length>1&&top?` Your most is ${count_(top)}.`:''}`:''},hikeMs=h=>h.ms??now()-h.t,atTime=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const stopped=h=>h.stop?`Paused. You stopped walking at ${atTime(h.stop)}.`:'';
V.hike=()=>{const h=APP?.hike?.get();if(!h||h.ended)return`<main class="page pad cardio"><a class="back" href="#cardio">Back</a><h1 tabindex="-1" style="margin:8px 0 10px">No hike under way</h1></main>`;
  return`<main class="page pad cardio hike"><a class="back" href="#cardio">Back</a><h1 tabindex="-1">Hike</h1><div class="far">${h.count?`<b id="hsteps">${Math.round(h.steps).toLocaleString('en-US')}</b><span>steps</span><p id="htime">${timer(hikeMs(h))}</p>`:`<b id="htime">${timer(hikeMs(h))}</b><span>on your hike</span>`}</div><p class="keep" id="hstop" role="status">${stopped(h)}</p>
<p class="keep">${APP.web?'You can lock your phone. It keeps time until you finish.':h.count?'You can lock your phone. If you forget to finish, it ends where you stopped walking.':'You can lock your phone. It keeps time until you finish.'}</p>${h.count||APP.web?'':APP.hike.able()?'<p class="keep">Steps are off. To count them next time, allow Physical activity for Good form.</p><button class="line" data-hike="settings">Open phone settings</button>':'<p class="keep">This phone has no step counter, so it only keeps time.</p>'}
<button class="big" data-hike="end">Finish hike</button>${h.cut?`<button class="line" data-hike="cut">End it at ${atTime(h.cut.at)} instead</button>`:''}<button class="line" data-hike="drop">Don’t count it</button></main>`};
function hikeAct(k,b){const H=APP?.hike;if(!H)return;
  if(k==='start'){b.disabled=true;return H.start().then(()=>{location.hash='hike'})}
  if(k==='settings')return H.settings();
  if(k==='drop'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to drop this hike';return}H.end();location.hash='cardio';return toast('Hike dropped.')}
  if(k==='end'||k==='cut'){const h=H.end();if(!h)return show();const c=k==='cut'&&h.cut;logHike(c?{...h,...c,end:c.at}:{...h,end:h.stop||now()});location.hash='home'}
  if(k==='more'){const e=D.log[b.dataset.id];shut();if(e)edit(b.dataset.id,{gone:true});H.more();location.hash='hike';return refresh()}
  if(k==='good'){H.end();return shut()}}
function logHike(h,quiet){const id='w'+now().toString(36),up=S('cardio').level,ms=Math.max(6e4,hikeMs(h));fresh='cardio';put(id,{k:'w',track:'cardio',t:h.end,at:h.t,sets:[1],need:1,n:0,done:true,what:'Hike',ms,...(h.steps>0?{steps:Math.round(h.steps)}:{})});const l=S('cardio').level;
  if(!quiet)toast(`Hike logged: ${hiked({ms,steps:h.steps})}.${l>up?` Cardio is now level ${l}.`:''}`,'Undo',()=>{edit(id,{gone:true});refresh()});return id}
/* A hike that ended by itself, because they stopped walking or drove off. It's logged as of then, and they can carry on. */
function hikeOver(){if(!APP?.hike||!loaded||W)return;const h=APP.hike.get();if(!h?.ended)return;if(!h.seen){const id=logHike({...h,end:h.ended},true);APP.hike.seen(id);h.seen=id}
  if(box.hidden)popup(`<h2>Hike done</h2><p>${hiked({ms:hikeMs(h),steps:h.steps})}. You stopped walking at ${atTime(h.ended)}, so it ended there.</p>`,`<button class="big plain" data-hike="good">Got it</button><button class="line" data-hike="more" data-id="${esc(h.seen)}">I’m still hiking</button>`,'Hike')}
if(APP?.hike){const look=()=>{if(document.hidden||route!=='hike')return;const h=APP.hike.get(),a=$('#hsteps'),b=$('#htime'),c=$('#hstop');if(!h||h.ended)return show();if(c&&c.textContent!==stopped(h))c.textContent=stopped(h);if(!!h.cut!==!!$('[data-hike=cut]'))return refresh();if(a)a.textContent=Math.round(h.steps).toLocaleString('en-US');if(b)b.textContent=timer(hikeMs(h))};setInterval(look,1000);document.addEventListener('visibilitychange',look)}
const hikeNote=()=>{const h=APP?.hike?.get();return h&&!h.ended?`<div class="note"><p><b>${h.stop?'Hike paused.':'Hike under way.'}</b> ${h.count?count_(h.steps)+' so far.':lasted(hikeMs(h))+' so far.'}</p><button data-hike="open">Open</button></div>`:''};
const detail=t=>{
  const s=S(t),r=routine(t),done=s.part?s.part.sets.length:0,hk=hikeOn(t),on=hk&&APP.hike.get();
  return`<main class="page pad fill ${t}"><a class="back" href="#home">Back</a>
<div class="head">${circle(s,9)}<div><h1 tabindex="-1">${NAME[t]}</h1><div>Level ${s.level} of 4</div></div></div>${line(s)}<p class="fine" style="margin-bottom:18px">${s.next}. ${s.txt.replace(/\.$/,'')}.</p>
<details><summary>${esc(title_(t))}: change ${t==='focus'?'activity':'workout'}</summary>${picker(t)}</details>
${hk?`<p class="hikeline">${APP.hike.able()?'Counts your steps and time. It never uses your location.':'Keeps time while you’re out.'}${lastHike()?' '+lastHike():''}</p>`:`<ul class="moves">${r.moves.map((m,i)=>`<li class="${r.rounds===1&&i<done&&!s.rest?'did ':''}${FIG[m.name]?'pic':''}">${FIG[m.name]?`<button class="thumb" data-how="${i}" data-t="${t}" aria-label="How to do ${esc(m.name)}">${figSvg(m.name)}</button>`:''}${PARTS[t]>1?`<em>Part ${i+1}</em>`:''}<b>${esc(m.name)}</b><strong>${amt(m,s.level)}</strong>${cueOf(m)?`<small>${esc(cueOf(m))}</small>`:''}${HOW[m.name]?`<button class="howto" data-how="${i}" data-t="${t}">How to do it</button>`:''}<div class="partline">${m.lb!=null?`<label class="lb" for="lb${i}">Weight<select id="lb${i}" data-lb="${i}" data-t="${t}"><option value="0">Set</option>${[...new Set([...PLATES,...(weight(m)>0?[weight(m)]:[])])].sort((a,b)=>a-b).map(x=>`<option${x===weight(m)?' selected':''}>${x}</option>`).join('')}</select>lb</label>`:''}<label class="swap" for="sp${i}">Swap<select id="sp${i}" data-swap="${i}" data-t="${t}">${opts(t,m)}</select></label></div></li>`).join('')}</ul>`}
${t==='focus'&&r.moves[0].name!=='Reading time'?videos(r.moves[0]):''}<div class="startbar"><button class="big" data-start="${t}">${hk?on&&!on.ended?'Open your hike':'Start hike':s.rest?'Go again':done?'Carry on from part '+(done+1):'Start'}</button></div>${APP&&joined()&&others().length&&!done&&!hk?`<button class="line" data-duo="${t}">Do it with someone</button>`:''}
${s.rest?'<p style="margin-top:2px;font-size:14px;text-align:center">Today already counts.</p>':!hk&&r.rounds>1?`<p style="margin-top:2px;font-size:14px;text-align:center">${r.rounds} times through</p>`:''}
${t==='cardio'?sportCard():t==='focus'?careCard():''}<div class="sec"><details><summary>Did something else?</summary><div class="chips">${OTHER[t].map(o=>`<button data-other="${esc(o)}" data-t="${t}">${o}</button>`).join('')}</div></details>
<details><summary>How it works</summary><p style="margin:0">${WHAT[t]} ${RULES}</p></details></div>
${hk?'':`<div class="sec"><a class="line" style="display:grid;place-items:center;text-decoration:none" href="#edit-${t}">Change ${r.name==='My own'?'my own workout':r.moves[0].name==='Reading time'?'your reading time':'the '+esc(r.name)+' moves'}</a></div>`}</main>`};
for(const t of TRACKS)V[t]=()=>detail(t);
const opts=(t,m)=>`<option value="">${Object.values(LIB[t]).flat().some(x=>x.name===m.name)?'Keep '+esc(m.name):'Your own move'}</option>`+Object.entries(LIB[t]).map(([g,ms])=>`<optgroup label="${g}">${ms.map(x=>`<option>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
const editor=t=>{const r=routine(t),k=picked(t);return`<main class="page pad" data-edit="${t}"><a class="back" href="#${t}">Back</a><h1 tabindex="-1" style="margin:8px 0 8px">${esc(r.name)}</h1><p style="color:var(--soft);margin-bottom:22px">These are the level 1 targets.</p>

${r.moves.map((m,i)=>`<fieldset data-i="${i}"><legend>${PARTS[t]>1?'Part '+(i+1):'Activity'}</legend><label for="sw${i}">Swap it for<select id="sw${i}" data-f="swap">${opts(t,m)}</select></label><label for="nm${i}">Name<input id="nm${i}" data-f="name" maxlength="28" value="${esc(m.name)}" autocomplete="off"></label><div class="two"><label for="tg${i}">How many<input id="tg${i}" data-f="target" type="number" inputmode="numeric" min="1" max="3600" value="${m.target}"></label><label for="kd${i}">Counted in<select id="kd${i}" data-f="kind"><option value="reps"${m.kind==='reps'?' selected':''}>Reps</option><option value="secs"${m.kind!=='reps'?' selected':''}>Seconds</option></select></label></div>${t==='strength'?`<label for="gr${i}">Dumbbells<select id="gr${i}" data-f="gear"><option value="0">Not needed</option><option value="1"${m.lb!=null?' selected':''}>Yes, I set the weight</option></select></label>`:''}</fieldset>`).join('')}
${t==='focus'?'':`<fieldset><legend>Rounds</legend><div class="two"><label for="rounds">Times through<select id="rounds" data-f="rounds">${[1,2,3].map(n=>`<option value="${n}"${r.rounds===n?' selected':''}>${n===1?'Once':n===2?'Twice':'Three times'}</option>`).join('')}</select></label><label for="rest">Rest, seconds<input id="rest" data-f="rest" type="number" inputmode="numeric" min="3" max="300" value="${r.rest}"></label></div></fieldset>`}
${k!=='own'&&(good(D.cfg[t+'_'+k],PARTS[t])||oldAs(t)===k)?`<button class="line" data-reset="${t}">Put the original moves back</button>`:''}</main>`};
for(const t of TRACKS)V['edit-'+t]=()=>editor(t);
V.history=()=>{const ws=items(D.log,'w').filter(e=>e.done).sort((a,b)=>b.t-a.t),g=Object.assign({},...TRACKS.map(t=>replay(t,D.log,now()).gain));
  return`<main class="page pad"><a class="back" href="#progress">Back</a><h1 tabindex="-1" style="margin:8px 0 10px">History</h1>${ws.length?`<ul class="list">${ws.slice(0,150).map(e=>`<li><h3>${NAME[e.track]}${e.what?': '+esc(e.what):''}</h3><small>${new Date(e.t).toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}${e.n?', '+(+e.n)+' reps':''}${e.ms>0?', '+hiked(e):''}${g[e.id]>0?'':', extra'}</small><button data-del="${esc(e.id)}" aria-label="Remove this ${NAME[e.track]} workout">Remove</button></li>`).join('')}</ul>`:'<p class="empty">Your workouts will show up here after the first one.</p>'}</main>`};

/* Outfits: every badge unlocks a hat or a frame. All drawn here. Hats sit in a 100 by 70 box, frames circle a face that fills 100 by 100. */
const C={p:'#ff6685',g:'#45cfa3',v:'#c8b0ff',y:'#ffd166',w:'#f7f1ee',k:'#1b181e',o:'#f2a65a',s:'#7cc4ff',b:'#a8703f'};
const F_=(d,c,x='')=>`<path d="${d}" fill="${c}"${x}/>`,L_=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,E_=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,B_=(x,y,w,h,q,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`;
const round=(n,at,f)=>Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI-Math.PI/2;return f((50+at*Math.cos(a)).toFixed(1),(50+at*Math.sin(a)).toFixed(1),(i/n*360).toFixed(1),i)}).join('');
const wavy=(n,r0,amp)=>'M'+Array.from({length:121},(_,i)=>{const a=i/120*2*Math.PI,q=r0+amp*Math.cos(a*n);return(50+q*Math.sin(a)).toFixed(1)+','+(50-q*Math.cos(a)).toFixed(1)}).join('L')+'z';
const eyes=(x,y,d=6)=>E_(x-d,y,2.6,3.2,C.k)+E_(x+d,y,2.6,3.2,C.k);
const HATS={
 spark:['Party hat',F_('M50 8 76 64H24z',C.p)+E_(50,30,4,4,C.y)+E_(41,47,4,4,C.y)+E_(59,46,4,4,C.y)+E_(50,58,4,4,C.y)+E_(50,8,8,8,C.y)],
 trick:['Top hat',B_(27,6,46,52,5,'#8a78b8')+B_(27,41,46,11,0,C.p)+B_(12,54,76,10,5,'#8a78b8')],
 still:['Water lily',E_(50,58,40,8,C.g)+F_('M24 28c16 2 26 12 26 28C32 56 24 44 24 28z',C.p)+F_('M76 28c-16 2-26 12-26 28 18 0 26-12 26-28z',C.p)+F_('M50 12c13 14 13 32 0 44-13-12-13-30 0-44z','#ffa3b6')],
 slow:['Tortoise',E_(30,60,8,6,'#9fe8b4')+E_(66,60,8,6,'#9fe8b4')+E_(85,44,11,10,'#9fe8b4')+E_(88,42,2.4,3,C.k)+L_('M84 49q4 3 7 0',C.k,2)+F_('M16 58a33 36 0 0 1 66 0z',C.g)+L_('M49 24v14M49 38 36 46M49 38l13 8M36 46v11M62 46v11','#23805f',3.500)],
 reps:['Propeller cap',B_(47,14,6,18,2,C.w)+E_(31,14,17,5,C.s)+E_(69,14,17,5,C.y)+E_(50,14,5,5,C.p)+F_('M20 62a30 34 0 0 1 60 0z',C.p)+F_('M37 62c0-18 5-30 13-34 8 4 13 16 13 34z',C.y)+B_(16,56,68,8,4,C.s)],
 quarter:['Birthday cupcake',B_(47,10,6,18,2,C.w)+E_(50,6,4,6,C.y)+F_('M29 42h42l-6 22H35z',C.o)+L_('M41 46l2 14M50 46v14M59 46l-2 14',C.b,2.500)+F_('M22 44c-2-8 4-12 10-12 1-8 9-12 18-12s17 4 18 12c6 0 12 4 10 12-2 4-54 4-56 0z',C.p)+E_(38,34,2.500,2.500,C.w)+E_(52,28,2.500,2.500,C.y)+E_(62,36,2.500,2.500,C.w)],
 balance:['Stack of pancakes',B_(16,52,68,12,6,C.o)+B_(20,40,62,12,6,'#ffc27d')+B_(17,28,64,12,6,C.o)+F_('M24 30c4-6 50-6 52 0 0 4-5 3-6 7s-6 4-7 0-6-4-8 0-3 14-7 14-3-12-7-14-6 4-10 2-6-5-7-9z',C.b)+B_(41,18,18,10,3,C.y)],
 top:['Crown',F_('M18 62V22l16 17L50 10l16 29 16-17v40z',C.y)+E_(18,20,5,5,C.p)+E_(50,9,5,5,C.g)+E_(82,20,5,5,C.v)+E_(34,52,4,5,C.p)+E_(50,51,4,5,C.g)+E_(66,52,4,5,C.v)],
 sprout:['Sprout',E_(50,62,20,5,C.b)+L_('M50 60V36',C.g,5)+F_('M50 42C50 24 36 16 20 18c0 16 12 26 30 24z',C.g)+F_('M50 34c0-18 12-26 30-26 0 18-12 28-30 26z','#8fe8b0')],
 tree:['Nest',E_(36,34,9,12,C.s)+E_(52,32,9,12,C.w)+E_(67,35,9,12,C.s)+F_('M14 40h72c0 16-16 24-36 24S14 56 14 40z',C.b)+L_('M20 46c18 8 42 8 60 0M26 55c16 5 32 5 48 0M34 42l10 18M66 42 56 60','#d9a066',3)],
 early:['Chick',L_('M50 14c-1-6 3-9 7-8M50 14c-2-5-6-6-9-4',C.y,4)+E_(50,40,27,25,C.y)+eyes(50,34,10)+F_('M44 40h12l-6 8z',C.o)+E_(35,42,4,3,C.p)+E_(65,42,4,3,C.p)+L_('M42 64v2M58 64v2',C.o,4)],
 owl:['Nightcap',F_('M24 58c0-32 18-50 38-48 16 2 26 14 27 32l-8 2c-2-9-7-14-14-14 6 8 9 18 9 28z',C.v)+E_(42,40,3.500,3.500,C.y)+E_(56,28,3.500,3.500,C.y)+E_(62,46,3.500,3.500,C.y)+B_(18,52,64,12,6,C.w)+E_(86,48,8,8,C.w)],
 step:['Sneaker',F_('M14 54V24c7 5 14 5 21 0l18 16c10 7 34 4 36 16z',C.s)+L_('M42 32l-7 7M49 38l-7 7M56 43l-6 7',C.w,3.500)+F_('M14 40c8 4 14 4 18 14H14z',C.p)+B_(11,53,80,11,5.500,C.w)],
 cheer:['Bobble hat',F_('M20 54a30 36 0 0 1 60 0z',C.g)+L_('M26 40l8-8 8 8 8-8 8 8 8-8 8 8',C.w,4)+B_(15,50,70,14,7,C.p)+E_(50,14,12,12,C.w)],
 game:['Jester hat',F_('M52 58H24C24 40 18 32 6 36 14 14 40 16 50 40z',C.p)+F_('M48 58h28c0-18 6-26 18-22C86 14 60 16 50 40z',C.g)+F_('M34 50c0-20 8-32 16-42 8 10 16 22 16 42z',C.v)+E_(7,38,6,6,C.y)+E_(93,38,6,6,C.y)+E_(50,8,6,6,C.y)+B_(20,54,60,10,5,C.y)],
 crew:['Captain’s hat',F_('M10 32c6-22 74-22 80 0L78 46H22z',C.w)+B_(22,42,56,12,2,'#5b7fd6')+F_('M20 53h60c-6 14-54 14-60 0z','#77708a')+E_(50,34,7,7,C.y)+L_('M50 30v8M46 36q4 4 8 0',C.b,2)],
 roll:['Bread roll',F_('M12 52c0-22 18-36 38-36s38 14 38 36c0 8-6 12-12 12H24c-6 0-12-4-12-12z',C.o)+L_('M32 26l6 8M48 22l5 9M64 25l4 9','#ffe0ae',5)+eyes(50,46,10)+L_('M45 53q5 5 10 0',C.k,2.500)]};
const heart='M0 6C-9-1-7-8-3-8-1-8 0-6 0-5 0-6 1-8 3-8 7-8 9-1 0 6z';
const FRAMES={
 trio:['Three colors',['p','g','v'].map((c,i)=>`<circle cx="50" cy="50" r="50" fill="none" stroke="${C[c]}" stroke-width="8" stroke-linecap="round" stroke-dasharray="88 226.200" transform="rotate(${i*120-82} 50 50)"/>`).join('')],
 week4:['Clovers',`<circle cx="50" cy="50" r="50" fill="none" stroke="#23805f" stroke-width="4"/>`+round(8,50,(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${E_(-4,-4,4.600,4.600,C.g)+E_(4,-4,4.600,4.600,C.g)+E_(-4,4,4.600,4.600,C.g)+E_(4,4,4.600,4.600,C.g)}</g>`)],
 back:['Sunshine',round(16,54,(x,y,a)=>`<path d="M-6 4 0-9 6 4z" fill="${C.y}" transform="translate(${x} ${y}) rotate(${a})"/>`)+`<circle cx="50" cy="50" r="49" fill="none" stroke="${C.o}" stroke-width="5"/>`],
 better:['Hearts',round(12,51,(x,y,a,i)=>`<path d="${heart}" fill="${i%2?C.v:C.p}" transform="translate(${x} ${y}) rotate(${a})"/>`)],
 peas:['Peas',`<circle cx="50" cy="50" r="51" fill="none" stroke="#2f7d3f" stroke-width="13"/>`+round(18,51,(x,y)=>E_(x,y,5.200,5.200,'#9be36b'))],
 wave:['Waves',`<path d="${wavy(12,53,3)}" fill="none" stroke="${C.s}" stroke-width="5"/><path d="${wavy(12,47.500,3)}" fill="none" stroke="${C.g}" stroke-width="5"/>`],
 house:['String lights',`<circle cx="50" cy="50" r="49" fill="none" stroke="#77708a" stroke-width="3"/>`+round(12,54,(x,y,a,i)=>`<ellipse rx="4.200" ry="6.200" fill="${[C.p,C.y,C.g,C.v][i%4]}" transform="translate(${x} ${y}) rotate(${a})"/>`)]};
const TINT={spark:'y',trio:'v',trick:'p',week4:'g',still:'p',slow:'g',reps:'p',quarter:'y',balance:'o',top:'y',back:'o',sprout:'g',tree:'g',early:'y',owl:'v',better:'p',peas:'g',wave:'s',step:'s',cheer:'g',game:'v',crew:'s',roll:'o',house:'y'};
const own_=(o,k)=>Object.hasOwn(o,k)?k:'',prize=id=>HATS[id]||FRAMES[id];
const medal=(id,got=true)=>`<svg class="medal${got?'':' lock'}" viewBox="0 0 100 100" aria-hidden="true"><path d="${wavy(HATS[id]?14:10,46,2.500)}" fill="${C[TINT[id]]}"/><circle cx="50" cy="50" r="38.500" fill="#141116"/>${HATS[id]?`<g transform="translate(14 24) scale(.72)">${HATS[id][1]}</g>`:`<g transform="translate(23 23) scale(.54)"><circle cx="50" cy="50" r="43" fill="#36313a"/>${FRAMES[id][1]}</g>`}</svg>`;
/* What is worn: a hat, a frame, and where the hat sits on this picture. Only the hat and the frame are ever shared. */
const worn=()=>({h:D.cfg['bd_'+D.cfg.fit_h]?own_(HATS,D.cfg.fit_h):'',f:D.cfg['bd_'+D.cfg.fit_f]?own_(FRAMES,D.cfg.fit_f):''});
const num_=(v,a,b,d)=>Number.isFinite(+v)&&v!=null?clamp(+v,a,b):d,spotOf=o=>({x:num_(o.x,10,90,50),y:num_(o.y,-4,90,12),s:num_(o.s,.3,1.2,.7),r:num_(o.r,-60,60,0)}),spot=()=>spotOf({x:D.cfg.fit_x,y:D.cfg.fit_y,s:D.cfg.fit_s,r:D.cfg.fit_r});
const sit=p=>`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s}) translate(-50 -58)`;
const outfit=(w,p={x:50,y:12,s:.7,r:0})=>w.h||w.f?`<svg class="fit" viewBox="0 0 100 100" aria-hidden="true">${w.f?FRAMES[w.f][1]:''}${w.h?`<g class="hat" transform="${sit(p)}">${HATS[w.h][1]}</g>`:''}</svg>`:'';
const letter=n=>`<span class="letter" aria-hidden="true">${esc((n||'?').trim().slice(0,1).toUpperCase())}</span>`;
const wearing=w=>[w.h&&HATS[w.h][0].toLowerCase(),w.f&&FRAMES[w.f][0].toLowerCase()+' frame'].filter(Boolean).join(' and ');
/* Badges are kept once earned, in this person's own settings. */
const badgeList=()=>{const o=joined()?others():[],ds=o.length?duels():[],ids=new Set(items(D.log,'w').filter(e=>e.both||/^g/.test(e.id)).map(e=>e.id));if(joined())for(const i in duo[me].tg)ids.add(i);
  return badges(D.log,now(),{pals:o.map(i=>duo[i].log),with:ids.size,cheers:joined()?Object.keys(duo[me].cheers).length:0,duel:ds.some(c=>c.mine&&c.ps.length>1&&won(c))}).map(b=>({...b,on:+D.cfg['bd_'+b.id]||0,got:b.got||!!D.cfg['bd_'+b.id]}))};
let newest=[];
function award(){
  if(W||!(loaded||sync==='off'))return;let n=badgeList().filter(b=>b.got&&!b.on);if(!n.length)return;
  push('settings',{r:Object.fromEntries(n.map(b=>['bd_'+b.id,now()]))});
  /* The partner's part can arrive a moment later. Its badges join the ones already on the screen. */
  newest=n=[...(box.hidden?[]:newest),...n];
  if(n.length===1)return showBadge(n[0],true);
  popup(`<div class="pile">${n.slice(0,6).map(b=>medal(b.id)).join('')}</div><h2>${n.length} new badges</h2><p>${esc(list(n.map(b=>b.name)))}.</p>`,'<button class="big plain" data-go="badges">See them</button><button class="line" data-shut>Close</button>');
}
const box=$('#won');
function popup(top,buttons,label='Badge'){if(label!=='Notifications')asking=false;box.innerHTML=`<div class="popin" role="dialog" aria-modal="true" aria-label="${esc(label)}">${top}${buttons}</div>`;box.hidden=false;box.querySelector('button')?.focus({preventScroll:true})}
function showBadge(b,fresh){
  const z=prize(b.id),hat=!!HATS[b.id];
  popup(`${medal(b.id,b.got)}${fresh?'<p class="yay">New badge</p>':''}<h2>${b.name}</h2><p>${b.how}</p>${b.got?`<p><b>${z[0]}</b> ${hat?'hat':'frame'} unlocked${!fresh&&b.on?' on '+md(b.on):''}.</p>`:`${b.of>1?`<div class="bar"><b style="width:${b.at/b.of*100}%"></b></div><p>${b.at} of ${b.of}</p>`:''}<p>Unlocks a ${hat?'hat':'frame'}: ${z[0].toLowerCase()}.</p>`}`.replace(/hat<\/b> hat/i,'hat</b>'),
    `${b.got?`<button class="big plain" data-wear="${b.id}">Put it on</button>`:''}<button class="${b.got?'line':'big plain'}" data-shut>Close</button>`);
}
const shut=()=>{newest=[];if(box.hidden)return false;box.hidden=true;box.innerHTML='';setTimeout(hikeOver,60);return true};
box.addEventListener('click',ev=>{const d=ev.target.closest('button')?.dataset;if(d?.up)return upTap(d.up);if(d?.hike)return hikeAct(d.hike,ev.target.closest('button'));if(asking&&d?.notes===undefined)return ev.target===box?answerNotes(false):0;if(d?.notes!==undefined)return answerNotes(d.notes==='1');if(ev.target===box||d?.shut!==undefined)return shut();if(!d)return;
  if(d.pay)return takePay(d.pay);if(d.out)return takeOut(d.out,ev.target.closest('button'));if(d.join)return joinDuo(d.join);if(d.nojoin)return decline(d.nojoin);if(d.buy)return buy(d.buy);if(d.tryon)return tryOn(d.tryon);
  if(d.wear){shut();push('settings',{r:{[HATS[d.wear]?'fit_h':'fit_f']:d.wear}});location.hash==='#picture'?refresh():location.hash='picture'}
  else if(d.go){shut();location.hash===('#'+d.go)?refresh():location.hash=d.go}});
addEventListener('keydown',ev=>{if(ev.key==='Escape')asking?answerNotes(false):shut()});
V.badges=V.challenges=()=>{const l=badgeList(),n=l.filter(b=>b.got).length,next=l.filter(b=>!b.got&&b.of>1&&b.at&&(!b.duo||others().length)).sort((a,b)=>b.at/b.of-a.at/a.of)[0];
  const grid=x=>`<div class="badges">${x.map(b=>`<button data-badge="${b.id}" class="${b.got?'has':''}"${b.got||!(b.of>1&&b.at)?` aria-label="${b.name}, ${b.got?'yours':'locked'}"`:''}>${medal(b.id,b.got)}<b>${b.name}</b>${!b.got&&b.of>1&&b.at?`<span>${b.at} of ${b.of}</span>`:''}</button>`).join('')}</div>`;
  return`<main class="page tabbed pad"><h1 tabindex="-1" style="margin-bottom:14px">Rewards</h1>${rewards('badges')}<p style="color:var(--soft)">${n} of ${l.length} badges</p>
${next?`<button class="next" data-badge="${next.id}">${medal(next.id,false)}<span><b>Next: ${next.name}</b><small>${next.how}</small><i class="bar"><b style="width:${next.at/next.of*100}%"></b></i></span><em>${next.at} of ${next.of}</em></button>`:''}
<a class="line dress" href="#picture">Change you and your character</a>
<section class="sec"><h3>On your own</h3>${grid(l.filter(b=>!b.duo))}</section><section class="sec"><h3>Together</h3>${others().length&&joined()?'':'<p class="fine" style="margin-top:4px">These start once you share with someone on Together.</p>'}${grid(l.filter(b=>b.duo))}</section></main>${tabs('badges')}`};
const rack=(all,k,cur)=>{const has=Object.keys(all).filter(i=>D.cfg['bd_'+i]);return`<section class="sec"><h3>${k==='h'?'Hats':'Frames'}</h3>${has.length?`<div class="rack"><button data-fit="${k}" data-id="" aria-pressed="${!cur}">None</button>${has.map(i=>`<button data-fit="${k}" data-id="${i}" aria-pressed="${i===cur}" aria-label="${all[i][0]}">${k==='h'?`<svg viewBox="0 0 100 70" aria-hidden="true">${all[i][1]}</svg>`:`<svg viewBox="-12 -12 124 124" aria-hidden="true">${all[i][1]}</svg>`}</button>`).join('')}</div>`:''}${has.length<Object.keys(all).length?`<p class="fine">${Object.keys(all).length-has.length} more to unlock with badges.</p>`:''}${k==='h'&&cur?`<button class="line" style="margin-top:12px" data-fighat="${D.cfg.fig_h==='0'?1:0}">${D.cfg.fig_h==='0'?'Put it on your character too':'Take it off your character'}</button>`:''}</section>`};
/* The costumes for the moving figure, each shown on one. The ones still to win say which job has them. */
const dummy=i=>{const a=suitOn,b=hatOn;suitOn=i;hatOn='';const x=`<svg viewBox="45 14 100 124" aria-hidden="true">${drawFig(FIG[SQUAT][0],FIG[SQUAT][1],0,{...FIG[SQUAT][2],air:1})}</svg>`;suitOn=a;hatOn=b;return x};
const suits=()=>{const w=wonPerks(),cur=gear('suit'),all=PERK.suit[1];return`<section class="sec"><h3>Costumes for your character</h3><div class="rack suits"><button data-gear="suit" data-id="" aria-pressed="${!cur}">None</button>${Object.keys(all).map(i=>w.has('suit:'+i)?`<button data-gear="suit" data-id="${i}" aria-pressed="${i===cur}" aria-label="${all[i]}">${dummy(i)}</button>`:`<button class="lock" data-go="heists" aria-label="${all[i]}, still to win">${dummy(i)}</button>`).join('')}</div>${Object.keys(all).some(i=>!w.has('suit:'+i))?'<p class="fine">Win the dim ones on jobs. Tap one to see the map.</p>':''}</section>`};
/* The character: one part at a time, each with its choices. Tiles are drawn from the look as it is now, with one thing changed. */
const NAMES={sk:['Plain white','Very light','Light','Light medium','Medium','Medium deep','Deep','Deeper','Deepest'],hc:['Black','Dark brown','Brown','Light brown','Blond','Pale blond','Auburn','Orange','Gray','White','Pink','Blue','Green','Purple'],tc:['White','Black','Gray','Red','Orange','Yellow','Green','Teal','Blue','Navy','Purple','Pink','Brown','Denim']};NAMES.hc[7]='Ginger';NAMES.hc.push('Teal','Red');NAMES.tc.push('Hot pink','Lime','Gold');NAMES.bc=NAMES.tc;NAMES.h2=NAMES.hc;
const BODY={skin:['Skin',['sk']],hair:['Hair',['hs','hc','hk','h2']],beard:['Beard',['fh','hc']],specs:['Glasses',['gl']],top:['Top',['tp','tc']],legs:['Bottoms',['bt','bc']],tall:['Height',['ht']]};let part='skin';
const withLook=(l,suit,hat,f)=>{const a=lookOn,b=suitOn,c=hatOn;lookOn=l;suitOn=suit;hatOn=hat;try{return f()}finally{lookOn=a;suitOn=b;hatOn=c}};
const headSvg=l=>{const c=TONE[l.sk],[b,f]=hairOf(l.hs,HUES[l.hc],l);return`<svg viewBox="-19 ${l.hs===13?-23:-19} 36 ${[5,6,10,11,12,15,16].includes(l.hs)?50:36}" aria-hidden="true">${b}<path d="M-4 5h7v12h-7z" fill="${c}"/><circle r="9" fill="${c}" stroke="${EDGE}" stroke-width=".9"/>${faceOf(l,c)}${f}</svg>`};
const bodySvg=(l,box)=>withLook(l,'','',()=>`<svg viewBox="${box}" aria-hidden="true">${drawFig({...std,H:[126,54],H2:[122,58]},std,0,{air:1})}</svg>`);
/* One choice, drawn on the look as it is now. A new way of coloring needs a second color to show. */
const twoTone=l=>l.h2===l.hc||!l.h2&&l.hc<3?{...l,h2:l.hc===4||l.hc===5?2:4}:l;
const lookTile=(l,k,i)=>k==='tp'?bodySvg({...l,hs:0,tp:i,...(l.tc||i<4?{}:{tc:8})},'68 26 62 62'):k==='bt'?bodySvg({...l,hs:0,bt:i},'56 72 66 66'):headSvg(k==='hk'?{...(i?twoTone(l):l),hk:i,fh:0,gl:0}:{...l,[k]:i,...(k==='hs'?{fh:0,gl:0}:{})});
const character=()=>{const l=myLook();return`<section class="sec looks"><h3>Your character</h3><div class="chips" role="group" aria-label="What to change">${Object.entries(BODY).map(([k,[n]])=>`<button data-part="${k}" aria-pressed="${k===part}">${n}</button>`).join('')}</div>
${BODY[part][1].filter(k=>k!=='h2'||l.hk&&l.hs).filter(k=>k!=='hk'||l.hs).map(k=>{const list_=LOOKS.find(x=>x[0]===k)[1],hue=NAMES[k],can=list_.map((_,i)=>i).filter(i=>mayWear(k,i)),head=part==='hair'?`<h4>${{hs:'Style',hc:'Color',hk:'How it’s colored',h2:'Second color'}[k]}</h4>`:'';return head+(hue?`<div class="dyes">${can.map(i=>`<button data-look="${k}" data-i="${i}" aria-pressed="${l[k]===i}" aria-label="${hue[i]}" style="--dye:${list_[i]}"></button>`).join('')}</div>`:k==='ht'?`<div class="chips">${[1,0,2].map(i=>`<button data-look="ht" data-i="${i}" aria-pressed="${l.ht===i}">${TALL[i]}</button>`).join('')}</div>`:`<div class="rack">${can.map(i=>`<button data-look="${k}" data-i="${i}" aria-pressed="${l[k]===i}" aria-label="${list_[i]}">${lookTile(l,k,i)}</button>`).join('')}</div>`)}).join('')}
${(n=>n?`<button class="line dress" data-aisle="${part==='hair'?'hair':'wear'}">${n} more in the shop</button>`:'')(BODY[part][1].reduce((a,k)=>a+Object.keys(LOCK[k]||{}).filter(i=>!mayWear(k,+i)).length,0))}
<div class="two"><button class="line" data-lookall="any">Surprise me</button>${plain_(l)?'':'<button class="line" data-lookall="none">Start over</button>'}</div>${APP&&joined()?'<p class="fine">Everyone in your group sees your character and its clothes.</p>':''}</section>`};
V.picture=()=>{keepLook();const w=worn(),p=spot(),n=D.name||(APP?'':myName());return`<main class="page pad"><a class="back" href="#home">Back</a><h1 tabindex="-1" style="margin:8px 0 6px">${APP?'You':'Your picture'}</h1>${APP?nameBox():''}
<div class="both"><div class="me large"${w.h?' id="dress" tabindex="0" role="group" aria-label="Your hat. Drag it, or use the arrow keys, to move it"':''}>${face()}</div><div class="fitting">${figSvg(SQUAT)}</div><span>Your picture</span><span>Your character</span></div>
${character()}<section class="sec"><h3>Your picture</h3>${w.h?`<p class="fine" style="text-align:center;margin-top:0">Drag the hat to move it on your picture.</p><div class="sliders"><label for="fs">Size<input id="fs" type="range" min="0.3" max="1.2" step="0.02" value="${p.s}" data-slide="s"></label><label for="fr">Tilt<input id="fr" type="range" min="-60" max="60" step="2" value="${p.r}" data-slide="r"></label></div>`:''}
<button class="big plain" data-photo>${pic()?'Choose another picture':'Choose a picture'}</button>${pic()?'<button class="line" style="margin-top:12px" data-nophoto>Remove it</button>':''}${APP&&pic()&&joined()?`<button class="line" style="margin-top:12px" data-showpic="${shownPic()?0:1}">${shownPic()?'Stop showing it on Together':'Show it on Together'}</button>`:''}</section>
${suits()}${rack(HATS,'h',w.h)}${rack(FRAMES,'f',w.f)}<p class="fine">${shownPic()&&joined()?'Your picture shows on Together. A small copy is saved in the database you share, and anyone with the group code can see it.':`Your picture stays ${APP?'on this phone':'in your own app'}${APP?' unless you show it on Together':''}.`}</p></main>`};
/* Moving the hat: dragging and sliding draw at once, and save when you let go. */
let drag=null;const draw_=p=>app.querySelector('.me.large .hat')?.setAttribute('transform',sit(p)),save_=p=>push('settings',{r:{fit_x:Math.round(p.x*10)/10,fit_y:Math.round(p.y*10)/10,fit_s:p.s,fit_r:p.r}});
app.addEventListener('pointerdown',ev=>{const b=ev.target.closest('#dress');if(!b)return;const p=spot();drag={b,p,x:ev.clientX,y:ev.clientY,x0:p.x,y0:p.y,w:b.clientWidth||180};try{b.setPointerCapture(ev.pointerId)}catch{}ev.preventDefault()});
app.addEventListener('pointermove',ev=>{if(!drag)return;const k=100/drag.w;drag.p.x=clamp(drag.x0+(ev.clientX-drag.x)*k,10,90);drag.p.y=clamp(drag.y0+(ev.clientY-drag.y)*k,-4,90);draw_(drag.p)});
for(const e of['pointerup','pointercancel'])app.addEventListener(e,()=>{if(!drag)return;const p=drag.p;drag=null;save_(p)});
app.addEventListener('input',ev=>{const k=ev.target.dataset.slide;if(k)draw_({...spot(),[k]:+ev.target.value})});
app.addEventListener('keydown',ev=>{if(ev.target.id!=='dress')return;const m={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[ev.key];if(!m)return;ev.preventDefault();const p=spot();p.x=clamp(p.x+m[0],10,90);p.y=clamp(p.y+m[1],-4,90);draw_(p);save_(p)});

/* Body weight: kept only in this person's own saved data. mine() shares workouts alone, so it never reaches the other person. */
const weights=()=>items(D.log,'m').filter(e=>e.lb>0).sort((a,b)=>a.t-b.t),wlb=x=>Math.round(x*10)/10+' lb',md=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'});
const goalLb=()=>+D.cfg.goal_lb>0?+D.cfg.goal_lb:0;
/* Trend: the straight line that best fits the last four weeks, in pounds a week. Needs a week between the first and last. */
const trendOf=ws=>{const a=ws.filter(e=>e.t>now()-28*864e5);if(a.length<2||a.at(-1).t-a[0].t<6.5*864e5)return null;
  const n=a.length,x=a.map(e=>(e.t-a[0].t)/6048e5),mx=x.reduce((p,c)=>p+c)/n,my=a.reduce((p,c)=>p+c.lb,0)/n;
  return Math.round(x.reduce((p,c,i)=>p+(c-mx)*(a[i].lb-my),0)/x.reduce((p,c)=>p+(c-mx)**2,0)*10)/10};
const STEADY=.2,NEAR=2;
const goalState=(lb,g,tr)=>{const gap=Math.round((g-lb)*10)/10,go=wlb(Math.abs(gap))+' to go.';
  if(Math.abs(gap)<=NEAR)return['On goal',gap?`Within ${NEAR} lb of it.`:'Right on it.'];
  if(tr===null)return[go,''];if(Math.abs(tr)<STEADY)return['Holding steady',go];
  return tr>0===gap>0?['On track',go]:['Not on track',go]};
const weightChart=(ws,g)=>{
  const a=ws.slice(-60),all=[...a.map(e=>e.lb),...(g?[g]:[])],lo=Math.min(...all),hi=Math.max(...all),pad=Math.max(1,(4-(hi-lo))/2),y0=lo-pad,y1=hi+pad,t0=a[0].t,t1=a.at(-1).t,Y=v=>14+(y1-v)/(y1-y0)*132;
  const pt=a.map(e=>[8+(e.t-t0)/(t1-t0)*324,Y(e.lb)]),gy=g?Y(g):0;
  return`<svg class="line-chart" viewBox="0 0 340 180" role="img" aria-label="Weight from ${md(t0)} to ${md(t1)}: ${a.map(e=>wlb(e.lb)).join(', ')}${g?'. Goal '+wlb(g):''}"><path d="M8 146H332" stroke="var(--line)" fill="none"/>${g?`<path d="M8 ${gy.toFixed(1)}H332" stroke="var(--cardio)" stroke-width="2.500" stroke-dasharray="7 6" fill="none"/><text x="8" y="${(g>a[0].lb?gy+17:gy-7).toFixed(1)}" style="fill:var(--cardio)">Goal ${wlb(g)}</text>`:''}<polyline points="${pt.map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}" fill="none" stroke="var(--text)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${pt.map(q=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4.5" fill="var(--text)"/>`).join('')}<text x="8" y="170">${md(t0)}</text><text x="332" y="170" text-anchor="end">${md(t1)}</text></svg>`};
let pastOpen=false;app.addEventListener('toggle',ev=>{if(ev.target.id==='past')pastOpen=ev.target.open},true);
V.weight=()=>{const ws=weights(),l=ws.at(-1),g=goalLb(),tr=trendOf(ws),gs=l&&g?goalState(l.lb,g,tr):null;
  return`<main class="page tabbed pad"><h1 tabindex="-1">Weight</h1>
<div class="now2"><div><span>Now</span><b id="wnow">${l?wlb(l.lb):'Not yet'}</b></div><div><span>Goal</span><b id="wgoal">${g?wlb(g):'Not set'}</b></div></div>
${gs?`<p class="track">${gs[0]}</p>${gs[1]?`<p>${gs[1]}</p>`:''}`:''}${l&&tr!==null?`<p class="trend" style="color:var(--soft);margin-top:${gs?6:16}px">Trend: ${Math.abs(tr)<STEADY?'steady':`${tr>0?'up':'down'} ${wlb(Math.abs(tr))} a week`}.</p>`:''}
${ws.length>1?weightChart(ws,g):''}
<section class="sec"><div class="weigh"><label for="lb">Current weight<input id="lb" type="number" inputmode="decimal" step="0.1" min="50" max="900" placeholder="${l?Math.round(l.lb*10)/10:'lb'}" autocomplete="off" required></label><label for="on">Day<input id="on" type="date" max="${today()}" value="${today()}" required></label><button class="big plain" data-weigh>Log it</button></div>
<div class="goalset" style="margin-top:18px"><label for="gl">Goal weight<input id="gl" type="number" inputmode="decimal" step="0.1" min="50" max="900" value="${g||''}" placeholder="lb" autocomplete="off"></label><button class="line" data-goal>Save goal</button></div><p class="fine">Only you can see this.</p></section>
${l?`<details id="past" style="margin-top:22px"${pastOpen?' open':''}><summary>Past weights</summary><ul class="list">${[...ws].reverse().slice(0,150).map(e=>`<li><h3>${wlb(e.lb)}</h3><small>${new Date(e.t).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'})}</small><button data-del="${esc(e.id)}" aria-label="Remove ${wlb(e.lb)} from ${md(e.t)}">Remove</button></li>`).join('')}</ul></details>`:''}</main>${tabs('weight')}`};

const glyph_=t=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${IC[t]}</svg>`;
/* ---------- jobs ---------- */
/* Loot, each drawn on a 40 by 40 square: [x, y, size, drawing] is its place in the hideout. */
const LOOT=(()=>{const K='#0f0d11',W='#f7f1ee',P='#ff6685',G='#45cfa3',V='#c8b0ff',Y='#ffd166',O='#f08a4b',B='#6b4a34',S='#8d8794';return{
 flam:[16,186,1.05,`<ellipse cx="20" cy="33" rx="18" ry="5" fill="#7cc7ff"/><path d="M19 32V22M23 32V22" stroke="${O}" stroke-width="1.500"/><path d="M12 19c1-5 13-6 15 0 0 4-13 6-15 0z" fill="${P}"/><path d="M26 18c5-3-2-7 1-12 2-3 6-1 6 1" stroke="${P}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 6l3 3-2 2z" fill="${K}"/><circle cx="31.500" cy="5.500" r=".7" fill="${K}"/><path d="M2 33c4 6 32 6 36 0" stroke="${W}" stroke-width="3" fill="none"/>`],
 goose:[62,150,1,`<path d="M3 22h34l-3 13H6z" fill="${W}"/><path d="M3 22h34v4H3z" fill="${S}"/><path d="M14 22c0-6 2-7 2-12a4 4 0 0 1 8 0l5 2-5 2c0 4 3 4 3 8z" fill="${W}"/><circle cx="20.500" cy="9" r="1" fill="${K}"/><path d="M24 9.500l5 2-5 2z" fill="${O}"/>`],
 pie:[150,112,.8,`<path d="M6 34V18a14 14 0 0 1 28 0v16z" fill="#ffffff22" stroke="${W}" stroke-width="1.500"/><path d="M10 31l19-7v7z" fill="#cfe56b"/><path d="M10 31l19-7c1-4-5-5-8-2-3-1-5 1-5 3-4 0-6 3-6 6z" fill="${W}"/><path d="M10 31h19v2.500H11z" fill="${O}"/><rect x="3" y="34" width="34" height="4" rx="1.500" fill="${S}"/>`],
 sign:[24,14,1.9,`<path d="M20 28v11" stroke="${S}" stroke-width="2.500"/><rect x="1" y="6" width="38" height="22" rx="6" fill="${K}" stroke="${P}" stroke-width="1.800"/><text x="20" y="16" text-anchor="middle" font-size="8.500" font-weight="800" fill="${P}">MOTEL</text><text x="20" y="24.500" text-anchor="middle" font-size="6" font-weight="800" fill="${G}">VACANCY</text>`],
 gnome:[86,196,.9,`<path d="M20 2l8 15H12z" fill="${P}"/><circle cx="20" cy="18" r="5" fill="#f3c9a5"/><path d="M14 19c0 8 3 11 6 13 3-2 6-5 6-13-3 3-9 3-12 0z" fill="${W}"/><path d="M12 38c0-10 3-12 8-12s8 2 8 12z" fill="#7cc7ff"/><path d="M20 27v5" stroke="${W}" stroke-width="5"/><circle cx="15" cy="33" r="1.600" fill="${Y}"/><circle cx="25" cy="34" r="1.600" fill="${P}"/><path d="M30 38V12l7 5" stroke="${B}" stroke-width="1.500" fill="none"/>`],
 parrot:[268,60,1,`<path d="M20 26v13M12 39h16M10 26h20" stroke="${B}" stroke-width="2.500" stroke-linecap="round"/><path d="M14 26c-2-9 0-18 7-18 6 0 7 5 6 10l-3 8z" fill="${G}"/><path d="M14 26l-3 9 7-9z" fill="${V}"/><circle cx="22" cy="12.500" r="1.500" fill="${K}"/><path d="M26 11c4 0 4 4 1 6z" fill="${Y}"/>`],
 cart:[126,196,1.05,`<path d="M6 8h26" stroke="${W}" stroke-width="3" stroke-linecap="round"/><path d="M9 9v15M29 9l3 15" stroke="${S}" stroke-width="1.800"/><path d="M4 23h11v-5h4v5h17c2 0 3 3 3 8H4z" fill="${G}"/><path d="M38 30c-6-1-8-6-14-5 3 1 2 3 5 3-3 0-5 0-7 2z" fill="${O}"/><circle cx="11" cy="33" r="4.500" fill="${K}" stroke="${S}" stroke-width="1.500"/><circle cx="31" cy="33" r="4.500" fill="${K}" stroke="${S}" stroke-width="1.500"/>`],
 gator:[176,204,.85,`<path d="M2 30c4-3 6-8 12-8 3-4 7-4 9 0h14c2 0 2 3 0 4l-9 1 9 2c0 3-3 4-7 4H12c-5 0-8-1-10-3z" fill="${G}"/><path d="M25 26l1.500 2 1.500-2 1.500 2 1.500-2 1.500 2 1.500-2" stroke="${W}" stroke-width="1.200" fill="none"/><circle cx="19" cy="22" r="2.500" fill="${W}"/><circle cx="19.500" cy="22" r="1.200" fill="${K}"/><path d="M6 27l2-4 2 3 2-4 2 3" stroke="#2c8a68" stroke-width="1.500" fill="none"/>`],
 piano:[212,176,1.5,`<path d="M4 10h32v24H4z" fill="${B}"/><rect x="2" y="19" width="36" height="6" fill="${W}"/><path d="M8 19v3.500M12 19v3.500M18 19v3.500M22 19v3.500M26 19v3.500M32 19v3.500" stroke="${K}" stroke-width="2.200"/><path d="M6 34v5M34 34v5" stroke="${B}" stroke-width="3"/><circle cx="29" cy="14" r="1.500" fill="${Y}"/>`],
 manatee:[112,18,1.35,`<rect x="3" y="2" width="34" height="36" fill="${Y}"/><rect x="6.500" y="5.500" width="27" height="29" fill="#25506b"/><path d="M9 34c-1-14 4-21 11-21s12 7 11 21z" fill="#a49fae"/><ellipse cx="20" cy="25" rx="8" ry="5.500" fill="#bdb8c6"/><circle cx="17.500" cy="23.500" r=".9" fill="${K}"/><circle cx="22.500" cy="23.500" r=".9" fill="${K}"/><path d="M12.500 18.500h4M23.500 18.500h4" stroke="${K}" stroke-width="1.800" stroke-linecap="round"/><path d="M16 27.500c2 1.500 6 1.500 8.500-1.500" stroke="${K}" stroke-width="1.300" fill="none" stroke-linecap="round"/>`],
 trophy:[182,108,.9,`<path d="M12 4h16v8c0 7-3 10-8 10s-8-3-8-10z" fill="${Y}"/><path d="M12 7H6c0 6 2 8 7 8M28 7h6c0 6-2 8-7 8" stroke="${Y}" stroke-width="2.200" fill="none"/><path d="M18 22h4v8h-4z" fill="${Y}"/><rect x="11" y="30" width="18" height="7" rx="1.500" fill="${B}"/><circle cx="20" cy="12" r="3.500" fill="${K}"/>`],
 airboat:[8,222,1.3,`<circle cx="9" cy="16" r="11" fill="none" stroke="${S}" stroke-width="2"/><path d="M9 6v20M-1 16h20" stroke="${W}" stroke-width="2.200"/><path d="M8 27h32c0 5-3 8-8 8H11z" fill="${O}"/><path d="M22 27v-9h7v9" fill="${P}"/><path d="M20 18h11" stroke="${W}" stroke-width="2" stroke-linecap="round"/><path d="M11 31h27" stroke="${Y}" stroke-width="1.500"/>`],
 snack:[322,146,2.05,`<rect x="8" y="1" width="25" height="37" rx="2" fill="${P}"/><rect x="11" y="4" width="14" height="24" fill="${K}"/><path d="M12.500 9h11M12.500 15h11M12.500 21h11" stroke="${Y}" stroke-width="3" stroke-dasharray="2.500 1.500"/><rect x="27" y="8" width="4" height="7" rx="1" fill="${W}"/><rect x="11" y="31" width="14" height="4" fill="${K}"/>`],
 sun:[176,16,1.05,`<path d="M20 0l3 7 6-5 0 8 8-2-4 7 7 3-7 4 5 6-8 0 2 8-7-4-3 7-4-7-7 5 1-8-8 0 5-6-7-3 7-4-4-7 8 2-1-8 7 4z" fill="${O}"/><circle cx="20" cy="20" r="10.500" fill="${Y}"/><path d="M12 17h7v3a3 3 0 0 1-6 0zM21 17h7l-1 3a3 3 0 0 1-6 0z" fill="${K}"/><path d="M15 25c3 3 7 3 10 0" stroke="${K}" stroke-width="1.500" fill="none" stroke-linecap="round"/>`],
 ball:[222,0,1.25,`<path d="M20 0v9" stroke="${S}" stroke-width="1.500"/><circle cx="20" cy="22" r="13" fill="#b9c4dd"/><path d="M8 17h24M7 23h26M9 29h22M14 10c-4 8-4 16 0 24M20 9v26M26 10c4 8 4 16 0 24" stroke="#66708c" stroke-width="1"/><path d="M12 15l3-2 1 3z" fill="${W}"/><path d="M26 25l3-1v3z" fill="${W}"/>`],
 blimp:[300,20,1.15,`<path d="M4 18c0-7 7-11 16-11s17 6 17 11-8 11-17 11S4 25 4 18z" fill="${S}"/><path d="M4 18l-3-8 7 3zM4 18l-3 8 7-3z" fill="${P}"/><rect x="15" y="28" width="11" height="5" rx="2" fill="${W}"/><text x="21" y="20.500" text-anchor="middle" font-size="6" font-weight="800" fill="${K}">LOU</text>`],
 pelican:[272,168,1.6,`<path d="M6 38h28v-3H6z" fill="#b98a1f"/><path d="M17 35v-6M22 35v-6" stroke="#b98a1f" stroke-width="2"/><path d="M6 24c4-8 12-9 17-6 2-4 0-9 3-12 4-2 7 1 6 4l-3 3c1 9-1 17-10 17-6 0-10-2-13-6z" fill="${Y}"/><path d="M31 8l9 9c-4 4-10 2-11-3z" fill="${O}"/><circle cx="29" cy="8" r="1" fill="${K}"/><path d="M9 24c5 3 9 2 12-2" stroke="#b98a1f" stroke-width="1.800" fill="none"/>`],
 lamp:[212,106,.95,`<path d="M20 2l11 7H9z" fill="${P}"/><rect x="11" y="9" width="18" height="17" fill="${Y}"/><path d="M11 9v17M20 9v17M29 9v17" stroke="${B}" stroke-width="1.500"/><circle cx="20" cy="17" r="4" fill="${W}"/><path d="M8 26h24l2 11H6z" fill="${S}"/>`],
 vault:[122,118,.62,`<path d="M4 32L2 12l9 8 9-14 9 14 9-8-2 20z" fill="${Y}"/><circle cx="20" cy="25" r="3" fill="${P}"/><circle cx="10" cy="26" r="2" fill="${G}"/><circle cx="30" cy="26" r="2" fill="${V}"/>`]}})();
const lootSvg=id=>`<svg viewBox="0 0 40 40" aria-hidden="true">${LOOT[id][3]}</svg>`;
/* The hideout: an old warehouse room that fills up. The ones nearest the front are drawn last. */
const ORDER=['blimp','sign','manatee','sun','ball','parrot','pie','trophy','lamp','vault','snack','piano','pelican','goose','flam','gnome','cart','gator','airboat'];
const folk=()=>`${cast().map(i=>{const n=i===(me||'me')?(D.name?myName():''):who(i);return`<g data-run="${esc(i)}"><g></g>${n?`<text class="tag" text-anchor="middle">${esc(n)}</text>`:'<g></g>'}</g>`}).join('')}`;
const hideout=got=>`<svg class="hideout" viewBox="0 0 400 280" role="img" aria-label="The hideout, with ${esc(list(cast().map(i=>who(i,'you'))))} in it, and ${got.size?esc(list(ORDER.filter(i=>got.has(i)).map(i=>JOB[i].loot.replace(/^The |^A /,'').toLowerCase()))):'nothing in it yet'}"><defs><clipPath id="room"><rect width="400" height="280" rx="24"/></clipPath></defs><g clip-path="url(#room)">${roomArt(use('wall'),use('floor'))}${crewDecor().map(i=>DECOR[i][0]==='back'?DECOR[i][1]:'').join('')}</g>
${sky()}
<path d="M112 144h146" stroke="#6b4a34" stroke-width="6" stroke-linecap="round"/><path d="M128 147v9M242 147v9" stroke="#6b4a34" stroke-width="4"/>${crewDecor().map(i=>DECOR[i][0]==='back'?'':DECOR[i][1]).join('')}${ORDER.filter(i=>got.has(i)).map(i=>{const[x,y,s,d]=LOOT[i];return`<g transform="translate(${x} ${y}) scale(${s})"${y+38*s>196&&y>=170?` data-foot="${Math.round(y+37*s)}"`:''}>${d}</g>`}).join('')}${folk()}<g class="bub" aria-hidden="true"></g><g class="fx" aria-hidden="true"></g></svg>`;
const SPOT={store:'Supermarket',street:'Around the corner',garden:'Golf resort',bakery:'Pie stand',motel:'Sandy Flamingo Motel',park:'City park',pawn:'Big Ron’s Pawn',station:'Rest stop',drivethru:'Captain Crumb’s Chicken',hotel:'Hotel Flotsam',mansion:'The Pickles mansion',museum:'Art museum',arena:'Sunset Palms clubhouse',swamp:'The swamp',tv:'Channel 9',club:'Club Humid',townhall:'Town hall',stadium:'Stadium',lighthouse:'Lighthouse',bank:'Old bank'};
const money=n=>'$'+n.toLocaleString('en-US'),hz=()=>heist(D.log,now(),+D.cfg.jb_from||dayStart(today(),-13));
const bestPut=(j,h)=>j.want.map((w,i)=>i===1&&covered(j)?0:Math.min(w,h.pts[i]));
const ptsRow=(h,cls='')=>`<div class="pts ${cls}">${TRACKS.map((t,i)=>`<span class="${t}">${glyph_(t)}<b>${h.pts[i]}</b>${NAME[t]}</span>`).join('')}</div>`;
const rewards=on=>`<nav class="seg four" aria-label="Rewards">${[['heists','Jobs'],['hideout','Hideout'],['shop','Shop'],['badges','Badges']].map(([k,l])=>`<a href="#${k}"${on===k?' aria-current="page"':''}>${l}</a>`).join('')}</nav>`;
/* ---------- the map ----------
   A board of 56 by 56 squares, 10 units each. Going somewhere costs Cardio or Focus points, the same ones that jobs take: one for every
   15 squares by road, fewer off it. A taxi costs money instead. Going there on points covers the job's Cardio for one try.
   Finds from the bigger jobs count once they're back at the hideout.
   Where someone is comes from the last trip in their own log. None of this is shared with the group. */
const MIAMI={"id":"miami","name":"Miami","land":[[-22,-36,452,-36,452,0,435,41,418,79,392,112,379,150,375,198,377,239,377,284,370,299,366,330,342,351,319,368,289,387,265,404,250,425,233,461,220,499,211,528,185,552,162,585,-22,585],[500,-36,499,0,490,50,470,79,467,112,480,136,474,167,461,198,461,239,465,275,472,303,487,315,500,294,513,227,520,143,521,60,523,-36],[452,322,472,341,467,370,446,387,414,375,418,346],[439,401,454,413,452,466,450,513,444,552,424,547,396,504,396,459,414,427],[386,278,431,283,461,302,452,309,418,297,388,290],[435,259,452,259,452,271,435,271],[396,238,407,238,407,254,396,254],[420,238,431,238,431,254,420,254]],"park":[[146,-5,181,-5,181,36,146,36],[52,375,78,375,78,408,52,408],[435,413,452,413,450,456,433,456],[426,521,448,521,442,549,426,544],[194,490,218,490,209,528,190,533],[435,332,467,341,463,365,437,361],[-22,353,17,353,17,442,-22,442]],"flat":[[95,210,194,210,194,260,95,265]],"creek":[[375,299,338,291,314,270,276,246,228,220,172,160,103,84,54,36,-22,-36]],"road":[[3,[327,-36,325,84,334,198,342,258,347,303,330,341]],[3,[82,-36,82,227,82,466,69,585]],[3,[-22,289,108,279,215,267,291,260,370,256,420,265,474,289]],[3,[224,205,291,201,373,198,467,198]],[2,[330,341,265,375,211,413,155,456,108,513,54,585]],[2,[442,-36,418,41,381,103,368,198,368,299,358,330,330,341]],[2,[-22,117,327,117,392,112,463,105,517,103]],[2,[129,17,431,17,513,19]],[2,[332,346,392,356,442,361,446,399,424,466,435,542]],[2,[512,-36,514,60,512,143,504,227,489,299]],[2,[-22,318,360,318]],[1,[-22,291,368,291]],[1,[-22,387,248,387]],[1,[-22,497,116,497]],[1,[-22,456,211,456]],[1,[-22,205,224,205]],[1,[-22,69,398,69]],[1,[157,160,370,160]],[1,[209,-36,209,198,209,267,211,437]],[1,[258,-36,263,399]],[1,[157,-36,146,198,155,318,157,456,162,513]],[1,[28,119,28,497]],[1,[291,117,297,341]],[1,[467,198,472,299]],[1,[368,248,470,247]],[1,[267,382,248,413,211,461,190,513,140,585]]],"label":[["Miami Beach",560,84],["Hialeah",146,103],["Little Haiti",293,136],["Wynwood",314,224],["Downtown",396,328],["Little Havana",252,303],["Coral Gables",166,413],["Coconut Grove",291,427],["Key Biscayne",506,485],["Airport",144,234]],"home":[264,204],"at":{"garden":[176,333],"bakery":[302,201],"motel":[381,103],"park":[258,117],"pawn":[238,291],"cart":[150,176],"drivethru":[129,69],"mansion":[209,466],"hotel":[509,158],"museum":[370,259],"arena":[60,497],"swamp":[17,318],"station":[75,117],"tv":[325,60],"club":[493,267],"stadium":[256,55],"townhall":[263,390],"lighthouse":[435,540],"bank":[360,303]}};
const SQ=56,STEP=15,FARE=250,near=()=>APP?.map?.get(),area=()=>(D.cfg.mp_near==='1'&&near())||MIAMI,city=()=>area()===MIAMI?'Miami':'your part of the world';
const sq=n=>clamp(Math.floor(n/10),0,SQ-1),at_=p=>p[1]*SQ+p[0],mid_=p=>[p[0]*10+5,p[1]*10+5],same=(a,b,d=0)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))<=d;
/* A number between 0 and 1 that's always the same for the same words. */
const luck=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^h>>>16)>>>0)/4294967296};
const inside=(x,y,l)=>{let q=false;for(let i=0,j=l.length-2;i<l.length;j=i,i+=2)if(l[i+1]>y!==l[j+1]>y&&x<(l[j]-l[i])*(y-l[i+1])/(l[j+1]-l[i+1])+l[i])q=!q;return q};
/* What each square is, worked out once for each map: 0 water, 1 land, 2 road. Then where the hideout is and how far everything is from it. */
let board_=null;
function board(){const m=area();if(board_?.id===m.id)return board_;const g=new Uint8Array(SQ*SQ);
  for(let y=0;y<SQ;y++)for(let x=0;x<SQ;x++){const a=x*10+5,b=y*10+5;g[y*SQ+x]=m.land?+m.land.some(l=>inside(a,b,l)):m.water.reduce((q,l)=>q!==inside(a,b,l),true)?1:0}
  const road=[],pt=new Map;for(const[,l]of m.road)for(let i=0;i+3<l.length;i+=2){const n=Math.ceil(Math.hypot(l[i+2]-l[i],l[i+3]-l[i+1])/3)||1;for(let k=0;k<=n;k++){const a=l[i]+(l[i+2]-l[i])*k/n,b=l[i+1]+(l[i+3]-l[i+1])*k/n;if(a>=0&&b>=0&&a<560&&b<560){const c=[sq(a),sq(b)],i=at_(c),q=mid_(c),w=Math.hypot(a-q[0],b-q[1]);g[i]=2;/* where the road really runs through this square */if(!(pt.get(i)?.[2]<=w))pt.set(i,[a,b,w])}}}
  for(let y=3;y<SQ-3;y++)for(let x=3;x<SQ-3;x++)if(g[y*SQ+x]===2)road.push([x,y]);
  const o={id:m.id,g,road,pt};if(m.home)o.home=[sq(m.home[0]),sq(m.home[1])];else{const c=road.filter(p=>Math.hypot(p[0]-28,p[1]-28)<11),l=c.length?c:road;o.home=l[Math.floor(luck(m.id+'home')*l.length)]||[28,28]}
  board_=o;o.far=reach(o.home);return o}
/* The cheapest way from one square to every other: 1 for a road, 1.8 over open ground, 4 by water unless their ride floats. */
function reach(from,wade=4){const{g}=board_,d=new Float32Array(SQ*SQ).fill(1e9),back=new Int16Array(SQ*SQ).fill(-1),q=[[0,at_(from)]];d[at_(from)]=0;
  while(q.length){let b=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[b][0])b=i;const[c,i]=q[b];q[b]=q[q.length-1];q.pop();if(c>d[i]+1e-4)continue;const x=i%SQ,y=(i-x)/SQ;
    for(let a=-1;a<2;a++)for(let e=-1;e<2;e++)if(a||e){const X=x+a,Y=y+e;if(X<0||Y<0||X>=SQ||Y>=SQ)continue;const j=Y*SQ+X,n=c+[wade,1.8,1][g[j]]*(a&&e?1.4:1);if(n<d[j]-1e-4){d[j]=n;back[j]=i;q.push([n,j])}}}
  return{d,back}}
/* Where a job is. In Miami each has its own spot. Anywhere else it's a random place on a main road, farther out for the bigger jobs.
   All are placed at once, so winning one never moves another. */
const spotOf_=j=>{const m=area(),b=board(),own=m.at?.[j.id]||m.at?.[j.at];if(own)return[sq(own[0]),sq(own[1])];
  if(!b.spots){b.spots={};const used=[b.home];for(const j of JOBS){const[a,z]=[[4,14],[13,26],[24,42]][j.tier-1],l=b.road.filter(p=>{const d=b.far.d[at_(p)];return d>=a&&d<=z}),k=l.length?l:b.road;let best=b.home,top=-1;
    for(let i=0;i<14;i++){const p=k[Math.floor(luck(m.id+j.id+i)*k.length)];if(!p)break;const n=Math.min(9,...used.map(u=>Math.hypot(u[0]-p[0],u[1]-p[1])));if(n>top){top=n;best=p}}used.push(best);b.spots[j.id]=best}}
  return b.spots[j.id]};
/* A point on a road, exactly, or else the middle of the square. */
const dot=p=>board().pt.get(at_(p))||mid_(p);
/* Every job but an errand has to be reached. Finds from the bigger ones have to be brought home too. */
const trek=j=>!j.errand,haul=j=>trek(j)&&j.tier>1;
/* Everything about where this person is: the square, the points they have, and what still has to be brought home. */
function trip(){const b=board(),ms=items(D.log,'m').sort((a,b)=>a.t-b.t),my=ms.filter(e=>e.a===b.id),last=my[my.length-1],ok=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&n>=0&&n<SQ);
  const pts=hz().pts,p=ok(last?.p)?last.p:b.home,home=same(p,b.home),back=Math.max(0,...ms.filter(e=>e.h).map(e=>e.t)),js=items(D.log,'j').sort((a,b)=>a.t-b.t);
  const first={};for(const e of js)if(e.ok&&JOB[e.m]&&!first[e.m])first[e.m]=e;const bag=new Set(home?[]:Object.values(first).filter(e=>e.far&&e.t>back).map(e=>e.m));
  const step=pace(),wet=ride()==='float';if(b.from?.k!==at_(p)||b.from.wet!==wet)b.from={k:at_(p),wet,...reach(p,wet?1:4)};
  const rides=ms.filter(e=>e.f&&e.t>=weekStart(now())).length,cost=q=>same(p,q)?0:Math.max(1,Math.ceil(b.from.d[at_(q)]/step-1e-4));
  return{b,p,home,pts,step,left:pts[1]+pts[2],bag,cost,fare:q=>same(p,q)?0:FARE*Math.max(1,Math.ceil(b.from.d[at_(q)]/STEP-1e-4))*2**rides,
    /* came here on points, and hasn't tried this job since */ own:j=>!!last?.put&&!home&&same(p,spotOf_(j))&&!js.some(e=>e.m===j.id&&e.t>=last.t)}}
const here=(j,t=trip())=>!trek(j)||t.cost(spotOf_(j))===0;
const covered=j=>trek(j)&&trip().own(j),full=(j,put)=>covered(j)?[put[0],j.want[1],put[2]]:put;
const points_=n=>`${n} point${n===1?'':'s'}`;
/* What a trip of n points takes: Cardio first, or Focus first if they'd rather. */
let calmly=false;const split=(t,n,f=calmly)=>{const c=f?Math.max(0,n-t.pts[2]):Math.min(n,t.pts[1]);return[0,c,n-c]},toll=q=>list([[1,'Cardio'],[2,'Focus']].filter(([i])=>q[i]).map(([i,l])=>`${q[i]} ${l}`))+(q[1]&&q[2]?'':` point${q[1]+q[2]===1?'':'s'}`);
let goal_=null,walk=null;
/* Every place there is to go: the hideout and every job that's still to do. The ones that aren't open yet are there to look at. */
const places=(t,h)=>[...(t.home?[]:[{id:'home',name:'The hideout',p:t.b.home,say:t.bag.size?'Bring your find home':''}]),...JOBS.filter(j=>!h.got.has(j.id)||goal_?.id===j.id).map(j=>({id:j.id,name:j.name,p:spotOf_(j),lock:Math.max(0,TIERS[j.tier]-h.won),say:SPOT[j.at]+(h.got.has(j.id)?', done once':h.won>=TIERS[j.tier]&&!h.ready(j).ok?', needs prep first':'')}))];
const roadTo=(t,p)=>{const l=[];for(let i=at_(p);i>=0&&l.length<999;i=t.b.from.back[i])l.unshift([i%SQ,Math.floor(i/SQ)]);return l};
function go_(cab){const t=trip(),h=hz(),g=goal_&&places(t,h).concat(goal_.id==='spot'?[goal_]:[]).find(x=>x.id===goal_.id);if(!g||walk||g.lock)return;const need=t.cost(g.p),n=Math.min(need,t.left),fare=t.fare(g.p);if(!need||(cab?g.id==='spot'||fare>h.cash:!n))return;
  const all=roadTo(t,g.p),path=cab?all:all.filter(p=>t.b.from.d[at_(p)]<=n*t.step+1e-3),there=cab||n===need,end=there?g.p:path[path.length-1];if(there&&!same(path[path.length-1],end))path.push(end);
  const home=same(end,t.b.home),had=t.bag.size;put('m'+now().toString(36),{k:'m',t:now(),a:t.b.id,p:end,...(cab?{f:fare}:{put:split(t,n)}),...(home?{h:1}:{})});
  walk={path,cab,ride:cab?'':ride(),t0:0,ms:calm()?0:Math.min(cab?3200:5200,600+path.length*(cab?70:130)),end:()=>{buzz([30]);toast([cab?`That’s ${money(fare)}.`:'',home?had?'You’re home, and it’s in the hideout.':'You’re back at the hideout.':!there?`${points_(need-n)} to go. Cardio or Focus gets you there.`:JOB[g.id]?cab?'You’re here.':'You made it, and that covers the Cardio.':''].filter(Boolean).join(' ')||'Here you are.')}};
  if(there&&!JOB[g.id])goal_=null;refresh()}
const poly=l=>'M'+l.reduce((a,n,i)=>a+(i?i%2?' ':'L':'')+n,''),ROAD=[0,2.5,4.5,6.5];
const mapArt=()=>{const m=area();if(m.art)return m.art;const lines=c=>{const d=m.road.filter(r=>r[0]===c).map(r=>poly(r[1])).join('');return d?`<path d="${d}" stroke="${['','#4a3f58','#6a5577','#b0628a'][c]}" stroke-width="${ROAD[c]}"/>`:''};
  const art=`<rect width="560" height="560" fill="${m.land?'#12344a':'#241d30'}"/>${m.land?`<path d="${m.land.map(l=>poly(l)+'z').join('')}" fill="#241d30" stroke="#3b3049" stroke-width="2"/>`:''}${m.park?.length?`<path d="${m.park.map(l=>poly(l)+'z').join('')}" fill="#1c3f35"/>`:''}${m.flat?.length?`<path d="${m.flat.map(l=>poly(l)+'z').join('')}" fill="#372e42"/>`:''}${m.water?.length?`<path d="${m.water.map(l=>poly(l)+'z').join('')}" fill="#12344a" fill-rule="evenodd"/>`:''}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${m.creek?.length?`<path d="${m.creek.map(poly).join('')}" stroke="#12344a" stroke-width="4"/>`:''}${lines(1)}${lines(2)}${lines(3)}</g><g class="town">${(m.label||[]).map(([n,x,y])=>`<text x="${x>470?552:x<90?8:x}" y="${y}" text-anchor="${x>470?'end':x<90?'start':'middle'}">${esc(n)}</text>`).join('')}</g>`;Object.defineProperty(m,'art',{value:art,enumerable:false});return art};
const pinSvg=(x,on)=>{const[a,b]=dot(x.p),c=JOB[x.id]?x.lock?'#6d4a63':'var(--job)':x.id==='home'?'#45cfa3':'#f7f1ee',g=JOB[x.id]?x.lock?'<path d="M-5-1h10v7H-5zM-3-1v-2a3 3 0 0 1 6 0v2" fill="none" stroke="#1c0412" stroke-width="2.200" stroke-linejoin="round"/>':'<path d="M-6-4h12v9H-6zM-2.500-4v-3h5v3" fill="none" stroke="#1c0412" stroke-width="2.200" stroke-linejoin="round"/>':x.id==='home'?'<path d="M-7 0 0-7l7 7v6H-7z" fill="#06231a"/>':'<circle r="4" fill="#17141c"/>';
  return`<g class="pin" data-place="${esc(x.id)}" transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${on?1.45:1})"><circle r="24" cy="-16" fill="#0000"/><path d="M0 0C-5-9-13-13-13-22a13 13 0 0 1 26 0C13-13 5-9 0 0z" fill="${c}" stroke="#0f0d11" stroke-width="2"/><g transform="translate(0 -22)">${g}</g></g>`};
/* The way there, like a phone's directions: a bright line along the roads, dashed past where the points run out. */
let stood=null,shown_='';const wayArt=(t,g,n,need)=>{const l=roadTo(t,g.p);if(l.length<2)return'';const d=q=>'M'+q.map(p=>dot(p).slice(0,2).map(x=>x.toFixed(1)).join(' ')).join('L'),can=n<need?l.filter(p=>t.b.from.d[at_(p)]<=n*t.step+1e-3):l,k=at_(l[0])+'.'+at_(g.p),fresh=k!==shown_&&!calm();shown_=k;const z=dot(g.p);
  return`<g class="way${fresh?' new':''}"><path d="${d(l)}" class="under"/>${n<need?`<path d="${d(l)}" class="rest"/>`:''}${can.length>1?`<path d="${d(can)}" class="can" pathLength="100"/>`:''}<circle cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="7"/></g>`};
/* The person on the map: standing still, or on the way. By water they bring a float. */
function mapStage(s,ts,still){const e=s.querySelector('#me_');if(!e)return;const b=board();let p,d=1,on=false;
  if(walk){walk.t0||=ts;const f=walk.ms?clamp((ts-walk.t0)/walk.ms,0,1):1,l=walk.path,k=f*(l.length-1),i=Math.min(l.length-1,Math.floor(k)),a=dot(l[i]),c=dot(l[Math.min(l.length-1,i+1)]),q=k-i;p=[a[0]+(c[0]-a[0])*q,a[1]+(c[1]-a[1])*q];if(Math.abs(c[0]-a[0])>1)walk.d=c[0]<a[0]?-1:1;d=walk.d||1;on=true;if(f>=1){const w=walk;walk=null;w.end();setTimeout(refresh);on=false}}
  else p=dot(stood||(stood=trip().p));
  if(on&&walk?.ride){e.setAttribute('transform',`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${1.25*d} 1.25)`);e.innerHTML=rideArt(walk.ride,{at:ts,wet:!b.g[at_([sq(p[0]),sq(p[1])])]});return}
  if(on&&walk?.cab){e.setAttribute('transform',`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${1.25*d} 1.25)`);e.innerHTML=`<ellipse cy="1" rx="22" ry="5" fill="#0008"/><path d="M-20-3v-8q0-3 4-3l5-8h13l7 8q9 0 10 5v6z" fill="#ffd166" stroke="#0f0d11" stroke-width="1.500" stroke-linejoin="round"/><path d="M-8-14l3-5h4v5zM1-14v-5l4 .3 4 4.700z" fill="#24324a"/><path d="M-6-22h8v-4h-8z" fill="#f7f1ee"/><circle cx="-11" cy="-3" r="4.500" fill="#0f0d11"/><circle cx="10" cy="-3" r="4.500" fill="#0f0d11"/>`;return}
  const[l,su,hat]=lookOf(me||'me'),wet=!b.g[at_([sq(p[0]),sq(p[1])])],a=on?stride(ts/85):std,z=on||still?0:swing(ts,2600);
  e.setAttribute('transform',`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${(.5*d).toFixed(2)} .5) translate(-90 -134)`);e.innerHTML=`<ellipse cx="90" cy="134" rx="30" ry="9" fill="#0008"/><g class="fig">${withLook(plain_(l)?null:l,wet&&!su?'float':su,hat,()=>drawFig(a,on?a:{...std,h:[90,78.200],H:[95,115]},z,{air:1}))}</g>`}
app.addEventListener('click',ev=>{const s=ev.target.closest?.('.map'),b=ev.target.closest?.('[data-place]');if(walk||!s&&!b)return;const t=trip();
  if(b){const x=places(t,hz()).find(x=>x.id===b.dataset.place);goal_=x&&goal_?.id!==x.id?x:s?null:x;refresh();if(goal_)toMap();return}
  const r=s.getBoundingClientRect();if(!r.width)return;const p=[sq((ev.clientX-r.left)/r.width*560),sq((ev.clientY-r.top)/r.height*560)];goal_=same(p,t.p)?null:{id:'spot',name:'This spot',p,say:''};refresh()});
/* The map of someone's own area: only if they ask for it, and only on the phone app. */
async function setNear(on,b){if(!on){push('settings',{r:{mp_near:'0'}});APP.map.drop();goal_=null;refresh();return toast('Back in Miami.')}
  b.disabled=true;b.textContent='Finding your area…';try{await APP.map.find();board_=null;push('settings',{r:{mp_near:'1'}});goal_=null;toast('This is your map now.')}catch(e){toast({no:'The app isn’t allowed to use your location, so you’re still in Miami.',off:'Your phone couldn’t tell where it is. Turn location on and try again.',bare:'There aren’t enough main roads around you for a map, so you’re still in Miami.'}[e?.message]||'The map didn’t load. Check that you’re online and try again.')}refresh()}

/* The people in the hideout: this person, and everyone in the group. They run laps, wander about and meet in the middle.
   Each is drawn as a figure from the side, smaller toward the back wall, and in front of anything that stands behind them. */
const cast=()=>[me||'me',...(APP&&joined()?crew():[])];
const lookOf=i=>i===(me||'me')?[myLook(),gear('suit'),D.cfg.fig_h==='0'?'':worn().h]:[lookIn(duo[i]?.av+(duo[i]?.ax?'.'+duo[i].ax:'')),duo[i]?.su||'',duo[i]?.nh?'':duo[i]?.fit?.h||''];
const stride=q=>{const foot=a=>{const u=Math.max(0,-Math.sin(a));return[90+25*Math.cos(a),127-24*u,u]},A=foot(q),B=foot(q+Math.PI),h=[90,80-4*Math.abs(Math.sin(q))],t=-78,sh=[h[0]+38*Math.cos(rad(t)),h[1]+38*Math.sin(rad(t))],hand=c=>[sh[0]+6+17*c,sh[1]+23-Math.max(0,c)*13],toe=f=>[f[0]+9*Math.cos(f[2]*1.1),f[1]+2+8*Math.sin(f[2]*1.1)];
  return{h,t,n:-86,F:[A[0],A[1]],F2:[B[0],B[1]],T:toe(A),T2:toe(B),H:hand(-Math.cos(q)),H2:hand(Math.cos(q)),eb:1}};
const MOVES=[[{h:[86,79],t:-95,H:[110,8],F:[90,127],H2:[72,52]},{h:[94,80],t:-85,H:[118,56],F:[90,127],H2:[78,4]},900],[...FIG.Squats.slice(0,2),1300],[...FIG.Lunges.slice(0,2),1500],[...FIG['One-leg balance'].slice(0,2),2200]],HI=[{...std,H:[112,8]},{...std,H:[98,2]}],FIVE={...std,t:-86,H:[120,24]};
/* A jump with a bend before it and a soft landing after. x goes from 0 to 1. Gives two poses, how far between them, and how high. */
const DIP=mixP(std,FIG.Squats[1],.42),PUFF=[{h:[84,82],t:-52,n:-58,H:[103,97],H2:[99,98],F:[96,127],F2:[86,127]},{h:[84,83],t:-46,n:-50,H:[103,98],H2:[99,99],F:[96,127],F2:[86,127]}];
const leap=x=>x<=0||x>=1?[std,std,0,0]:x<.2?[std,DIP,ease(x/.2),0]:x<.8?[DIP,HI[1],Math.min(1,(x-.2)/.18),Math.sin(Math.PI*(x-.2)/.6)]:[DIP,std,ease((x-.8)/.2),0];
/* More to do on the spot. p: the poses it goes through, d: how long all of them take. snap: jerky. turn: faces the other way every second time.
   spin: turns all the way around. low: down on the floor, so the name hangs lower. */
const DO={
 twist:{d:640,p:[{h:[87,86],t:-94,n:-86,H:[113,60],H2:[72,58],F:[99,127],F2:[83,127]},{h:[93,86],t:-86,n:-94,H:[80,62],H2:[118,54],F:[97,127],F2:[81,127]}]},
 roof:{d:560,p:[{h:[90,84],t:-90,H:[110,22],H2:[72,22],F:[98,127],F2:[84,127]},{h:[90,79],t:-90,H:[108,3],H2:[74,3],F:[98,127],F2:[84,127]}]},
 robot:{d:2400,snap:1,turn:1,p:[{...std,H:[116,38],H2:[66,62],eb:-1},{...std,t:-84,H:[104,70],H2:[78,20],eb:-1},{...std,H:[118,30],H2:[62,34],eb:-1},{...std,t:-96,n:-80,H:[112,62],H2:[70,66],eb:-1}]},
 kick:{d:1100,p:[{...std,h:[90,79],H:[112,54],H2:[72,60]},{h:[86,78],t:-96,H:[74,58],H2:[116,48],F:[128,104],F2:[86,127]},{...std,h:[90,79],H:[112,54],H2:[72,60]},{h:[86,78],t:-96,H:[116,48],H2:[74,58],F:[86,127],F2:[128,104]}]},
 sprinkler:{d:1700,turn:1,p:[{...std,t:-92,H:[127,36],H2:[82,18],F:[98,127],F2:[84,127]},{...std,h:[90,81],t:-88,H:[122,24],H2:[82,18],F:[98,127],F2:[84,127]},{...std,t:-92,H:[112,12],H2:[82,18],F:[98,127],F2:[84,127]},{...std,h:[90,81],t:-88,H:[122,24],H2:[82,18],F:[98,127],F2:[84,127]}]},
 guitar:{d:420,p:[{h:[92,84],t:-106,n:-120,H:[98,64],H2:[124,48],F:[110,127],F2:[76,127]},{h:[92,82],t:-108,n:-96,H:[106,82],H2:[126,46],F:[110,127],F2:[76,127]}]},
 worm:{d:1500,low:1,p:[{h:[80,119],t:-4,n:-14,H:[112,128],F:[32,124]},{h:[78,102],t:16,n:10,H:[122,128],F:[34,126]},{h:[82,117],t:-10,n:-30,H:[118,128],F:[34,112]},{h:[80,122],t:-38,n:-58,H:[114,128],F:[32,120]}]},
 spin:{d:760,spin:1,p:[{...std,H:[106,10],H2:[78,10]},{...std,h:[90,79],H:[106,4],H2:[78,4]}]},
 pushups:{d:820,low:1,p:FIG['Push-ups'].slice(0,2)},
 nap:{d:3200,low:1,p:[{...lie,h:[88,123],F:[139,126],n:180},{...lie,h:[88.500,122.500],F:[139,126],n:180}]},
 stretch:{d:3600,p:[YO.arms,YO.fold]},
 clap:{d:380,p:[{...std,H:[121,38],H2:[104,62]},{...std,H:[112,51],H2:[111,53]}]},
 laugh:{d:430,p:[{h:[87,81],t:-72,n:-60,H:[106,72],H2:[104,74],F:[96,127],F2:[86,127]},{h:[88,79],t:-84,n:-76,H:[104,67],H2:[102,69],F:[96,127],F2:[86,127]}]},
 palm:{d:1800,p:[{...std,t:-84,n:-66,H:[104,24],eb:1},{...std,t:-82,n:-58,H:[106,26],eb:1}]},
 tell:{d:820,p:[{...std,H:[116,64],H2:[108,72]},{...std,H:[118,48],H2:[110,58]}]}};
/* Their own kind of training: what each of them really did today. o: what they hold. at: a pose for any moment. */
const TRAIN={strength:[{d:2600,rep:'Curls',p:FIG.Curls.slice(0,2),o:{db:'h'}},{d:2600,rep:'Shoulder press',p:FIG['Shoulder press'].slice(0,2),o:{db:'h'}},{d:2800,rep:'Goblet squats',p:FIG['Goblet squats'].slice(0,2),o:{db:'v'}}],
 cardio:[{at:ts=>{const k=Math.floor(ts/400),f=FIG['High knees'];return mixP(f[0],k%2?swap_(f[1]):f[1],Math.sin(Math.PI*(ts/400-k)))}},{rope:1},{at:ts=>{const q=ts/430,j=Math.floor(q),h='jc..'[j%4],g={...GUARD,h:[GUARD.h[0],GUARD.h[1]-1.600*Math.abs(Math.sin(ts/300))]};return mixP(g,PUNCH[h]||g,PUNCH[h]?Math.sin(Math.PI*(q-j)):0)}}],
 focus:[{d:6000,p:[YO.arms,YO.warrior]},{d:5200,p:FIG['One-leg balance'].slice(0,2)},{d:6400,p:[YO.arms,YO.fold]}]},TINTS={strength:'#ff6685',cardio:'#45cfa3',focus:'#c8b0ff'};
/* Jumping rope: hands by the sides, a hop each time the rope comes around. th is where the rope is. */
const skip=(ts,k)=>{const th=ts/640*2*Math.PI+k*.5,c=Math.cos(th);return{p:{...std,h:[90,78.500-Math.max(0,c)],H:[112,80],H2:[70,80]},up:.3*Math.max(0,c),c}};
const ropeArt=q=>`<path d="M70 80C${46} ${(80+(q.c>0?78:96)*q.c).toFixed(1)} 136 ${(80+(q.c>0?78:96)*q.c).toFixed(1)} 112 80" fill="none" stroke="#ffd166" stroke-width="2.600" stroke-linecap="round"/>`;
const didToday=i=>{const l=i===(me||'me')?myLog():duo[i]?.log||[];return TRACKS.filter(t=>l.some(e=>e.k===t&&dayOf(e.t)===today()))};
/* Someone who finished a workout in the last two hours gets a cheer, once. */
const cheered=new Set,cheerFor=ids=>{for(const i of ids){const l=i===(me||'me')?myLog():duo[i]?.log||[],e=l.filter(e=>e.t>now()-72e5&&e.t<=now()+6e4).at(-1);if(e&&!cheered.has(i+e.id)){cheered.add(i+e.id);return{i,t:e.k}}}return null};
/* The window in the hideout keeps the time of day. On New Year's Eve and New Year's Day there are fireworks and party hats. */
const hour_=()=>{const d=new Date(now());return d.getHours()+d.getMinutes()/60},dark=()=>hour_()>=20.500||hour_()<5.500,party=()=>{const d=new Date(now()),k=d.getMonth()*100+d.getDate();return k===1131?d.getHours()>=4:k===1};
const sky=()=>{const h=hour_(),k=party()&&dark()||dark()?'night':h<8?'dawn':h<16.500?'day':'dusk',palm='<path d="M304 78c1-14 0-24-3-34" stroke="#1b1524" stroke-width="3" fill="none"/><path d="M301 44c-8-5-11-1-12 3M301 44c-2-8-9-8-12-5M301 44c2-8 9-9 13-5M301 44c8-3 12 0 13 5M301 44c4 2 6 6 5 10" stroke="#1b1524" stroke-width="3" fill="none" stroke-linecap="round"/>',
  sea=c=>`<path d="M288 58h92v14a6 6 0 0 1-6 6h-80a6 6 0 0 1-6-6z" fill="${c}"/>`,base=c=>`<rect x="288" y="12" width="92" height="66" rx="6" fill="${c}"/>`;
  return`<g data-sky="${k}">`+{night:base('#131a3d')+`<path d="M288 40h92v18h-92z" fill="#232a5c"/><g fill="#f7f1ee">${[[298,20],[312,28],[326,18],[343,32],[362,42],[371,20],[319,42],[352,17]].map(([x,y],i)=>`<circle class="tw" style="animation-delay:-${i*.7}s" cx="${x}" cy="${y}" r="${i%3?1:1.500}"/>`).join('')}</g><path d="M364 26a8 8 0 1 0 6 12 7 7 0 0 1-6-12z" fill="#fff3c4"/>`+sea('#0f2c44'),
   dawn:base('#6a78b8')+'<path d="M288 32h92v14h-92z" fill="#e9a3b4"/><path d="M288 46h92v12h-92z" fill="#ffd2a0"/><circle cx="326" cy="57" r="9" fill="#fff0c0"/>'+sea('#3d7390'),
   day:base('#58b4e4')+'<path d="M288 42h92v16h-92z" fill="#9ad6ef"/><circle cx="362" cy="27" r="8" fill="#ffe27a"/><g fill="#fff"><path class="cloud" d="M318 34h20a5 5 0 0 0 0-9 7 7 0 0 0-13-2 6 6 0 0 0-7 11z"/></g>'+sea('#2a8fb0'),
   dusk:base('#5a2a5e')+'<path d="M288 36h92v22h-92z" fill="#d9587a"/><path d="M288 50h92v8h-92z" fill="#f79a6b"/><circle cx="352" cy="56" r="11" fill="#ffd9a0"/>'+sea('#24506b')}[k]+palm+'<g class="boom"></g></g><path d="M334 12v66" stroke="#40364a" stroke-width="3"/><rect x="288" y="12" width="92" height="66" rx="6" fill="none" stroke="#40364a" stroke-width="4"/>'};
const GROOVE=['twist','roof','robot','kick','sprinkler','guitar'],SHOW=['worm','spin','pushups','robot','guitar'];
/* Two poses and how far between them, for a pair of poses or anything in DO. */
const doing=(m,ts)=>{if(!Array.isArray(m)){if(m.at){const p=m.at(ts);return[p,p,0]}if(m.rep)return[m.p[0],m.p[1],repAt(m.rep,ts/m.d%1)]}if(Array.isArray(m))return[m[0],m[1],swing(ts,m[2])];const n=m.p.length,x=ts/m.d%1*n,k=Math.floor(x);return[m.p[k],m.p[(k+1)%n],ease(m.snap?Math.min(1,(x-k)/.35):x-k)]};
const any_=l=>l[Math.floor(Math.random()*l.length)],someMove=()=>Math.random()<.7?DO[any_(GROOVE)]:any_(MOVES);
const den={at:0,k:'',n:0,end:0,p:{},tap:null};
const spot_=(n,i)=>({x:n<2?200:200+(i-(n-1)/2)*Math.min(46,300/(n-1)),y:238+(n>4&&i%2?20:0)});
const PLAY={two:['joke','joke','report','huddle','dance','dance','conga','solo','five','wave','spar','free','lap','catch','catch','rope','train','train'],one:['joke','joke','report','huddle','dance','dance','solo','solo','free','lap','rope','train']};
/* Every scene comes up in a random order before any comes up again, and never the same one twice in a row. */
let sack_=[],shown1='';const nextScene=(ids,talk)=>{const kind=route==='result'?'result':ids.length>1?'two':'one';if(!sack_.length||sack_.kind!==kind){sack_=mix_(kind==='result'?['dance','conga','five','lap']:PLAY[kind]);sack_.kind=kind}
  const i=Math.max(0,sack_.findIndex(k=>k!==shown1&&(talk||!/joke|report|huddle/.test(k)))),k=sack_.splice(i,1)[0];return shown1=!talk&&/joke|report|huddle/.test(k)?'dance':k};
/* The next thing everyone does. */
function scene(ts,ids,want){const talkers=ids.filter(i=>packOf(i)!=='quiet');
  const pr=!want&&route!=='result'?cheerFor(ids):null,ny=!want&&!pr&&route!=='result'&&party()&&talkers.length&&!den.ny;if(ny)den.ny=1;
  den.k=want||(pr?'props':ny?'year':nextScene(ids,talkers.length>0));if(den.k==='train'&&!ids.some(i=>didToday(i).length))den.k='dance';den.ball=null;
  den.end=ts+({lap:6500,free:9000,conga:9000}[den.k]||20000);den.hit=0;den.cue=null;den.mood='';den.wait=0;den.m=someMove();for(const i of ids)Object.assign(den.p[i],{act:'',till:0,go:null});
  den.star=/joke|report|huddle/.test(den.k)&&talkers.length?any_(talkers):any_(ids);if(den.k==='solo')den.m=DO[any_(SHOW)];if(den.k==='train'){den.tr={};for(const i of ids){const d=didToday(i);if(d.length){const t=any_(d);den.tr[i]={m:any_(TRAIN[t]),t}}}}
  if(pr){den.star=pr.i;den.say=null;den.step=0;den.cue=[...(packOf(pr.i)!=='quiet'?[{i:pr.i,t:`That’s ${NAME[pr.t]} done!`}]:[]),{i:pr.i,mood:'cheer',ms:1500},{i:pr.i,mood:'clap',ms:1500},{i:pr.i,mood:'cheer',ms:1300}]}
  if(ny){den.say=null;den.step=0;den.cue=[...['Three!','Two!','One!'].map((t,k)=>({i:talkers[k%talkers.length],t})),{i:'',mood:'cheer',ms:1300},{i:talkers[0],t:'Happy New Year!'},{i:'',mood:'cheer',ms:1500}]}
  if(/joke|report|huddle/.test(den.k)&&talkers.length){den.say=null;den.cue=den.k==='joke'?jokeCue(ids,talkers):den.k==='report'?fitCue(talkers):heistCue(ids,talkers);den.step=0}}
/* One in the middle and the rest on both sides, or two in the middle. */
const ring_=(ids,i,mid)=>{const r=ids.filter(x=>!mid.includes(x)),k=r.indexOf(i),m=mid.indexOf(i);if(m>=0)return mid.length<2?{x:200,y:244}:{x:m?229:171,y:242,face:m?-1:1};const side=k%2?1:-1,q=k>>1;return{x:200+side*((mid.length<2?64:78)+q*36),y:226+q%2*16,face:-side}};
/* Where someone is headed now, or nothing if they stay put. */
function aim(ts,ids,i,k){const p=den.p[i],n=ids.length;if(ts-p.hop<620)return null;
  if(den.tap){const t=den.tap;if(ts>t.end)den.tap=null;else return{x:clamp(t.x+(k-(n-1)/2)*26,34,366),y:t.y+(k%2?6:0)}}
  if(den.k==='lap'){const a=ts/1500-k*(n>4?.42:.36);return{x:200+148*Math.cos(a),y:236+27*Math.sin(a),run:1}}
  if(den.k==='five'){const lone=n%2&&k===n-1,q=k>>1,c=Math.ceil(n/2),x=200+(q-(c-1)/2)*Math.min(110,330/c);return{x:lone?x:x+(k%2?16:-16),y:238+(q%2?16:0),face:lone?0:k%2?-1:1}}
  if(den.k==='conga'){const q=onLap(ts/7600-k*Math.min(.066,.92/n));return{x:q.x,y:q.y,run:1}}
  if(den.k==='spar'){const lone=n%2&&k===n-1,q=k>>1,c=Math.ceil(n/2),x=200+(q-(c-1)/2)*Math.min(120,330/c);return{x:lone?x:x+(k%2?25:-25),y:238+(q%2?16:0),face:lone?0:k%2?-1:1}}
  if(den.k==='solo'||den.k==='props')return ring_(ids,i,[den.star]);
  if(den.k==='catch'&&n>1){const a=2*Math.PI*k/n+(n===2?0:.5),x=Math.min(150,58+n*9)*Math.cos(a);return{x:200+x,y:236+(6+n*2)*Math.sin(a),face:x>0?-1:1}}
  if(/train|rope/.test(den.k)){const g=spot_(n,k),w=Math.min(64,320/(n-1||1));return{x:n<2?200:200+(k-(n-1)/2)*w,y:g.y}}
  if(den.k==='joke')return ring_(ids,i,den.pal?[den.star,den.pal]:[den.star]);
  if(den.k==='huddle'&&n>1){const a=2*Math.PI*k/n+.4,x=(30+n*7)*Math.cos(a);return{x:200+x,y:238+(8+n*1.500)*Math.sin(a),face:x>0?-1:1}}
  if(/dance|wave|report|huddle|year|catch/.test(den.k))return spot_(n,k);
  if(ts>p.till){if(p.go){p.go=null;p.act=any_(['','hi','jump','move','move','move']);p.m=dark()&&Math.random()<.5?DO.nap:Math.random()<.35?DO[any_(['nap','stretch','pushups'])]:someMove();p.till=ts+(p.act==='move'?2600:1200)+Math.random()*2200}else{p.act='';p.go={x:40+Math.random()*320,y:206+Math.random()*60};p.till=ts+9e5}}
  return p.go}
const swing=(ts,d)=>(1-Math.cos(2*Math.PI*(ts/d%1)))/2;
function stage(s,ts,still){
  const box=s.getBoundingClientRect();if(box.height&&(box.bottom<0||box.top>innerHeight))return;
  const ids=cast(),dt=clamp((ts-den.at)/1000||0,0,.1),all=s.querySelectorAll('[data-run]');den.at=ts;
  ids.forEach((i,k)=>{den.p[i]??={x:60+k*38,y:215+k%3*18,d:1,q:k*1.7,act:'',till:0}});if(den.reel)den.reel(ids);else if(!still&&(!den.k||ts>den.end&&!den.tap))scene(ts,ids);
  const there=still||den.reel?[]:ids.filter((i,k)=>{const p=den.p[i],g=aim(ts,ids,i,k);p.on=false;if(!g)return true;const dx=g.x-p.x,dy=g.y-p.y,l=Math.hypot(dx,dy),top_=g.run?128:88;p.v=Math.min((p.v||0)+230*dt,top_,g.run?999:Math.sqrt(420*l)+6);const v=Math.min(l,p.v*dt);if(l<1.500){p.v=0;p.x=g.x;p.y=g.y;if(g.face)p.d=g.face;if(p.go)p.till=0;return true}p.x+=dx/l*v;p.y+=dy/l*v;p.on=true;p.q+=v/9;if(Math.abs(dx)>1)p.d=dx<0?-1:1;return false}).length===ids.length;
  if(there&&!den.hit&&!/^(lap|free|conga|reel|)$/.test(den.k)){den.hit=ts;if(!den.cue)den.end=ts+({five:2600,wave:5200,catch:10500,train:9000,rope:7000}[den.k]||6200)}
  if(there&&!den.tap)script(ts,ids);
  ids.forEach((i,k)=>{const e=[...all].find(x=>x.dataset.run===i);if(!e)return;const p=den.p[i];if(still){const c=spot_(ids.length,k);p.x=c.x;p.y=c.y;p.on=false}
    const[l,su,hat]=lookOf(i),sc=(.52+(p.y-204)*.0026)*[1,.9,1.1][l.ht];let a=std,b=std,f=0,up_=0,sx=1,low=0,o={},xtra='',mad='',tint='';const blink=!still&&(ts+k*1700)%4300<140,use_=m=>{[a,b,f]=doing(m,ts);o=m.o||{};if(m.spin)sx=Math.cos(2*Math.PI*ts/m.d/1.500)||.01;else if(m.turn&&Math.floor(ts/m.d)%2)sx=-1;low=m.low?1:0},air_=x=>{[a,b,f,up_]=leap(x);mad='joy'},hop=(t0,w=620)=>{const x=(ts-t0)/w;return x>0&&x<1?Math.sin(Math.PI*x):0};
    if(p.on){if(p.hop)p.hop=0;a=b=stride(p.q);if(!den.reel&&p.v<70)a=b=mixP(std,a,.3+.7*p.v/70);if(den.k==='conga'){a=b={...a,H:k?[122,46]:[108,8],H2:k?[118,50]:[84,10]};up_=.12*Math.abs(Math.sin(p.q))}}else if(!still){const m=den.hit&&there,mood=m&&den.mood,told=mood&&i===den.whose;
      if(p.hop&&ts-p.hop<620)air_((ts-p.hop)/620)
      else if(m&&den.k==='five'){const x=hop(den.hit+250,800);mad='joy';if(ids.length%2&&k===ids.length-1)air_((ts-den.hit-250)/800);else{a={...std,H:[106,72]};b=FIVE;f=x;up_=x*.35}}
      else if(mood==='laugh'){mad=p.sour&&!told?'':'joy';if(told&&ids.length>1)[a,b,f]=[HI[0],HI[1],swing(ts,500)];else use_(p.sour?DO.palm:DO.laugh)}
      else if(mood==='clap'&&!told)use_(DO.clap);else if(mood==='clap'||mood==='cheer'){const c=ts-den.moodAt-(told?0:k*60);air_(den.k==='props'||den.k==='year'?c/700%1:c/700)}
      else if(den.say?.i===i&&p.act!=='move'&&!(m&&/train|catch|rope/.test(den.k)))use_(DO.tell);
      else if(m&&den.k==='rope'){const q=skip(ts,k);a=b=q.p;up_=q.up;xtra=ropeArt(q);mad='joy'}
      else if(m&&den.k==='train'){const g=den.tr?.[i];if(!g){use_(k%2?DO.clap:DO.stretch)}else if(g.m.rope){const q=skip(ts,k);a=b=q.p;up_=q.up;xtra=ropeArt(q)}else{use_(g.m);tint=TINTS[g.t];if(g.t!=='focus')mad='work';else if(ts%6000>900)mad='calm'}}
      else if(m&&den.k==='catch'&&ids.length>1)[a,b,f]=toss(ts,ids,i,k);
      else if(m&&den.k==='dance')use_(den.m);
      else if(m&&den.k==='solo')use_(i===den.star?den.m:DO.clap);
      else if(m&&den.k==='wave'){const x=((ts-den.hit)%1700-k*150)/620;if(x>0&&x<1)air_(x)}
      else if(m&&den.k==='spar'){const lone=ids.length%2&&k===ids.length-1;if(lone)use_(DO.clap);else{const q=(ts-den.hit)/470,j=Math.floor(q),mine=(Math.floor(j/4)+k)%2===0,h=mine?'jcjh'[j%4]:'.d..'[j%4],g={...GUARD,h:[GUARD.h[0],GUARD.h[1]-1.600*Math.abs(Math.sin(ts/300))]};a=g;b=PUNCH[h]||g;f=PUNCH[h]?Math.sin(Math.PI*(q-j)):0}}
      else if(p.act==='hi'){[a,b]=HI;f=swing(ts,500)}else if(p.act==='jump')air_((ts-p.till+1000)/620);else if(p.act==='move')use_(p.m)
      else{b={...std,h:[90,78.200],H:[95,115]};f=swing(ts+k*700,2600)}}
    if(den.k==='props'&&i===den.star&&!p.on&&!still)mad='joy';if(p.act==='move'&&p.m===DO.nap&&!p.on&&den.k==='free')mad='sleep';
    /* Nobody snaps from one pose to the next: when the new one is far from where they were, they get there in a quarter of a second. */
    let q=mixP(a,b,f);const steady=still||den.reel;if(!steady){if(p.pose&&!p.on!==!p.was||p.pose&&jump_(p.raw,q)>13){p.from=p.pose;p.t0=ts}p.raw=q;p.was=p.on;if(p.from){const u=(ts-p.t0)/260;if(u>=1)p.from=null;else q=blendP(p.from,q,ease(u))}p.pose=q;
      p.turn=p.turn===undefined?p.d:p.turn+clamp(p.d-p.turn,-dt*9,dt*9)}const side=steady?p.d:Math.abs(p.turn)<.5?.5*p.d:p.turn;
    const hd=topOf(q),talks=den.say?.i===i&&!still;hairOn=still?0:den.reel?p.on?13+6*Math.sin(p.q*2):0:swingHair(p.hair||={},(p.px=(p.px||0)+(p.on?(p.v||0)*dt/sc:0))+hd[0],hd[1]-up_*30,ts);faceOn={shut:/sleep|calm/.test(mad)||blink||mad==='joy'&&den.mood==='laugh'&&!p.on,m:talks?'talk':mad,open:Math.abs(Math.sin(ts/95))};const cap=hat||(party()?'spark':'');
    p.up=up_;p.low=low;const tall=low?(p.act==='move'&&p.m===DO.nap?34:62):124+(hat?12/sc:5/sc);p.top=p.y-tall*sc-up_*30*sc-13;e.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    e.firstElementChild.innerHTML=`<ellipse rx="${(17*sc*2*(1-up_*.35)).toFixed(1)}" ry="${(5*sc*2).toFixed(1)}" fill="#0006"/><g class="fig" transform="translate(0 ${(-up_*30*sc).toFixed(1)}) scale(${(side*sx*sc).toFixed(3)} ${sc.toFixed(3)}) translate(-90 -134)"${tint?` style="--a:${tint}"`:''}>${withLook(plain_(l)?null:l,su,cap,()=>drawFig(q,q,0,{air:1,...o}))}${xtra}</g>`;unfeel();
    const t=e.lastElementChild;if(t.tagName==='text')t.setAttribute('y',(-tall*sc-up_*30*sc).toFixed(1))});
  /* The nearer someone is to the front, the later they're drawn. */
  const things=[...s.querySelectorAll('[data-foot]')];for(const e of[...all].sort((a,b)=>(den.p[a.dataset.run]?.y||0)-(den.p[b.dataset.run]?.y||0))){const y=den.p[e.dataset.run]?.y||0,n=things.find(t=>+t.dataset.foot>y)||s.querySelector('.bub');if(e.nextElementSibling!==n)s.insertBefore(e,n)}
  speak(s,ts,ids,still);if(!still)extras(s,ts,ids)}
/* A game of catch with a beach ball. Once in a while it lands on somebody's head. */
function toss(ts,ids,i,k){let b=den.ball;if(!b||ts>b.t0+b.ms+(b.miss?900:260)){const from=b&&ids.includes(b.to)?b.to:ids[0],to=any_(ids.filter(x=>x!==from));b=den.ball={from,to,t0:ts,ms:900,miss:!!b&&Math.random()<.2}}
  const u=(ts-b.t0)/b.ms,hold={...std,H:[116,60],H2:[113,64]},up={...std,H:[119,26],H2:[116,30]},low={...std,H:[108,74],H2:[104,76]};
  if(i===b.from)return u<.22?[low,up,ease(u/.22)]:[up,std,ease(Math.min(1,(u-.22)/.4))];
  if(i===b.to)return b.miss?u<1?[std,std,0]:[DO.palm.p[0],DO.palm.p[1],swing(ts,900)]:u<.55?[std,up,ease(Math.max(0,u/.55))]:u<1?[up,up,0]:[up,hold,Math.min(1,(u-1)/.2)];
  return[{...std,h:[90,78.200]},std,swing(ts+k*700,1800)]}
const ballArt=ts=>{const b=den.ball,p=b&&den.p[b.from],q=b&&den.p[b.to];if(!p||!q||den.k!=='catch'||!den.hit)return'';const u=(ts-b.t0)/b.ms,hand=(c,y)=>[c.x+c.d*16,c.y+y],A=hand(p,-62),B=b.miss?[q.x,q.top+4]:hand(q,-60);let x,y,w='';
  if(u<.22){x=A[0];y=A[1]+14-14*u/.22}else if(u<1){const v=(u-.22)/.78;x=A[0]+(B[0]-A[0])*v;y=A[1]+(B[1]-A[1])*v-46*4*v*(1-v)}else if(!b.miss){x=B[0];y=B[1]}else{const v=Math.min(1,(ts-b.t0-b.ms)/800);x=B[0]-q.d*-34*v;y=B[1]-34*Math.sin(Math.PI*Math.min(1,v*1.100))+(q.y-8-B[1])*v*v;w=`<text x="${clamp(q.x+q.d*34,26,374).toFixed(1)}" y="${Math.max(16,q.top+2-8*v).toFixed(1)}" font-size="15" font-weight="800" text-anchor="middle" fill="#ffd166" stroke="#1d1926" stroke-width="3" paint-order="stroke" stroke-linejoin="round" opacity="${Math.min(1,(1-v)*3).toFixed(2)}">Bonk!</text>`}
  return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ts/4%360).toFixed(0)})"><circle r="9" fill="#f7f1ee" stroke="#0f0d11" stroke-width="1"/>${['#ff6685','#45cfa3','#5b9dff'].map((c,i)=>`<path d="M0 0L${(9*Math.cos(i*2.094)).toFixed(1)} ${(9*Math.sin(i*2.094)).toFixed(1)}A9 9 0 0 1 ${(9*Math.cos(i*2.094+1.047)).toFixed(1)} ${(9*Math.sin(i*2.094+1.047)).toFixed(1)}z" fill="${c}"/>`).join('')}<circle r="1.800" fill="#0f0d11"/></g>${w}`};
/* Fireworks over the sea, outside the window. */
const booms=ts=>[0,1,2].map(i=>{const q=ts/1900+i*.37,n=Math.floor(q),u=q-n,x=306+luck('x'+n+i)*58,y=23+luck('y'+n+i)*20,c=['#ff6685','#ffd166','#45cfa3','#c8b0ff','#7cc7ff'][Math.floor(luck('c'+n+i)*5)];if(u<.25)return`<circle cx="${x.toFixed(1)}" cy="${(60-(60-y)*u*4).toFixed(1)}" r="1.200" fill="#fff3c4"/>`;const v=(u-.25)/.75,R=11*Math.sqrt(v);return`<g fill="${c}" opacity="${(1-v*v).toFixed(2)}">${Array.from({length:10},(_,j)=>`<circle cx="${(x+R*Math.cos(j*.628)).toFixed(1)}" cy="${(y+R*Math.sin(j*.628)+4*v*v).toFixed(1)}" r="1.300"/>`).join('')}</g>`}).join('');
/* Notes while they dance, "Ha!" while they laugh and Zs while they sleep. */
function extras(s,ts,ids){const g=s.querySelector('.fx');if(!g)return;let h=ballArt(ts);if(party()&&dark()){const b=s.querySelector('.boom');if(b)b.innerHTML=booms(ts)}
  if(den.k==='conga'||den.hit&&/dance|solo/.test(den.k)&&!den.tap)h+=[0,1,2,3].map(i=>{const u=(ts/2600+i*.27)%1,x=70+i*86+9*Math.sin(u*9+i);return`<g transform="translate(${x.toFixed(1)} ${(150-u*78).toFixed(1)}) rotate(${(12*Math.sin(u*8+i)).toFixed(1)})" opacity="${Math.min(1,u*5,(1-u)*2.500).toFixed(2)}" fill="${['#ff6685','#45cfa3','#c8b0ff','#ffd166'][i]}"><ellipse rx="5" ry="3.800" transform="rotate(-20)"/><path d="M3-1V-21L${i%2?'15-24V-17L5-14':'11-15 10-11 5-15'}V-1z"/>${i%2?'<path d="M13-22h2V-4h-2z"/><ellipse cx="11" cy="-4" rx="5" ry="3.800" transform="rotate(-20 11 -4)"/>':''}</g>`}).join('');
  const word=(p,t,dx,dy,z,o)=>`<text x="${clamp(p.x+dx,16,384).toFixed(1)}" y="${Math.max(16,p.top+dy).toFixed(1)}" font-size="${z}" font-weight="800" text-anchor="middle" fill="#f7f1ee" stroke="#1d1926" stroke-width="3" paint-order="stroke" stroke-linejoin="round" opacity="${o}">${t}</text>`;
  ids.forEach((i,k)=>{const p=den.p[i];if(!p||p.on)return;if(den.mood==='laugh'&&!p.sour&&(i!==den.whose||ids.length<2)){const u=((ts-den.moodAt)/700+k*.37)%1;h+=word(p,'Ha!',(k%2?1:-1)*(6+10*u),-2-14*u,14,Math.min(1,(1-u)*2.500).toFixed(2))}
    if(!den.hit&&p.act==='move'&&p.m===DO.nap&&den.k==='free'&&den.say?.i!==i)for(const q of[0,1]){const u=(ts/2200+q*.5)%1;h+=word(p,'z',22*p.d*-1-8*u,-4-26*u,11+7*u,Math.min(1,u*4,(1-u)*2.500).toFixed(2))}});
  if(h||g.firstChild)g.innerHTML=h}
/* Runs a scene with words: one line after another, then the laughs, claps or a jump. */
function script(ts,ids){if(!den.cue||den.say||ts<den.wait)return;den.mood='';const c=den.cue[den.step++];
  if(!c){den.cue=null;den.end=ts+300;return}
  if(c.t){if(ids.includes(c.i)&&packOf(c.i)!=='quiet')den.say={i:c.i,t:c.t,end:ts+1300+c.t.length*55}}
  else{den.mood=c.mood;den.moodAt=ts;den.whose=c.i;den.wait=ts+c.ms;if(c.mood==='laugh')for(const i of ids)den.p[i].sour=ids.length>1&&Math.random()<.3}}
/* Tap someone and they jump and say something. Tap the floor and everyone runs there. */
app.addEventListener('click',ev=>{const s=ev.target.closest?.('.hideout');if(!s)return;const g=ev.target.closest('[data-run]');if(g){const p=den.p[g.dataset.run];if(p){p.hop=den.at;p.on=false;den.hush=0;den.say=line_(g.dataset.run,den.at,.6);if(calm())speak(s,den.at,cast())}return}const b=s.getBoundingClientRect();if(!b.width)return;const x=(ev.clientX-b.left)/b.width*400,y=(ev.clientY-b.top)/b.height*280;den.tap={x:clamp(x,40,360),y:clamp(y,206,266),end:den.at+4200}});
/* Loot is shared with the group, so the hideout fills up for everyone in it. */
const homeLoot=h=>{const b=trip().bag;return[...h.got].filter(i=>!b.has(i))};
const crewLoot=h=>{const g=new Set(homeLoot(h));if(APP&&joined())for(const i of others())for(const x of duo[i].hq||[])g.add(x);return g};
/* What jobs unlock besides the find: looks for the app, costumes for the figures, sounds, nicknames and finishes. */
const PERK={look:['Looks',{motel:'Neon motel',sunset:'Beach sunset',swamp:'Swamp at night',gold:'Solid gold'},'Black'],suit:['Costumes',{float:'Flamingo floatie',shirt:'Beach shirt',gator:'Gator suit',mask:'Ski mask'},'None'],snd:['Sounds',{register:'Cash register',squawk:'Parrot',airboat:'Airboat',scanner:'Police scanner'},'Beeps'],nick:['Nicknames',{whisper:'Flamingo Whisperer',snitch:'Nobody’s Snitch',cart:'Golf Cart Outlaw',goose:'Goose Relocator',shark:'Shuffleboard Shark',snack:'Snack Bandit',air:'Air Traffic Problem',royal:'Swamp Royalty'},'None'],fin:['Finishes',{cash:'Flying cash',flock:'Flamingo flyby',all:'Cash and flamingos'},'Plain']};
const perkName=p=>{const[k,i]=p.split(':');return{look:'the look',suit:'the costume',snd:'the sound',nick:'the nickname',fin:'the finish'}[k]+' “'+PERK[k][1][i]+'”'};
const wonPerks=()=>new Set(items(D.log,'j').filter(e=>e.ok&&JOB[e.m]).flatMap(e=>JOB[e.m].perk));
/* What's switched on, as long as it was really won. */
const gear=k=>{const v=D.cfg['g_'+k];return v&&Object.hasOwn(PERK[k][1],v)&&items(D.log,'j').some(e=>e.ok&&JOB[e.m]?.perk.includes(k+':'+v))?v:''};
let sndOn='';
/* A costume, and the hat from the person's picture on top of it. */
const dressFig=q=>{const[a,b]=suitOn?suitDraw(q):['',''];return[a,hatOn?b+`<g transform="translate(${q.hd[0].toFixed(1)} ${q.hd[1].toFixed(1)}) rotate(${(q.n+90).toFixed(1)}) translate(0 -5) scale(.3) translate(-50 -58)" stroke="none">${HATS[hatOn][1]}</g>`:b]};
const myLook=()=>lookIn(D.cfg.av);
const dressUp=()=>{const av=myLook();lookOn=plain_(av)?null:av;suitOn=gear('suit');hatOn=D.cfg.fig_h==='0'?'':worn().h;sndOn=gear('snd');const l=gear('look');if(document.documentElement.dataset.look!==l)document.documentElement.dataset.look=l};
const SQUAT='Squats';
/* ---------- the shop ----------
   Job money buys rides, clothes, hair, things for the hideout and things to say. An item is kept as one entry in this person's own log, so
   the money left is always worked out from what was won and spent. Nothing here can be bought with real money.
   [id, name, price, words]. The id says what it's for: ride, mod, wall, floor, room and talk, or look: one or more choices for the character. */
const AISLE={ride:'Cars',wear:'Clothes',hair:'Hair',room:'Hideout',talk:'Chat packs'};
const SHOP={ride:[
 ['ride:bike','Beach cruiser',2500,'One gear, one basket, no brakes to speak of. Points take you a little farther.'],
 ['ride:moped','The moped',7000,'Technically faster than running. Points take you farther.'],
 ['ride:sedan','A beige sedan',18000,'Nobody has ever described it to police. Points take you a lot farther.'],
 ['ride:conv','The convertible',48000,'The roof doesn’t close. It hasn’t rained yet. Points take you twice as far as on foot.'],
 ['ride:float','A convertible that floats',95000,'Drives straight into the bay and keeps going. Water is as quick as road.'],
 ['mod:paint','Custom paint',4000,'Any color you own for clothes. Pick it in your locker.','car'],
 ['mod:bird','Flamingo hood ornament',3000,'Does nothing. Does it beautifully.','car'],
 ['mod:glow','Pink underglow',6000,'So everyone knows you’re trying not to be noticed.','car'],
 ['mod:turbo','A bigger engine',22000,'Points take you a third farther in any car.','car']],
wear:[
 ['look:tp4','Striped shirt',500,'For boats, and for looking like you own one.',['tp',4]],['look:tp3','Hoodie',700,'The original disguise.',['tp',3]],['look:tp5','Flannel shirt',900,'It’s ninety degrees. Commit.',['tp',5]],
 ['look:tp8','Jersey',1200,'Number 7. Nobody remembers the team.',['tp',8]],['look:tp9','Sunset shirt',2000,'The whole sky, on a shirt.',['tp',9]],['look:tp6','Varsity jacket',3500,'You lettered in getaway driving.',['tp',6]],
 ['look:tp7','Leather jacket',5000,'Creaks when you do squats.',['tp',7]],['look:tp10','Suit jacket',8500,'For court dates and weddings.',['tp',10]],
 ['look:bt3','Track pants',900,'Two stripes. The third was extra.',['bt',3]],['look:bt4','Ripped jeans',1200,'Came like that. So they say.',['bt',4]],
 ['look:gl3','Sunglasses',600,'You can’t see anything indoors. Worth it.',['gl',3]],['look:gl4','Heart glasses',1500,'Everyone looks lovely through these.',['gl',4]],['look:gl5','Eye patch',900,'Both eyes are fine.',['gl',5]],
 ['look:loud','Loud colors',1800,'Orange, yellow, teal, navy, purple, pink, brown, hot pink, lime and gold, for all your clothes.',...[4,5,7,9,10,11,12,14,15,16].map(i=>['tc',i])]],
hair:[
 ['look:hs3','Messy hair',400,'Took an hour.',['hs',3]],['look:hs9','Bun',500,'Holds two pencils.',['hs',9]],['look:hs4','Bob',600,'Sharp enough to open mail.',['hs',4]],['look:hs15','Pigtails',700,'They bounce when you run.',['hs',15]],
 ['look:hs6','Long and wavy',800,'Humidity did this.',['hs',6]],['look:hs14','Space buns',900,'Better reception.',['hs',14]],['look:hs16','Mullet',1000,'Business in front. You know the rest.',['hs',16]],['look:hs13','Mohawk',1200,'Not hat friendly.',['hs',13]],
 ['look:hk3','Dip dye',900,'Just the ends, in any color you own.',['hk',3]],['look:hk4','Money piece',1100,'Two bright strands around your face.',['hk',4]],['look:hk5','Split dye',1500,'Half and half. No regrets on either side.',['hk',5]],
 ['look:dye','Bright hair dyes',1800,'Pink, blue, green, purple, teal and red. They work as highlights too.',...[10,11,12,13,14,15].map(i=>['hc',i])]],
room:[
 ['room:lava','Lava lamp',800,'Hypnotic. Do not drink.'],['room:rug','A round rug',1200,'It really ties the loot together.'],['room:lights','String lights',1500,'It’s always the holidays in here.'],['room:arcade','Arcade machine',6500,'The high score is held by the goose.'],
 ['room:tank','Fish tank',9000,'One fish. He’s seen things.'],['room:juke','Jukebox',12000,'Smooth jazz only. It came like that.'],
 ['floor:shag','Shag carpet',2200,'You’ll find that earring in 2031.'],['floor:boards','Boardwalk floor',2800,'Real sand between the planks.'],['floor:check','Checkerboard floor',3500,'Every dance move looks better.'],
 ['wall:stucco','Pink stucco',2500,'Like living inside a motel.'],['wall:brick','Brick wall',3000,'Exposed. Like your secrets.'],['wall:palms','Palm wallpaper',4000,'Watered twice a week for no reason.'],['wall:gold','Gold wallpaper',25000,'Subtle.']],
talk:[
 ['talk:tour','The tourist',1500,'Nine smoothies in and lost since Tuesday.'],['talk:old','The retiree',1500,'Up since four. Has coupons.'],['talk:swamp','The gator wrangler',2000,'Has named every reptile in the county.'],['talk:truth','The conspiracy guy',2500,'Knows what the flamingos are up to.'],
 ['talk:star','The influencer',2500,'The light is perfect. Nobody move.'],['talk:rap','The rapper',4000,'Forty bars, neutral spine.'],['talk:boss','The boss',4000,'Runs this town, and three times a week.']]};
const ITEM=Object.fromEntries(Object.entries(SHOP).flatMap(([a,l])=>l.map(([id,name,cost,say,...x])=>[id,{id,a,name,cost,say,own:x.filter(Array.isArray),need:x.find(y=>typeof y==='string')||''}])));
/* Which of the character's choices have to be bought. Skin, height, beards, everyday hair and everyday colors are always free. */
const LOCK={};for(const it of Object.values(ITEM))for(const[k,i]of it.own)for(const q of k==='tc'?['tc','bc']:k==='hc'?['hc','h2']:[k])(LOCK[q]??={})[i]=it.id;
let bag_=null;const bought=()=>{if(!bag_){bag_=new Set(items(D.log,'x').map(e=>e.i));queueMicrotask(()=>{bag_=null})}return bag_};
/* What someone already wore when the shop opened stays theirs. */
const keepLook=()=>{if(D.cfg.kept===undefined&&(loaded||sync==='off'))push('settings',{r:{kept:D.cfg.av||'-'}})};
const mayWear=(k,i)=>{const id=LOCK[k]?.[i];if(!id||bought().has(id))return true;const o=lookIn(D.cfg.kept??D.cfg.av);return(/^(tc|bc)$/.test(k)?[o.tc,o.bc]:/^(hc|h2)$/.test(k)?[o.hc,o.h2]:[o[k]]).includes(i)};
const use=k=>{const v=D.cfg['g_'+k];return v&&bought().has(k+':'+v)?v:''},hasMod=i=>bought().has('mod:'+i),ride=()=>use('ride'),isCar=k=>/sedan|conv|float/.test(k),decor=()=>Object.keys(DECOR).filter(i=>bought().has('room:'+i));
/* How many squares one point goes: 15 on foot. */
const RIDE={bike:['Beach cruiser',18],moped:['Moped',21],sedan:['Beige sedan',25],conv:['Convertible',30],float:['The one that floats',30]};
const pace=()=>{const k=ride();return Math.round((RIDE[k]?.[1]||STEP)*(isCar(k)&&hasMod('turbo')?4/3:1))};
const headAt=(x,y,k)=>{const l=myLook(),c=TONE[l.sk],[b,f]=plain_(l)?['','']:hairOf(l.hs,HUES[l.hc],l);return`<g transform="translate(${x} ${y}) scale(${k})">${b}<circle r="9" fill="${c}"/>${plain_(l)?'':faceOf(l,c)+f}</g>`};
/* The rides, side on, with the wheels on 0. */
function rideArt(k,{at=0,wet=false,all=false}={}){const O='#0f0d11',C_=isCar(k)&&(all||hasMod('paint'))&&D.cfg.g_paint?DYE[+D.cfg.g_paint]:'',shirt=plain_(myLook())?'var(--text)':DYE[myLook().tc],w=(x,q)=>`<circle cx="${x}" cy="${-q}" r="${q}" fill="${O}"/><circle cx="${x}" cy="${-q}" r="${q*.45}" fill="#c9c2c4"/>`,hop=(at?Math.sin(at/70)*.5:0).toFixed(2);
  const body={bike:()=>`<g fill="none" stroke="#c9c2c4" stroke-width="1.600"><circle cx="-11" cy="-7" r="6.500"/><circle cx="11" cy="-7" r="6.500"/></g><path d="M-11-7L-3-16H7L11-7M-3-16L1-7H-11M7-16l1-5h5" stroke="#45cfa3" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4-19L-1-31" stroke="${shirt}" stroke-width="6.500" stroke-linecap="round"/><path d="M-1-29L10-21M-4-18l6 5-1 7" stroke="${TONE[myLook().sk]}" stroke-width="2.800" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${headAt(0,-38,.6)}`,
   moped:()=>`<path d="M-6-16L-4-28" stroke="${shirt}" stroke-width="7" stroke-linecap="round"/>${headAt(-3,-35,.6)}${w(-13,5)}${w(13,5)}<path d="M-19-9q0-6 6-6H0q1 7 5 7l4-14h4l3 14q-3 2-5 0H-6q-4-4-9 0z" fill="#cf4146" stroke="${O}" stroke-width="1.200"/><path d="M-14-16H-1" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M-4-26L8-22" stroke="${TONE[myLook().sk]}" stroke-width="2.800" stroke-linecap="round"/>`,
   sedan:()=>`<path d="M-23-4v-7q0-3 4-3l6-9H1l9 9q12 0 13 5v5z" fill="${C_||'#c9b08a'}" stroke="${O}" stroke-width="1.400" stroke-linejoin="round"/><path d="M-11-14l4-7h5v7zM0-14v-7l1 0 6 7z" fill="#24324a"/>${headAt(2.500,-15,.28)}<path d="M20-9h3v3h-3z" fill="#fff3c4"/>${w(-13,4.500)}${w(13,4.500)}`,
   conv:()=>`${headAt(-2,-21,.55)}<path d="M-24-4v-8q0-3 5-3H5l4-7 1.600.6L8-15q14 0 16 6v5z" fill="${C_||'#ff5fa2'}" stroke="${O}" stroke-width="1.400" stroke-linejoin="round"/><path d="M-22-10H23" stroke="#fff" stroke-width="1.200" opacity=".7"/><path d="M21-9h3v3h-3z" fill="#fff3c4"/>${w(-13,4.500)}${w(14,4.500)}`,
   float:()=>`<path d="M-27-13v10M-30-8h6" stroke="#c9c2c4" stroke-width="2" stroke-linecap="round"/>${headAt(-2,-21,.55)}<path d="M-24-3q-3-6-1-9 1-3 6-3H5l4-7 1.600.6L8-15q16 0 20 5-5 7-12 7z" fill="${C_||'#5fd0e6'}" stroke="${O}" stroke-width="1.400" stroke-linejoin="round"/><path d="M-25-7H24" stroke="#fff" stroke-width="2.500"/>${wet?'':w(-13,4)+w(12,4)}<path d="M-20-20v6" stroke="${O}" stroke-width="1.200"/><path d="M-20-20l-7 2 7 2z" fill="#ffd166"/>`}[k];if(!body)return'';
  return`<ellipse cy="0" rx="25" ry="4.500" fill="${isCar(k)&&(all==='glow'||hasMod('glow'))?'#f63c9c':'#0008'}"/><g transform="translate(0 ${hop})">${body()}${isCar(k)&&(all==='bird'||hasMod('bird'))?'<g transform="translate(18 -14) scale(.8)" fill="none" stroke="#ff7fa0" stroke-linecap="round"><path d="M0 1v-4" stroke-width="1"/><path d="M-3-5c2-2 5 0 5-3 0-3-2-3-1-5 1-1 3-1 3 0" stroke-width="2.200"/></g>':''}</g>${wet?k==='float'?'<path d="M-30 0q5-4 10 0t10 0 10 0 10 0 10 0 10 0" stroke="#7cc7ff" stroke-width="2.500" fill="none" stroke-linecap="round"/>':'<ellipse cy="-3" rx="26" ry="5" fill="none" stroke="#ff7fa0" stroke-width="5"/>':''}`}
/* The hideout's own room. */
const roomArt=(w,f)=>{const W={stucco:['#5f2b48',`<g stroke="#75385a" stroke-width="2.500" fill="none" stroke-linecap="round">${Array.from({length:46},(_,i)=>`<path d="M${(i*67)%396+2} ${(i*41)%180+4}q6-5 12 0"/>`).join('')}</g>`],brick:['#4a2a26',`<g stroke="#36201d" stroke-width="2">${Array.from({length:12},(_,r)=>`<path d="M0 ${r*16}h400${Array.from({length:10},(_,c)=>`M${c*42+(r%2?21:0)} ${r*16}v16`).join('')}"/>`).join('')}</g>`],palms:['#13332b',`<g stroke="#1f5042" stroke-width="3" fill="none" stroke-linecap="round">${Array.from({length:32},(_,i)=>`<path transform="translate(${(i%8)*52+(i>>3)%2*26+8} ${(i>>3)*48+24}) rotate(${i*37%60-30})" d="M0 14V-2M0-2c-8-8-14-4-15 1M0-2c-4-10-12-10-15-8M0-2c4-10 12-10 15-8M0-2c8-8 14-4 15 1"/>`).join('')}</g>`],gold:['#5d4715',`<g fill="none" stroke="#a37f2c" stroke-width="2">${Array.from({length:40},(_,i)=>{const x=(i%8)*52+(i>>3)%2*26,y=(i>>3)*40+14;return`<path d="M${x} ${y-14}l12 14-12 14-12-14z"/>`}).join('')}</g>`]}[w]||['#1d1926','<path d="M0 60h400M0 120h400M60 0v60M180 60v60M100 120v66M300 120v66" stroke="#262031" stroke-width="2"/>'];
  const F={shag:['#4d2340',`<g stroke="#6b3459" stroke-width="2" stroke-linecap="round">${Array.from({length:90},(_,i)=>`<path d="M${(i*83)%398+1} ${190+(i*29)%86}l2 5"/>`).join('')}</g>`],boards:['#50392a',`<path d="M0 200h400M0 217h400M0 238h400M0 262h400M80 186v14M230 186v14M140 200v17M330 200v17M50 217v21M250 217v21M170 238v24M360 238v24M90 262v18M290 262v18" stroke="#36251a" stroke-width="2.500"/>`],check:['#241d2b',[186,198,213,232,255,281].slice(0,5).map((y,r)=>{const z=[198,213,232,255,281][r],X=(c,v)=>200+(c*28)*(v-120)/66;return Array.from({length:18},(_,c)=>c-9).filter(c=>(c+r)%2===0).map(c=>`<path d="M${X(c,y).toFixed(0)} ${y}H${X(c+1,y).toFixed(0)}L${X(c+1,z).toFixed(0)} ${z}H${X(c,z).toFixed(0)}z" fill="#54465e"/>`).join('')}).join('')]}[f]||['#2b2230',''];
  return`<path d="M0 0h400v187H0z" fill="${W[0]}"/>${W[1]}<path d="M0 186h400v94H0z" fill="${F[0]}"/>${F[1]}<path d="M0 186h400" stroke="#40364a" stroke-width="2"/>`};
/* Things to stand in it: whether each goes behind everything, its drawing, and the part of the room to show in the shop. */
const DECOR={lights:['back',`<path d="${[0,1,2,3].map(i=>`M${i*100} 5q50 22 100 0`).join('')}" stroke="#6d6678" stroke-width="1.500" fill="none"/>${Array.from({length:16},(_,i)=>{const x=12.5+i*25,u=x%100/100;return`<ellipse class="tw" style="animation-delay:-${(i*.37).toFixed(2)}s" cx="${x}" cy="${(10+44*u*(1-u)).toFixed(1)}" rx="3.200" ry="4.600" fill="${['#ff6685','#ffd166','#45cfa3','#c8b0ff'][i%4]}"/>`}).join('')}`,'0 -20 200 60'],
 rug:['back','<ellipse cx="205" cy="255" rx="104" ry="19" fill="#ff6685"/><ellipse cx="205" cy="255" rx="82" ry="14" fill="#ffd166"/><ellipse cx="205" cy="255" rx="58" ry="9.500" fill="#2a9db0"/><ellipse cx="205" cy="255" rx="30" ry="5" fill="#f7f1ee"/>','96 220 218 70'],
 lava:['','<path d="M68 140h34" stroke="#6b4a34" stroke-width="5" stroke-linecap="round"/><path d="M79 137h12l-2.500-8h-7z" fill="#8d8794"/><path d="M81.500 129l-1.500-18 3-10h4l3 10-1.500 18z" fill="#6a2f86"/><circle class="blob" cx="85" cy="122" r="3.500" fill="#ff8f4b"/><circle class="blob b2" cx="84" cy="112" r="2.400" fill="#ff8f4b"/><path d="M81 129q4-5 8 0z" fill="#ff8f4b"/><path d="M83 101h4l1 3h-6z" fill="#8d8794"/>','62 92 46 54'],
 tank:['','<path d="M8 143h48" stroke="#6b4a34" stroke-width="5" stroke-linecap="round"/><rect x="11" y="110" width="42" height="30" rx="3" fill="#1f6d8a" stroke="#c9c2c4" stroke-width="2"/><path d="M12 134q10-4 20 0t20 0v5H12z" fill="#d9b36c"/><path d="M17 134c-3-6 3-8 0-14M46 134c3-5-2-7 1-12" stroke="#45cfa3" stroke-width="2" fill="none"/><g class="swim"><path d="M27 122c5-5 11-4 13 0-2 4-8 5-13 0zM28 122l-5-4v8z" fill="#ff8f4b"/><circle cx="36.500" cy="121" r="1.100" fill="#111"/></g>','2 102 60 48'],
 arcade:['','<path d="M268 186v-46l4-24h24l3 24v46z" fill="#5b2a86" stroke="#0f0d11" stroke-width="1.200"/><path d="M272 116h24l1 7h-26z" fill="#ffd166"/><rect x="272" y="126" width="24" height="18" rx="2" fill="#0f0d11"/><path d="M276 140h4v-4h4v-4h4v8h4" stroke="#45cfa3" stroke-width="2" fill="none"/><path d="M268 150h32l2 6h-36z" fill="#ff6685"/><path d="M276 153v-5" stroke="#0f0d11" stroke-width="1.500"/><circle cx="276" cy="147" r="2" fill="#f7f1ee"/><circle cx="289" cy="152.500" r="1.500" fill="#0f0d11"/><circle cx="294" cy="152.500" r="1.500" fill="#0f0d11"/>','254 108 58 82'],
 juke:['','<path d="M304 186v-44a15.500 17 0 0 1 31 0v44z" fill="#8a3b2a" stroke="#0f0d11" stroke-width="1.200"/><path d="M308 166v-23a11.500 13 0 0 1 23 0v23z" fill="none" stroke="#ffd166" stroke-width="3"/><path d="M312 150v-6a7.500 9 0 0 1 15 0v6z" fill="#45cfa3"/><path d="M312 154h15M312 159h15M312 164h15" stroke="#f7f1ee" stroke-width="1.800"/><rect x="310" y="170" width="19" height="12" rx="2" fill="#0f0d11"/><circle cx="319.500" cy="176" r="4" fill="#ff6685"/>','292 118 56 72']};
/* Out back: what the group's weekly jobs win. [how good, name, words, drawing, where the feet are if people can stand behind it].
   Each one has its own place, so all of them fit at once. */
const YARD={
 grill:[0,'A grill, still warm','Somebody’s going to want this back.','<path d="M14 198l6-26M46 198l-6-26" stroke="#6d6678" stroke-width="3" stroke-linecap="round"/><path d="M10 160h40a20 16 0 0 1-40 0z" fill="#cf4146" stroke="#0f0d11" stroke-width="1.200"/><path d="M8 159h44" stroke="#c9c2c4" stroke-width="3" stroke-linecap="round"/><path d="M20 156h8M32 156h8" stroke="#8a4b2a" stroke-width="4" stroke-linecap="round"/><path class="puff" d="M22 148q-4-5 0-9t0-9M36 148q-4-5 0-9t0-9" stroke="#f7f1ee" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/>'],
 surf:[0,'Three surfboards','One has a bite out of it.','<g stroke="#0f0d11" stroke-width="1"><path d="M136 198c-9-26-6-58 1-68 8 10 10 42 3 68z" fill="#ffd166"/><path d="M149 198c-8-26-5-54 2-63 8 9 9 37 3 63z" fill="#45cfa3"/><path d="M163 198c-7-22-5-48 2-57 3 4 5 9 6 15q-6 1-5 6t6 5c0 11-2 21-5 31z" fill="#ff6685"/></g><path d="M137 134v62M151 139v57M164 146v50" stroke="#f7f1ee" stroke-width="1.500" opacity=".7"/>'],
 duck:[0,'A very large rubber duck','It followed you home.','<ellipse cx="44" cy="262" rx="32" ry="6" fill="#0006"/><path d="M14 246c-2-10 8-12 14-8 6 3 12 2 14-2-6-12 2-22 12-22s18 10 12 22c10 6 8 24-8 26H28c-8 0-13-7-14-16z" fill="#ffd84d" stroke="#0f0d11" stroke-width="1.200"/><path d="M64 226q9-2 12 2-4 5-12 4z" fill="#ff8f4b"/><circle cx="58" cy="223" r="2.600" fill="#0f0d11"/><path d="M26 248q10 8 22 0" stroke="#e0b32e" stroke-width="3" fill="none" stroke-linecap="round"/>',262],
 cooler:[0,'A cooler marked “evidence”','It’s just shrimp.','<ellipse cx="362" cy="264" rx="28" ry="5" fill="#0006"/><path d="M338 240h48v22a2 2 0 0 1-2 2h-44a2 2 0 0 1-2-2z" fill="#3a7bd5" stroke="#0f0d11" stroke-width="1.200"/><path d="M336 232h52v9h-52z" fill="#f7f1ee" stroke="#0f0d11" stroke-width="1.200"/><path d="M350 232q0-9 12-9t12 9" stroke="#c9c2c4" stroke-width="3" fill="none"/><path d="M343 247h38v10h-38z" fill="#ffd166"/><text x="362" y="255" font-size="7.500" font-weight="800" text-anchor="middle" fill="#0b0a0c">EVIDENCE</text>',264],
 tub:[1,'A hot tub','It fits six, or eight if you’re all good friends.','<path d="M64 170h62v24q0 5-5 5H69q-5 0-5-5z" fill="#7a4a2c" stroke="#0f0d11" stroke-width="1.200"/><path d="M74 172v26M84 172v27M95 172v27M106 172v27M116 172v26" stroke="#5d3620" stroke-width="1.500"/><ellipse cx="95" cy="170" rx="33" ry="8" fill="#f7f1ee"/><ellipse cx="95" cy="170" rx="28" ry="5.500" fill="#4fc3d9"/><g fill="#f7f1ee" opacity=".85"><circle cx="82" cy="168" r="2.500"/><circle cx="90" cy="171" r="2"/><circle cx="102" cy="168" r="3"/><circle cx="111" cy="171" r="2"/></g><path d="M82 158q-5-6 0-11t0-11M97 156q-5-6 0-11t0-11M110 158q-5-6 0-11t0-11" stroke="#f7f1ee" stroke-width="2.200" fill="none" opacity=".35" stroke-linecap="round"/>'],
 statue:[1,'A statue of nobody','The plaque says “Greg.”','<path d="M180 184h34v15h-34z" fill="#8d8794" stroke="#0f0d11" stroke-width="1.200"/><path d="M186 189h22v6h-22z" fill="#c9a24a"/><g fill="#b9b3be" stroke="#0f0d11" stroke-width="1"><path d="M189 184l2-28h12l2 28z"/><path d="M187 158c0-9 4-12 10-12s10 3 10 12z"/><path d="M206 150l12-14 3 3-11 16zM188 150l-7 12 4 2 7-9z"/><circle cx="197" cy="138" r="7.500"/></g><path d="M190 136q7-8 14 0l1-4q-8-9-16 0z" fill="#8d8794"/>'],
 booth:[1,'A phone booth','It rings every night. Nobody picks up.','<path d="M322 130h34v69h-34z" fill="#2a9db0" stroke="#0f0d11" stroke-width="1.200"/><path d="M320 124h38v9h-38z" fill="#1f7383" stroke="#0f0d11" stroke-width="1"/><text x="339" y="131" font-size="6.500" font-weight="800" text-anchor="middle" fill="#f7f1ee">PHONE</text><path d="M326 137h26v56h-26z" fill="#12344a"/><path d="M339 137v56M326 156h26M326 175h26" stroke="#2a9db0" stroke-width="1.500"/><path d="M342 160h8v12h-8z" fill="#0f0d11"/><path d="M343 160q3-4 6 0" stroke="#c9c2c4" stroke-width="2" fill="none"/><path d="M328 140l8 14" stroke="#f7f1ee" stroke-width="1.500" opacity=".5"/>'],
 plane:[1,'A plane with a banner','It circles the house every nine minutes.','<g transform="translate(26 26)"><g class="fly"><path d="M44 14q18-8 34-4l6-9h5l-1 14q-1 6-9 6H58q-10 0-14-7z" fill="#ff6685" stroke="#0f0d11" stroke-width="1"/><path d="M58 13h16l-6 12h-8z" fill="#cf4146" stroke="#0f0d11" stroke-width="1"/><path d="M42 8v13" stroke="#f7f1ee" stroke-width="1.800" stroke-linecap="round" opacity=".8"/><path d="M52 11q3-4 8-3v4z" fill="#24324a"/><path d="M88 11h12" stroke="#c9c2c4" stroke-width="1"/><path d="M100 3h92l-5 8 5 8h-92z" fill="#f7f1ee"/><text x="143" y="14.500" font-size="9.500" font-weight="800" text-anchor="middle" fill="#0b0a0c">IT WASN’T US</text></g></g>'],
 truck:[2,'An ice cream truck','The song doesn’t turn off.','<path d="M228 146h54v46h-54z" fill="#f7f1ee" stroke="#0f0d11" stroke-width="1.200"/><path d="M282 158h14l12 18v16h-26z" fill="#ff9fb4" stroke="#0f0d11" stroke-width="1.200"/><path d="M286 162h9l8 13h-17z" fill="#24324a"/><path d="M228 178h80v8h-80z" fill="#ff6685"/><path d="M236 156h30v15h-30z" fill="#24324a"/><path d="M233 151h36l3 6h-42z" fill="#45cfa3"/><path d="M247 146l-7-16h14z" fill="#d9a35c" transform="rotate(180 247 138)"/><circle cx="247" cy="128" r="8" fill="#ff9fb4" stroke="#0f0d11" stroke-width="1"/><path d="M305 184h4v5h-4z" fill="#ffd166"/><g fill="#0f0d11"><circle cx="243" cy="193" r="7.500"/><circle cx="293" cy="193" r="7.500"/></g><g fill="#c9c2c4"><circle cx="243" cy="193" r="3.200"/><circle cx="293" cy="193" r="3.200"/></g>'],
 balloon:[2,'A hot air balloon','It’s tied to the fence. Please don’t untie it.','<g class="float"><path d="M318 68c-16-14-26-24-26-38a30 28 0 0 1 60 0c0 14-10 24-26 38z" fill="#c8b0ff" stroke="#0f0d11" stroke-width="1.200"/><path d="M318 68c-8-14-12-26-12-40 0-14 6-25 16-26 10 1 16 12 16 26 0 14-4 26-12 40z" fill="#ffd166"/><path d="M320 68c-3-14-4-26-4-40 0-14 2-25 6-26 4 1 6 12 6 26 0 14-1 26-4 40z" fill="#ff6685"/><path d="M317 68l1 12M327 68l-1 12" stroke="#c9c2c4" stroke-width="1"/><path d="M315 80h14l-2 10h-10z" fill="#8a5a34" stroke="#0f0d11" stroke-width="1"/></g>'],
 wheel:[2,'A Ferris wheel','You said you’d bring it back on Tuesday.','<g transform="translate(212 104)"><path d="M0 0l-24 62M0 0l24 62" stroke="#6d6678" stroke-width="4" stroke-linecap="round"/><g class="whl"><circle r="42" fill="none" stroke="#c9c2c4" stroke-width="3"/><circle r="30" fill="none" stroke="#c9c2c4" stroke-width="1.500"/><path d="M-42 0h84M0-42v84M-29.700-29.700l59.400 59.400M29.700-29.700l-59.400 59.400" stroke="#c9c2c4" stroke-width="1.500"/><circle r="5" fill="#ffd166"/>'+[0,1,2,3,4,5,6,7].map(i=>`<g transform="translate(${(42*Math.cos(i*Math.PI/4)).toFixed(1)} ${(42*Math.sin(i*Math.PI/4)).toFixed(1)})"><g class="whl back"><path d="M-6 0h12v5q0 4-4 4h-4q-4 0-4-4z" fill="${['#ff6685','#45cfa3','#ffd166','#c8b0ff'][i%4]}" stroke="#0f0d11" stroke-width=".8"/></g></g>`).join('')+'</g></g>'],
 giraffe:[2,'A giraffe','She’s staying until somebody comes to get her.','<g><path d="M376 172l-4-62q-2-10-10-12l-12 4q-5 1-5-3t5-5l12-5q2-9 9-9t11 8l10 84z" fill="#f0bd5a" stroke="#0f0d11" stroke-width="1.200"/><path d="M368 81l-3-9M376 80l1-9" stroke="#8a5a34" stroke-width="2.500" stroke-linecap="round"/><circle cx="364.500" cy="71" r="2.500" fill="#8a5a34"/><circle cx="377.500" cy="70" r="2.500" fill="#8a5a34"/><circle cx="364" cy="89" r="2" fill="#0f0d11"/><path d="M382 84q8-3 9 2-3 5-9 2z" fill="#e3a94a"/><g fill="#a86a32"><path d="M376 108l7-2 2 8-7 3zM379 124l8-1 1 9-8 1zM380 142l6-3 5 7-6 6zM383 158l8-1 1 9-8 1zM374 96l6-3 3 6-6 3z"/></g></g>']};
const myYard=()=>[...new Set(items(D.log,'q').map(e=>e.i).filter(i=>YARD[i]))].sort(),crewYard=()=>{const g=new Set(myYard());if(APP&&joined())for(const i of others())for(const x of duo[i].yd||[])g.add(x);return Object.keys(YARD).filter(i=>g.has(i))};
const yardPart=(own,ids)=>ids.filter(i=>own.includes(i)).map(i=>`<g${YARD[i][4]?` data-foot="${YARD[i][4]}"`:''}>${YARD[i][3]}</g>`).join('');
const palm_=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#120d1c" stroke-linecap="round"><path d="M0 0c4-24 2-46-5-70" stroke-width="7"/><path d="M-5-70c-16-10-28-4-32 8M-5-70c-10-16-24-18-32-12M-5-70c2-16 16-22 26-16M-5-70c14-8 28-4 30 10M-5-70c6 6 10 14 8 24" stroke-width="6"/></g>`;
const yard=(own=crewYard())=>`<svg class="hideout" viewBox="0 0 400 280" role="img" aria-label="Out back, with ${esc(list(cast().map(i=>who(i,'you'))))}, and ${own.length?esc(list(own.map(i=>YARD[i][1].toLowerCase()))):'nothing else yet'}"><defs><clipPath id="room"><rect width="400" height="280" rx="24"/></clipPath></defs><g clip-path="url(#room)"><path d="M0 0h400v70H0z" fill="#3b1f5c"/><path d="M0 44h400v50H0z" fill="#6d2b6b"/><path d="M0 78h400v44H0z" fill="#c04a78"/><path d="M0 106h400v40H0z" fill="#ee8261"/><path d="M0 128h400v40H0z" fill="#ffb56b"/><circle cx="268" cy="132" r="22" fill="#ffe0a6"/>
${palm_(30,160,.95)}${palm_(162,160,.7)}${palm_(300,162,.8)}${yardPart(own,['plane','balloon','wheel','giraffe'])}<path d="M0 154h400v40H0z" fill="#4a3526"/><path d="M0 154h400M0 164h400" stroke="#5e4632" stroke-width="3"/><path d="${Array.from({length:20},(_,i)=>`M${i*20+10} 154v36`).join('')}" stroke="#38271b" stroke-width="2"/><path d="M0 188h400v92H0z" fill="#274a35"/><path d="M0 188h400" stroke="#1d3a29" stroke-width="3"/><g stroke="#34614a" stroke-width="2" stroke-linecap="round">${Array.from({length:46},(_,i)=>`<path d="M${(i*89)%392+4} ${198+(i*31)%76}l2-5"/>`).join('')}</g></g>${yardPart(own,['grill','tub','surf','statue','truck','booth','duck','cooler'])}${folk()}<g class="bub" aria-hidden="true"></g><g class="fx" aria-hidden="true"></g></svg>`;
const yardPic={grill:'0 126 60 76',surf:'120 124 64 78',duck:'4 206 82 64',cooler:'326 216 72 54',tub:'56 130 78 74',statue:'172 126 54 78',booth:'310 120 58 84',plane:'62 16 164 44',truck:'222 114 92 90',balloon:'286 0 72 94',wheel:'158 50 108 122',giraffe:'338 64 60 112'},yardSvg=i=>`<svg viewBox="${yardPic[i]}" aria-hidden="true">${YARD[i][3]}</svg>`;
const crewDecor=()=>{const g=new Set(decor());if(APP&&joined())for(const i of others())for(const x of duo[i].dc||[])g.add(x);return Object.keys(DECOR).filter(i=>g.has(i))};
/* What people say in the hideout. The first pack is everyone's. */
const TALK={self:['Yourself',['Who ate the chips?','My legs are killing me.','Is it hot in here, or is it just Miami?','Whose turn is it to feed the gator?','That goose won’t stop staring at me.','Nobody touch the piano.','I’m starting on Monday. Wait, is it Monday?','We need a bigger hideout.']],quiet:['Nothing',[]],
 tour:['The tourist',['Is this the line for the beach?','I’ve had nine smoothies.','Can you take our picture? One more. One more.','We rented a scooter. It’s in the ocean now.','The gator waved at me!','Where did we park?','I think we’re lost. It’s nice here, though.','I put on sunscreen and I still got burned.']],
 old:['The retiree',['I was up at four. What did I miss?','Dinner’s at 4:30. Don’t be late.','In my day we robbed banks on foot.','My golf cart does fourteen.','I brought coupons.','My knee says it’s going to rain.','Speak up. I can’t hear you over the jukebox.','We won in ’98, you know.']],
 swamp:['The gator wrangler',['That’s not a log.','He’s only bitten me twice.','If it smiles, back up.','I named him Kevin.','Boots off in the hideout.','The swamp smells great today.','Has anybody seen my other boot?','Never wrestle anything before breakfast.']],
 truth:['The conspiracy guy',['Flamingos aren’t born pink. Look it up.','Follow the iguanas.','That blimp has been there all week.','The parrot works for Channel 9.','Who built the swamp? Think about it.','They don’t want you to do lunges.','I’ve seen the spreadsheet.','Wake up. Then warm up.']],
 star:['The influencer',['Nobody move. The light is perfect.','I did one push-up and filmed it forty times.','This heist is brought to you by coconut water.','Rate my getaway outfit.','Wait, do that again, but slower.','I can’t get arrested in these shoes.','Tag the goose.','It’s not a crime, it’s content.']],
 rap:['The rapper',['Woke up, foam rolled, made a million.','This one goes out to my left hamstring.','My verse is forty reps long.','New album drops when I finish this plank.','I rhyme “deadlift” with “deadlift.”','Big chain, neutral spine.','My whole entourage is one flamingo.','Can somebody turn the AC up?']],
 boss:['The boss',['Nobody skips leg day in my city.','I don’t sweat. I shine.','Somebody talked. It was the parrot.','I want it taken care of. The dishes, I mean.','This is a family business. We stretch as a family.','You come to my hideout and you don’t hydrate?','Is there any protein in this?','Everybody’s replaceable. Except the goose.']]};
const talk=()=>D.cfg.g_talk==='quiet'?'quiet':use('talk')||'self',packOf=i=>i===(me||'me')?talk():TALK[duo[i]?.tk]?duo[i].tk:'self';
/* facts: how often they say something true about their own week in place of a line from their pack. */
const line_=(i,ts,facts=0)=>{let l=(TALK[packOf(i)]||TALK.self)[1];if(!l.length)return null;if(Math.random()<facts)l=[...fitSay(i),...heistSay(i)];if(party()&&Math.random()<.35)l=NEWYEAR;let t,n=0;do t=any_(l);while(t===den.last&&n++<9);den.last=t;return{i,t,end:ts+2300+t.length*50}};
const wrap=(t,n)=>t.split(' ').reduce((a,w)=>{const l=a[a.length-1];if(l&&(l+' '+w).length<=n)a[a.length-1]=l+' '+w;else a.push(w);return a},[]);
const NEWYEAR=['Happy New Year!','My New Year’s plan is snacks.','New year, same hideout.','Who let the goose near the fireworks?'];
/* Jokes. Someone tells it, someone else plays along. solo: the middle line isn't needed when there's nobody to say it. */
const JOKES=[['I stole a calendar once.','What did you get?','Twelve months.',1],['What do you call a gator in a vest?','What?','An investigator.',1],['I was on the treadmill for an hour today.','Nice work!','Tomorrow I’ll turn it on.',1],['My trainer says I should do lunges.','So do them.','That’s a big step for me.',1],
 ['I’m reading a book about safes.','Is it good?','I can’t get into it.',1],['Why do flamingos stand on one leg?','Why?','If they lifted both, they’d fall over.',1],['I told the parrot our plan.','And?','Now he’s telling me our plan.',1],['I’ve had these running shoes for a month.','How are they?','They haven’t run once.',1],
 ['Knock knock.','Who’s there?','The police.'],['I think the goose likes me.','It bit you.','So that’s a maybe.'],['I can lift that couch with one hand.','Go on, then.','I said I can. I didn’t say I will.'],['How do you like my disguise?','You look the same.','Thank you!'],
 ['I counted my steps today.','How many?','Fourteen. We don’t have many stairs.',1],['Did you hear about the yoga teacher who robbed a bank?','No!','She was very flexible about the money.',1],['Why did the getaway driver quit?','Why?','He was exhausted.',1],['Never play cards with a crab.','Why not?','They’re shellfish.',1]];
const jokeCue=(ids,talkers)=>{const pals=talkers.filter(i=>i!==den.star);den.pal=pals.length?any_(pals):'';const l=JOKES.filter(j=>(den.pal||j[3])&&j[0]!==den.joke),[a,b,c]=any_(l);den.joke=a;return[{i:den.star,t:a},...(den.pal?[{i:den.pal,t:b}]:[]),{i:den.star,t:c},{i:den.star,mood:'laugh',ms:2600}]};
/* True things about someone's week. Everyone in the group can already see all of it on Together and on the heist page. */
const fitSay=i=>{const log=isMe(i)?myLog():duo[i]?.log||[],n=inWeek(log),d=TRACKS.filter(t=>log.some(e=>e.k===t&&dayOf(e.t)===today())),best=cast().every(o=>o===i||inWeek(isMe(o)?myLog():duo[o]?.log||[])<n);
  return[...(d.length===3?['Strength, Cardio and Focus, all done today. I’m going to lie down.']:d.length?[`I’ve done my ${list(d.map(t=>NAME[t]))} for today.`]:[]),
   ...(n>1?[`I’ve done ${n} workouts this week.`,`${n} workouts this week. My legs would like a word.`]:n?['I’ve done one workout this week.','One workout this week. It was a good one.']:['No workouts yet this week. Who’s coming with me?']),...(best&&n>2&&cast().length>1?[`${n} workouts this week. That’s the most in here.`]:[])]};
const heistSay=i=>{if(heistDay()){const c=crewJob(),p=c.all.find(p=>p.i===i);return[!p?.n?'I’ve got no points today, so I’m the lookout.':p.pick?'I’m in. I’ve picked my part.':'I still have to pick my part for the heist.']}
  const p=gather(thisWeek()).all.find(p=>p.i===i),n=p?.n||0;if(!n)return['I don’t have any points for the heist yet.'];const top=p.pts.indexOf(Math.max(...p.pts)),none=p.pts.indexOf(0);
  return[`I’ve got ${n} point${n===1?'':'s'} for Monday’s heist.`,...(n>2?[`Put me on ${NAME[TRACKS[top]]}. I’ve got ${p.pts[top]} points there.`]:[]),...(none>=0?[`Somebody else take ${NAME[TRACKS[none]]}. I’ve got nothing there.`]:n>5?['I’m ready for Monday.']:[])]};
const mix_=l=>{const a=[...l];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const fitCue=talkers=>[den.star,...mix_(talkers.filter(i=>i!==den.star))].slice(0,3).flatMap(i=>[{i,t:any_(fitSay(i))},...(inWeek(isMe(i)?myLog():duo[i]?.log||[])?[{i,mood:'clap',ms:1300}]:[])]);
const heistCue=(ids,talkers)=>{const day=heistDay(),n=day?crewJob().n:gather(thisWeek()).n,d=daysTo(),us=ids.length>1;
  return[{i:den.star,t:day?'It’s heist day!':d===1?'The heist is tomorrow.':`${d} days until the heist.`},...mix_(talkers).slice(0,3).map(i=>({i,t:any_(heistSay(i))})),...(!day&&us&&n?[{i:den.star,t:`That’s ${n} point${n===1?'':'s'} between us.`}]:[]),...(us?[{i:den.star,t:'Okay, hands in!'}]:[]),{i:'',mood:'cheer',ms:1300}]};
/* One person talks at a time, in a bubble that follows them around. */
function speak(s,ts,ids,still){const b=s.querySelector('.bub');if(!b)return;let q=den.say;if(q&&(ts>q.end||!ids.includes(q.i))){q=den.say=null;den.wait=ts+350;den.hush=ts+2200+Math.random()*3600}
  if(!q&&!still&&!den.cue&&!/joke|report|huddle|props|year/.test(den.k)){den.hush||=ts+1500;if(ts>den.hush){const l=ids.filter(i=>packOf(i)!=='quiet');q=den.say=l.length?line_(any_(l),ts,.4):null;if(!q)den.hush=ts+9000}}
  if(!q){if(b.firstChild)b.innerHTML='';return}const p=den.p[q.i];if(!p)return;const l=wrap(q.t,21),w=Math.max(...l.map(x=>x.length))*7.9+20,h=l.length*17+12;
  if(b.dataset.t!==q.t||!b.firstChild){b.dataset.t=q.t;b.innerHTML=`<path fill="#f7f1ee"/><g fill="#0b0a0c" font-size="14" font-weight="600" text-anchor="middle">${l.map((x,i)=>`<text y="${i*17+20}">${esc(x)}</text>`).join('')}</g>`}
  const x=clamp(p.x,w/2+6,394-w/2),near=ids.map(i=>den.p[i]&&{x:den.p[i].x,top:den.p[i].top,w:who(i,'you').length*4}).filter(o=>o&&Math.abs(o.x-x)<w/2+o.w+3),y=Math.max(5,Math.min(p.top-9,...near.map(o=>o.top-3))-h),n=clamp(p.x-x,-w/2+12,w/2-12),tip=clamp(p.top-1-y,h+7,h+22);b.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  b.firstElementChild.setAttribute('d',`M${(-w/2+9).toFixed(1)} 0H${(w/2-9).toFixed(1)}q9 0 9 9V${h-9}q0 9-9 9H${(n+6).toFixed(1)}L${n.toFixed(1)} ${tip.toFixed(1)}L${(n-6).toFixed(1)} ${h}H${(-w/2+9).toFixed(1)}q-9 0-9-9V9q0-9 9-9z`)}
/* ---------- the widget ----------
   The hideout on the phone's home screen, with everyone's levels and a bar for each kind of training done today. The phone draws the
   names and bars itself, so they stay right with the app closed. The pictures of the room come from here: a short loop that the widget plays
   over and over, or, for people who've asked their phone for less motion, four still ones it takes turns with. */
let den_='',shot_={at:0,k:'',on:false};
const sendDen=()=>{const w=APP?.widget;if(!w||!loaded||APP.beta?.cur())return;const last=l=>TRACKS.map(t=>l.reduce((a,e)=>e.k===t&&e.t<=now()+6e5?Math.max(a,e.t):a,0));
  const j=JSON.stringify({u:joined()?w.url():'',me:me||'me',p:cast().slice(0,8).map(i=>i===(me||'me')?{i,n:D.name?myName():'You',l:TRACKS.map(t=>replay(t,D.log,now()).level),t:last(myLog())}:{i,n:who(i),l:TRACKS.map(t=>duo[i].lv[t]),t:last(duo[i].log)})});
  if(j!==den_){den_=j;w.push(j)}if(w.placed())shoot()};
const shoot=async force=>{const k=JSON.stringify([sky(),party(),cast().map(i=>[i,lookOf(i),packOf(i)]),[...crewLoot(hz())],crewDecor(),crewYard(),use('wall'),use('floor'),calm()]);if(shot_.on||!force&&now()-shot_.at<(k===shot_.k?72e5:5e3))return;shot_={at:now(),k,on:true};
  try{if(!calm())return await film();APP.widget.reel(0,0,'');for(let n=0;n<4;n++){await new Promise(ok=>setTimeout(ok,n?250:700));if(!W){const u=await picture_(sceneSvg(n),800);if(u)APP.widget.scene(n,u.split(',')[1])}else shot_.k=''}}catch{shot_.k=''}finally{shot_.on=false}};
/* One picture of the room. It borrows the moving hideout, runs it ahead to a good moment out of sight, and puts it back as it was. */
const sceneSvg=n=>{const d=document.createElement('div');d.innerHTML=hideout(crewLoot(hz()));const s=d.firstElementChild,ids=cast(),was={...den},wipe_=()=>{for(const k in den)delete den[k]};
  try{wipe_();Object.assign(den,{at:0,k:'',n:0,end:0,p:{},tap:null,hush:9e15});let ts=1e6;stage(s,ts);Object.assign(den,{k:['five','lap','dance','free'][n],end:9e15,hit:0,m:MOVES[Math.floor(Math.random()*MOVES.length)]});
    for(let i=0;i<60&&!den.hit;i++)stage(s,ts+=100);if(den.hit)ts=den.hit+(n?den.m[2]/2:650);else ts+=40;const l=ids.filter(i=>packOf(i)!=='quiet');den.say=l.length?line_(l[Math.floor(Math.random()*l.length)],ts):null;stage(s,ts)}finally{wipe_();Object.assign(den,was)}
  return packed(s,800)};
const packed=(s,w)=>{const css=getComputedStyle(document.documentElement);s.setAttribute('width',w);s.setAttribute('height',w*.7);s.insertAdjacentHTML('afterbegin','<style>text{font-family:sans-serif}.tag{font-size:13px;font-weight:700;fill:#f7f1ee;paint-order:stroke;stroke:#1d1926;stroke-width:3px;stroke-linejoin:round}</style>');
  return new XMLSerializer().serializeToString(s).replace(/var\((--[\w-]+)\)/g,(m,k)=>css.getPropertyValue(k).trim()||'#f7f1ee')};
const picture_=async(svg,w)=>{const i=new Image;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await i.decode();const c=document.createElement('canvas');c.width=w;c.height=w*.7;c.getContext('2d').drawImage(i,0,0,w,w*.7);return c.toDataURL('image/png')};
/* The loop: everyone does one move together, REST frames long, and somebody says something. Then they all jog once around the room, back to
   where they stood, so the last frame leads into the first. The phone shows eight frames a second and plays the move three times. */
const REST=10,JOG=30,LAPS_=(()=>{const l=[[200+126,237,0]];for(let i=1;i<=240;i++){const a=-Math.PI*2*i/240,x=200+126*Math.cos(a),y=237+26*Math.sin(a),o=l[i-1];l.push([x,y,o[2]+Math.hypot(x-o[0],y-o[1])])}return l})();
const onLap=u=>{const L=LAPS_[240][2],d=(u%1+1)%1*L,i=Math.max(1,LAPS_.findIndex(q=>q[2]>=d)),a=LAPS_[i-1],b=LAPS_[i],k=(d-a[2])/((b[2]-a[2])||1);return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,d:b[0]<a[0]?-1:1}};
const newReel=()=>{const ids=cast(),l=ids.filter(i=>packOf(i)!=='quiet'),m=any_([...MOVES.slice(0,3),...['twist','roof','guitar','kick'].map(k=>DO[k])]),n=ids.length,gap=Math.min(.083,.5/n);return{n,out:crewYard().length>0&&Math.random()<.5,m:Array.isArray(m)?[m[0],m[1],REST*125]:{...m,d:REST*125},say:l.length?line_(l[Math.floor(Math.random()*l.length)],0):null,at:k=>.75-(k-(n-1)/2)*gap}};
const reelSvg=(R,f)=>{const d=document.createElement('div');d.innerHTML=R.out?yard():hideout(crewLoot(hz()));const s=d.firstElementChild,was={...den},wipe_=()=>{for(const k in den)delete den[k]},run=f>=REST,j=run?(f-REST)/JOG:0;
  try{wipe_();Object.assign(den,{at:0,k:'reel',end:9e15,p:{},hush:9e15,say:run||!R.say?null:{...R.say,end:9e15},reel:ids=>ids.forEach((i,k)=>{const p=den.p[i],q=onLap(R.at(k)+j);Object.assign(p,{x:q.x,y:q.y,d:run?q.d:1,on:run,q:k*1.3+j*Math.PI*14,act:run?'':'move',m:R.m,hop:0})})});stage(s,1e5*1250+f*125)}finally{wipe_();Object.assign(den,was)}return packed(s,600)};
const film=async()=>{const R=newReel(),of=REST+JOG;await new Promise(ok=>setTimeout(ok,600));for(let f=0;f<of;f++){await new Promise(ok=>setTimeout(ok,25));if(W||APP.beta?.cur()){shot_.k='';return}const u=await picture_(reelSvg(R,f),600);if(!u)throw 0;APP.widget.reel(f,of,u.split(',')[1])}};
/* Leaving right after a workout still counts. */
document.addEventListener('visibilitychange',()=>{if(document.hidden)sendDen()});
const homeRow=()=>{const w=APP?.widget;if(!w)return'';if(w.placed())return'';return`<section class="sec"><h3>On your home screen</h3>${w.can()?'<button class="line dress" data-pin>Put it on your home screen</button>':'<p class="fine">Hold an empty spot on your home screen, tap Widgets, and look for Good form.</p>'}<p class="fine">Anyone who sees your home screen sees the names on it.</p></section>`};
/* The shop itself: one kind of thing at a time, cheapest first. */
let aisle='ride';
const itemArt=it=>{const[k,i]=it.id.split(':'),l=myLook(),room=(w,f)=>`<svg viewBox="0 0 400 280" class="room_" aria-hidden="true">${roomArt(w,f)}</svg>`,car=(q,o)=>`<svg viewBox="-34 -46 68 52" aria-hidden="true">${rideArt(q,o)}</svg>`;
  if(k==='ride')return car(i,{});if(k==='mod')return i==='paint'?`<span class="tins">${[3,5,7,10].map(c=>`<i style="background:${DYE[c]}"></i>`).join('')}</span>`:car(isCar(ride())?ride():'conv',{all:i});
  if(k==='wall')return room(i,'');if(k==='floor')return room('',i);if(k==='room')return`<svg viewBox="${DECOR[i][2]}" aria-hidden="true">${DECOR[i][1]}</svg>`;
  if(k==='talk')return`<span class="quote">${esc(TALK[i][1][0])}</span>`;if(it.own.length>1)return`<span class="tins">${it.own.map(([q,c])=>`<i style="background:${LOOKS.find(x=>x[0]===q)[1][c]}"></i>`).join('')}</span>`;return lookTile(it.own[0][0]==='tp'?{...l,tc:{6:3,7:1,10:1}[it.own[0][1]]||l.tc}:l,...it.own[0])};
V.shop=()=>{const c=hz().cash,b=bought();return`<main class="page tabbed pad"><h1 tabindex="-1" style="margin-bottom:14px">Rewards</h1>${rewards('shop')}<p>You have <b>${money(c)}</b> in job money.</p>
<div class="chips" role="group" aria-label="What to look at">${Object.entries(AISLE).map(([k,n])=>`<button data-aisle="${k}" aria-pressed="${k===aisle}">${n}</button>`).join('')}</div>
<div class="goods">${SHOP[aisle].map(([id])=>ITEM[id]).map(it=>`<button data-item="${it.id}"${b.has(it.id)?' class="mine"':it.cost>c?' class="dear"':''}><span class="art">${itemArt(it)}</span><b>${esc(it.name)}</b><small>${b.has(it.id)?'Yours':money(it.cost)}</small></button>`).join('')}</div>
${(x=>x?`<p class="fine">${x}</p>`:'')({ride:'The better the ride, the farther a point takes you.',hair:'Plain colors, highlights and balayage are free on your character’s page.',room:'Your group sees lamps, rugs and machines. Walls and floors are only yours.',talk:'Your group sees these too.'}[aisle])}
${b.size?'<a class="line dress" href="#gear">Open your locker</a>':''}</main>${tabs('badges')}`};
const needs_=it=>it.need==='car'&&!['sedan','conv','float'].some(k=>bought().has('ride:'+k));
function showItem(id){const it=ITEM[id];if(!it)return;const c=hz().cash,got=bought().has(id),no=needs_(it);
  popup(`<div class="art big_">${itemArt(it)}</div><h2>${esc(it.name)}</h2><p>${esc(it.say)}</p>${got?'<p>It’s yours.</p>':no?'<p>You need a car first.</p>':it.cost>c?`<p>You need ${money(it.cost-c)} more.</p>`:`<p>That leaves you ${money(c-it.cost)}.</p>`}`,
    `${got?it.own.length||it.id==='mod:paint'?`<button class="big plain" data-tryon="${id}">${it.own.length===1?'Put it on':'Pick a color'}</button>`:'':`<button class="big plain" data-buy="${id}"${no||it.cost>c?' disabled':''}>Buy it for ${money(it.cost)}</button>`}<button class="line" data-shut>${got?'Close':'Not now'}</button>`,'Shop')}
function buy(id){const it=ITEM[id],c=hz().cash;if(!it||bought().has(id)||it.cost>c||needs_(it))return;const[k,i]=id.split(':');put('x'+now().toString(36),{k:'x',t:now(),i:id,c:it.cost});bag_=null;
  if(/^(ride|wall|floor|talk)$/.test(k))push('settings',{r:{['g_'+k]:i}});if(id==='mod:paint')push('settings',{r:{g_paint:'5'}});den.say=null;buzz([30]);refresh();
  popup(`<div class="art big_">${itemArt(it)}</div><p class="yay">Yours</p><h2>${esc(it.name)}</h2><p>${{ride:'It’s what you’ll take from now on.',mod:'It’s on your car.',wall:'It’s up in the hideout.',floor:'It’s down in the hideout.',room:'It’s in the hideout.',talk:'Your character is already talking.',look:it.own.length>1?'The colors are on your character’s page.':'Want to put it on?'}[k]}</p>`,
    `${k==='look'||id==='mod:paint'?`<button class="big plain" data-tryon="${id}">${it.own.length===1?'Put it on':'Pick a color'}</button>`:/wall|floor|room|talk/.test(k)?'<button class="big plain" data-go="hideout">See the hideout</button>':''}<button class="line" data-shut>Keep shopping</button>`,'Shop')}
function tryOn(id){const it=ITEM[id];if(!it||!bought().has(id))return;keepLook();shut();if(id==='mod:paint')return void(location.hash='gear');const[k,i]=it.own[0];part=Object.keys(BODY).find(p=>BODY[p][1].includes(k))||'skin';
  if(it.own.length===1){const l={...myLook(),[k]:i};if(k==='hk'&&!l.hs)l.hs=2;push('settings',{r:{av:lookOut(k==='hk'?twoTone(l):l)}})}location.hash='picture'}
/* Which of the bought things are in use. It goes in the locker with what jobs unlock. */
const inUse=()=>{const b=bought(),row=(k,title,none,l,cur,x='')=>l.length?`<section class="sec"><h3>${title}</h3><div class="chips">${[['',none],...l].map(([i,n])=>`<button data-use="${k}" data-id="${i}" aria-pressed="${i===cur}">${n}</button>`).join('')}</div>${x}</section>`:'',of=(k,n)=>Object.keys(n).filter(i=>b.has(k+':'+i)).map(i=>[i,typeof n[i]==='string'?n[i]:n[i][0]]);
  return row('ride','What you drive','On foot',of('ride',RIDE),ride(),`<p class="fine">One point takes you ${Math.round(pace()/STEP*10)/10===1?'the usual way':Math.round(pace()/STEP*10)/10+' times as far as on foot'}.</p>`)
  +(hasMod('paint')?`<section class="sec"><h3>Paint</h3><div class="dyes"><button data-use="paint" data-id="" aria-pressed="${!D.cfg.g_paint}" aria-label="As it came" style="--dye:var(--in)"></button>${DYE.map((c,i)=>i&&mayWear('tc',i)?`<button data-use="paint" data-id="${i}" aria-pressed="${D.cfg.g_paint===String(i)}" aria-label="${NAMES.tc[i]}" style="--dye:${c}"></button>`:'').join('')}</div></section>`:'')
  +row('wall','Walls','Plain',of('wall',{stucco:'Pink stucco',brick:'Brick',palms:'Palms',gold:'Gold'}),use('wall'))+row('floor','Floors','Plain',of('floor',{shag:'Shag carpet',boards:'Boardwalk',check:'Checkerboard'}),use('floor'))};
const talkRow=()=>`<section class="sec"><h3>What you say</h3><div class="chips">${[['','Yourself'],...Object.keys(TALK).filter(i=>bought().has('talk:'+i)).map(i=>[i,TALK[i][0]]),['quiet','Nothing']].map(([i,n])=>`<button data-use="talk" data-id="${i}" aria-pressed="${(talk()==='self'?'':talk())===i}">${n}</button>`).join('')}</div><button class="line dress" data-aisle="talk">Get a chat pack</button></section>`;
V.gear=()=>{const w=wonPerks();return`<main class="page pad"><a class="back" href="#hideout">Hideout</a><h1 tabindex="-1" style="margin:8px 0 6px">Your locker</h1>${inUse()}${Object.entries(PERK).map(([k,[t,all,none]])=>{const has=Object.keys(all).filter(i=>w.has(k+':'+i)),cur=gear(k),left=Object.keys(all).length-has.length;return`<section class="sec"><h3>${t}</h3>${k==='suit'&&has.length?`<div class="fitting">${figSvg(SQUAT)}</div>`:''}<div class="chips">${['',...has].map(i=>`<button data-gear="${k}" data-id="${i}" aria-pressed="${i===cur}">${i?all[i]:none}</button>`).join('')}</div>${left?`<p class="fine">${left} more to win.</p>`:''}</section>`}).join('')}</main>`};
/* A costume for the moving figures: over the back, then over the front. hd is the head, turned the way it leans. */
const suitDraw=(q)=>{const f=n=>n.toFixed(1),at=(p,a)=>`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a)})" stroke="none">`,n=q.n+90,t=q.t+90;
 if(suitOn==='mask')return[ '',at(q.hd,n)+'<circle r="9.500" fill="#23202b"/><circle r="9.500" fill="none" stroke="#6d6678" stroke-width="1.200"/><rect x="0" y="-4" width="9.500" height="5" rx="2.500" fill="#f3c9a5"/><circle cx="6" cy="-1.500" r="1.200" fill="#111"/></g>'];
 if(suitOn==='shirt'){const l=(k)=>[q.h[0]+(q.sh[0]-q.h[0])*k,q.h[1]+(q.sh[1]-q.h[1])*k];return['',`<path d="M${f(l(.12)[0])} ${f(l(.12)[1])}L${f(l(1)[0])} ${f(l(1)[1])}" stroke="#2a9db0" stroke-width="15"/>${[.2,.5,.8].map((k,i)=>{const p=l(k);return`<g stroke="none"><circle cx="${f(p[0]+(i%2?2.500:-2.500))}" cy="${f(p[1])}" r="3" fill="${i%2?'#ffd166':'#ff8fa6'}"/></g>`}).join('')}`+at(q.hd,n)+'<path d="M1-4h9.500v2.500a3 3 0 0 1-6 .500z" fill="#141116"/><path d="M-8-4H9" stroke="#141116" stroke-width="1.500"/></g>']}
 if(suitOn==='gator')return[at(q.h,Math.sin(t*Math.PI/180)<-.8&&q.h[1]>112?t+92:t)+'<path d="M-3-4C-16-6-24 4-34 1-26 10-10 12 2 6z" fill="#3f9a55"/></g>',at(q.hd,n)+'<circle r="10" fill="#57b96a"/><path d="M2-5h15c4 0 4 5 0 5H2z" fill="#57b96a"/><path d="M4 1h12c3 0 3 4 0 4H4z" fill="#3f9a55"/><path d="M6 0l1.500 2.500L9 0l1.500 2.500L12 0l1.500 2.500L15 0z" fill="#f7f1ee"/><circle cx="2" cy="-7" r="3.500" fill="#f7f1ee"/><circle cx="3" cy="-7" r="1.600" fill="#111"/></g>'];
 /* The tube goes around the waist and tips with the body: its back half behind, its front half over the top. */
 if(suitOn==='float'){const a=t*Math.PI/180,w=[q.h[0]+8*Math.sin(a),q.h[1]-8*Math.cos(a)],low=Math.abs(Math.sin(a)),x=low>.2?Math.max(10,Math.min(17,(130-w[1])/low)):17,y=6.500,g=k=>at(w,t)+k+'</g>',arc=k=>`<path d="M${-x} 0A${f(x)} ${y} 0 0 ${k} ${f(x)} 0" fill="none" stroke="#e5577f" stroke-width="8.500"/><path d="M${-x} 0A${f(x)} ${y} 0 0 ${k} ${f(x)} 0" fill="none" stroke="${k?'#ee6c92':'#ff7fa0'}" stroke-width="7"/>`,tip=w[1]+(x+11)*Math.sin(a)-12*Math.cos(a),m=tip>126?-1:1;
  const neck=`<g transform="scale(${m} 1) translate(${f(x-17)} 0)"><path d="M17-1c9-2 1-12 5-18 3-4 8-2 8 2" stroke="#ff7fa0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M28-19l6 4-4 3z" fill="#1b181e"/><circle cx="27.500" cy="-19" r="1" fill="#1b181e"/></g>`;return[g(arc(1)),g(arc(0)+neck)]}
 return['','']};
/* Counting sounds. Each keeps the pitch and length it's given, so a last beep still sounds like the last one. */
const SND={register:(f,d,v)=>{tone('triangle',f*2.1,.05,v);tone('triangle',f*2.8,.05+d*1.6,v,.06)},squawk:(f,d,v)=>tone('sawtooth',f*1.9,.09+d*.5,v*.5,0,f*.8),airboat:(f,d,v)=>{for(let i=0;i<4+d*10;i++)tone('sawtooth',f/7,.045,v*.9,i*.045,f/8)},scanner:(f,d,v)=>{tone('square',f*1.5,.04,v*.35);tone('square',f*2.2,.04+d*.6,v*.35,.06)}};
const tone=(type,f,d,v,wait_=0,to)=>{const t=ctx.currentTime+wait_,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d)};
/* The finish: things fly over the last screen once. Nothing moves if the phone asks for less motion. */
const BILL='<svg viewBox="0 0 34 18"><rect width="34" height="18" rx="3" fill="#5fcf8f"/><rect x="2.500" y="2.500" width="29" height="13" rx="2" fill="none" stroke="#1d5c3a" stroke-width="1.200"/><circle cx="17" cy="9" r="4" fill="#1d5c3a"/></svg>',BIRD='<svg viewBox="0 0 96 52"><path d="M4 33l30-4M4 37l30-5" stroke="#ff9fbb" stroke-width="2.500" stroke-linecap="round"/><path d="M50 27C62 24 60 14 72 15c6 0 9 1 11 3" fill="none" stroke="#ff7fa0" stroke-width="4" stroke-linecap="round"/><circle cx="83" cy="17" r="4.500" fill="#ff7fa0"/><path d="M86 14.500c5 0 7 3 6 8l-3-2.500h-4z" fill="#fff"/><path d="M92 22.500c.4-1.800.2-3.200-.4-4.500l-3.200 2z" fill="#1c0412"/><circle cx="84" cy="15.700" r="1" fill="#1c0412"/><ellipse cx="42" cy="29" rx="15" ry="7.500" fill="#ff7fa0"/><g class="flap"><path d="M50 27C46 12 36 4 22 2c2 10 6 20 14 27z" fill="#f45c88"/><path d="M22 2c1 4 2 8 4 11l8-6C30 4 26 2.500 22 2z" fill="#1c0412"/></g></svg>';
function finish(){const k=gear('fin');if(!k||matchMedia?.('(prefers-reduced-motion:reduce)').matches)return;const b=document.createElement('div');b.className='party';b.setAttribute('aria-hidden','true');const r=(a,z)=>a+Math.random()*(z-a);
  b.innerHTML=(k!=='flock'?Array.from({length:22},()=>`<i class="bill" style="left:${r(0,94).toFixed(0)}%;animation-delay:${r(0,1.4).toFixed(2)}s;animation-duration:${r(2,3.4).toFixed(2)}s">${BILL}</i>`).join(''):'')+(k!=='cash'?Array.from({length:7},()=>`<i class="bird" style="top:${r(4,60).toFixed(0)}%;animation-delay:${r(0,1.5).toFixed(2)}s;animation-duration:${r(2.4,3.6).toFixed(2)}s">${BIRD}</i>`).join(''):'');
  document.body.append(b);setTimeout(()=>b.remove(),5200)}
/* The heat, as a thermometer. */
const hot=n=>`<svg viewBox="0 0 84 20" width="84" height="20" aria-hidden="true"><path d="M14 6h62a4 4 0 0 1 0 8H14z" fill="var(--in)"/><path d="M12 10h${n*21}" stroke="var(--job)" stroke-width="4.500" stroke-linecap="round"/><circle cx="10" cy="10" r="8" fill="var(--job)"/></svg>`;
let jobId='',put_=null,rolling=null;
const wants=j=>`<span class="want">${j.want.map((w,i)=>w?`<i class="${TRACKS[i]}">${glyph_(TRACKS[i])}${w}</i>`:'').join('')}</span>`;
/* How a job looks in the list. Everything about its look is here and in .job, so it can be swapped. */
const prepSay=p=>{const[why,what]=p.say.split(': ');return`Do ${what} first. ${why}.`};
const jobCard=(x,h,big)=>{const{j,r,lock,still}=x,k=big||still?'div':'button',t=trek(j)?x.t||trip():null,n=t?t.cost(spotOf_(j)):0,far=n>0,own=trek(j)&&(far||t.own(j)),b_=big&&put_&&!far?put_:bestPut(j,h),odd=lock?lock:r.ok?odds(j,own?[b_[0],j.want[1],b_[2]]:b_,h.heat)+'%':r.at+'/'+r.of;return`<${k} class="job${r.ok&&!lock?'':' shut'}${big?' bigcard':''}"${k==='div'?'':trek(j)?` data-place="${j.id}"`:` data-job="${j.id}"`}><span class="from">${SPOT[j.at]}${t?n?`, ${points_(n)} away`:', and you’re here':''}</span>${big?`<h1 tabindex="-1">${j.name}</h1>`:`<b class="title">${j.name}</b>`}<span class="stamp">${odd}<small>${lock?`more win${lock>1?'s':''} to open`:r.ok?far?'if you go':big?'chance':'chance now':'to unlock'}</small></span><span class="say"><em>${j.from[0].toUpperCase()+j.from.slice(1)}:</em> “${j.brief}”</span>${wants(j)}</${k}>`};
/* Jobs, on one screen: the map on top, then the job that's picked, then every other one from the closest to the farthest. */
const toMap=()=>{const m=$('.map');if(m)scrollTo({top:Math.max(0,m.getBoundingClientRect().top+scrollY-8),behavior:calm()?'auto':'smooth'})};
V.heists=V.map=()=>{const h=hz(),t=trip();stood=t.p;if(!D.cfg.jb_from&&loaded)push('settings',{r:{jb_from:dayStart(today(),-13)}});
  const ps=places(t,h),g=goal_&&(ps.find(x=>x.id===goal_.id)||(goal_.id==='spot'?goal_:null)),need=g?t.cost(g.p):0,m=area(),n=Math.min(need,t.left);if(!g&&!walk)goal_=null;if(!g)shown_='';
  const job=g&&JOB[g.id],ready=job?h.ready(job):{ok:true},far=x=>t.b.from.d[at_(x.p)],list_=ps.filter(x=>JOB[x.id]&&x.id!==g?.id).sort((a,b)=>(a.lock||0)-(b.lock||0)||far(a)-far(b)),q=split(t,n),fare=g?t.fare(g.p):0,either=n>0&&split(t,n,true)[1]!==split(t,n,false)[1],cab=g&&need&&g.id!=='spot';
  const card=(x,still)=>jobCard({j:JOB[x.id],r:h.ready(JOB[x.id]),lock:x.lock,still,t},h);
  return`<main class="page tabbed pad"><h1 tabindex="-1" style="margin-bottom:14px">Rewards</h1>${rewards('heists')}
${ptsRow(h)}<p style="color:var(--soft);margin-top:10px">${t.bag.size?`You have ${list([...t.bag].map(i=>JOB[i].loot.replace(/^The |^A /,x=>x.toLowerCase())))} with you. Get back to the hideout with it.`:t.home?'You’re at the hideout.':'You’re out in the city.'} You have ${money(h.cash)}.</p>${h.heat?`<p class="heat">${hot(h.heat)}<b>People are watching you.</b><span>It takes ${h.heat*10} off every chance. Each workout takes 10 of that away.</span></p>`:''}
${crewRow()}
<svg class="map" viewBox="0 0 560 560" role="img" aria-label="Map of ${esc(m.name)}. The jobs on it are listed below."><defs><clipPath id="edge"><rect width="560" height="560" rx="30"/></clipPath></defs><g clip-path="url(#edge)">${mapArt()}
${g&&need&&!g.lock?wayArt(t,g,n,need):''}
${(t.home?[{id:'home',name:'The hideout',p:t.b.home}]:[]).concat([...ps].sort((a,b)=>!!b.lock-!!a.lock)).filter(x=>x.id!==g?.id).map(x=>pinSvg(x)).join('')}${g?pinSvg(g,true):''}<g id="me_"></g></g></svg>
${g?`<div class="trip${job?' withjob':''}">${job?card(g,true):`<h3>${esc(g.name)}</h3><p style="color:var(--soft)">${g.say?esc(g.say)+'. ':''}${need?`${points_(need)} away.`:'You’re here.'}</p>`}${g.lock?'':`${job&&!ready.ok?`<p class="fine">${prepSay(job.prep)} ${ready.at} of ${ready.of} done.</p><button class="big plain" data-job="${g.id}">See the prep</button>`:job&&!need?`<button class="big plain" data-job="${g.id}">Plan it</button>`:''}${need?`<button class="${ready.ok?'big plain':'line'}" data-mapgo="1"${n&&!walk?'':' disabled'}>${n===need?`Go there for ${toll(q)}`:n?`Go part of the way for ${toll(q)}`:'You need a Cardio or Focus point'}</button>${either?`<button class="line" data-calmly>Use ${calmly?'Cardio':'Focus'} first</button>`:n?'':'<a class="line" href="#cardio">Open Cardio</a>'}${cab?`<button class="line" data-mapgo="cab"${fare<=h.cash&&!walk?'':' disabled'}>Take a taxi for ${money(fare)}</button>`:''}<p class="fine">${job?'Going on points covers this job’s Cardio. A taxi doesn’t.':''}</p>`:''}`}</div>`:''}
${t.home||g?.id==='home'?'':`<button class="line dress" data-place="home">${t.bag.size?'Bring your find home':'Head back to the hideout'}</button>`}
<section class="sec"><h3>Jobs, closest first</h3><div class="jobs">${list_.map(x=>card(x)).join('')||(g?'':'<p style="color:var(--soft)">That’s every job in the city. The crew is on vacation, and you can run any of them again.</p>')}</div></section>
<section class="sec"><h3>Errands</h3><div class="jobs">${h.open.filter(j=>j.errand).map(j=>jobCard({j,r:h.ready(j)},h)).join('')}</div></section>
<p class="fine">Each workout earns one point, or two with a partner.</p>
${h.js.length?`<section class="sec"><h3>Jobs you’ve tried</h3><ul class="list">${[...h.js].reverse().slice(0,8).map(e=>`<li><h3>${JOB[e.m].name}</h3><small>${e.ok?JOB[e.m].win:JOB[e.m].lose}</small><button data-job="${e.m}">${h.got.has(e.m)?'Run it again':'Try again'}</button></li>`).join('')}</ul></section>`:''}
${APP?.map?`<div class="sec"><details><summary>Where it’s set: ${m===MIAMI?'Miami':'your area'}</summary>${m===MIAMI?`<p style="color:var(--soft)">You can use the area around you instead. The jobs land at random spots there, and you never have to go to them.</p><button class="big plain" data-near="1">Use my area</button><p class="fine">Your phone asks for your rough location once. It’s only used to pick the square you’re in, about 10 miles wide. The map service that draws the square sees which one it is. Your group doesn’t.</p>`:`<p style="color:var(--soft)">Your own area. The spots are random places on main roads, and the hideout isn’t your home.</p><button class="line" style="margin-top:12px" data-near="0">Go back to Miami</button><p class="fine">This map shows real places near you, so think twice before you share a picture of it.</p>`}</details></div>`:''}
${m===MIAMI?'':'<p class="fine">Map: OpenFreeMap, © OpenMapTiles, data from OpenStreetMap.</p>'}</main>${tabs('badges')}`};
let outside=false;
V.hideout=()=>{const h=hz(),loot=crewLoot(h),b=trip().bag,yd=crewYard();return`<main class="page tabbed pad"><h1 tabindex="-1" style="margin-bottom:14px">Rewards</h1>${rewards('hideout')}
<section class="den"><div class="chips" style="margin-top:0"><button data-out="0" aria-pressed="${!outside}">Inside</button><button data-out="1" aria-pressed="${outside}">Out back</button></div>${outside?yard(yd):hideout(loot)}${outside&&!yd.length?'<p class="fine" style="margin-top:8px">Nothing out here yet. The heist on Mondays wins something for it.</p>':''}<a class="line dress" href="#picture">${plain_(myLook())?'Make your character look like you':'Change your character'}</a></section>
${talkRow()}${homeRow()}<section class="sec"><h3>Make it nicer</h3><button class="line dress" data-aisle="room">Shop for the hideout</button><a class="line dress" href="#gear">Open your locker</a></section>
<section class="sec"><h3>What you’ve found</h3><p style="color:var(--soft)">${loot.size} of ${JOBS.length} finds inside, and ${yd.length} of ${Object.keys(YARD).length} out back.</p>${b.size?`<button class="line dress" data-showmap="home">Bring ${b.size===1?'your last find':'your finds'} home</button>`:''}</section></main>${tabs('badges')}`};
const ring=(p,l)=>`<div class="odds" role="img" aria-label="${p} percent"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" pathLength="100" class="o0"/><circle cx="60" cy="60" r="50" pathLength="100" class="o1" stroke-dasharray="${p} 100"/><path d="M60 3v16" class="o2"/></svg><div><b>${p}%</b><small>${l}</small></div></div>`;
V.job=()=>{const j=JOB[jobId];if(!j)return V.heists();const h=hz(),r=h.ready(j),again=h.got.has(j.id),top=`<main class="page pad case"><a class="back" href="#heists">Jobs</a>`,card=()=>jobCard({j,r},h,true);
  if(rolling?.m===j.id){const e=rolling;return top+`<h1 tabindex="-1">${j.name}</h1>${ring(e.p,'your chance')}<div class="verdict" aria-live="polite">${e.shown?`<h2>${e.ok?'You pulled it off':'It didn’t go to plan'}</h2><p class="news">${e.ok?j.win:j.lose}</p>${e.ok&&e.first?`<div class="find">${lootSvg(j.id)}<span><small>${haul(j)?'Now get it back to the hideout':'New in the hideout'}</small><b>${j.loot}</b></span></div><p>You also won ${esc(list(j.perk.map(perkName)))}. <a href="#gear">Open your locker</a></p>`:''}<p style="color:var(--soft)">${e.ok?`Your cut: ${money(e.pay)}.`:`You got ${money(e.pay)} for trying${e.back.some(Boolean)?`, and ${spell(e.back)} back`:''}.`}</p>`:'<h2>Here goes…</h2>'}</div>${e.shown?(haul(j)?`<button class="big plain" data-showmap="home">Open the map</button>`:'')+`<a class="${haul(j)?'line':'big plain link'}" href="#heists">Back to the map</a>`:''}</main>`}
  if(!h.open.includes(j))return V.heists();
  put_??=bestPut(j,h);const brief=card()+`<p class="cut">Pays ${money(again?Math.round(j.pay/4):j.pay)}${again?', and you already have the find':j.errand?'':`, a find for the hideout and ${esc(list(j.perk.map(perkName)))}`}.</p>`;
  if(!r.ok){const p=j.prep,t=ANY[p.k];return top+brief+`<section class="sec"><h3>First, some prep</h3><p>${prepSay(p)}</p><div class="bar"><b style="width:${r.at/r.of*100}%"></b></div><p style="color:var(--soft);margin-top:6px">${r.at} of ${r.of} done. It never runs out, so there’s no rush.</p>${p.duo?`<a class="big plain link" href="#together">${joined()&&others().length?'Open Together':'Set up Together'}</a><p class="fine">Side by side or as a duo both count.</p>`:p.k==='f'?`<button class="big plain" data-prep="${p.go}">Open ${WK.focus[p.go].name}</button>`:`<a class="big plain link" href="#${t}">Open ${NAME[t]}</a>`}</section></main>`}
  if(!here(j)){const t=trip(),n=t.cost(spotOf_(j));return top+brief+`<section class="sec"><h3>You have to get there first</h3><p>${SPOT[j.at]} is ${points_(n)} away. Cardio or Focus points get you there, and that covers the job’s Cardio. Or take a taxi.</p><button class="big plain" data-showmap="${j.id}">Show it on the map</button></section></main>`}
  const free=covered(j),p=odds(j,full(j,put_),h.heat),n=put_.reduce((a,b)=>a+b,0),all=j.want.reduce((a,b)=>a+b,0),up=j.want.map((w,i)=>[w-put_[i],i]).filter(([d,i])=>d>0&&!(free&&i===1)),step=80/all;
  const tips=[...up.map(([d,i])=>`${d} more ${NAME[TRACKS[i]]} point${d>1?'s':''} would add ${Math.round(d*step)}`),...(h.heat?[`A workout first would add 10, because people are still watching you`]:[])];
  return top+brief+ring(p,'chance')+`<div class="puts">${j.want.map((w,i)=>w&&free&&i===1?`<div class="cardio"><span>${glyph_('cardio')}Cardio<small>Covered by your trip, for one try</small></span><b style="grid-column:2/-1;text-align:end;white-space:nowrap">${w} of ${w}</b></div>`:w?`<div class="${TRACKS[i]}"><span>${glyph_(TRACKS[i])}${NAME[TRACKS[i]]}<small>You have ${h.pts[i]}</small></span><button data-put="${i}" data-by="-1" aria-label="One less ${NAME[TRACKS[i]]} point"${put_[i]?'':' disabled'}>−</button><b>${put_[i]} of ${w}</b><button data-put="${i}" data-by="1" aria-label="One more ${NAME[TRACKS[i]]} point"${put_[i]<Math.min(w,h.pts[i])?'':' disabled'}>+</button></div>`:'').join('')}</div>
${tips.length?`<ul class="tips">${tips.map(t=>`<li>${t}.</li>`).join('')}</ul>`:'<p class="fine">That’s as good as it gets. No plan is perfect.</p>'}
<button class="big plain" data-pull${n||free?'':' disabled'}>${n?`Do it for ${n} point${n>1?'s':''}`:free?'Do it':'Put in at least one point'}</button><p class="fine">If it goes wrong, you get half of these points back. Your levels and workouts are never touched.</p></main>`};
const spell=b=>{const l=b.map((n,i)=>n?`${n} ${NAME[TRACKS[i]]} point${n>1?'s':''}`:'').filter(Boolean);return list(l)};
/* The result is saved before it's shown, so closing the app can't change it. */
const hz_note=t=>{const h=hz(),i=TRACKS.indexOf(t),before=heist(Object.fromEntries(Object.entries(D.log).filter(([k])=>k!==W.id)),now(),+D.cfg.jb_from||dayStart(today(),-13)),n=h.earned[i]-before.earned[i];return n>0?` You earned a ${NAME[t]} point for a job, and for Monday’s heist.`:''};
function pull(){const j=JOB[jobId],h=hz();if(!j||rolling||!put_||!h.open.includes(j)||!h.ready(j).ok||!here(j))return;const free=covered(j),p_=put_.map((n,i)=>free&&i===1?0:clamp(n|0,0,Math.min(j.want[i],h.pts[i])));if(!free&&!p_.some(Boolean))return;
  const p=odds(j,full(j,p_),h.heat),roll=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*100,ok=roll<p,first=ok&&!j.errand&&!h.got.has(j.id),pay=ok?h.got.has(j.id)?Math.round(j.pay/4):j.pay:Math.round(j.pay/100)*5,back=ok?[0,0,0]:giveBack(p_);
  put('j'+now().toString(36),{k:'j',t:now(),m:j.id,put:p_,p,ok:ok?1:0,pay,back,...(haul(j)?{far:1}:{})});
  rolling={m:j.id,p,ok,first,pay,back,shown:false};put_=null;refresh();const o=app.querySelector('.odds');if(o){o.classList.add('spin');o.style.setProperty('--to',(720+roll*3.6)+'deg')}
  const calm=matchMedia?.('(prefers-reduced-motion:reduce)').matches;setTimeout(()=>{if(!rolling)return;rolling.shown=true;if(route!=='job')return;const v=app.querySelector('.odds');app.innerHTML=V.job();if(v)app.querySelector('.odds')?.replaceWith(v);buzz(ok?[40,40,90]:[120]);beep(ok?880:220,.25)},calm?200:2600)}

/* ---------- the heist ----------
   Once a week, everything the group's workouts earned from Monday to Sunday is added up, spent or not, and the whole crew does one heist with it.
   The next Monday is heist day. It has three parts, one for each kind of point, and each part can be done the safe way or the bold way.
   Everyone puts their points on the way they like, and has all day to do it. Whoever hasn't by then goes the safe way.
   The results are there the next morning. Every way that has points on it gets one roll: the safe one is worth 1 when it works, the bold one 2.
   It always wins something for out back that nobody has yet, and the more it's worth, the better that can be.
   Each phone shares its own choice. The first phone to look the next morning rolls for everyone, and the others take that result over.
   Kept in the log: h for a choice, q for a heist that's done. */
const CREW=[
 ["Put the money back","Somebody robbed the bank last night and left the bags at our place. We don’t want them. Break in, put the money back, and get out before the bank opens.",["The money’s back, and nobody saw you. The bank counted it four times.","The money’s back. You set off an alarm on the way out, but nobody saw your faces.","A guard caught you with the bags. He thought you were robbing the place, until you started putting money in."],[["Carry the bags in, one at a time","Carry them all in at once"],["Go out the back door","Run out the front door"],["Wait until the guard walks by","Talk your way past the guard"]]],
 ["Every shopping cart in town","A store across the bay will pay us for every shopping cart in town, if they’re all there by morning. Round them up and push them over the causeway tonight.",["Every cart was there by sunrise. The line was four miles long.","Most of the carts made it. A few of them are in the bay.","The carts got away from you on the bridge. People are still finding them on the beach."],[["Push forty at a time","Push them all in one go"],["Take the side streets","Run straight over the causeway"],["Keep the wheels quiet","Stop the traffic yourself"]]],
 ["The mayor’s surprise party","The mayor turns sixty today, and everybody at town hall wants to surprise him. Get the cake and the balloons into his office before he walks in.",["The mayor cried, and he had three slices of cake.","The mayor saw the balloons go past his window. He acted surprised anyway.","The mayor was in the elevator with you the whole time. You all had cake in there."],[["Carry the cake up the stairs","Carry the cake and the table"],["Get there an hour early","Race the mayor’s car there"],["Keep the secret","Keep the mayor talking"]]],
 ["Move the ice rink","The ice rink’s closing down, and the kids’ hockey team has nowhere to play. Move the ice to the warehouse across town. It’s eighty-eight degrees out, so don’t stop.",["The ice made it, and the kids were skating by six.","About half of the ice made it. The kids say it’s a very short rink.","You showed up with a truck full of water. The kids have a swim team now."],[["Cut it up and carry the pieces","Carry it in one piece"],["Load it on the truck and drive","Skate it all the way there"],["Keep the ice covered","Tell everybody it’s normal"]]],
 ["Free the food trucks","The city towed twelve food trucks this morning, and it’s almost lunchtime. Get into the tow lot and drive them all out before everybody gets hungry.",["All twelve trucks were back by noon. You eat free for a month.","You got most of them out. The taco truck’s still in there.","You got locked in with twelve food trucks. It could be worse."],[["Push the trucks out quietly","Lift the gate off"],["Drive out one at a time","Drive out all at once"],["Wait for the guard’s break","Act like you work there"]]],
 ["Hold up the drawbridge","The motor on the drawbridge broke, and there are boats waiting to get through. Somebody has to hold the bridge up by hand until they’ve all passed.",["Every boat got through. Your arms will feel normal again by Friday.","Most of the boats got through. One of them is a little shorter now.","The bridge came down early. The boats had to go the long way around."],[["Take turns holding it","Hold it the whole time"],["Run messages to the boats","Jump the gap"],["Count the boats","Tell the drivers it’s almost done"]]],
 ["The quiet yacht","A friend needs a forty-foot yacht moved across town tonight, and the neighbors can’t find out. It’s on wheels, and one of the wheels squeaks.",["You got the yacht across town, and nobody woke up.","You got the yacht there. A few people came out and waved.","The whole street woke up. You told them it was a parade, and they joined in."],[["Pull it with ropes","Push it from behind"],["Take the back roads","Take the highway"],["Oil the squeaky wheel","Say it’s a parade float"]]],
 ["Move the parade","Rosa next door loves the holiday parade, but she can’t leave the house this year. Get the parade off Main Street and past her window.",["The whole parade went past Rosa’s window. She waved at every float.","Half of the parade made the turn. Rosa says it was the better half.","Only the tuba player made the turn. Rosa loved it anyway."],[["Move the barriers","Push the floats around the corner"],["Run ahead and point the way","Outrun the marching band"],["Look like you’re in charge","Lead the parade yourself"]]]];
const SHELF=[0,2,4],LEFTOVER=10000,chance=(way,n)=>!n?0:way?Math.min(85,10+6*n):Math.min(95,35+9*n);
const week_=w=>typeof w==='string'&&/^\d{4}-\d\d-\d\d$/.test(w);
const gj_=v=>v&&week_(v.w)&&/^[x01]{6}$/.test(v.r)&&(v.i==='cash'||typeof v.i==='string'&&Object.hasOwn(YARD,v.i))?{w:v.w,i:v.i,n:nm(v.n,0,9999),t:nm(v.t,0,9e15),r:v.r}:null;
const gc_=v=>v&&week_(v.w)&&/^[x01]{3}$/.test(v.c)?{w:v.w,c:v.c}:null;
const lastWeek=()=>dayOf(dayStart(dayOf(weekStart(now())),-7)),jobKey=(w,x=gx())=>'q'+w+x,pickKey=(w,x=gx())=>'h'+w+x;
const newest_=(k,x)=>items(D.log,k).filter(e=>(e.g||'')===x&&e.t>now()-40*864e5).sort((a,b)=>a.w<b.w?1:-1)[0];
const lastJob=(x=gx())=>{const e=newest_('q',x);return e?{w:e.w,i:e.i,n:e.n||0,t:e.at||e.t,r:e.r||'xxxxxx'}:null},lastPick=(x=gx())=>{const e=newest_('h',x);return e?{w:e.w,c:e.c}:null};
const isMe=i=>i===(me||'me'),sum_=l=>l.reduce((a,b)=>a+b,0);
/* Everyone's points for a week: this phone's own workouts, and what the others shared of theirs. Most points first. */
const gather=w=>{const all=cast().map(i=>({i,pts:weekPts(isMe(i)?items(D.log,'w').filter(e=>e.done&&share(e)>=.5).map(e=>({k:e.track,t:e.t,duo:!!e.both||/^g/.test(e.id)})):duo[i].log.map(e=>({k:e.k,t:e.t,duo:!!e.b||/^g/.test(e.id)})),w)})).map(p=>({...p,n:sum_(p.pts)}));return{all:all.sort((a,b)=>b.n-a.n),n:sum_(all.map(p=>p.n))}};
/* Where a heist stands. pick: what someone chose. slow: people who still have to. day: it's heist day. Someone whose app is too old to choose goes the safe way. */
const crewJob=(w=lastWeek())=>{const g=gather(w);for(const p of g.all){const c=isMe(p.i)?D.log[pickKey(w)]?.c:duo[p.i].gc?.w===w?duo[p.i].gc.c:'';p.pick=/^[x01]{3}$/.test(c||'')?c:!isMe(p.i)&&duo[p.i].v<8?'000':'';p.slow=p.n>0&&!p.pick}
  return{w,...g,slow:g.all.filter(p=>p.slow),day:heistDay(),mine:g.all.find(p=>isMe(p.i)),job:CREW[Math.round(dayStart(w)/6048e5)%CREW.length],done:D.log[jobKey(w)],seen:D.cfg['cv'+gx()]===w}};
const thisWeek=()=>dayOf(weekStart(now())),heistDay=()=>today()===thisWeek(),daysTo=()=>Math.round((dayStart(thisWeek(),7)-dayStart(today()))/864e5);
/* The points on each way: [[safe, bold], ...] for Strength, Cardio and Focus. all: count people who haven't chosen as safe. */
const onWays=(c,my,all)=>[0,1,2].map(k=>{const x=[0,0];for(const p of c.all){const s=isMe(p.i)&&my?my:p.pick||(all?'000':'');if(s&&p.pts[k])x[s[k]==='1'?1:0]+=p.pts[k]}return x});
const worth=r=>sum_([...r].map((x,i)=>x==='1'?1+i%2:0));
/* The dice. Two phones that look at the same moment and know the same things get the same numbers. */
const roll_=t=>{let n=0;return()=>luck(t+'|'+n++)};
/* Something nobody has yet. When better things are within reach, they're the likelier ones. */
function prize_(v,own=crewYard(),cryp=roll_('prize')){const free=Object.keys(YARD).filter(i=>!own.includes(i)),near_=free.filter(i=>v>=SHELF[YARD[i][0]]),l=near_.length?near_:free;if(!l.length)return'cash';let x=cryp()*sum_(l.map(i=>2**YARD[i][0]));return l.find(i=>(x-=2**YARD[i][0])<0)||l[0]}
let caper=null,pick_=null;
const saveJob=(w,i,n,r,by,at)=>put(jobKey(w),{k:'q',t:now(),w,i,n,r,by,at,...(gx()?{g:gx()}:{}),...(i==='cash'?{c:LEFTOVER}:{})});
const myPick=c=>pick_?.w===c.w?pick_.c:c.mine.pick||'000';
function crewIn(){const c=crewJob();if(!c.day)return show(true);if(!c.mine.n)return;put(pickKey(c.w),{k:'h',t:now(),w:c.w,c:[...myPick(c)].map((x,k)=>c.mine.pts[k]?x:'x').join(''),...(gx()?{g:gx()}:{})});pick_=null;refresh();scrollTo(0,0);toast('You’re in.')}
/* From the morning after heist day: take over the result someone in the group already has, the earliest one if there are two, or work it out here. */
/* In the app, wait for the group itself: just after opening, a group that hasn't loaded yet looks like being on your own. */
const heard=()=>(loaded||sync==='off')&&(APP?duoOk:!joined()||duoOk);
function crewSync(){if(!heard()||heistDay())return;const w=lastWeek(),e=D.log[jobKey(w)],l=APP&&joined()?others().filter(i=>duo[i].gj?.w===w).sort((a,b)=>duo[a].gj.t-duo[b].gj.t||(duo[a].gj.r+duo[a].gj.i<duo[b].gj.r+duo[b].gj.i?-1:1)):[];
  if(l.length){const g=duo[l[0]].gj;if(!e||g.t<e.at||g.t===e.at&&g.r+g.i<e.r+e.i)saveJob(w,g.i,g.n,g.r,l[0],g.t);return}
  if(e)return;const c=crewJob();if(!c.n)return;const d=roll_(w+[...c.all].sort((a,b)=>a.i<b.i?-1:1).map(p=>p.i+p.pts+p.pick).join()+(joined()?'':items(D.log,'w')[0]?.t||'')),r=onWays(c,null,true).flatMap(x=>x.map((n,way)=>n?d()*100<chance(way,n)?'1':'0':'x')).join('');saveJob(w,prize_(worth(r),crewYard(),d),c.n,r,me||'me',now())}
/* The first look at the results: everybody runs, then it shows what happened. */
function reveal(c){caper={w:c.w,had:crewYard().filter(i=>i!==c.done.i),shown:false};Object.assign(den,{k:'lap',end:9e15,hit:0,tap:null});
  setTimeout(()=>{if(!caper)return;caper.shown=true;den.end=0;push('settings',{r:{['cv'+gx()]:c.w,['cj'+gx()]:c.w}});if(route==='result'){app.innerHTML=V.result();buzz([40,40,90]);beep(880,.25)}},calm()?200:3200)}
/* The next morning, or whenever the app is next open: the results are in. Said once. */
function crewNews(){if(W||rolling||caper||route!=='home'||!box.hidden||!heard()||heistDay())return;const c=crewJob();if(!c.done||c.seen||D.cfg['cj'+gx()]===c.w)return;push('settings',{r:{['cj'+gx()]:c.w}});
  popup(`<div class="prize">${TRACKS.map(glyph_).join('')}</div><h2>The heist results are in</h2><p>${c.job[0]}: see how it went and what ${c.all.length>1?'your crew':'you'} won.</p>`,'<button class="big plain" data-go="result">See the results</button><button class="line" data-shut>Later</button>','Heist')}
/* The front page, on heist day only. It can be closed for the day. */
const heistBanner=()=>{if(!heistDay()||D.cfg['hb'+gx()]===lastWeek()||paused(D.log))return'';const c=crewJob();return c.n?`<div class="banner gold"><a href="#crew"><b>It’s heist day</b><span>${!c.mine.n?'Your crew is on it.':c.mine.slow?`${c.job[0]}. Pick your part.`:'You’re in. Results tomorrow morning.'}</span></a><button data-hidebanner aria-label="Hide this">✕</button></div>`:''};
/* What the phone should say with the app closed, for the next heist day and the morning after it. */
const heistPlan=()=>paused(D.log)?[]:[lastWeek(),thisWeek()].flatMap(w=>{const c=crewJob(w);return c.n?heistNotes(dayOf(dayStart(w,7)),now(),am(),{name:c.job[0],mine:!!c.mine.slow,any:true,seen:c.seen||D.cfg['cj'+gx()]===w}):[]});
const mix=n=>n.map((x,k)=>x?`${x} ${NAME[TRACKS[k]]}`:'').filter(Boolean).join(', ');
const crewList=c=>`<ul class="crew">${c.all.map(p=>`<li><b>${isMe(p.i)?'You':esc(who(p.i))}</b><span>${!p.n?c.day?'No points this time':'No points yet':!c.day?mix(p.pts):p.slow?'Still choosing':'In'}</span><em>${p.n}</em></li>`).join('')}</ul>`;
/* One part of the heist: the two ways, with the chance each has with the points that are on it so far. */
const ways=(c,my)=>{const on=onWays(c,my);return TRACKS.map((t,k)=>{const n=c.mine.pts[k];if(!n)return'';return`<div class="ways ${t}"><p>${glyph_(t)}<b>${NAME[t]}</b><span>Your ${points_(n)}</span></p>${[0,1].map(w=>`<button data-way="${k}${w}" aria-pressed="${my[k]===String(w)}"><b>${c.job[3][k][w]}</b><small>${w?'Bold, counts double':'Safe'}</small><em>${chance(w,on[k][w]+(my[k]===String(w)?0:n))}%</em></button>`).join('')}</div>`}).join('')};
const howItWent=(c,r)=>`<ul class="went">${[...r].map((x,i)=>x==='x'?'':`<li class="${x==='1'?'yes':'no'}"><span aria-hidden="true">${x==='1'?'✓':'✗'}</span>${c.job[3][i>>1][i%2]}<small>${x==='1'?i%2?'It worked, and counts double':'It worked':'It didn’t work'}</small></li>`).join('')}</ul>`;
const heistCard=(c,from)=>`<div class="job bigcard gold"><span class="from">${from}</span><h1 tabindex="-1">${c.job[0]}</h1><span class="stamp">${c.n}<small>point${c.n===1?'':'s'}</small></span><span class="say">${c.job[1]}</span></div>`;
const inDays=n=>n===1?'tomorrow':`in ${n} days`,caseTop='<main class="page pad case"><a class="back" href="#heists">Jobs</a>';
/* Leading up to it: the points so far, who they're from, and the chances they'd give today. */
const soon=c=>TRACKS.map((t,k)=>{const n=sum_(c.all.map(p=>p.pts[k]));return`<div class="ways ${t}"><p>${glyph_(t)}<b>${NAME[t]}</b><span>${n?points_(n)+' so far':'Nothing yet'}</span></p>${n?`<div class="chances">${[0,1].map(w=>`<div><b>${c.job[3][k][w]}</b><small>${w?'Bold, counts double':'Safe'}</small><em>${chance(w,n)}%</em></div>`).join('')}</div>`:`<div class="chances"><div><b>One ${NAME[t]} workout opens this part.</b></div></div>`}</div>`}).join('');
/* The heist page. On heist day it's where everyone picks. The rest of the week it shows how the crew is doing. */
V.crew=()=>{if(!heistDay()){const c=crewJob(thisWeek()),l=crewJob(),many=c.all.length>1;return caseTop+heistCard(c,`Heist day is ${inDays(daysTo())}`)+(l.done?`<a class="${l.seen?'line dress':'big plain'}" href="#result">${l.seen?'See the last heist':'The results are in'}</a>`:'')
    +`<section class="sec"><h3>${many?'Your crew':'You'} so far</h3><p style="color:var(--soft)">Every workout until Sunday night adds a point.</p>${crewList(c)}</section>
<section class="sec"><h3>If it were today</h3><p style="color:var(--soft)">You pick safe or bold on Monday.</p>${soon(c)}</section></main>`}
  const c=crewJob();if(!c.n)return caseTop+`<h1 tabindex="-1">The heist</h1><p style="margin-top:10px">Nobody trained last week, so there’s no heist today. A workout today counts for the next one.</p></main>`;
  const open=c.mine.slow||pick_?.w===c.w,my=myPick(c),many=c.all.length>1;
  return caseTop+heistCard(c,'It’s heist day')+(!c.mine.n?'<section class="sec"><h3>Your crew is on it</h3><p style="color:var(--soft)">You have no points in this one, but you still get what they win. Results tomorrow morning.</p></section>'
    :open?`<section class="sec"><h3>Pick your part</h3><p style="color:var(--soft)">Safe works more often. Bold counts double. ${many?'It’s more likely to work if you all pick the same. ':''}You have until midnight.</p>${ways(c,my)}</section><button class="big plain" data-crewin>I’m in</button>`
    :`<section class="sec"><h3>You’re in</h3><p style="color:var(--soft)">Results tomorrow morning. You can change your part until midnight.</p></section><button class="line" data-crewedit>Change my part</button>`)
    +`<section class="sec"><h3>The crew</h3>${crewList(c)}<p class="fine">Points from last week’s workouts.${many?' Anyone who hasn’t picked by midnight goes the safe way.':''}</p></section></main>`};
/* The results, from the morning after. */
V.result=()=>{const c=crewJob(),e=c.done,j=c.job;if(heistDay()||!e)return caseTop+`<h1 tabindex="-1">The results</h1><p style="margin-top:10px">${heistDay()&&c.n?'They’ll be here tomorrow morning.':joined()&&!duoOk&&c.n?'Your phone can’t reach your group right now. They’ll be here once you’re online.':'There was no heist this week.'}</p><a class="line dress" href="#crew">See the heist</a></main>`;
  if(!c.seen&&!caper)reveal(c);const top=caseTop+`<h1 tabindex="-1">${j[0]}</h1>`;
  const how=!/0/.test(e.r)?0:/1/.test(e.r)?1:2;
  if(caper&&!caper.shown)return top+`${yard(caper.had)}<div class="verdict" aria-live="polite"><h2>Here goes…</h2><p style="color:var(--soft)">Give it a second.</p></div></main>`;
  return top+`${yard()}<div class="verdict" aria-live="polite"><h2>${how>1?'It didn’t go to plan':(c.all.length>1?'Your crew ':'You ')+(how?'mostly pulled it off':'pulled it off')}</h2><p class="news">${j[2][how]}</p>${e.i==='cash'?`<p>Out back is full, so everyone gets ${money(LEFTOVER)}.</p>`:`<div class="find">${yardSvg(e.i)}<span><small>${how>1?'You still got something for out back':'New out back'}</small><b>${YARD[e.i][1]}</b><small>${YARD[e.i][2]}</small></span></div>`}</div><section class="sec"><h3>How it went</h3>${howItWent(c,e.r||'xxxxxx')}</section><section class="sec"><h3>The crew</h3>${crewList(c)}</section><button class="big plain" data-out="1" data-to="hideout">See the hideout</button><a class="line dress" href="#crew">How the next one is going</a></main>`};
/* The same thing in one card, above the map. */
const crewRow=()=>{const c=crewJob(),day=c.day&&c.n,in_=!c.day&&c.done&&!c.seen,n=day||in_?c:crewJob(c.day?c.w:thisWeek());return c.day&&!c.n?'':`<button class="job crewcard gold" data-to="${in_?'result':'crew'}"><span class="from">${day?'It’s heist day':in_?'The heist results are in':`Heist day is ${inDays(daysTo())}`}</span><b class="title">${n.job[0]}</b><span class="stamp">${n.n}<small>point${n.n===1?'':'s'}</small></span><span class="say">${day?!c.mine.n?'Your crew is on it.':c.mine.slow?'Pick your part. You have all day.':'You’re in. Results tomorrow morning.':in_?'See how it went.':n.n?'See how your crew is doing.':'No points yet. Any workout adds one.'}</span></button>`};
/* ---------- together: one shared document per person, written only by that person ---------- */
let duo={},duoCol=null,duoOk=false,me=null,people=null,called={},saving=false,nextDoc=null,owner=false;
const others=()=>Object.keys(duo).filter(i=>i!==me),joined=()=>!!(me&&duo[me]);
const first_=i=>(called[i]||'').trim().split(/\s+/)[0].slice(0,24);
/* A first name is enough, unless two people share it. */
const who=(i,you='You')=>{if(i===me)return you;const f=first_(i);if(!f)return others().length>1?'Someone':'Your partner';return Object.keys(duo).some(o=>o!==i&&first_(o).toLowerCase()===f.toLowerCase())?called[i].trim().slice(0,24):f};
const GROUP=8;
/* Who is in the group, by name, with people who haven't trained for two weeks last. */
const crew=()=>others().sort((a,b)=>{const q=i=>duo[i].log.some(e=>e.t>now()-14*864e5)?0:1;return q(a)-q(b)||who(a).localeCompare(who(b))||(a<b?-1:1)});
const myName=()=>(D.name||'').trim().split(/\s+/)[0].slice(0,24)||'Good form';
const obj=(o,f)=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).slice(-60).map(([k,v])=>[k,f(v)]).filter(([,v])=>v!=null));
const nm=(x,a,b)=>clamp(Number.isFinite(+x)?+x:0,a,b),st=(x,n=40)=>typeof x==='string'?x.slice(0,n):'';
/* What another person's app saved is data: keep only the fields and types we expect. */
const cleanDoc=b=>({lv:Object.fromEntries(TRACKS.map(t=>[t,nm(b?.lv?.[t]||1,1,4)])),
  log:(Array.isArray(b?.log)?b.log:[]).slice(-80).filter(e=>e&&TRACKS.includes(e.k)).map(e=>({id:st(e.id),k:e.k,w:st(e.w),t:nm(e.t,0,9e15),n:nm(e.n,0,9999),...(e.b?{b:1}:{})})),
  cheers:obj(b?.cheers,v=>nm(v,0,9e15)),ans:obj(b?.ans,v=>v?1:0),seen:obj(b?.seen,v=>nm(v,0,9e15)),
  ch:obj(b?.ch,v=>v&&Object.hasOwn(DUELS,v.kind)?{kind:v.kind,from:nm(v.from,0,9e15),ends:nm(v.ends,0,9e15)}:null),
  fit:{h:own_(HATS,st(b?.fit?.h)),f:own_(FRAMES,st(b?.fit?.f))},...(APP?{v:nm(b?.v,0,99),hq:(Array.isArray(b?.hq)?b.hq:[]).filter(x=>typeof x==='string'&&Object.hasOwn(JOB,x)).slice(0,JOBS.length),nk:typeof b?.nk==='string'&&Object.hasOwn(PERK.nick[1],b.nk)?b.nk:'',...av_(b?.av+(/^\d{1,2}\.\d{1,2}$/.test(b?.ax)?'.'+b.ax:'')),dc:(Array.isArray(b?.dc)?b.dc:[]).filter(x=>typeof x==='string'&&Object.hasOwn(DECOR,x)).slice(0,20),yd:(Array.isArray(b?.yd)?b.yd:[]).filter(x=>typeof x==='string'&&Object.hasOwn(YARD,x)).slice(0,20),gj:gj_(b?.gj),gc:gc_(b?.gc),tk:typeof b?.tk==='string'&&Object.hasOwn(TALK,b.tk)?b.tk:'',su:typeof b?.su==='string'&&Object.hasOwn(PERK.suit[1],b.su)?b.su:'',nh:b?.nh?1:0,pic:jpeg(b?.pic,4e4),sp:b?.sp?spotOf(b.sp):null}:{}),
  tg:obj(b?.tg,v=>v&&TRACKS.includes(v.k)?{k:v.k,w:st(v.w),t:nm(v.t,0,9e15),n:nm(v.n,0,9999),...(Array.isArray(v.to)?{to:v.to.slice(0,12).map(x=>st(x)).filter(Boolean)}:{})}:null)});
const mine=(x=gx())=>({fit:worn(),...(APP?{v:8,hq:homeLoot(hz()),nk:gear('nick'),...av_(D.cfg.av),dc:decor(),yd:myYard(),gj:lastJob(x),gc:lastPick(x),tk:talk()==='self'?'':talk(),su:gear('suit'),nh:D.cfg.fig_h==='0'?1:0,pic:shownPic(x),sp:shownPic(x)&&worn().h?spot():null}:{}),lv:Object.fromEntries(TRACKS.map(t=>[t,replay(t,D.log,now()).level])),log:items(D.log,'w').filter(e=>e.done&&e.t>now()-40*864e5).sort((a,b)=>a.t-b.t).slice(-80).map(e=>({id:e.id,k:e.track,w:e.sc?'Self care':e.what||'',t:e.t,n:e.n||0,...(APP&&e.both?{b:1}:{})}))});
function writeDuo(change){
  const b=duo[me]?copy(duo[me]):cleanDoc({}),old=now()-40*864e5;change?.(b);Object.assign(b,mine());
  for(const k of['cheers','seen'])for(const i in b[k])if(b[k][i]<old)delete b[k][i];
  for(const i in b.ch)if(b.ch[i].ends<old)delete b.ch[i];for(const i in b.tg)if(b.tg[i].t<old)delete b.tg[i];
  duo[me]=b;nextDoc=copy(b);saveDuo();
}
async function saveDuo(){
  if(saving)return;saving=true;
  try{while(nextDoc){const d=nextDoc;await duoCol.doc(me).set(d);if(nextDoc===d)nextDoc=null}}
  catch(e){if(e?.code==='invalid_argument'){nextDoc=null;delete duo[me];toast(APP?'This couldn’t be shared. Check the database’s rules, then pair again.':'This couldn’t be shared. Whoever owns the app needs to make you an Editor.')}else setTimeout(saveDuo,8000)}
  saving=false;refresh();
}
/* Share only when something that others can see has changed. */
function syncDuo(){if(!duoOk||!loaded||!joined()||saving)return;const m=mine(),d=duo[me];if(JSON.stringify([m.lv,m.log,m.fit,m.pic,m.sp,m.v,m.hq,m.nk,m.av,m.ax,m.dc,m.yd,m.gj,m.gc,m.tk,m.su,m.nh])!==JSON.stringify([d.lv,d.log,d.fit,d.pic,d.sp,d.v,d.hq,d.nk,d.av,d.ax,d.dc,d.yd,d.gj,d.gc,d.tk,d.su,d.nh]))writeDuo()}
function watchDuo(db){
  duoCol=db.collection('duo');
  duoCol.onSnapshot(q=>{const n={};for(const d of q.docs)n[d.id]=cleanDoc(d.data());if(nextDoc)n[me]=duo[me];duo=n;
    if(!q.metadata.fromCache){duoOk=true;syncDuo();if(APP?.beta?.on())setTimeout(spread,300)}
    refresh();loadNames()},()=>{duoOk=false;refresh()});
}
async function loadNames(){if(!people||!me)return;const ids=[...new Set([me,...Object.keys(duo)])];try{const ps=await people.profiles(ids);let c=false;for(const i of ids){const n=ps[i]?.name||'';if(n!==(called[i]||'')){called[i]=n;c=true}}if(called[me]&&called[me]!==D.name){D.name=called[me];keep();c=true}if(c)refresh()}catch{}}
const duels=()=>{const out=[];for(const by in duo)for(const id in duo[by].ch){const c=duo[by].ch[id],key=by+'.'+id,ps=[by,...Object.keys(duo).filter(i=>i!==by&&duo[i].ans[id]===1)];
  out.push({id,key,by,...c,ps,no:Object.keys(duo).every(i=>i===by||duo[i].ans[id]===0),mine:ps.includes(me),asked:by!==me&&duo[me]?.ans[id]===undefined&&c.ends>now(),score:Object.fromEntries(ps.map(i=>[i,duel(c.kind,c.from,c.ends,duo[i].log)]))})}
  return out.sort((a,b)=>b.from-a.from)};
const won=c=>c.ps.filter(i=>c.score[i].when!==null).sort((a,b)=>c.score[a].when-c.score[b].when)[0];
const joint=()=>others().flatMap(i=>Object.entries(duo[i].tg).filter(([id,x])=>(!x.to||x.to.includes(me))&&!duo[me].seen[id]&&x.t>now()-3*864e5&&!D.log['g'+id]).map(([id,x])=>({id,i,...x})));
const notices=()=>!joined()?'':invites().map(p=>`<div class="note"><p><b>${esc(who(p.i))} wants to train with you.</b> ${NAME[p.t]}: ${esc(p.name)}, ${p.st==='go'?'already started':'now'}.</p><button data-join="${esc(p.i)}">Join</button><button data-nojoin="${esc(p.i)}">Not now</button></div>`).join('')+(newcomers().length?`<div class="note"><p><b>${esc(list(newcomers().map(i=>who(i))))} joined your group.</b> They can see what you share on Together.</p><button data-g="met">OK</button></div>`:'')+joint().map(x=>`<div class="note"><p><b>${esc(who(x.i))} says you trained together.</b> ${NAME[x.k]}${x.w?': '+esc(x.w):''}, ${dayOf(x.t)===today()?'today':new Date(x.t).toLocaleDateString('en-US',{weekday:'long'})}.</p><button data-g="count" data-id="${esc(x.id)}" data-by="${esc(x.i)}">Count it for me</button><button data-g="nocount" data-id="${esc(x.id)}">Not me</button></div>`).join('')
  +duels().filter(c=>c.asked).map(c=>`<div class="note"><p><b>${esc(who(c.by))} sent ${others().length>1?'everyone':'you'} a challenge.</b> ${DUELS[c.kind][0]}, by ${dayName(c.ends-1,1)}.</p><button data-g="yes" data-id="${esc(c.id)}">I’m in</button><button data-g="no" data-id="${esc(c.id)}">Not this time</button></div>`).join('');
const week=()=>{const from=weekStart(now()),ids=Object.keys(duo),n=Object.fromEntries(ids.map(i=>[i,duo[i].log.filter(e=>e.t>=from).length]));return{n,all:ids.reduce((a,i)=>a+n[i],0),goal:weekGoal(ids.map(i=>duo[i].log),now())}};
/* When someone new joins, everyone already there is told, because the newcomer can see what they share. */
const metList=()=>String(D.cfg['met'+gx()]||'').split(',').filter(Boolean);
const newcomers=()=>joined()&&D.cfg['met'+gx()]?others().filter(i=>!metList().includes(i)):[];
function meet(){if(!joined()||!duoOk||!loaded)return;const m=metList(),o=others();if(!D.cfg['met'+gx()])push('settings',{r:{['met'+gx()]:[me,...o].join()}})}
const bar=(at,of)=>`<div class="bar"><b style="width:${clamp(at/of*100,0,100)}%"></b></div>`;
/* Android app only: the phones share through a database that the group owns. */
const pairing=`<p style="color:var(--soft)">Your workouts, reps, levels, name, character, outfit, nickname, job finds, hideout things, chat pack and heist picks are shared. Your body weight and dumbbell weights stay on this phone. So does your picture, unless you choose to show it.</p>
<section class="sec"><h3>I have a group code</h3><p style="color:var(--soft)">Everyone in the group sees what everyone shares, including people who join later. Up to 8 people can join.</p><label for="pcode">Paste the code you were sent<input id="pcode" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="GF1."></label><button class="big plain" data-g="joincode">Join the group</button></section>
<section class="sec"><h3>I’m setting it up</h3><p style="color:var(--soft)">You need a free Firebase Realtime Database. Give it these rules, then paste its address here.</p><button class="line" style="margin-top:12px" data-g="rules">Copy the rules</button><label for="paddr">Database address<input id="paddr" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://"></label><button class="big plain" data-g="setup">Connect it</button></section></main>`;
const sendCode=()=>others().length>=GROUP-1?'<section class="sec"><h3>Add someone</h3><p style="color:var(--soft)">Your group is full. It holds 8 people.</p></section>':`<section class="sec"><h3>Add someone</h3><p style="color:var(--soft)">Anyone with the code can see what everyone in the group shares, so ${others().length?'check with the others first':'send it only to people you trust'}.</p><button class="${others().length?'line" style="margin-top:12px':'big plain'}" data-g="sendcode">Send the group code</button></section>`;
const PAIRERR={address:'That isn’t a Firebase database address. It ends in firebaseio.com or firebasedatabase.app.',code:'That code isn’t complete. Copy the whole message and paste it again.',invalid_argument:'The database said no. Check that the rules are published.',full:'This group is full. It holds 8 people.',old:'That code has been replaced. Ask someone in the group for the new one.',out:'You’ve been removed from this group. Someone in it has to let you back in.'};
async function pairUp(go,b){b.disabled=true;document.activeElement?.blur();
  try{await go();duoOk=true;if(!joined())writeDuo();loadNames();show();toast(others().length?'You’re in.':'Connected. Now send the group code.')}
  catch(e){b.disabled=false;toast(PAIRERR[e?.code]||PAIRERR[e?.message]||'The database didn’t answer. Check that you’re online and try again.')}}
/* Anyone in the group can take someone out. APP.remove does the work: see shim.js. */
let outOpen=false;app.addEventListener('toggle',ev=>{if(ev.target.id==='outs')outOpen=ev.target.open},true);
const outList=o=>{const g=APP?APP.out():[];return APP&&(o.length||g.length)?`<details id="outs"${outOpen?' open':''}><summary>Remove someone</summary><ul class="list">${o.map(i=>`<li><h3>${esc(who(i))}</h3><button data-g="out" data-id="${esc(i)}" aria-label="Remove ${esc(who(i))}">Remove</button></li>`).join('')}${g.map(x=>`<li><h3>${esc(x.n||'Someone')}</h3><small>Removed</small><button data-g="back" data-id="${esc(x.i)}">Let back in</button></li>`).join('')}</ul></details>`:''};
const askOut=i=>{const n=esc(who(i));popup(`<h2>Remove ${n}?</h2><p>${n} won’t be in your group anymore, and won’t see what you share. Their points won’t count in the next heist.</p>`,`<button class="big plain" data-out="${esc(i)}">Remove ${n}</button><button class="line" data-shut>Cancel</button>`,'Remove someone')};
const unmeet=l=>{const k='met'+gx(),m=metList();if(m.some(i=>l.includes(i)))push('settings',{r:{[k]:m.filter(i=>!l.includes(i)).join()}})};
async function takeOut(i,b){if(!settled())return;const n=who(i);b.disabled=true;b.textContent='Removing…';
  try{const done=await APP.remove(i);shut();unmeet([i]);loadNames();refresh();toast(`${n} is out of the group.${done&&others().length?' It has a new code now.':''}`)}
  catch(e){shut();refresh();toast(e?.code==='moved'?'Someone else just changed the group. Have a look and try again.':'That didn’t go through. Check that you’re online and try again.')}}
/* The group moved to a new code, or this phone is out of it. */
if(APP)APP.moved=f=>{watched_=null;if(f.k!=='quiet'){lastLine=null;unsent=false}
  if(f.k==='go'||f.k==='self')unmeet(f.o);if(f.k==='go'&&f.n.length)toast(`${list(f.n.map(x=>x.trim().split(/\s+/)[0]))} ${f.n.length>1?'are':'is'} out of your group.`);
  if(f.k==='out'||f.k==='ask'){nextDoc=null;push('settings',{r:{pic_s:'',met:''}});toast(f.k==='out'?'You’re no longer in the group. Your levels are kept.':'Your group has a new code.')}
  sendWatch();loadNames();refresh()};
const togetherPage=()=>{
  const head='<main class="page tabbed pad"><h1 tabindex="-1" style="margin-bottom:14px">Together</h1>'+(APP?.paired()&&joined()?groupBar():'');
  if(APP&&!APP.paired())return head+(APP.why()?`<div class="note"><p><b>${APP.why()==='out'?'You’re no longer in your group.':'Your group has a new code.'}</b> ${APP.why()==='out'?'Your workouts and levels are still here.':'Ask someone in it to send you the new one.'}</p></div>`:'')+pairing;
  const how=APP?sendCode():'<section class="sec"><h3>Add someone</h3><ol class="how"><li>Open <b>Share</b> on this app’s page.</li><li>Add their email and choose <b>Editor</b>.</li><li>They open the app, signed in to Claude, and tap <b>Start sharing</b>.</li></ol><p>An Editor can also change the app itself, so add only people you trust.</p><claude-share></claude-share></section>';
  if(!duoCol)return head+(sync==='wait'?'<p class="empty">Connecting…</p></main>':'<p class="empty">This phone couldn’t reach your saved levels, so sharing is off for now. Check that you’re signed in to Claude and online, then open the app again.</p></main>');
  if(!joined())return head+`<p style="color:var(--soft)">See each other’s workouts and levels, send challenges, and count a workout you did together for each of you.</p><section class="sec"><h3>What you share</h3><p>Your workouts, reps, levels and the hat and frame you wear. Your picture, body weight, dumbbell weights aren’t shared.</p></section><button class="big plain" data-g="join"${duoOk?'':' disabled'}>${duoOk?'Start sharing':'Connecting…'}</button>${owner?how:''}</main>`;
  meet();const o=crew(),w=week(),ds=duels(),live=ds.filter(c=>c.ends>now()&&!c.asked&&c.mine),past=ds.filter(c=>c.ends<=now()&&c.mine&&c.ps.length>1).slice(0,5),ids=[me,...o];
  const feed=ids.flatMap(i=>duo[i].log.map(e=>({...e,i}))).sort((a,b)=>b.t-a.t).slice(0,12);
  return head+notices()+(o.length?`<section style="margin-bottom:16px"><p class="count">${w.all} of ${w.goal} workouts</p><p style="color:var(--soft)">Your goal together this week</p>${bar(w.all,w.goal)}</section>`:'')+
  `<section class="week ppl">${letters()}${ids.map(i=>{const w=i===me?worn():duo[i].fit,p=i===me?shownPic():APP?duo[i].pic:'',sp=i===me?spot():duo[i].sp,al=[p&&'Picture',wearing(w)&&'wearing '+wearing(w)].filter(Boolean).join(', ');return`<div class="mate"><div class="me small"${al?` role="img" aria-label="${al[0].toUpperCase()+al.slice(1)}"`:''}>${p?`<img src="${p}" alt="" width="46" height="46">`:letter(who(i,myName()))}${p&&sp?outfit(w,sp):outfit(w)}</div>${person(who(i),i===me?myLog():duo[i].log,APP?PERK.nick[1][i===me?gear('nick'):duo[i].nk]:'')}</div><div class="lv">${TRACKS.map(t=>`<span class="${t}">${NAME[t]} <b>${duo[i].lv[t]}</b></span>`).join('')}</div>`}).join('')}</section>${APP&&!shownPic()?pic()?'<button class="line" style="margin-bottom:6px" data-showpic="1">Show my picture here</button>':'<a class="line dress" style="margin-bottom:6px" href="#picture">Add my picture</a>':''}`+
  (o.length?`<section class="sec"><h3>Challenges</h3>${live.length?live.map(c=>{const x=won(c);return`<div class="duel"><p><b>${DUELS[c.kind][0]}</b><br>${x?(x===me?'You got there first':esc(who(x))+' got there first'):c.ps.length<2?(c.no?'Turned down this time':'Waiting for an answer'):'Ends '+dayName(c.ends-1,1)}</p>${c.ps.map(i=>`<div class="score"><span>${esc(who(i))}</span><span>${c.score[i].at} of ${c.score[i].of}</span></div>${bar(c.score[i].at,c.score[i].of)}`).join('')}${c.by===me&&!x?`<button data-g="drop" data-id="${esc(c.id)}">Take it back</button>`:''}</div>`}).join(''):''}
  <div class="chips">${Object.entries(DUELS).filter(([k])=>!live.some(c=>c.kind===k)).map(([k,[l]])=>`<button data-g="send" data-kind="${k}">${l}</button>`).join('')}</div>${past.length?`<ul class="list" style="margin-top:14px">${past.map(c=>{const x=won(c);return`<li><h3>${DUELS[c.kind][0]}</h3><span class="n">${x?(x===me?'You won':esc(who(x))+' won'):'Nobody won'}</span></li>`}).join('')}</ul>`:''}</section>${APP?how:''}`:how.replace('<claude-share></claude-share>',owner?'<claude-share></claude-share>':''))+
  (feed.length?`<section class="sec"><h3>Latest</h3><ul class="list">${feed.map(e=>{const c=ids.filter(i=>i!==e.i&&duo[i].cheers[e.id]);return`<li><h3>${esc(who(e.i))}: ${esc(e.w||NAME[e.k])}</h3><small>${NAME[e.k]}, ${new Date(e.t).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'})}${c.length?'. Cheered by '+esc(list(c.map(i=>who(i,'you')))):''}</small>${e.i!==me&&!duo[me].cheers[e.id]?`<button data-g="cheer" data-id="${esc(e.id)}">Cheer</button>`:''}</li>`}).join('')}</ul></section>`:'')+
  outList(o)+`<div class="sec">${gx()?`<button class="line" data-beta="leave" data-id="${gx().slice(1)}">Leave this group</button>`:'<button class="line" data-g="leave">Stop sharing</button>'}</div></main>`};
V.together=()=>togetherPage()+tabs('together');
/* ---------- beta: several groups (Android app only) ----------
   Off until someone turns it on. The first group stays where it always was and the app opens there. Every other group has
   its own code and its own copy of this person's entry, and only workouts, levels and outfits are copied between them. */
const groupBar=()=>{const h=location.hash==='#beta',b=APP.beta;return`<nav class="seg" aria-label="Together"><a href="#together"${h?'':' aria-current="page"'}>Group</a><a href="#beta"${h?' aria-current="page"':''}>Beta</a></nav>`+(!h&&b.on()&&b.list().length>1?`<div class="chips" style="margin:0 0 16px" role="group" aria-label="Which group">${b.list().map(g=>`<button data-beta="go" data-id="${g.id}" aria-pressed="${g.id===b.cur()}">${esc(g.name)}</button>`).join('')}</div>`:'')};
V.beta=()=>{if(!APP?.beta||!APP.paired()||!joined())return V.together();const b=APP.beta,l=b.list();
  return`<main class="page tabbed pad"><h1 tabindex="-1" style="margin-bottom:14px">Together</h1>${groupBar()}<h3>More than one group</h3><p style="color:var(--soft);margin-top:6px">This is an experiment, so it may have faults. Every group you’re in sees your workouts, and the groups can’t see each other.</p>`+(!b.on()?`<button class="big plain" data-beta="on">Turn it on</button><p class="fine">Your first group stays as it is.</p>`:
  `<ul class="list" style="margin-top:14px">${l.map(g=>`<li><h3>${esc(g.name)}</h3><small>${g.n===1?'Only you':g.n+' people'}</small><button data-beta="go" data-id="${g.id}">${g.id===b.cur()?'Open':'Switch to it'}</button></li>`).join('')}</ul>
<section class="sec"><h3>Start another group</h3><label for="gname">A name only you see<input id="gname" maxlength="24" autocomplete="off" placeholder="Friends"></label><button class="big plain" data-beta="start">Start it</button><p class="fine">It uses the same database as your first group, with a new code. Open the group to send its code.</p></section>
<section class="sec"><h3>Join another group</h3><p style="color:var(--soft)">Everyone in it sees your workouts, levels, name, character, outfit, nickname, job finds, hideout things, chat pack and heist picks, including people who join later. Your picture stays off there until you show it.</p><label for="gcode">Paste the code you were sent<input id="gcode" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="GF1."></label><label for="gjname">A name only you see<input id="gjname" maxlength="24" autocomplete="off" placeholder="Family"></label><button class="big plain" data-beta="join">Join it</button></section>
<p class="fine">The app always opens on your first group. Invites to train as a duo reach you only in the group you have open.</p>
<div class="sec"><button class="line" data-beta="off">${l.length>1?'Turn it off and leave the other groups':'Turn it off'}</button></div>`)+`</main>${tabs('together')}`};
const BETAERR={same:'You’re already in that group.',many:'You can be in 6 groups at most.',code:PAIRERR.code,full:PAIRERR.full,old:PAIRERR.old,out:PAIRERR.out,invalid_argument:PAIRERR.invalid_argument};
/* A change that hasn't been saved yet belongs to the group on screen, so it has to finish before another is shown. */
const settled=()=>{if(!saving&&!nextDoc)return true;toast('Still saving your last change. Try again in a moment.');return false};
function toGroup(i){if(i!==APP.beta.cur()){lastLine=null;unsent=false;APP.beta.go(i);duoOk=true;loadNames()}location.hash==='#together'?refresh():location.hash='together'}
async function beta(d,b){
  try{
    if(d.beta==='on'){APP.beta.turn(true);return refresh()}
    if(!settled())return;b.disabled=true;
    if(d.beta==='go')return toGroup(d.id);
    if(d.beta==='start'||d.beta==='join'){document.activeElement?.blur();d.beta==='start'?await APP.beta.start($('#gname').value):await APP.beta.join($('#gcode').value,$('#gjname').value);lastLine=null;unsent=false;duoOk=true;writeDuo();loadNames();location.hash='together';return toast(d.beta==='start'?'Your new group is ready. Now send its code.':'You’re in.')}
    if(d.beta==='leave'){await APP.beta.drop(d.id);loadNames();refresh();spread();return toast('You left that group.')}
    if(d.beta==='off'){for(const g of APP.beta.list())if(g.id)await APP.beta.drop(g.id);APP.beta.turn(false);loadNames();refresh();toast('It’s off. Your first group is as it was.')}
  }catch(e){b.disabled=false;toast(BETAERR[e?.code]||'That didn’t go through. Check that you’re online and try again.')}
}
let spreading=false;
async function spread(){
  if(spreading||!APP?.beta?.on()||!loaded)return;spreading=true;
  const cut=o=>JSON.stringify([o.lv,o.log,o.fit,o.v,o.pic,o.sp,o.hq,o.nk,o.av,o.ax,o.dc,o.yd,o.gj,o.gc,o.tk]);
  for(const g of APP.beta.list())try{if(g.id===APP.beta.cur())continue;const o=APP.beta.own(g.id);if(!o)continue;const c=cleanDoc(o),m=mine(g.id?'_'+g.id:'');if(cut(c)!==cut(m))await APP.beta.put(g.id,{...c,...m})}catch{}
  spreading=false}
if(APP?.beta)setInterval(()=>{if(!document.hidden)spread()},30000);
function together(d,b){
  if(d.g==='joincode')return pairUp(()=>APP.join($('#pcode').value),b);
  if(d.g==='setup')return pairUp(()=>APP.create($('#paddr').value),b);
  if(d.g==='rules'){APP.copy(APP.rules);return toast('Rules copied. Paste them on the database’s Rules tab.')}
  if(d.g==='sendcode')return APP.share('Join my Good form group. In the app, open Together and paste this code: '+APP.code());
  if(d.g==='out')return askOut(d.id);
  if(d.g==='back'){const x=APP.out().find(x=>x.i===d.id);b.disabled=true;return APP.letIn(d.id).then(()=>{refresh();toast(`${x?.n||'They'} can join again with the group code.`)}).catch(()=>{b.disabled=false;toast('That didn’t go through. Check that you’re online and try again.')})}
  const id=d.id,yes=(v,msg)=>{writeDuo(b=>{b.ans[id]=v});refresh();toast(msg)};
  if(d.g==='join'){if(!duoOk)return;writeDuo();refresh();toast(others().length?'You’re in.':'Sharing is on. Now add someone.')}
  else if(d.g==='leave'&&APP&&APP.beta.list().length>1)toast('Leave your other groups first, on the Beta tab.');
  else if(d.g==='leave'&&APP){nextDoc=null;delete duo[me];push('settings',{r:{pic_s:'',met:''}});duoCol.doc(me).delete().catch(()=>{}).then(()=>{APP.leave();duoOk=true;refresh()});toast('Sharing is off. Your levels are kept.')}
  else if(d.g==='leave'){const old=copy(duo[me]);nextDoc=null;delete duo[me];duoCol.doc(me).delete().catch(()=>toast('That didn’t go through. Try again in a moment.'));refresh();toast('Sharing is off. Your levels are kept.','Undo',()=>{duo[me]=old;writeDuo();refresh()})}
  else if(d.g==='send'){writeDuo(b=>{b.ch['c'+now().toString(36)]={kind:d.kind,from:now(),ends:dayStart(today(),7)}});for(const i of others())APP?.knock?.(i,'ch',DUELS[d.kind][0]);refresh();toast('Challenge sent.')}
  else if(d.g==='met'){push('settings',{r:{['met'+gx()]:[me,...others()].join()}});refresh()}
  else if(d.g==='drop'){writeDuo(b=>{delete b.ch[id]});refresh()}
  else if(d.g==='yes')yes(1,'You’re in. Good luck.');else if(d.g==='no')yes(0,'No problem.');
  else if(d.g==='cheer'){writeDuo(b=>{b.cheers[id]=now()});refresh();toast('Cheer sent.')}
  else if(d.g==='nocount'){writeDuo(b=>{b.seen[id]=now()});refresh()}
  else if(d.g==='count'){const x=duo[d.by]?.tg[id];if(!x)return;put('g'+id.replace(/\W/g,''),{k:'w',track:x.k,t:x.t,at:x.t,sets:[1],need:1,n:x.n,done:true,what:x.w||NAME[x.k]});writeDuo(b=>{b.seen[id]=now()});refresh();toast('Counted for you too.')}
}

/* ---------- a duo: two people do the same workout at the same time, wherever they are (Android app only) ----------
   Each phone runs its own workout and writes one line about where it is. Nothing waits for the other phone, so a lost
   connection, an early finish or a no never stops anyone. An invite reaches only an open app: there are no push messages. */
const LIVE={st:['ask','in','no','off','go','done','stop'],ph:['ready','go','hold','rest','done'],k:['reps','secs','breath']},one=(a,x)=>a.includes(x)?x:a[0];
let inv=null,lastLine=null,unsent=false,sending=false,lastSent=0;const metSids=new Set,shownSids=new Set;
const cleanLive=d=>{if(!d||!TRACKS.includes(d.t)||!LIVE.st.includes(d.st)||!st(d.s))return null;const mv=(Array.isArray(d.mv)?d.mv:[]).slice(0,3).map(x=>st(x)),all=Object.values(LIB[d.t]).flat();
  if(mv.length!==PARTS[d.t]||!mv.every(x=>all.some(m=>m.name===x)))return null;
  return{s:st(d.s),to:st(d.to),t:d.t,wk:st(d.wk),name:st(d.name)||NAME[d.t],mv,st:d.st,ph:one(LIVE.ph,d.ph),i:nm(d.i,0,12),n:nm(d.n,1,12),m:st(d.m),c:nm(d.c,0,9999),g:nm(d.g,0,9999),pc:nm(d.pc,.3,20),k:one(LIVE.k,d.k),at:nm(d.at,0,9e15)}};
const liveOf=i=>{const x=APP?.live.get()[i];if(!x||!duo[i])return null;const d=cleanLive(x.d);return d&&{...d,got:x.old?Math.min(x.got,d.at):x.got}};
function sayDuo(o){lastLine={...o,at:now()};unsent=true;sayNow()}
async function sayNow(){if(sending||!unsent||!lastLine)return;const w=900-(now()-lastSent);if(w>0){sending=true;setTimeout(()=>{sending=false;sayNow()},w);return}
  sending=true;unsent=false;lastSent=now();try{await APP.live.set(lastLine)}catch{setTimeout(()=>{if(lastLine){unsent=true;sayNow()}},5000)}sending=false;if(unsent)sayNow()}
const tellMe=o=>({s:o.s,to:o.to,t:o.t,wk:o.wk,name:o.name,mv:o.mv});
/* Invites that are still good: shownSids in the last half hour, or already training and heard from just now. */
const invites=()=>!APP||!joined()?[]:others().map(i=>({...liveOf(i),i})).filter(p=>p.s&&p.to===me&&!metSids.has(p.s)&&liveOf(me)?.s!==p.s&&(p.st==='ask'&&now()-p.at<18e5||p.st==='go'&&now()-p.got<4e4));
const canDuo=i=>duo[i]?.v>=7;
function ask(i){const t=inv?.t;if(!t||!duo[i]||!canDuo(i))return;const r=routine(t),s='s'+now().toString(36)+Math.random().toString(36).slice(2,6);
  inv={t,to:i,s,host:true,wk:picked(t),name:r.name,mv:r.moves.map(m=>m.name)};metSids.add(s);sayDuo({...tellMe(inv),st:'ask'});APP.knock?.(i,'duo',r.name);awake();refresh()}
function joinDuo(i){const p=invites().find(p=>p.i===i);if(!p)return toast('That invite is over.');metSids.add(p.s);shut();
  inv={t:p.t,to:i,s:p.s,host:false,wk:p.wk,name:p.name,mv:p.mv};if(p.st==='go')return startLive();sayDuo({...tellMe(inv),st:'in'});awake();location.hash==='#with'?refresh():location.hash='with'}
function decline(i){const p=invites().find(p=>p.i===i);shut();if(p){metSids.add(p.s);sayDuo({...tellMe(p),to:i,st:'no'})}refresh()}
function startLive(){const v=inv;inv=null;const saved=Object.hasOwn(WK[v.t],v.wk)?routine(v.t,v.wk).moves:[],all=Object.values(LIB[v.t]).flat();
  start(v.t,{...v,r:{rounds:1,rest:WK[v.t][v.wk]?.rest??base(v.t).rest,name:v.name,gear:'',moves:v.mv.map(x=>copy(saved.find(m=>m.name===x)||all.find(m=>m.name===x)))}})}
function endInvite(){if(!inv)return;const v=inv;inv=null;if(!v.host)sayDuo({...tellMe(v),st:'stop',i:0,n:PARTS[v.t]});else if(v.to&&!v.no)sayDuo({...tellMe(v),st:'off'});try{lock?.release()}catch{}lock=null}
/* Something arrived from another phone, or time has passed. */
function liveStep(){
  if(W){if(W.live)drawMate();return}
  if(inv?.to){const p=liveOf(inv.to);
    if(inv.host){if(p?.s===inv.s){if(p.st==='in')return startLive();if(p.st==='no'&&!inv.no){inv.no=true;refresh()}}
      else if(p?.st==='ask'&&p.to===me&&now()-p.at<6e5&&me>inv.to){const i=inv.to;inv=null;return joinDuo(i)}}
    else if(p?.s===inv.s&&(p.st==='go'||p.st==='done'))return startLive();
    else if(!p||p.s!==inv.s||p.st==='off'||p.st==='stop'){toast(who(inv.to)+' called it off.');inv=null;location.hash='home'}
    return}
  const l=invites(),p=l.find(p=>!shownSids.has(p.s));if(p&&(box.hidden||asking)&&route!=='with'){asking=false;shownSids.add(p.s);buzz([60,60,60]);refresh();
    popup(`<h2>${esc(who(p.i))} wants to train with you</h2><p>${NAME[p.t]}: ${esc(p.name)}. ${p.st==='go'?'It has started, and you can still join.':'You both start when you join.'}</p><p>${esc(list(p.mv))}.</p>`,`<button class="big plain" data-join="${esc(p.i)}">Join</button><button class="line" data-nojoin="${esc(p.i)}">Not now</button>`,'Invite')}
}
if(APP?.live){APP.live.on(()=>{liveStep();if(!W&&(route==='home'||route==='together'))refresh()});setInterval(()=>{if(document.hidden)return;if(inv?.to&&!inv.no&&now()-lastSent>2e4)sayDuo({...tellMe(inv),st:inv.host?'ask':'in'});if(W?.live&&W.phase!=='done'&&now()-lastSent>1e4)pub();liveStep()},2000)}
/* Where this phone is in the workout, for the other one to show. */
function pub(end){if(!W?.live)return;const m=mv(),dn=W.phase==='done',c=W.phase==='go'||W.phase==='hold'?count():0;
  sayDuo({...tellMe(W.live),st:end||(dn?'done':'go'),ph:W.phase||'ready',i:W.e?W.e.sets.length:0,n:W.need,m:(dn?'':W.phase==='rest'?W.r.moves[(W.i+1)%PARTS[W.t]].name:m.name),c:Math.floor(c),g:W.goal||0,pc:W.pace||1,k:m.kind})}
/* The other person took part if they started, and didn't leave before their first part was done. */
const tookPart=()=>{const p=W?.live&&liveOf(W.live.to);return!!p&&p.s===W.live.s&&(p.st==='go'||p.st==='done'||p.st==='stop'&&p.i>0)};
function mateSays(){const v=W.live,p=liveOf(v.to),n=who(v.to);
  if(!p||p.s!==v.s)return[p?.st==='no'?'Can’t right now. Carry on without them.':'Hasn’t joined yet. They still can.',0];
  if(p.st==='no')return['Can’t right now. Carry on without them.',0];if(p.st==='in'||p.st==='ask')return['Getting ready',0];
  if(p.st==='done')return['Finished',p.n];if(p.st==='stop'||p.st==='off')return[p.i?'Stopped early':'Left',p.i];
  if(now()-p.got>3e4)return['No word from their phone. Keep going.',p.i];
  if(p.ph==='rest')return['Resting. Next: '+p.m,p.i];if(p.ph==='ready')return['Getting ready: '+p.m,p.i];if(p.ph==='hold')return['Paused on '+p.m,p.i];
  const x=(now()-p.got)/1000,c=Math.min(p.g,Math.floor(p.c+(p.k==='reps'?x/p.pc:x)));return[`${p.m}, ${p.k==='reps'?`${c} of ${p.g}`:clock(p.g-c)+' left'}`,p.i]}
function drawMate(){const b=$('#mate');if(!b||!W?.live)return;const[t,i]=mateSays(),p=b.querySelector('p');if(p.textContent!==t)p.textContent=t;b.querySelectorAll('.setpips i').forEach((e,k)=>e.className=k<i?'on':'');
  if(W.phase==='done'&&!W.told&&W.e?.done&&tookPart()){W.told=true;edit(W.id,{both:1});W.msg+=` You trained with ${who(W.live.to)}.`;drawTrain()}}
const mateBar=()=>{const i=W.live.to,pc=duo[i]?.pic;return`<div id="mate"><i aria-hidden="true">${pc?`<img src="${pc}" alt="">`:esc(who(i).slice(0,1).toUpperCase())}</i><div><b>${esc(who(i))}</b><p></p></div><div class="setpips" aria-hidden="true">${'<i></i>'.repeat(W.need)}</div></div>`};
V.with=()=>{const v=inv;if(!v||!joined()||!others().length)return togetherPage()+tabs('together');
  const n=v.to&&esc(who(v.to)),top=`<main class="page pad ${v.t}"><a class="back" href="#${v.t}">Back</a>`,r=routine(v.t);
  if(!v.to)return top+`<h1 tabindex="-1" style="margin:8px 0 6px">Train as a duo</h1><p style="color:var(--soft)">You both do ${esc(r.name)} at the same time, wherever you are, and see how the other is getting on. It counts as training together.</p>
<div class="ask">${crew().map(i=>canDuo(i)?`<button class="big plain" style="margin:0" data-ask="${esc(i)}">Ask ${esc(who(i))}</button>`:`<button class="line" disabled>${esc(who(i))}<small>Needs Good form 1.7 for this</small></button>`).join('')}</div><p class="fine">You each count your own reps, with your own targets and weights.</p></main>`;
  if(!v.host)return top+`<h1 tabindex="-1" style="margin:8px 0 6px">You’re in</h1><p>${esc(v.name)} starts as soon as ${n}’s phone is ready.</p><button class="line" style="margin-top:18px" data-golive>Start without waiting</button></main>`;
  if(v.no)return top+`<h1 tabindex="-1" style="margin:8px 0 6px">${n} can’t right now</h1><button class="big plain" data-start="${v.t}">Start on your own</button>${others().length>1?'<button class="line" style="margin-top:12px" data-again>Ask someone else</button>':''}</main>`;
  return top+`<h1 tabindex="-1" style="margin:8px 0 6px">Waiting for ${n}</h1><p>${esc(v.name)} starts for both of you when ${n} joins.</p><p style="color:var(--soft);margin-top:8px">If ${n} doesn’t have Good form open, a notification can take about 15 minutes, and only comes if invites are turned on. A message is quicker.</p><button class="big plain" data-textmate>Send ${n} a message</button><button class="line" style="margin-top:12px" data-golive>Start now, ${n} can join later</button><button class="line" style="margin-top:12px" data-calloff>Call it off</button></main>`};

/* ---------- the workout itself ---------- */
let W=null,tick=0,ctx=null,lock=null,quiet=false;try{quiet=localStorage.getItem(KEY+'q')==='1'}catch{}
const beep=(f=660,d=.07,v=.12)=>{if(quiet||!ctx)return;try{if(sndOn)return SND[sndOn](f,d,v);const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+d);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d)}catch{}};
/* A voice for the moves where you can't look at the screen. It's the phone's own. The ticks work without one. */
const VOICED=['Jumping jacks','High knees','Mountain climbers','Shadow boxing'],say_=t=>{if(!quiet)try{APP?.say?.(t)}catch{}};
const CHEER={'High knees':['Knees up.','Light on your feet.','Keep the pace.','Swing your arms.'],'Mountain climbers':['Hips low.','Keep breathing.','Quick feet.']};
/* What to tick and say c seconds, or c reps, into a move. */
function cues(m,c){const n=Math.floor(c),left=Math.ceil(W.goal-c),first=k=>{if(W.said.has(k))return false;W.said.add(k);return true};
  if(m.name==='Jumping jacks'){const h=Math.floor(el()/W.pace*2);if(h!==W.half){if(W.half!==undefined)beep(h%2?560:380,.06,.1);W.half=h}
    if(n>0&&n<W.goal&&first('n'+n)&&(W.pace>=1||n%2===0||W.goal-n<=3))say_(n===Math.round(W.goal/2)?`${n}. Halfway.`:W.goal-n===3?'Three more.':W.goal-n<3?W.goal-n===2?'Two.':'One.':String(n));return}
  if(m.name==='Shadow boxing'){const k=callAt(c,W.goal,W.id);if(!k)return;if(first('c'+k.i)){say_(k.say+'.');const q=$('.cue');if(q){q.textContent=k.say.replace('Last one. ','');q.classList.add('call')}}
    if(k.hit&&first('p'+k.i+'.'+k.k)){if(k.hit!=='d'){W.hits=(W.hits||0)+1;beep(150,.09,.3)}else beep(300,.12,.12);buzz(25)}return}
  const b=Math.floor(c/TEMPO[m.name]);if(b!==W.half){beep(b%2?420:560,.045,.09);W.half=b}
  if(first('go'))return say_(m.name==='High knees'?'Go. Left, right, left, right.':'Go.');
  if(left===3||left===2||left===1){if(first('l'+left))say_(['One.','Two.','Three.'][left-1])}
  else if(left===10&&W.goal>=20){if(first('ten'))say_('Ten seconds.')}
  else if(n===Math.round(W.goal/2)&&left>12){if(first('half'))say_('Halfway.')}
  else if(n>0&&n%7===0&&left>12&&Math.abs(n-W.goal/2)>2&&first('ch'+n)){const l=CHEER[m.name];say_(l[(n/7-1)%l.length])}}
const buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
const awake=async()=>{try{lock=await navigator.wakeLock?.request('screen')}catch{}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(W)awake();else refresh();flush()}});
function start(t,live){if(!live&&hikeOn(t)){const h=APP.hike.get();if(h&&!h.ended){location.hash='hike';return}return hikeAct('start',{})}
  try{ctx??=new(window.AudioContext||webkitAudioContext)();ctx.resume()}catch{}
  const s=S(t),r=copy(live?.r||routine(t)),need=PARTS[t]*r.rounds,p=!live&&s.part&&s.part.need===need?s.part:null;
  W={t,r,need,level:s.level,free:s.rest,id:p?p.id:'w'+now().toString(36),e:p?{k:'w',track:t,t:p.t,at:p.at,sets:[...p.sets],need,n:p.n||0,done:false,wk:p.wk||picked(t),what:r.name}:null,wk:picked(t),phase:'',pace:0};
  if(live){delete live.r;W.live=live}
  awake();location.hash='train-'+t;
}
const mv=()=>W.r.moves[W.i%PARTS[W.t]];
function phase(p,ms){W.phase=p;W.step=null;W.since=now();W.acc=0;W.extra=0;W.last=-1;W.ms=ms;W.said=new Set;W.half=undefined;drawTrain()}
function nextSet(first){W.i=W.e?W.e.sets.length:0;W.goal=target(mv(),W.level);W.sw=null;W.pace=mv().pace||2.5;phase('ready',first?W.live?W.live.host?8000:7000:5000:3000);if(VOICED.includes(mv().name))say_(`${mv().name}. ${W.goal} ${mv().kind==='reps'?'reps':'seconds'}.`)}
const TB=(a,l,c='line')=>`<button class="${c}" data-w="${a}">${l}</button>`;
const spk=()=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${quiet?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9c1.500 1.800 1.500 4.200 0 6"/>'}</svg>`;
function drawTrain(){
  const m=W.phase==='rest'?W.r.moves[(W.i+1)%PARTS[W.t]]:mv(),done=W.phase==='done',doing=W.phase==='go'||W.phase==='hold',pose=done?`<svg class="fig" ${FRAME} data-cheer aria-hidden="true"></svg>`:GUIDE[m.name]?`<svg class="fig" ${FRAME} data-guide aria-hidden="true"></svg>`:figSvg(m.name,' data-live'+(m.kind==='reps'?'':' data-slow')),air=!done&&BREATH[m.name];
  const cur=W.phase==='rest'?W.i+1:W.i;
  app.innerHTML=`<main id="train" class="pad ${W.t}${done?' done':''}"><div class="nav"><button class="back" data-w="quit">${done?'Home':'Leave'}</button><div class="setpips" role="img" aria-label="Part ${Math.min(cur+1,W.need)} of ${W.need}">${Array.from({length:W.need},(_,i)=>`<i class="${done||i<cur?'on':i===cur?'now':''}"></i>`).join('')}</div><button class="icon" data-w="mute" aria-label="${quiet?'Turn sound on':'Turn sound off'}">${spk()}</button></div>${W.live?mateBar():''}
<h1 tabindex="-1">${done?(W.up?'Level '+W.up:'Workout complete'):W.phase==='rest'?'Rest':esc(m.name)}</h1>${!done&&W.need>1?`<p class="part">Part ${cur+1} of ${W.need}</p>`:''}<p class="cue">${done?W.msg:W.phase==='rest'?`Next: ${esc(m.name)}, ${amt(m,W.level)}${lbs(m)?' at '+lbs(m):''}`:(lbs(m)?`<b>${lbs(m)}.</b> `:'')+esc(GUIDE[m.name]&&doing?(guideAt(m,count(),W.goal)||{s:GUIDE[m.name].steps[0]}).s[1]:cueOf(m))}</p>
<button class="dial${pose?' has':''}${air?' air':''}" data-w="tap" ${doing&&m.kind==='reps'?'aria-label="Add a rep"':'tabindex="-1" aria-hidden="true"'}>${air?'<i class="aura"></i>':''}${gauge(0,done?W.t:'',7,'',1,true)}${pose}<div class="num" ${done?'hidden style="display:none"':''}><div id="n"></div><div id="of"></div><div id="rem"></div></div><span class="pop"></span></button>
<div class="ctl">${done?(others().length&&joined()&&!W.told?(others().length>1?`<div class="with" role="group" aria-label="Who did it with you?"><p>Who did it with you?</p><div class="chips">${crew().map(i=>`<button data-w="mate" data-i="${esc(i)}" aria-pressed="${!!W.with?.has(i)}">${esc(who(i))}</button>`).join('')}</div></div>`:TB('both',`${esc(who(others()[0]))} did it with me`,'line" style="grid-column:1/span 2')):'')+TB('quit','Go rest','big'):W.phase==='rest'?TB('skip','Start the next part','big')+TB('more','15 more seconds','line" style="grid-column:1/span 2'):W.phase==='ready'?TB('skip','Go now','big'):(m.kind==='reps'?`<div class="pace"><button data-w="slow">Slower</button><span id="pc" style="white-space:nowrap"></span><button data-w="fast">Faster</button></div>`:'')+TB('full',m.kind==='reps'?'Got all '+W.goal:'Finished it','big')+TB('hold',W.phase==='hold'?'Carry on':'Hold on')+TB('stop','Stop here')}</div></main>`;
  frame();$('#train h1').focus({preventScroll:true});scrollTo(0,0);if(W?.live){pub();drawMate()}
}
const el=()=>W.acc+(W.phase==='hold'?0:(now()-W.since)/1000);
const count=()=>mv().kind==='reps'?Math.min(W.goal,Math.floor(el()/W.pace+W.extra+1e-6)):Math.min(W.goal,el());
const pop=x=>{const p=$('.pop');if(!p)return;p.textContent=x;p.classList.remove('on');void p.offsetWidth;p.classList.add('on')};
function frame(){
  if(!W)return;if(W.live)drawMate();if(!W)return;const n=$('#n'),of=$('#of'),d=$('.dial'),m=mv();if(!d)return;
  if(W.phase==='done')return setGauge(d,1);
  if(W.phase==='ready'||W.phase==='rest'){
    const left=Math.ceil((W.ms-(now()-W.since))/1000);n.textContent=Math.max(0,left);of.textContent=W.phase==='rest'?'seconds':'get ready';setGauge(d,(W.ms-(now()-W.since))/W.ms);
    if(left!==W.last){if(left>0&&left<=3)beep(440);W.last=left}
    if(left<=0){if(W.phase==='rest')nextSet();else{phase('go');beep(880,.18)}}
    return;
  }
  const c=count(),f=c/W.goal,voiced=VOICED.includes(m.name);setGauge(d,f);if(voiced&&W.phase==='go'&&c<W.goal)cues(m,c);
  if(m.kind==='reps'){n.textContent=c;of.textContent='of '+W.goal;$('#pc').textContent=W.pace.toFixed(1)+' s a rep';if(c!==W.last&&c>0&&W.last>=0){pop('+1');if(!voiced)beep(660);buzz(20)}W.last=c}
  else{const left=Math.ceil(W.goal-c);n.textContent=m.kind==='breath'?'':W.goal<100?left:Math.floor(left/60)+':'+p2(left%60);const air=breathAt(m.name,c),ph=air?.i,gd=guideAt(m,c,W.goal);if(m.swap){const x=Math.floor(c/m.swap);if(x!==W.sw){if(W.sw!=null&&left>0){beep(x%2?520:980,.35,.16);buzz([80,60,80]);pop(x%2?'Easy':'Fast')}W.sw=x}}
    of.textContent=m.swap?(Math.floor(c/m.swap)%2?'Easy pace':'Fast pace'):air?air.say:W.goal<100?'seconds':'to go';
    if(m.kind==='breath'){n.textContent=air.left;$('#rem').textContent=clock(left)+' to go'}
    if(gd&&gd.k!==W.step){W.step=gd.k;$('.cue').textContent=gd.s[1];if(c>1){beep(520,.3,.08);buzz(30)}}
    if(m.kind==='breath'){if(ph!==W.last){beep([520,440,390,440][ph],.25,.08);W.last=ph}}else if(left!==W.last){if(left<=3&&left>0&&!voiced)beep(440);if(/Switch (sides|legs) halfway/.test(m.cue||'')&&left===Math.floor(W.goal/2)&&W.last>left){pop('Switch sides');beep(880,.3);buzz([60,60,60])}W.last=left}}
  if(c>=W.goal&&W.phase==='go')endSet(W.goal);
}
function endSet(c){
  const m=mv(),x=clamp(c/W.goal,0,1),t=W.t,before=replay(t,D.log,now());
  W.e??={k:'w',track:t,t:now(),at:now(),sets:[],need:W.need,n:0,done:false,wk:W.wk,what:W.r.name};
  W.e.sets.push(Math.round(x*100)/100);W.e.t=now();if(m.kind==='reps')W.e.n+=Math.floor(c);
  const last=W.e.sets.length>=W.need;
  if(last&&!share(W.e)){if(D.log[W.id])edit(W.id,{gone:true});pub('stop');W=null;clearInterval(tick);location.hash='home';return}
  W.e.done=last;D.log[W.id]?edit(W.id,W.e):put(W.id,copy(W.e));

  beep(880,.12);setTimeout(()=>beep(1180,.25),130);buzz([40,40,90]);
  if(last){const a=S(t),got=a.gain[W.id]>0;W.up=a.level>before.level?a.level:0;
    W.msg=share(W.e)<.5?'That was less than half, so today doesn’t count yet.':!got?'That was an extra one. Today already counts.':W.up?`A full week of ${NAME[t]}. Your targets just grew a little.`:`${a.next[0].toUpperCase()+a.next.slice(1)}. ${a.level===4?'Keep it up.':'Time to rest and recover.'}`;
    if(share(W.e)>=.5)W.msg+=hz_note(t);fresh=t;phase('done');finish()}
  else{phase('rest',W.r.rest*1000);pop(`Part ${W.e.sets.length} done`)}
}
const act={
  quit(){location.hash='home'},
  mute(){quiet=!quiet;try{localStorage.setItem(KEY+'q',quiet?'1':'0')}catch{}const b=$('[data-w=mute]');b.innerHTML=spk();b.setAttribute('aria-label',quiet?'Turn sound on':'Turn sound off')},
  tap(){if(W.phase==='go'&&mv().kind==='reps'){W.extra++;frame();if(W?.phase==='go')pub()}},
  skip(){if(W.phase==='rest')nextSet();else phase('go')},
  more(){W.ms+=15000;frame()},
  /* In a bigger group, each name can be switched on and off. Only those people are asked to count it. */
  mate(b){const w=W,i=b.dataset.i;if(!duo[i])return;w.with??=new Set;w.with.has(i)?w.with.delete(i):w.with.add(i);b.setAttribute('aria-pressed',w.with.has(i));edit(w.id,{both:w.with.size?1:0});
    writeDuo(b=>{if(w.with.size)b.tg[w.id]={k:w.t,w:w.r.name,t:w.e.t,n:w.e.n,to:[...w.with]};else delete b.tg[w.id]});if(w.with.has(i))toast(who(i)+' can count it when they open the app.')},
  both(){const w=W;W.told=true;edit(w.id,{both:1});writeDuo(b=>{b.tg[w.id]={k:w.t,w:w.r.name,t:w.e.t,n:w.e.n}});drawTrain();toast('They can count it when they open the app.')},
  full(){endSet(W.goal)},stop(){endSet(count())},
  hold(){W.step=null;const x={extra:W.extra,acc:W.phase==='go'?el():W.acc,last:W.last};W.phase=W.phase==='go'?'hold':'go';Object.assign(W,x,{since:now()});drawTrain()},
  pace(d){const done=el()/W.pace;W.pace=clamp(Math.round((W.pace+d)*10)/10,.6,8);W.acc=done*W.pace;W.since=now();mv().pace=W.pace;frame();if(W?.phase==='go')pub()},
  slow(){act.pace(.3)},fast(){act.pace(-.3)}
};

/* ---------- routing and events ---------- */
let route='';
function show(focus){
  const h=location.hash.slice(1);
  if(h.startsWith('train-')){if(!W||W.t!==h.slice(6)){history.replaceState(null,'','#'+(TRACKS.includes(h.slice(6))?h.slice(6):'home'));return show(focus)}
    inv=null;route=h;clearInterval(tick);tick=setInterval(frame,100);return nextSet(true)}
  if(inv&&h!=='with')endInvite();if(W){if(W.live&&W.phase!=='done')pub('stop');W=null;clearInterval(tick);try{lock?.release()}catch{}lock=null}
  drag=null;if(h!=='job'){rolling=null;put_=null}if(h!=='result'&&caper){caper=null;den.end=0}if(h!=='crew')pick_=null;{const was=route;route=V[h]?h:'home';if(route==='focus'&&was!=='focus')few=null}dressUp();award();crewSync();app.innerHTML=V[route]();paintSync();sendWatch();sendDen();hikeOver();restPay();crewNews();askNotes();askUpdates();{const s=$('.hideout'),m=$('.map');if(s)stage(s,den.at||performance.now(),calm());if(m)mapStage(m,performance.now(),calm())}scrollTo(0,0);if(focus)$('h1').focus({preventScroll:true});
}
function refresh(){if(W||drag||rolling||!route||/INPUT|SELECT/.test(document.activeElement?.tagName))return;const a=document.activeElement,k=a&&app.contains(a)&&(a.dataset.pause!==undefined?'[data-pause]':a.getAttribute('href')?`[href="${a.getAttribute('href')}"]`:null);const y=scrollY;dressUp();award();crewSync();app.innerHTML=V[route]();paintSync();sendWatch();sendDen();hikeOver();restPay();crewNews();askNotes();askUpdates();{const s=$('.hideout'),m=$('.map');if(s)stage(s,den.at||performance.now(),calm());if(m)mapStage(m,performance.now(),calm())}scrollTo(0,y);if(k)$(k)?.focus({preventScroll:true})}
addEventListener('hashchange',()=>show(true));
app.addEventListener('click',ev=>{
  const bt=ev.target.closest('[data-beta]');if(bt)return beta(bt.dataset,bt);
  const g=ev.target.closest('[data-g]');if(g)return together(g.dataset,g);
  const v=ev.target.closest('a[data-vid]');if(v){watch({w:v.dataset.vid.slice(0,40),t:now()});setTimeout(refresh,400);if(APP?.video){ev.preventDefault();APP.video(v.dataset.yt,v.dataset.vid)}return}
  const b=ev.target.closest('button');if(!b||b.dataset.place)return;const d=b.dataset;
  if(d.w){if(W)act[d.w]?.(b)}
  else if(d.join)joinDuo(d.join);else if(d.nojoin)decline(d.nojoin);
  else if(d.heistday)askHeist(d.heistday==='1');
  else if(d.up)upTap(d.up,ev.target.closest('button'));
  else if(d.hidebanner!==undefined){push('settings',{r:{['hb'+gx()]:lastWeek()}});refresh()}
  else if(d.crewin!==undefined)crewIn();
  else if(d.crewedit!==undefined){const c=crewJob();pick_={w:c.w,c:c.mine.pick};refresh()}
  else if(d.way){const c=crewJob(),x=[...myPick(c)];x[d.way[0]]=d.way[1];pick_={w:c.w,c:x.join('')};refresh();$(`[data-way="${d.way}"]`)?.focus({preventScroll:true})}
  else if(d.to){if(d.out)outside=d.out==='1';location.hash=d.to}
  else if(d.out){outside=d.out==='1';refresh()}
  else if(d.job){jobId=d.job;put_=null;rolling=null;location.hash==='#job'?show(true):location.hash='job'}
  else if(d.put!==undefined&&put_){const i=+d.put,w=JOB[jobId].want[i];put_[i]=clamp(put_[i]+ +d.by,0,Math.min(w,hz().pts[i]));refresh();$(`[data-put="${i}"][data-by="${d.by}"]`)?.focus({preventScroll:true})}
  else if(d.pull!==undefined)pull();
  else if(d.prep&&WK.focus[d.prep]){push('settings',{r:{pick_focus:d.prep}});location.hash='focus'}
  else if(d.gear&&PERK[d.gear]){push('settings',{r:{['g_'+d.gear]:d.id}});refresh();if(d.gear==='snd'){try{ctx??=new(window.AudioContext||webkitAudioContext)();ctx.resume()}catch{}beep(660);setTimeout(()=>beep(880,.18),350)}if(d.gear==='fin')finish();$(`[data-gear="${d.gear}"][data-id="${d.id}"]`)?.focus({preventScroll:true})}
  else if(d.duo){inv={t:d.duo};location.hash='with'}
  else if(d.ask)ask(d.ask);
  else if(d.golive!==undefined&&inv?.to)startLive();
  else if(d.calloff!==undefined){const t=inv?.t||'home';endInvite();location.hash=t}
  else if(d.again!==undefined&&inv){inv={t:inv.t};refresh()}
  else if(d.textmate!==undefined&&inv?.to)APP.share(`Want to do ${inv.name} with me on Good form? Open the app now and tap Join.`);
  else if(d.start)start(d.start);
  else if(d.pick){const t=d.t;if(d.pick==='own'&&!own(t)){store(t,'own',copy(routine(t)));push('settings',{r:{['pick_'+t]:'own'}});location.hash='edit-'+t;return toast('Your own workout starts as a copy. Change anything.')}
    push('settings',{r:{['pick_'+t]:d.pick}});refresh();$(`[data-pick="${d.pick}"]`)?.focus({preventScroll:true})}
  else if(d.pause!==undefined){const p=paused(D.log);if(p)edit(p.id,{to:now()});else put('p'+now().toString(36),{k:'p',from:now(),to:null});refresh();toast(p?'Welcome back.':'Paused. You won’t lose anything until you start again.')}
  else if(d.hike==='open')location.hash='hike';else if(d.hike)hikeAct(d.hike,b);
  else if(d.other)logOther(d.t,d.other,d.care);
  else if(d.how!==undefined)showHow(routine(d.t).moves[d.how]);
  else if(d.vidsave!==undefined)saveVid();
  else if(d.viddrop)dropVid(d.viddrop);
  else if(d.deal!==undefined){deal(routine('focus').moves[0]);refresh()}
  else if(d.seen!==undefined){const w=watched;watch(null);d.seen==='1'&&w?logOther('focus',w.w):refresh()}
  else if(d.invites!==undefined)askInvites(d.invites==='1');
  else if(d.remind!==undefined)remind(d.remind==='1');
  else if(d.androidset!==undefined)APP.settings();
  else if(d.badge){const b=badgeList().find(b=>b.id===d.badge);if(b)showBadge(b)}
  else if(d.mapgo)go_(d.mapgo==='cab');
  else if(d.calmly!==undefined){calmly=!calmly;refresh()}
  else if(d.near)setNear(d.near==='1',b);
  else if(d.showmap){goal_=d.showmap==='home'?{id:'home'}:{id:d.showmap};location.hash='heists';setTimeout(toMap,60)}
  else if(d.aisle){aisle=d.aisle;location.hash==='#shop'?refresh():location.hash='shop'}
  else if(d.rests!==undefined)popup(`<h2>Rest days</h2><p>You get ${RESTS} a week to use on anything. Each time you skip Strength, Cardio or Focus for a day, it uses one and you keep your place. A rest day right after a workout even counts toward your level.</p><p>Once they’re gone, each one you skip loses a day. You get ${RESTS} new ones every Monday, and any you didn’t use turn into job points or money.</p>`,'<button class="big plain" data-shut>Got it</button>','Rest days')
  else if(d.item)showItem(d.item);
  else if(d.pin!==undefined){sendDen();APP.widget.pin();shoot(true)}
  else if(d.use){push('settings',{r:{['g_'+d.use]:d.id}});if(d.use==='talk')den.say=null;refresh();$(`[data-use="${d.use}"][data-id="${d.id}"]`)?.focus({preventScroll:true})}
  else if(d.part){part=d.part;refresh();$(`[data-part="${part}"]`)?.focus({preventScroll:true})}
  else if(d.look){{const l={...myLook(),[d.look]:+d.i};push('settings',{r:{av:lookOut(d.look==='hk'&&l.hk?twoTone(l):l)}})}refresh();$(`[data-look="${d.look}"][data-i="${d.i}"]`)?.focus({preventScroll:true})}
  else if(d.lookall){const was=D.cfg.av||'',l=myLook(),n=d.lookall==='any'?{...Object.fromEntries(LOOKS.map(([k,x])=>{const c=x.map((_,i)=>i).filter(i=>mayWear(k,i));return[k,c[Math.floor(Math.random()*c.length)]]})),ht:l.ht,sk:l.sk||1+Math.floor(Math.random()*8),fh:Math.random()<.6?0:1+Math.floor(Math.random()*4),gl:Math.random()<.6?0:1+Math.floor(Math.random()*2),hk:Math.random()<.5?0:1+Math.floor(Math.random()*2)}:{ht:l.ht};push('settings',{r:{av:lookOut(n)}});refresh();toast(d.lookall==='any'?'That’s one look.':'Plain white again.','Undo',()=>{push('settings',{r:{av:was}});refresh()})}
  else if(d.fighat!==undefined){push('settings',{r:{fig_h:d.fighat}});refresh()}
  else if(d.go){location.hash=d.go}
  else if(d.fit){push('settings',{r:{['fit_'+d.fit]:d.id}});refresh();$(`[data-fit="${d.fit}"][data-id="${d.id}"]`)?.focus({preventScroll:true})}
  else if(d.me!==undefined){if(pic()||APP||Object.keys(D.cfg).some(k=>k.startsWith('bd_')))location.hash='picture';else file.click()}
  else if(d.name!==undefined&&APP)saveName();
  else if(d.photo!==undefined)file.click();
  else if(d.showpic!==undefined&&APP)showPic(d.showpic==='1');
  else if(d.nophoto!==undefined){const was=pic(),ks=APP?picKeys():[],wasS=ks.map(k=>[k,D.cfg[k]]);push('settings',{r:{pic:'',...Object.fromEntries(ks.map(k=>[k,'']))}});location.hash='home';toast('Picture removed.','Undo',()=>{push('settings',{r:{pic:was,...Object.fromEntries(wasS)}});refresh()})}
  else if(d.weigh!==undefined)logWeight();
  else if(d.goal!==undefined)saveGoal();
  else if(d.del){edit(d.del,{gone:true});refresh();toast('Removed.','Undo',()=>{edit(d.del,{gone:false});refresh()})}
  else if(d.reset){const t=d.reset,k=picked(t),old=routine(t);store(t,k,copy(WK[t][k]));location.hash=t;toast('The original moves are back.','Undo',()=>{store(t,k,old);refresh()})}
});
app.addEventListener('keydown',ev=>{if(ev.key!=='Enter')return;if(ev.target.closest('.weigh input')){ev.preventDefault();logWeight()}else if(ev.target.id==='gl'){ev.preventDefault();saveGoal()}else if(ev.target.id==='vl'){ev.preventDefault();saveVid()}else if(ev.target.id==='nm'&&APP){ev.preventDefault();saveName()}});
function saveGoal(){
  const v=$('#gl').value.trim(),lb=Math.round(v*10)/10,was=goalLb();
  if($('#gl').validity?.badInput||v&&!(lb>=50&&lb<=900))return toast('Enter your goal in pounds.');
  if(!v&&!was)return toast('Type a goal first.');
  push('settings',{r:{goal_lb:v?lb:0}});document.activeElement?.blur();refresh();
  toast(v?'Goal set to '+wlb(lb)+'.':'Goal removed.','Undo',()=>{push('settings',{r:{goal_lb:was}});refresh()});
}
function logWeight(){
  const lb=Math.round($('#lb').value*10)/10,day=$('#on').value;
  if(!(lb>=50&&lb<=900))return toast('Enter your weight in pounds.');
  if(!/^\d{4}-\d\d-\d\d$/.test(day)||day>today())return toast('Pick today or an earlier day.');
  const id='m'+day.replace(/-/g,''),was=D.log[id]&&!D.log[id].gone?D.log[id].lb:null,e={k:'m',day,t:dayStart(day)+288e5,lb,gone:false};
  D.log[id]?edit(id,e):put(id,e);document.activeElement?.blur();refresh();
  toast(wlb(lb)+' logged.','Undo',()=>{edit(id,was===null?{gone:true}:{lb:was});refresh()});
}
app.addEventListener('change',ev=>{
  if(ev.target.dataset.swap){const{swap,t}=ev.target.dataset,v=ev.target.value,r=copy(routine(t));if(!v)return;r.moves[swap]=copy(Object.values(LIB[t]).flat().find(x=>x.name===v));store(t,picked(t),r);ev.target.blur();refresh();$('#sp'+swap)?.focus({preventScroll:true});return toast(v+' it is.')}
  if(ev.target.dataset.rem){const v=ev.target.value;if(!v)return;push('settings',{r:{[ev.target.dataset.rem]:v}});return toast('Saved.')}
  if(ev.target.dataset.slide){save_({...spot(),[ev.target.dataset.slide]:+ev.target.value});return}
  if(ev.target.dataset.lb){const{lb,t}=ev.target.dataset;push('settings',{r:{[slug(routine(t).moves[lb].name)]:+ev.target.value}});return toast('Saved.')}
  const t=ev.target.closest('[data-edit]')?.dataset.edit,f=ev.target.dataset.f;if(!t||!f)return;
  const r=copy(routine(t)),i=ev.target.closest('[data-i]')?.dataset.i,m=r.moves[i],v=ev.target.value,num=(a,b,o)=>clamp(Math.round(+v)||o,a,b);
  if(f==='swap'){if(!v)return;r.moves[i]=copy(Object.values(LIB[t]).flat().find(x=>x.name===v))}
  else if(f==='name'){if(v.trim()&&v.trim()!==m.name){m.name=v.trim();m.cue=''}}
  else if(f==='target')m.target=num(1,3600,m.target);
  else if(f==='gear'){if(v==='1')m.lb??=0;else delete m.lb}
  else if(f==='kind'){m.kind=v;if(v==='reps')m.pace??=2.5}
  else r[f]=f==='rest'?num(3,300,r.rest):+v;
  store(t,picked(t),r);
  if(f==='swap'){const id=ev.target.id;app.innerHTML=V[route]();$('#'+id).focus({preventScroll:true})}else ev.target.value=f==='name'?r.moves[i].name:f==='target'?r.moves[i].target:f==='rest'?r.rest:v;
  toast('Saved.');
});
setInterval(()=>{if(/^(home|progress|together)$/.test(route)&&!document.hidden)refresh()},60000);
show();connect();
}
