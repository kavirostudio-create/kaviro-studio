(function(root){
const W=640,H=360,R=13,POCKET=24;
const POCKETS=[[24,24],[W/2,18],[W-24,24],[24,H-24],[W/2,H-18],[W-24,H-24]];
function make(){return{cue:{x:150,y:H/2,vx:0,vy:0},
balls:[{x:430,y:180,c:'#c0392b',n:3,vx:0,vy:0},{x:462,y:162,c:'#2471a3',n:2,vx:0,vy:0},{x:462,y:198,c:'#d4ac0d',n:1,vx:0,vy:0},
{x:494,y:180,c:'#7d3c98',n:4,vx:0,vy:0},{x:526,y:162,c:'#229954',n:6,vx:0,vy:0},{x:526,y:198,c:'#ca6f1e',n:5,vx:0,vy:0}],
score:0,shots:0,moving:false,over:false};}
function shoot(s,angle,power){if(s.moving||s.over)return false;const p=Math.max(60,Math.min(620,power));
s.cue.vx=Math.cos(angle)*p;s.cue.vy=Math.sin(angle)*p;s.moving=true;s.shots++;return true;}
function all(s){return[s.cue,...s.balls];}
function step(s,dt){if(!s.moving)return;const bs=all(s);
 for(const b of bs){b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)*0.86;}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)*0.86;}
  if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)*0.86;}if(b.y>H-R){b.y=H-R;b.vy=-Math.abs(b.vy)*0.86;}
  const f=Math.pow(0.35,dt);b.vx*=f;b.vy*=f;if(Math.hypot(b.vx,b.vy)<7){b.vx=0;b.vy=0;}}
 for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],b=bs[j];
  let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(d>0&&d<2*R){dx/=d;dy/=d;const overlap=2*R-d;a.x-=dx*overlap/2;a.y-=dy*overlap/2;b.x+=dx*overlap/2;b.y+=dy*overlap/2;
   const va=a.vx*dx+a.vy*dy,vb=b.vx*dx+b.vy*dy,diff=vb-va;
   a.vx+=diff*dx;a.vy+=diff*dy;b.vx-=diff*dx;b.vy-=diff*dy;}}
 s.balls=s.balls.filter(b=>{const sunk=POCKETS.some(p=>Math.hypot(b.x-p[0],b.y-p[1])<POCKET);
  if(sunk)s.score+=b.n*10;return!sunk;});
 if(POCKETS.some(p=>Math.hypot(s.cue.x-p[0],s.cue.y-p[1])<POCKET)){
  s.score=Math.max(0,s.score-15);s.cue={x:150,y:H/2,vx:0,vy:0};}
 if(all(s).every(b=>b.vx===0&&b.vy===0)){s.moving=false;if(!s.balls.length)s.over=true;}}
function rating(s){if(!s.over)return 'Pot all six jewel balls. Cue ball in a pocket costs 15.';
 if(s.shots<=4)return 'Master of the velvet!';if(s.shots<=8)return 'Sharp cue work.';return 'Table cleared — that counts.';}
const api={W,H,R,POCKETS,make,shoot,step,rating};
if(typeof module!=='undefined')module.exports=api;root.BilliardsLogic=api;
})(typeof window!=='undefined'?window:globalThis);
