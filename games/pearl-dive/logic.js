(function(root){
function make(w,h){return{w:w||640,h:h||440,x:(w||640)/2,items:[],score:0,lives:3,spawn:0,time:0}}
function step(s,dt,input,rng){rng=rng||Math.random;input=input||{};s.time+=dt;
 if(input.pointerX!=null)s.x=Math.max(30,Math.min(s.w-30,input.pointerX));
 s.x=Math.max(30,Math.min(s.w-30,s.x+(input.dir||0)*420*dt));
 s.spawn-=dt;
 if(s.spawn<=0){s.spawn=Math.max(.35,.85-s.time*.008);
  s.items.push({x:30+rng()*(s.w-60),y:-20,vy:150+rng()*130+s.time*3,
   bomb:rng()<.22,r:16})}
 const kept=[];
 for(const it of s.items){it.y+=it.vy*dt;
  const caught=it.y>s.h-62&&it.y<s.h-18&&Math.abs(it.x-s.x)<46;
  if(caught){if(it.bomb)s.lives--;else s.score+=it.r>15?15:10;continue}
  if(it.y>s.h+24){if(!it.bomb)s.lives--;continue}
  kept.push(it)}
 s.items=kept;return s}
function over(s){return s.lives<=0}
const api={make,step,over};
if(typeof module!=='undefined')module.exports=api;root.PearlLogic=api
})(typeof window!=='undefined'?window:globalThis);
