(function(root){
function make(w,h){return{w:w||640,h:h||400,ball:{x:(w||640)/2,y:(h||400)/2,vx:260,vy:150,r:9},
 left:{y:(h||400)/2,h:84},right:{y:(h||400)/2,h:84},scoreL:0,scoreR:0}}
function step(s,dt,input){input=input||{};const b=s.ball;
 if(input.up)s.left.y-=380*dt;if(input.down)s.left.y+=380*dt;
 if(input.pointerY!=null)s.left.y=input.pointerY;
 s.left.y=clamp(s.left.y,s.left.h/2,s.h-s.left.h/2);
 const aiSpeed=300;const diff=b.y-s.right.y;
 s.right.y+=clamp(diff,-aiSpeed*dt,aiSpeed*dt);
 s.right.y=clamp(s.right.y,s.right.h/2,s.h-s.right.h/2);
 b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)}
 if(b.y>s.h-b.r){b.y=s.h-b.r;b.vy=-Math.abs(b.vy)}
 if(b.x-b.r<24&&Math.abs(b.y-s.left.y)<s.left.h/2&&b.vx<0){
  b.x=24+b.r;b.vx=Math.abs(b.vx)*1.04;b.vy+=(b.y-s.left.y)*4}
 if(b.x+b.r>s.w-24&&b.x<s.w&&Math.abs(b.y-s.right.y)<s.right.h/2&&b.vx>0){
  b.x=s.w-24-b.r;b.vx=-Math.abs(b.vx)*1.04;b.vy+=(b.y-s.right.y)*4}
 b.vy=clamp(b.vy,-520,520);
 if(b.x<-20){s.scoreR++;serve(s,1)}
 if(b.x>s.w+20){s.scoreL++;serve(s,-1)}
 return s}
function serve(s,dir){s.ball.x=s.w/2;s.ball.y=s.h/2;s.ball.vx=260*dir;s.ball.vy=150}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function winner(s,target){target=target||7;
 if(s.scoreL>=target)return'left';if(s.scoreR>=target)return'right';return null}
const api={make,step,serve,clamp,winner};
if(typeof module!=='undefined')module.exports=api;root.PongLogic=api
})(typeof window!=='undefined'?window:globalThis);
