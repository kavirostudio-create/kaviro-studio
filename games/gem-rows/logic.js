(function(root){
const COLORS=5;
function make(size,rng){size=size||8;rng=rng||Math.random;const b=[];
  for(let r=0;r<size;r++){b.push([]);for(let c=0;c<size;c++){let v;
    do{v=Math.floor(rng()*COLORS)}
    while((c>=2&&b[r][c-1]===v&&b[r][c-2]===v)||
          (r>=2&&b[r-1][c]===v&&b[r-2][c]===v));
    b[r].push(v)}}
  return b}
function matches(b){const hit=new Set(),n=b.length;
  for(let r=0;r<n;r++)for(let c=0;c<n;c++){const v=b[r][c];if(v===null)continue;
    if(c+2<n&&b[r][c+1]===v&&b[r][c+2]===v)
      [0,1,2].forEach(k=>hit.add(r+','+(c+k)));
    if(r+2<n&&b[r+1][c]===v&&b[r+2][c]===v)
      [0,1,2].forEach(k=>hit.add((r+k)+','+c))}
  return hit}
function clone(b){return b.map(row=>row.slice())}
function adjacent(a,b){return Math.abs(a.r-b.r)+Math.abs(a.c-b.c)===1}
function resolve(b,rng){rng=rng||Math.random;let score=0,chains=0;
  while(chains<50){const hit=matches(b);if(!hit.size)break;chains++;
    score+=hit.size*10*chains;
    hit.forEach(k=>{const p=k.split(',');b[+p[0]][+p[1]]=null});
    for(let c=0;c<b.length;c++){const col=[];
      for(let r=b.length-1;r>=0;r--)if(b[r][c]!==null)col.push(b[r][c]);
      for(let r=b.length-1,i=0;r>=0;r--,i++)
        b[r][c]=i<col.length?col[i]:Math.floor(rng()*COLORS)}}
  return{board:b,score:score,chains:chains}}
function trySwap(board,a,b,rng){if(!adjacent(a,b))
    return{board:board,score:0,valid:false,chains:0};
  const next=clone(board);
  const t=next[a.r][a.c];next[a.r][a.c]=next[b.r][b.c];next[b.r][b.c]=t;
  if(!matches(next).size)return{board:board,score:0,valid:false,chains:0};
  const r=resolve(next,rng);r.valid=true;return r}
function hasMove(board){const n=board.length;
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)
    for(const d of[[0,1],[1,0]]){const r2=r+d[0],c2=c+d[1];
      if(r2>=n||c2>=n)continue;const b=clone(board);
      const t=b[r][c];b[r][c]=b[r2][c2];b[r2][c2]=t;
      if(matches(b).size)return true}
  return false}
const api={COLORS,make,matches,adjacent,resolve,trySwap,hasMove};
if(typeof module!=='undefined')module.exports=api;root.GemLogic=api
})(typeof window!=='undefined'?window:globalThis);
