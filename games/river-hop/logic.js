(function(root){'use strict';
// rows 0=goal bank,1-3 river(logs),4 median,5-8 road(cars),9 start bank. cols 0..9
function wrap(x,w){return((x%w)+w)%w}
function overlaps(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x}
function laneSpeed(base,level){return base*(1+(level-1)*0.18)}
function makeLanes(level){var s=function(v){return laneSpeed(v,level)};
 return[
  {row:1,type:'log',dir:1,speed:s(0.9),len:3,gap:4,off:0},
  {row:2,type:'log',dir:-1,speed:s(1.25),len:2,gap:3.4,off:2},
  {row:3,type:'log',dir:1,speed:s(0.7),len:4,gap:5,off:5},
  {row:5,type:'car',dir:-1,speed:s(1.6),len:1.6,gap:4.2,off:1},
  {row:6,type:'car',dir:1,speed:s(2.1),len:1.6,gap:5,off:4},
  {row:7,type:'car',dir:-1,speed:s(1.3),len:2.4,gap:5.4,off:0},
  {row:8,type:'car',dir:1,speed:s(1.8),len:1.6,gap:4.6,off:3}]}
function items(lane,t,cols){var period=lane.len+lane.gap,out=[];
 var shift=wrap(lane.off+lane.dir*lane.speed*t,period);
 for(var x=shift-period;x<cols+period;x+=period)out.push({x:x,w:lane.len});return out}
function onItem(lane,t,px,cols){return items(lane,t,cols).some(function(i){
 return overlaps({x:px+0.15,w:0.7},i)})}
function scoreFor(level,timeLeft){return 100+(level-1)*25+Math.max(0,Math.round(timeLeft))}
var api={wrap:wrap,overlaps:overlaps,laneSpeed:laneSpeed,makeLanes:makeLanes,
 items:items,onItem:onItem,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.RiverHop=api})(typeof window!=='undefined'?window:this);
