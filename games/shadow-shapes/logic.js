(function(root){'use strict';
var SHAPES=[[[0,-52],[40,30],[12,30],[12,52],[-16,52],[-16,8],[-42,8]],
[[0,-54],[18,-16],[54,-16],[26,8],[38,48],[0,24],[-38,48],[-26,8],[-54,-16],[-18,-16]],
[[-48,38],[-48,-6],[-14,-6],[-14,-44],[20,-44],[20,-6],[48,-6],[48,38]],
[[0,-56],[44,34],[-44,34],[-14,34],[-14,6],[14,6],[14,34]],
[[-50,-30],[28,-30],[28,-52],[52,0],[28,52],[28,30],[-50,30]]];
function angleDiff(a,b){var d=(a-b)%360;if(d>180)d-=360;if(d<-180)d+=360;return Math.abs(d)}
function judge(targetAngle,yourAngle,targetFlip,yourFlip){
 return angleDiff(targetAngle,yourAngle)<=10&&targetFlip===yourFlip}
function rotatePoint(p,deg,flip){var r=deg*Math.PI/180,x=flip?-p[0]:p[0],y=p[1];
 return[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]}
function scoreFor(secondsUsed){return Math.max(40,300-secondsUsed*12)}
var api={SHAPES:SHAPES,angleDiff:angleDiff,judge:judge,rotatePoint:rotatePoint,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.ShadowShapes=api})(typeof window!=='undefined'?window:this);
