(function(root){
const W=360,H=520;
const BUMPERS=[{x:90,y:130,r:26,pts:100},{x:270,y:130,r:26,pts:100},
 {x:180,y:220,r:30,pts:250},{x:70,y:300,r:20,pts:50},{x:290,y:300,r:20,pts:50}];
function make(){return{x:330,y:460,vx:0,vy:0,r:10,score:0,balls:3,launched:false,
 flipL:false,flipR:false,flash:-1};}
function launch(s,power){if(s.launched||s.balls<=0)return false;
 s.x=330;s.y=460;s.vx=-30;s.vy=-(520+(power||0.7)*260);s.launched=true;return true;}
function step(s,dt){
 if(!s.launched)return s;
 s.vy+=620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.flash=-1;
 // walls (right wall is the launch lane above y=430)
 if(s.x<s.r){s.x=s.r;s.vx=Math.abs(s.vx)*0.85;}
 const rightWall=(s.y>430&&s.vy>0)?W-s.r:W-34;
 if(s.x>rightWall){s.x=rightWall;s.vx=-Math.abs(s.vx)*0.85;}
 if(s.y<s.r){s.y=s.r;s.vy=Math.abs(s.vy)*0.85;}
 // bumpers
 BUMPERS.forEach((b,i)=>{const dx=s.x-b.x,dy=s.y-b.y,d=Math.hypot(dx,dy);
  if(d<b.r+s.r&&d>0){const nx=dx/d,ny=dy/d;
   s.x=b.x+nx*(b.r+s.r);s.y=b.y+ny*(b.r+s.r);
   const dot=s.vx*nx+s.vy*ny;
   s.vx=(s.vx-2*dot*nx)*0.9+nx*180;s.vy=(s.vy-2*dot*ny)*0.9+ny*180;
   s.score+=b.pts;s.flash=i;}});
 // flippers: zones near bottom
 const flip=(active,cx)=>{if(active&&s.y>452&&s.y<492&&Math.abs(s.x-cx)<32&&s.vy>0){
   s.vy=-560;s.vx+=(s.x-cx)*7;s.score+=10;return true;}return false;};
 flip(s.flipL,118);flip(s.flipR,222);
 // sloped floor guides toward flippers (outside drain gap 150..190)
 if(s.y>H-24&&s.vy>0&&!(s.x>150&&s.x<190)&&s.x<W-34){
  s.y=H-24;s.vy=-Math.abs(s.vy)*0.35;
  s.vx+=(s.x<170?60:-60)*dt*8;}
 // drain
 if(s.y>H+16){s.balls--;s.launched=false;s.x=330;s.y=460;s.vx=s.vy=0;}
 return s;}
function over(s){return s.balls<=0&&!s.launched;}
function rating(s){if(s.score>=5000)return 'Platinum wizard!';
 if(s.score>=2500)return 'High roller.';if(s.score>=1000)return 'Nice table work.';
 return 'The drain is hungry — launch again.';}
const api={make,launch,step,over,rating,BUMPERS,W,H};
if(typeof module!=='undefined')module.exports=api;root.PinballLogic=api
})(typeof window!=='undefined'?window:globalThis);
