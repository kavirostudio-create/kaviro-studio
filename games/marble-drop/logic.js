(function(root){
const SLOTS=[10,25,50,100,250,100,50,25,10];
function pegs(w,h){const p=[];for(let r=0;r<8;r++)for(let c=0;c<9;c++){const x=60+c*((w-120)/8)+(r%2?18:-18);p.push({x:x,y:90+r*((h-190)/7),r:7})}return p}
function step(b,pegsList,dt,h){b.vy+=620*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
 for(const p of pegsList){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy),min=b.r+p.r;
  if(d>0&&d<min){const nx=dx/d,ny=dy/d;b.x=p.x+nx*min;b.y=p.y+ny*min;
   const dot=b.vx*nx+b.vy*ny;if(dot<0){b.vx-=1.72*dot*nx;b.vy-=1.72*dot*ny;b.vx*=0.92;b.vy*=0.92}}}
 if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*0.8} if(b.x>640-b.r){b.x=640-b.r;b.vx=-Math.abs(b.vx)*0.8}
 return b.y>=h-28}
function slotAt(x,w){return Math.max(0,Math.min(8,Math.floor(x/(w/9))))}
function scoreAt(x,w){return SLOTS[slotAt(x,w)]}
const api={SLOTS,pegs,step,slotAt,scoreAt};
if(typeof module!=='undefined')module.exports=api;root.MarbleLogic=api
})(typeof window!=='undefined'?window:globalThis);
