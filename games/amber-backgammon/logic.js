(function(root){
// Simplified race backgammon: track 0..17, home at 18. 4 checkers each.
// Landing on a lone opponent checker hits it back to start (-1 queue handled as 0 entry).
const TRACK=18,HOME=18;
function make(rng){return{rng:rng||Math.random,you:[0,0,0,0],house:[0,0,0,0],turn:'you',dice:null,over:false,winner:null,rolls:0};}
function roll(s){if(s.over||s.dice)return null;const d=1+Math.floor(s.rng()*6);s.dice=d;s.rolls++;return d;}
function moves(s,side){if(!s.dice)return[];const mine=s[side],opp=s[side==='you'?'house':'you'];const out=[];
 mine.forEach((pos,i)=>{if(pos>=HOME)return;const to=Math.min(HOME,pos+s.dice);
  const blocked=opp.filter(p=>p===to&&to<HOME).length>=2;
  if(!blocked)out.push({i,from:pos,to,hit:to<HOME&&opp.filter(p=>p===to).length===1});});return out;}
function apply(s,side,m){if(s.over||s.turn!==side||!m)return false;
 const legal=moves(s,side).find(x=>x.i===m.i);if(!legal)return false;
 const oppName=side==='you'?'house':'you';
 if(legal.hit){const j=s[oppName].indexOf(legal.to);s[oppName][j]=0;}
 s[side][m.i]=legal.to;s.dice=null;
 if(s[side].every(p=>p>=HOME)){s.over=true;s.winner=side;return true;}
 s.turn=oppName;return true;}
function aiTurn(s){if(s.over||s.turn!=='house')return null;roll(s);const ms=moves(s,'house');
 if(!ms.length){s.dice=null;s.turn='you';return{pass:true};}
 ms.sort((a,b)=>(b.hit-a.hit)||(b.to-a.to));const m=ms[0];apply(s,'house',m);return m;}
function progress(s,side){return s[side].reduce((a,p)=>a+p,0);}
function rating(s){if(!s.over)return 'Race to bring all four amber checkers home.';return s.winner==='you'?'You win the amber race!':'The house wins — roll again.';}
const api={TRACK,HOME,make,roll,moves,apply,aiTurn,progress,rating};
if(typeof module!=='undefined')module.exports=api;root.BackgammonLogic=api;
})(typeof window!=='undefined'?window:globalThis);
