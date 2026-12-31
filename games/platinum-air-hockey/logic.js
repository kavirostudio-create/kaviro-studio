(function(root){
// Vertical air hockey: you defend the bottom goal, the house the top. First to 7.
const W=420,H=640,PUCK_R=14,PAD_R=30,GOAL_W=150,WIN=7;
function make(){return{puck:{x:W/2,y:H/2,vx:140,vy:260},
  player:{x:W/2,y:H-70},house:{x:W/2,y:70},score:[0,0],over:false,winner:null,goalFlash:0};}
function resetPuck(s,toward){s.puck={x:W/2,y:H/2,vx:(Math.random()*160-80),vy:toward*300};}
function clampPad(p,top){p.x=Math.max(PAD_R,Math.min(W-PAD_R,p.x));
  p.y=top?Math.max(PAD_R,Math.min(H/2-PAD_R,p.y)):Math.max(H/2+PAD_R,Math.min(H-PAD_R,p.y));return p;}
function movePlayer(s,x,y){s.player.x=x;s.player.y=y;return clampPad(s.player,false);}
function aiStep(s,dt){const h=s.house,p=s.puck;
  const targetX=p.vy<0?p.x:W/2+(p.x-W/2)*0.35;
  const targetY=p.vy<0&&p.y<H/2?Math.max(70,p.y-46):84;
  const speed=330*dt;
  h.x+=Math.max(-speed,Math.min(speed,targetX-h.x));
  h.y+=Math.max(-speed,Math.min(speed,targetY-h.y));
  return clampPad(h,true);}
function hitPad(s,pad){const p=s.puck;const dx=p.x-pad.x,dy=p.y-pad.y;
  const d=Math.hypot(dx,dy),min=PUCK_R+PAD_R;
  if(d>=min||d===0)return false;
  const nx=dx/d,ny=dy/d;p.x=pad.x+nx*min;p.y=pad.y+ny*min;
  const dot=p.vx*nx+p.vy*ny;
  if(dot<0){p.vx-=2*dot*nx;p.vy-=2*dot*ny;}
  const sp=Math.hypot(p.vx,p.vy),want=Math.min(760,Math.max(340,sp*1.06));
  if(sp>0){p.vx=p.vx/sp*want;p.vy=p.vy/sp*want;}
  return true;}
function step(s,dt){
  if(s.over)return{goal:null};
  aiStep(s,dt);
  const p=s.puck;p.x+=p.vx*dt;p.y+=p.vy*dt;
  const walls=()=>{ // a paddle shove must never push the puck through a wall
    if(p.x<PUCK_R){p.x=PUCK_R;p.vx=Math.abs(p.vx);}
    if(p.x>W-PUCK_R){p.x=W-PUCK_R;p.vx=-Math.abs(p.vx);}
    const inGoal=Math.abs(p.x-W/2)<GOAL_W/2;
    if(p.y<PUCK_R&&!inGoal){p.y=PUCK_R;p.vy=Math.abs(p.vy);}
    if(p.y>H-PUCK_R&&!inGoal){p.y=H-PUCK_R;p.vy=-Math.abs(p.vy);}};
  walls();hitPad(s,s.player);hitPad(s,s.house);walls();
  let goal=null;
  if(p.y<-PUCK_R){goal=0;s.score[0]++;resetPuck(s,1);}
  else if(p.y>H+PUCK_R){goal=1;s.score[1]++;resetPuck(s,-1);}
  if(goal!==null){s.goalFlash=0.6;
    if(s.score[goal]>=WIN){s.over=true;s.winner=goal;}}
  if(s.goalFlash>0)s.goalFlash-=dt;
  return{goal};
}
function rating(s){if(!s.over)return'';
  return s.winner===0?'Platinum champion of the rink!':'The house takes the rink. Rematch?';}
const api={W,H,PUCK_R,PAD_R,GOAL_W,WIN,make,movePlayer,aiStep,hitPad,step,clampPad,rating};
if(typeof module!=='undefined')module.exports=api;root.AirHockeyLogic=api;
})(typeof window!=='undefined'?window:globalThis);
