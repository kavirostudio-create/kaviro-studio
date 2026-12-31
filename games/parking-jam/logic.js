(function(root){'use strict';
var N=6,EXIT_ROW=2;
// car: {x,y,len,dir:'h'|'v',hero?}  hero is len2 horizontal on EXIT_ROW; solved when x=4
function cells(car){var out=[];for(var i=0;i<car.len;i++)
 out.push(car.dir==='h'?[car.x+i,car.y]:[car.x,car.y+i]);return out}
function occupied(cars,except){var s={};cars.forEach(function(car,i){if(i===except)return;
 cells(car).forEach(function(p){s[p[0]+','+p[1]]=1})});return s}
function canMove(cars,i,dx,dy){var car=cars[i];
 if(car.dir==='h'&&dy!==0)return false;if(car.dir==='v'&&dx!==0)return false;
 var nx=car.x+dx,ny=car.y+dy;
 if(nx<0||ny<0)return false;
 if(car.dir==='h'&&nx+car.len>N)return false;
 if(car.dir==='v'&&ny+car.len>N)return false;
 var occ=occupied(cars,i);
 return cells({x:nx,y:ny,len:car.len,dir:car.dir}).every(function(p){return!occ[p[0]+','+p[1]]})}
function move(cars,i,dx,dy){if(!canMove(cars,i,dx,dy))return null;
 return cars.map(function(car,j){return j===i?Object.assign({},car,{x:car.x+dx,y:car.y+dy}):car})}
function solved(cars){var h=cars.find(function(c){return c.hero});
 return!!h&&h.y===EXIT_ROW&&h.x+h.len>=N}
var LEVELS=[
 [{x:0,y:2,len:2,dir:'h',hero:1},{x:3,y:1,len:3,dir:'v'},{x:0,y:0,len:2,dir:'h'},
  {x:5,y:0,len:2,dir:'v'},{x:1,y:4,len:3,dir:'h'},{x:4,y:5,len:2,dir:'h'}],
 [{x:1,y:2,len:2,dir:'h',hero:1},{x:3,y:0,len:3,dir:'v'},{x:4,y:3,len:2,dir:'v'},
  {x:0,y:0,len:2,dir:'h'},{x:0,y:4,len:2,dir:'v'},{x:2,y:5,len:3,dir:'h'},
  {x:5,y:0,len:2,dir:'v'}],
 [{x:0,y:2,len:2,dir:'h',hero:1},{x:2,y:1,len:3,dir:'v'},{x:4,y:0,len:2,dir:'v'},
  {x:3,y:4,len:3,dir:'h'},{x:0,y:5,len:2,dir:'h'},{x:5,y:3,len:3,dir:'v'},
  {x:3,y:0,len:2,dir:'h'}]];
var api={N:N,EXIT_ROW:EXIT_ROW,cells:cells,canMove:canMove,move:move,solved:solved,LEVELS:LEVELS};
if(typeof module!=='undefined')module.exports=api;root.ParkingJam=api})(typeof window!=='undefined'?window:this);
