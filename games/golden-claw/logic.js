(function(root){
// Claw machine: slide the claw, drop it, grip is never guaranteed.
const PRIZES=[['🧸',30],['🦄',80],['🐸',20],['👑',150],['🦊',40],['🐼',50],['💎',200],['🐙',35],['🦁',60]];
function make(rng){const r=rng||Math.random;
  const prizes=PRIZES.map(([icon,value],i)=>({icon,value,
    x:8+i*10.5+(r()*4-2),taken:false,rare:value>=150}));
  return{prizes,clawX:50,attempts:10,score:0,caught:0,over:false,last:null};}
function move(s,dx){if(s.over)return s.clawX;
  s.clawX=Math.max(4,Math.min(96,s.clawX+dx));return s.clawX;}
function nearest(s){let best=null,bestDist=Infinity;
  for(const p of s.prizes){if(p.taken)continue;const d=Math.abs(p.x-s.clawX);
    if(d<bestDist){bestDist=d;best=p;}}
  return{prize:best,dist:bestDist};}
function gripChance(dist,rare){const base=Math.max(0,1-dist/9);
  return Math.min(0.95,base*(rare?0.55:0.9));}
function drop(s,rng){if(s.over||s.attempts<=0)return{ok:false};
  const r=rng||Math.random;s.attempts--;
  const{prize,dist}=nearest(s);let result;
  if(!prize||dist>9)result={ok:true,caught:false,reason:'empty',points:0};
  else if(r()<gripChance(dist,prize.rare)){prize.taken=true;s.caught++;
    s.score+=prize.value;result={ok:true,caught:true,prize,points:prize.value};}
  else result={ok:true,caught:false,reason:'slipped',prize,points:0};
  s.last=result;
  if(s.attempts<=0||s.prizes.every(p=>p.taken))s.over=true;
  return result;}
function rating(s){if(s.score>=300)return'Claw royalty — the cabinet is emptying!';
  if(s.score>=150)return'A fine haul from the glass box.';
  if(s.score>=60)return'Not bad. The crown still taunts you.';
  return'The claw giveth… mostly not. Rematch?';}
const api={PRIZES,make,move,nearest,gripChance,drop,rating};
if(typeof module!=='undefined')module.exports=api;root.ClawLogic=api;
})(typeof window!=='undefined'?window:globalThis);
