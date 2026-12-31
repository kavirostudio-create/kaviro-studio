(function(root){
function make(w,h){return{w:w||640,h:h||440,ship:{x:(w||640)/2,y:(h||440)-46},
 bullets:[],rocks:[],score:0,lives:3,cool:0,spawn:0,time:0}}
function step(s,dt,input,rng){input=input||{};rng=rng||Math.random;s.time+=dt;
 if(input.left)s.ship.x-=360*dt;if(input.right)s.ship.x+=360*dt;
 if(input.pointerX!=null)s.ship.x=input.pointerX;
 s.ship.x=Math.max(24,Math.min(s.w-24,s.ship.x));
 s.cool-=dt;
 if(input.fire&&s.cool<=0){s.bullets.push({x:s.ship.x,y:s.ship.y-24,vy:-520});s.cool=.22}
 s.spawn-=dt;
 if(s.spawn<=0){s.rocks.push({x:30+rng()*(s.w-60),y:-30,r:16+rng()*18,
  vy:70+rng()*70+s.time*2,vx:(rng()-.5)*60});s.spawn=Math.max(.35,1.05-s.time*.012)}
 s.bullets.forEach(b=>b.y+=b.vy*dt);
 s.bullets=s.bullets.filter(b=>b.y>-20);
 s.rocks.forEach(r=>{r.y+=r.vy*dt;r.x+=r.vx*dt});
 const dead=new Set();
 s.bullets.forEach((b,bi)=>s.rocks.forEach((r,ri)=>{
  if(Math.hypot(b.x-r.x,b.y-r.y)<r.r+5){dead.add('r'+ri);dead.add('b'+bi);s.score+=10}}));
 s.rocks=s.rocks.filter((r,i)=>!dead.has('r'+i));
 s.bullets=s.bullets.filter((b,i)=>!dead.has('b'+i));
 s.rocks=s.rocks.filter(r=>{
  if(Math.hypot(r.x-s.ship.x,r.y-s.ship.y)<r.r+18){s.lives--;return false}
  if(r.y-r.r>s.h){s.lives--;return false}return true});
 return s}
function over(s){return s.lives<=0}
const api={make,step,over};
if(typeof module!=='undefined')module.exports=api;root.StarLogic=api
})(typeof window!=='undefined'?window:globalThis);
