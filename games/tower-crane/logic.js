(function(root){'use strict';
function hookX(trolleyX,t){return trolleyX+Math.sin(t*1.7)*64}
function judgeDrop(blockX,topX,blockW){var off=Math.abs(blockX-topX);
 if(off<=blockW*0.28)return'stable';if(off<=blockW*0.55)return'wobbly';return'fall'}
function scoreFor(height,wobbles){return height*120-wobbles*35}
function trolleyStep(x,dir,dt){return Math.max(90,Math.min(590,x+dir*230*dt))}
var api={hookX:hookX,judgeDrop:judgeDrop,scoreFor:scoreFor,trolleyStep:trolleyStep};
if(typeof module!=='undefined')module.exports=api;root.TowerCrane=api})(typeof window!=='undefined'?window:this);
