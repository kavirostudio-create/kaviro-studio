(function(root){
const W=640,H=450,R=16,PIPE_W=64,GAP=152,SPEED=165,GRAV=950,FLAP=-330;
function make(){return{x:120,y:H/2,vy:0,pipes:[{x:W+40,gapY:225,passed:false}],
 score:0,dead:false,started:false,spawn:1.55,t:0}}
function collides(s){
 if(s.y<R||s.y>H-R)return true;
 return s.pipes.some(p=>s.x+R>p.x&&s.x-R<p.x+PIPE_W&&
  (s.y-R<p.gapY-GAP/2||s.y+R>p.gapY+GAP/2));}
function step(s,dt,flap,rng){
 rng=rng||Math.random;
 if(s.dead)return s;
 if(flap){s.started=true;s.vy=FLAP}
 if(!s.started)return s;
 s.t+=dt;s.x=120;
 s.vy+=GRAV*dt;s.y+=s.vy*dt;
 s.spawn-=dt;
 if(s.spawn<=0){s.pipes.push({x:W+40,gapY:110+rng()*(H-220),passed:false});s.spawn=1.55}
 for(const p of s.pipes){
  p.x-=SPEED*dt;
  if(!p.passed&&p.x+PIPE_W<s.x){p.passed=true;s.score++}}
 s.pipes=s.pipes.filter(p=>p.x+PIPE_W>-10);
 if(collides(s))s.dead=true;
 return s;}
function medal(score){
 return score>=25?'Platinum wings!':score>=15?'Gold medal flight!':
 score>=8?'Silver glide.':score>=3?'Bronze hop.':'The columns win this time.'}
const api={make,step,collides,medal,W,H,R,PIPE_W,GAP};
if(typeof module!=='undefined')module.exports=api;root.GlideLogic=api
})(typeof window!=='undefined'?window:globalThis);
