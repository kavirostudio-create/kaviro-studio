(function(root){'use strict';
function step(s,input,dt){var vx=s.vx,vy=s.vy,fuel=s.fuel;
 vy+=55*dt; // gravity px/s^2 (gentle moon)
 if(input.up&&fuel>0){vy-=150*dt;fuel=Math.max(0,fuel-22*dt)}
 if(input.left&&fuel>0){vx-=95*dt;fuel=Math.max(0,fuel-10*dt)}
 if(input.right&&fuel>0){vx+=95*dt;fuel=Math.max(0,fuel-10*dt)}
 return{x:s.x+vx*dt,y:s.y+vy*dt,vx:vx,vy:vy,fuel:fuel}}
function judgeLanding(vx,vy,onPad){var sp=Math.sqrt(vx*vx+vy*vy);
 if(!onPad)return sp<28?'rough':'crash';return sp<34?'safe':(sp<58?'hard':'crash')}
function scoreFor(verdict,fuel,seconds){var base={safe:1000,hard:450,rough:200,crash:0}[verdict]||0;
 return Math.max(0,base+Math.round(fuel*4)-seconds*3)}
var api={step:step,judgeLanding:judgeLanding,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.CometCourier=api})(typeof window!=='undefined'?window:this);
