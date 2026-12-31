(function(root){
function make(rng){return{holes:9,active:-1,golden:false,score:0,hits:0,misses:0,
 timeLeft:45,spawnIn:0,upFor:0,_rng:rng||Math.random,over:false};}
function interval(s){return Math.max(0.45,1.05-(45-s.timeLeft)*0.013);}
function spawn(s){const rng=s._rng;let n=Math.floor(rng()*s.holes);
 if(n===s.active)n=(n+1)%s.holes;
 s.active=n;s.golden=rng()<0.12;s.upFor=interval(s);s.spawnIn=0;return n;}
function tick(s,dt){if(s.over)return s;
 s.timeLeft-=dt;
 if(s.timeLeft<=0){s.timeLeft=0;s.over=true;s.active=-1;return s;}
 if(s.active>=0){s.upFor-=dt;
  if(s.upFor<=0){s.active=-1;s.misses++;s.spawnIn=0.12;}}
 else{s.spawnIn-=dt;if(s.spawnIn<=0)spawn(s);}
 return s;}
function whack(s,index){if(s.over||index!==s.active)return 0;
 const pts=s.golden?50:10;s.score+=pts;s.hits++;
 s.active=-1;s.golden=false;s.spawnIn=0.08;return pts;}
function rating(s){if(s.score>=700)return 'Mole monarch!';
 if(s.score>=450)return 'Golden mallet.';if(s.score>=250)return 'Quick hands.';
 return 'The moles are winning — rematch?';}
const api={make,spawn,tick,whack,interval,rating};
if(typeof module!=='undefined')module.exports=api;root.MolesLogic=api
})(typeof window!=='undefined'?window:globalThis);
