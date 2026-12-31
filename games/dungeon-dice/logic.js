(function(root){'use strict';
var N=8;
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;
 return s/4294967296}}
function roll(rand,sides){return 1+Math.floor(rand()*(sides||6))}
function key(x,y){return x+','+y}
function makeLevel(seed,depth){var rand=rng(seed),walls={},enemies=[],i,x,y;
 for(i=0;i<10+depth;i++){x=Math.floor(rand()*N);y=Math.floor(rand()*N);
  if((x===0&&y===N-1)||(x===N-1&&y===0))continue;walls[key(x,y)]=1}
 var free=function(x,y){return!walls[key(x,y)]&&!(x===0&&y===N-1)&&!(x===N-1&&y===0)&&
  !enemies.some(function(e){return e.x===x&&e.y===y})};
 for(i=0;i<3+depth;i++){var tries=0;do{x=Math.floor(rand()*N);y=Math.floor(rand()*N);tries++}
  while(!free(x,y)&&tries<60);if(tries<60)enemies.push({x:x,y:y,hp:4+depth*2})}
 var place=function(){var t=0;do{x=Math.floor(rand()*N);y=Math.floor(rand()*N);t++}
  while(!free(x,y)&&t<60);return{x:x,y:y}};
 return{walls:walls,enemies:enemies,keyPos:place(),potion:place(),
  player:{x:0,y:N-1},exit:{x:N-1,y:0},depth:depth}}
function enemyStep(e,player,walls,others){var opts=[[1,0],[-1,0],[0,1],[0,-1]]
 .map(function(d){return{x:e.x+d[0],y:e.y+d[1]}})
 .filter(function(p){return p.x>=0&&p.y>=0&&p.x<N&&p.y<N&&!walls[key(p.x,p.y)]&&
  !others.some(function(o){return o!==e&&o.x===p.x&&o.y===p.y})});
 if(!opts.length)return e;
 opts.sort(function(a,b){return(Math.abs(a.x-player.x)+Math.abs(a.y-player.y))-
  (Math.abs(b.x-player.x)+Math.abs(b.y-player.y))});
 var best=opts[0];
 return Math.abs(best.x-player.x)+Math.abs(best.y-player.y)<
  Math.abs(e.x-player.x)+Math.abs(e.y-player.y)?{x:best.x,y:best.y,hp:e.hp}:e}
function adjacent(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y)===1}
var api={N:N,rng:rng,roll:roll,makeLevel:makeLevel,enemyStep:enemyStep,adjacent:adjacent,key:key};
if(typeof module!=='undefined')module.exports=api;root.DungeonDice=api})(typeof window!=='undefined'?window:this);
