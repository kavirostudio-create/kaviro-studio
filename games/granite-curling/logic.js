(function(root){'use strict';
function stepStone(s,dt){var sp=Math.hypot(s.vx,s.vy);if(sp===0)return s;
 var ns=Math.max(0,sp-62*dt),k=ns/sp;
 return{x:s.x+s.vx*dt,y:s.y+s.vy*dt,vx:s.vx*k,vy:s.vy*k,mine:s.mine}}
function distToHouse(s,hx,hy){return Math.hypot(s.x-hx,s.y-hy)}
function endScore(stones,hx,hy){var mine=stones.filter(function(s){return s.mine});
 var theirs=stones.filter(function(s){return !s.mine});
 var bestTheirs=theirs.length?Math.min.apply(null,theirs.map(function(s){return distToHouse(s,hx,hy)})):1e9;
 var pts=mine.filter(function(s){var d=distToHouse(s,hx,hy);return d<86&&d<bestTheirs}).length;
 return pts}
function collide(a,b){var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
 if(d===0||d>=38)return[a,b];var nx=dx/d,ny=dy/d,push=(38-d)/2;
 return[{x:a.x-nx*push,y:a.y-ny*push,vx:a.vx*.35,vy:a.vy*.35,mine:a.mine},
        {x:b.x+nx*push,y:b.y+ny*push,vx:b.vx+nx*Math.hypot(a.vx,a.vy)*.55,
         vy:b.vy+ny*Math.hypot(a.vx,a.vy)*.55,mine:b.mine}]}
var api={stepStone:stepStone,distToHouse:distToHouse,endScore:endScore,collide:collide};
if(typeof module!=='undefined')module.exports=api;root.GraniteCurling=api})(typeof window!=='undefined'?window:this);
