(function(root){'use strict';
// world: floor y=H, ceiling y=0. player fixed x, gravity g=+1 (falls down) or -1.
function stepPlayer(p,dt,H){var vy=p.vy+p.g*2600*dt,y=p.y+vy*dt,r=p.r;
 if(y>H-r){y=H-r;vy=0}if(y<r){y=r;vy=0}
 return{x:p.x,y:y,vy:vy,g:p.g,r:r,grounded:(y===H-r||y===r)}}
function flip(p){return Object.assign({},p,{g:-p.g,vy:p.vy*0.25})}
function rectHit(px,py,r,rect){var cx=Math.max(rect.x,Math.min(px,rect.x+rect.w));
 var cy=Math.max(rect.y,Math.min(py,rect.y+rect.h));
 var dx=px-cx,dy=py-cy;return dx*dx+dy*dy<(r*0.82)*(r*0.82)}
function speedAt(distance){return Math.min(560,300+distance*0.012)}
function spawnGap(rng,speed){return speed*(0.85+rng()*0.55)}
function scoreFor(distance,coins){return Math.floor(distance/50)+coins*25}
var api={stepPlayer:stepPlayer,flip:flip,rectHit:rectHit,speedAt:speedAt,
 spawnGap:spawnGap,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.GravityFlip=api})(typeof window!=='undefined'?window:this);
