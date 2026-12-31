(function(root){
function make(w,h){return{w:w||640,h:h||440,lane:1,x:320,speed:260,dist:0,
 coins:0,shields:3,items:[],spawn:0,time:0,invuln:0}}
function laneX(s,lane){return s.w*(0.25+0.25*lane)}
function step(s,dt,input,rng){rng=rng||Math.random;input=input||{};
 if(s.shields<=0)return s;s.time+=dt;s.invuln=Math.max(0,s.invuln-dt);
 if(input.lane!=null)s.lane=Math.max(0,Math.min(2,input.lane));
 s.lane=Math.max(0,Math.min(2,s.lane+(input.dir||0)*dt*4));
 const target=laneX(s,Math.round(s.lane));
 s.x+=(target-s.x)*Math.min(1,dt*10);
 s.speed=Math.min(620,260+s.time*9);s.dist+=s.speed*dt/10;
 s.spawn-=dt;
 if(s.spawn<=0){s.spawn=Math.max(.45,1.05-s.time*.012);
  s.items.push({lane:Math.floor(rng()*3),y:-50,coin:rng()<.38})}
 const kept=[];
 for(const it of s.items){it.y+=s.speed*dt;
  const near=it.y>s.h-118&&it.y<s.h-34&&Math.abs(laneX(s,it.lane)-s.x)<58;
  if(near&&it.coin){s.coins++;continue}
  if(near&&!it.coin){if(s.invuln<=0){s.shields--;s.invuln=1.2}continue}
  if(it.y<s.h+60)kept.push(it)}
 s.items=kept;return s}
function score(s){return Math.floor(s.dist)+s.coins*50}
function over(s){return s.shields<=0}
const api={make,laneX,step,score,over};
if(typeof module!=='undefined')module.exports=api;root.RacerLogic=api
})(typeof window!=='undefined'?window:globalThis);
