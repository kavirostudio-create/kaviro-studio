(function(root){function step(p,planet,dt){const dx=planet.x-p.x,dy=planet.y-p.y,d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1,a=planet.mu/d2;return{x:p.x+p.vx*dt,y:p.y+p.vy*dt,vx:p.vx+a*dx/d*dt,vy:p.vy+a*dy/d*dt}}
function hit(p,t,r){return Math.hypot(p.x-t.x,p.y-t.y)<r}
const api={step,hit};if(typeof module!=='undefined')module.exports=api;root.OrbitLogic=api})(typeof window!=='undefined'?window:globalThis);
