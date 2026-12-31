(function(root){
// dirs: 0=N 1=E 2=S 3=W ; tile types: 'I' straight (N-S), 'L' elbow (N-E)
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
function connections(tile){const base=tile.type==='I'?[0,2]:[0,1];
 return base.map(d=>(d+tile.rot)%4);}
function make(rng){rng=rng||Math.random;const W=5,H=5;
 // monotonic path from left edge (row 2) to right edge
 let y=2;const path=[[0,y]];const seen=new Set(['0,'+y]);
 for(let x=1;x<W;x++){const dy=rng()<0.4?(rng()<0.5?-1:1):0;
  const ny=Math.max(0,Math.min(H-1,y+dy));
  if(ny!==y&&!seen.has((x-1)+','+ny)){path.push([x-1,ny]);seen.add((x-1)+','+ny);y=ny;}
  path.push([x,y]);seen.add(x+','+y);}
 const tiles=[];
 for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++)
  tiles.push({x:xx,y:yy,type:rng()<0.5?'I':'L',rot:Math.floor(rng()*4),sol:null});
 const at=(x,y)=>tiles[y*W+x];
 path.forEach(([x,y],i)=>{
  const need=new Set();
  if(i===0)need.add(3);else{const p=path[i-1];
   need.add(DIRS.findIndex(d=>x+d[0]===p[0]&&y+d[1]===p[1]));}
  if(i===path.length-1)need.add(1);else{const n=path[i+1];
   need.add(DIRS.findIndex(d=>x+d[0]===n[0]&&y+d[1]===n[1]));}
  const dirs=[...need];
  const t=at(x,y);
  t.type=(dirs.length===2&&(dirs[0]+2)%4===dirs[1])?'I':'L';
  for(let r=0;r<4;r++){t.rot=r;
   const c=connections(t);
   if(dirs.every(d=>c.includes(d))&&c.length===dirs.length){t.sol=r;break;}}
  t.rot=(t.sol+1+Math.floor(rng()*3))%4; // start scrambled
 });
 const s={W,H,tiles,path,moves:0,sourceRow:path[0][1],exitRow:path[path.length-1][1]};
 if(won(s)){const t=at(path[1][0],path[1][1]);t.rot=(t.rot+1)%4;}
 return s;}
function flow(s){const reached=new Set();const start=s.tiles[s.sourceRow*s.W];
 if(!connections(start).includes(3))return reached;
 const queue=[start];reached.add(start.x+','+start.y);
 while(queue.length){const t=queue.shift();
  for(const d of connections(t)){const nx=t.x+DIRS[d][0],ny=t.y+DIRS[d][1];
   if(nx<0||ny<0||nx>=s.W||ny>=s.H)continue;
   const n=s.tiles[ny*s.W+nx];
   if(reached.has(nx+','+ny))continue;
   if(!connections(n).includes((d+2)%4))continue;
   reached.add(nx+','+ny);queue.push(n);}}
 return reached;}
function won(s){const exit=s.tiles[s.exitRow*s.W+(s.W-1)];
 return flow(s).has(exit.x+','+exit.y)&&connections(exit).includes(1);}
function rotate(s,x,y){const t=s.tiles[y*s.W+x];t.rot=(t.rot+1)%4;s.moves++;return t;}
function solve(s){s.tiles.forEach(t=>{if(t.sol!==null)t.rot=t.sol;});return s;}
function rating(s){if(s.moves<=8)return 'Master plumber of jade!';
 if(s.moves<=14)return 'Smooth flow, steady hand.';
 if(s.moves<=22)return 'The water found its way.';
 return 'Flooded, but victorious.';}
const api={DIRS,connections,make,flow,won,rotate,solve,rating};
if(typeof module!=='undefined')module.exports=api;root.PipesLogic=api
})(typeof window!=='undefined'?window:globalThis);
