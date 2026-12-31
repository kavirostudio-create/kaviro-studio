(function(root){'use strict';
// Polarity physics: each magnet pulls (+1) or pushes (-1) the steel ball.
// Force falls off with distance and is capped so close passes stay playable.
function stepBall(ball,magnets,dt,W,H){
  var ax=0,ay=140; // gentle lab gravity
  magnets.forEach(function(m){
    var dx=m.x-ball.x,dy=m.y-ball.y;
    var d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1;
    var f=m.polarity*Math.min(2600,900000/Math.max(d2,900));
    ax+=dx/d*f;ay+=dy/d*f;
  });
  var vx=(ball.vx+ax*dt)*0.995,vy=(ball.vy+ay*dt)*0.995;
  var x=ball.x+vx*dt,y=ball.y+vy*dt,r=ball.r;
  if(x<r){x=r;vx=Math.abs(vx)*0.55}
  if(x>W-r){x=W-r;vx=-Math.abs(vx)*0.55}
  if(y<r){y=r;vy=Math.abs(vy)*0.55}
  if(y>H-r){y=H-r;vy=-Math.abs(vy)*0.55}
  return{x:x,y:y,vx:vx,vy:vy,r:r};
}
function flip(magnet){return Object.assign({},magnet,{polarity:-magnet.polarity})}
function touches(ball,zone){
  var dx=ball.x-zone.x,dy=ball.y-zone.y,rr=ball.r+zone.r;
  return dx*dx+dy*dy<rr*rr;
}
var LEVELS=[
 {ball:{x:70,y:70},goal:{x:600,y:290,r:30},voids:[{x:340,y:180,r:34}],
  magnets:[{x:340,y:70,polarity:1},{x:340,y:310,polarity:-1},{x:560,y:110,polarity:1}]},
 {ball:{x:70,y:310},goal:{x:600,y:70,r:30},voids:[{x:250,y:180,r:30},{x:470,y:200,r:30}],
  magnets:[{x:220,y:80,polarity:-1},{x:420,y:300,polarity:1},{x:580,y:210,polarity:-1}]},
 {ball:{x:340,y:60},goal:{x:340,y:320,r:28},voids:[{x:200,y:200,r:32},{x:480,y:200,r:32},{x:340,y:190,r:26}],
  magnets:[{x:110,y:190,polarity:1},{x:570,y:190,polarity:1},{x:340,y:330,polarity:-1}]}
];
function scoreFor(level,seconds,flips){
  return Math.max(50,600+level*250-Math.floor(seconds)*6-flips*8);
}
var api={stepBall:stepBall,flip:flip,touches:touches,LEVELS:LEVELS,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.MagnetLab=api})(typeof window!=='undefined'?window:this);
