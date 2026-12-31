(function(root){
const D=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
function empty(){const b=Array.from({length:8},()=>Array(8).fill(0));b[3][3]=2;b[4][4]=2;b[3][4]=1;b[4][3]=1;return b}
function flips(b,r,c,p){if(b[r][c])return[];const o=3-p,out=[];
 for(const[dr,dc]of D){const line=[];let rr=r+dr,cc=c+dc;
  while(rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr][cc]===o){line.push([rr,cc]);rr+=dr;cc+=dc}
  if(line.length&&rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr][cc]===p)out.push(...line)}
 return out}
function moves(b,p){const m=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(flips(b,r,c,p).length)m.push({r,c});return m}
function apply(b,r,c,p){const f=flips(b,r,c,p);if(!f.length)return null;
 const n=b.map(x=>x.slice());n[r][c]=p;f.forEach(([rr,cc])=>n[rr][cc]=p);return n}
function counts(b){let a=0,c=0;b.flat().forEach(v=>{if(v===1)a++;if(v===2)c++});return{gold:a,slate:c}}
function aiMove(b,p){const ms=moves(b,p);if(!ms.length)return null;
 const w=(r,c)=>((r===0||r===7)&&(c===0||c===7)?120:(r===0||r===7||c===0||c===7)?12:0);
 return ms.sort((x,y)=>(flips(b,y.r,y.c,p).length+w(y.r,y.c))-(flips(b,x.r,x.c,p).length+w(x.r,x.c)))[0]}
function over(b){return!moves(b,1).length&&!moves(b,2).length}
const api={empty,flips,moves,apply,counts,aiMove,over};
if(typeof module!=='undefined')module.exports=api;root.ReversiLogic=api
})(typeof window!=='undefined'?window:globalThis);
