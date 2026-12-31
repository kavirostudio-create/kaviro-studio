(function(root){
function make(rng){rng=rng||Math.random;
 return{arrows:10,score:0,shots:0,last:null,wind:0,target:null,rng:null,
  _rng:rng};}
function newTarget(s){const rng=s._rng||Math.random;
 s.target={x:430+rng()*150,y:120+rng()*150,r:46};
 s.wind=Math.round((rng()*2-1)*30);return s.target;}
function start(s){s.arrows=10;s.score=0;s.shots=0;s.last=null;newTarget(s);return s;}
function simulate(s,angleDeg,power){
 const a=angleDeg*Math.PI/180,v=180+power*4.2;
 let x=60,y=300,vx=Math.cos(a)*v,vy=-Math.sin(a)*v;const pts=[[x,y]],dt=0.02;
 for(let t=0;t<4;t+=dt){vx+=s.wind*dt;vy+=260*dt;x+=vx*dt;y+=vy*dt;pts.push([x,y]);
  if(y>=330||x>660)break;}
 return pts;}
function ringScore(dist,r){if(dist<=r*0.22)return 10;if(dist<=r*0.45)return 8;
 if(dist<=r*0.7)return 5;if(dist<=r)return 2;return 0;}
function shoot(s,angleDeg,power){
 if(s.arrows<=0)return null;
 const pts=simulate(s,angleDeg,power);let best=1e9,bp=pts[pts.length-1];
 for(const p of pts){const d=Math.hypot(p[0]-s.target.x,p[1]-s.target.y);
  if(d<best){best=d;bp=p;}}
 const ptsScore=ringScore(best,s.target.r);
 s.arrows--;s.shots++;s.score+=ptsScore;
 s.last={points:ptsScore,dist:Math.round(best),at:bp,path:pts};
 if(s.arrows>0)newTarget(s);
 return s.last;}
function over(s){return s.arrows<=0;}
function rating(s){if(s.score>=80)return 'Topaz champion — the range is yours!';
 if(s.score>=55)return 'Sharp shooting.';if(s.score>=30)return 'A solid quiver.';
 return 'The wind wins this round — shoot again.';}
const api={make,start,newTarget,simulate,ringScore,shoot,over,rating};
if(typeof module!=='undefined')module.exports=api;root.ArcheryLogic=api
})(typeof window!=='undefined'?window:globalThis);
