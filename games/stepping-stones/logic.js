(function(root){
const GRAVITY=1500,JUMP=620,SPEED=230;
function step(p,input,dt,platforms){p.vx=(input.right?SPEED:0)-(input.left?SPEED:0);
  if(input.jump&&p.grounded){p.vy=-JUMP;p.grounded=false}
  const prevBottom=p.y+p.h;
  p.vy+=GRAVITY*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.grounded=false;
  if(p.vy>=0)for(const pl of platforms){
    if(p.x+p.w>pl.x&&p.x<pl.x+pl.w&&prevBottom<=pl.y+1&&p.y+p.h>=pl.y){
      p.y=pl.y-p.h;p.vy=0;p.grounded=true}}
  if(p.x<0)p.x=0;
  return p}
function overlaps(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function collect(player,items){let got=0;
  for(const it of items){if(!it.taken&&overlaps(player,it)){it.taken=true;got++}}
  return got}
function makeLevel(level){const platforms=[{x:0,y:400,w:150,h:16}];let x=170,y=400;
  for(let i=0;i<6+level;i++){y=Math.max(180,Math.min(400,y+((i%3)-1)*55));
    const w=Math.max(70,130-level*10-i*4);
    platforms.push({x:x,y:y,w:w,h:16});x+=w+75+level*8}
  platforms.push({x:x,y:360,w:150,h:16});
  const stars=platforms.slice(1,-1).map(p=>({x:p.x+p.w/2-9,y:p.y-42,w:18,h:18,taken:false}));
  return{platforms:platforms,stars:stars,goal:{x:x+95,y:300,w:26,h:60},width:x+150}}
const api={step,overlaps,collect,makeLevel,GRAVITY,JUMP,SPEED};
if(typeof module!=='undefined')module.exports=api;root.StonesLogic=api
})(typeof window!=='undefined'?window:globalThis);
