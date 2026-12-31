(function(root){
const SYMBOLS=['☾','☀','✦','❀','♜','♞','⚓','♣','♥','♦','♠','✿','☘','⚜','✧','☯'];
function layout(){const tiles=[];let id=0;
 for(let r=0;r<4;r++)for(let c=0;c<8;c++)tiles.push({id:id++,x:c,y:r,z:0,sym:null,gone:false});
 for(let r=0;r<2;r++)for(let c=0;c<4;c++)tiles.push({id:id++,x:c+2,y:r+1,z:1,sym:null,gone:false});
 return tiles;}
function isFree(tiles,t){if(t.gone)return false;
 for(const o of tiles){if(o.gone||o.id===t.id)continue;
  if(o.z>t.z&&Math.abs(o.x-t.x)<1&&Math.abs(o.y-t.y)<1)return false;}
 let left=false,right=false;
 for(const o of tiles){if(o.gone||o.id===t.id||o.z!==t.z)continue;
  if(o.y===t.y&&o.x===t.x-1)left=true;
  if(o.y===t.y&&o.x===t.x+1)right=true;}
 return !left||!right;}
function make(rng){rng=rng||Math.random;
 for(let attempt=0;attempt<500;attempt++){
  const tiles=layout();const pool=tiles.slice();let symIdx=0;const order=[];let ok=true;
  while(pool.length){const free=pool.filter(t=>isFree(pool,t));
   if(free.length<2){ok=false;break;}
   const i=Math.floor(rng()*free.length);
   const j=(i+1+Math.floor(rng()*(free.length-1)))%free.length;
   const a=free[i],b=free[j];
   a.sym=b.sym=SYMBOLS[symIdx%SYMBOLS.length];symIdx++;
   order.push([a.id,b.id]);
   for(const t of[a,b]){t.gone=true;pool.splice(pool.indexOf(t),1);}}
  if(ok){tiles.forEach(t=>t.gone=false);
   return{tiles,moves:0,pairs:0,total:tiles.length/2,solution:order};}}
 throw new Error('mahjong generation failed');}
function remaining(s){return s.tiles.filter(t=>!t.gone).length;}
function tryPair(s,idA,idB){if(idA===idB)return false;
 const a=s.tiles[idA],b=s.tiles[idB];
 if(!a||!b||a.gone||b.gone)return false;
 if(a.sym!==b.sym)return false;
 if(!isFree(s.tiles,a)||!isFree(s.tiles,b))return false;
 a.gone=b.gone=true;s.moves++;s.pairs++;return true;}
function availablePairs(s){const free=s.tiles.filter(t=>isFree(s.tiles,t));let n=0;
 for(let i=0;i<free.length;i++)for(let j=i+1;j<free.length;j++)
  if(free[i].sym===free[j].sym)n++;
 return n;}
function hint(s){const free=s.tiles.filter(t=>isFree(s.tiles,t));
 for(let i=0;i<free.length;i++)for(let j=i+1;j<free.length;j++)
  if(free[i].sym===free[j].sym)return[free[i].id,free[j].id];
 return null;}
function won(s){return remaining(s)===0;}
function stuck(s){return !won(s)&&availablePairs(s)===0;}
const api={make,isFree,remaining,tryPair,availablePairs,hint,won,stuck,SYMBOLS};
if(typeof module!=='undefined')module.exports=api;root.MahjongLogic=api
})(typeof window!=='undefined'?window:globalThis);
