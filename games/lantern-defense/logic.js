(function(root){
// path: list of waypoints; enemies have dist along path
function pathLength(path){let L=0;for(let i=1;i<path.length;i++)L+=Math.hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y);return L}
function posAt(path,dist){let d=dist;for(let i=1;i<path.length;i++){const seg=Math.hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y);
 if(d<=seg){const t=seg?d/seg:0;return{x:path[i-1].x+(path[i].x-path[i-1].x)*t,y:path[i-1].y+(path[i].y-path[i-1].y)*t}}
 d-=seg}return path[path.length-1]}
function makeWave(n){return{count:5+n*2,hp:18+n*9,speed:34+n*4,reward:6+n}}
function step(state,dt){ // state {path,enemies,towers,gold,lives}
 const total=pathLength(state.path);
 for(const e of state.enemies)e.dist+=e.speed*dt;
 for(const t of state.towers){t.cool-=dt;if(t.cool>0)continue;
  let best=null,bd=-1;for(const e of state.enemies){if(e.hp<=0)continue;const p=posAt(state.path,e.dist);
   if(Math.hypot(p.x-t.x,p.y-t.y)<=t.range&&e.dist>bd){bd=e.dist;best=e}}
  if(best){best.hp-=t.damage;t.cool=t.rate;t.flash=0.12}}
 let leaked=0,killed=0;
 state.enemies=state.enemies.filter(e=>{if(e.hp<=0){killed++;state.gold+=e.reward;return false}
  if(e.dist>=total){leaked++;state.lives--;return false}return true});
 return{leaked:leaked,killed:killed}}
const api={pathLength,posAt,makeWave,step};
if(typeof module!=='undefined')module.exports=api;root.DefenseLogic=api
})(typeof window!=='undefined'?window:globalThis);
