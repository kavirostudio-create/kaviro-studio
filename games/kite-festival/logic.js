(function(root){'use strict';
function stepKite(s,holding,wind,dt){var vy=s.vy+(holding?-340:230)*dt+wind*dt;
 vy=Math.max(-260,Math.min(300,vy));
 return{y:Math.max(34,Math.min(406,s.y+vy*dt)),vy:vy}}
function gustAt(t){return Math.sin(t*0.7)*90+Math.sin(t*1.9)*45}
function ringHit(kiteY,ring){return Math.abs(kiteY-ring.y)<34}
function cloudHit(kiteY,cloud){return Math.abs(kiteY-cloud.y)<40}
var api={stepKite:stepKite,gustAt:gustAt,ringHit:ringHit,cloudHit:cloudHit};
if(typeof module!=='undefined')module.exports=api;root.KiteFestival=api})(typeof window!=='undefined'?window:this);
