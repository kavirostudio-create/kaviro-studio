(function(root){
const W=360,H=480,R=9,HOLE_R=13;
const HOLES=[
 {tee:[70,410],hole:[290,80],par:2,walls:[[150,210,24,150]]},
 {tee:[60,90],hole:[300,400],par:3,walls:[[110,180,170,22],[60,320,170,22]]},
 {tee:[180,430],hole:[180,60],par:3,walls:[[40,300,120,22],[200,190,120,22],[40,110,90,22]]}];
function make(hole){const h=HOLES[hole||0];
 return{hole:hole||0,x:h.tee[0],y:h.tee[1],vx:0,vy:0,
  hx:h.hole[0],hy:h.hole[1],par:h.par,walls:h.walls,
  strokes:0,moving:false,sunk:false};}
function shoot(s,angle,power){if(s.moving||s.sunk)return false;
 const p=Math.max(40,Math.min(560,power));
 s.vx=Math.cos(angle)*p;s.vy=Math.sin(angle)*p;
 s.strokes++;s.moving=true;return true;}
function step(s,dt){if(!s.moving||s.sunk)return s;
 const sub=4,h=dt/sub;
 for(let i=0;i<sub;i++){
  s.x+=s.vx*h;s.y+=s.vy*h;
  if(s.x<R){s.x=R;s.vx=Math.abs(s.vx)*0.82;}
  if(s.x>W-R){s.x=W-R;s.vx=-Math.abs(s.vx)*0.82;}
  if(s.y<R){s.y=R;s.vy=Math.abs(s.vy)*0.82;}
  if(s.y>H-R){s.y=H-R;s.vy=-Math.abs(s.vy)*0.82;}
  for(const w of s.walls){
   if(s.x>w[0]-R&&s.x<w[0]+w[2]+R&&s.y>w[1]-R&&s.y<w[1]+w[3]+R){
    const left=Math.abs(s.x-(w[0]-R)),right=Math.abs(s.x-(w[0]+w[2]+R));
    const top=Math.abs(s.y-(w[1]-R)),bot=Math.abs(s.y-(w[1]+w[3]+R));
    const m=Math.min(left,right,top,bot);
    if(m===left){s.x=w[0]-R;s.vx=-Math.abs(s.vx)*0.82;}
    else if(m===right){s.x=w[0]+w[2]+R;s.vx=Math.abs(s.vx)*0.82;}
    else if(m===top){s.y=w[1]-R;s.vy=-Math.abs(s.vy)*0.82;}
    else{s.y=w[1]+w[3]+R;s.vy=Math.abs(s.vy)*0.82;}}}
  const speed=Math.hypot(s.vx,s.vy);
  const d=Math.hypot(s.x-s.hx,s.y-s.hy);
  if(d<HOLE_R&&speed<260){s.sunk=true;s.moving=false;
   s.x=s.hx;s.y=s.hy;s.vx=s.vy=0;return s;}
  const fr=Math.exp(-1.15*h);s.vx*=fr;s.vy*=fr;
  if(Math.hypot(s.vx,s.vy)<9){s.vx=s.vy=0;s.moving=false;break;}}
 return s;}
function verdict(strokes,par){const d=strokes-par;
 if(strokes===1)return 'Hole in one!';if(d<=-2)return 'Eagle!';
 if(d===-1)return 'Birdie!';if(d===0)return 'Par. Clean.';
 if(d===1)return 'Bogey.';return '+'+d+'. The green wins this time.';}
const api={W,H,R,HOLE_R,HOLES,make,shoot,step,verdict};
if(typeof module!=='undefined')module.exports=api;root.GolfLogic=api
})(typeof window!=='undefined'?window:globalThis);
