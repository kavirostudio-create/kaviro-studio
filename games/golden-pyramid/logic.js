(function(root){
const SUITS=['♠','♥','♦','♣'];
function deck(rng){const d=[];for(const s of SUITS)for(let r=1;r<=13;r++)d.push({r,s,id:s+r});
 for(let i=d.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[d[i],d[j]]=[d[j],d[i]];}return d;}
function make(rng){rng=rng||Math.random;const d=deck(rng);const pyr=[];let k=0;
 for(let row=0;row<7;row++){const line=[];for(let i=0;i<=row;i++)line.push(d[k++]);pyr.push(line);}
 return{pyr,stock:d.slice(k),waste:[],removed:0,over:false,won:false};}
function exposed(s,row,i){if(!s.pyr[row][i])return false;if(row===6)return true;
 return!s.pyr[row+1][i]&&!s.pyr[row+1][i+1];}
function draw(s){if(s.over||!s.stock.length)return null;const c=s.stock.pop();s.waste.push(c);check(s);return c;}
function topWaste(s){return s.waste[s.waste.length-1]||null;}
function removeKing(s,row,i){if(!exposed(s,row,i)||s.pyr[row][i].r!==13)return false;
 s.pyr[row][i]=null;s.removed++;check(s);return true;}
function pairPyramid(s,a,b){const ca=s.pyr[a[0]]&&s.pyr[a[0]][a[1]],cb=s.pyr[b[0]]&&s.pyr[b[0]][b[1]];
 if(!ca||!cb||(a[0]===b[0]&&a[1]===b[1]))return false;
 if(!exposed(s,a[0],a[1])||!exposed(s,b[0],b[1])||ca.r+cb.r!==13)return false;
 s.pyr[a[0]][a[1]]=null;s.pyr[b[0]][b[1]]=null;s.removed+=2;check(s);return true;}
function pairWaste(s,row,i){const w=topWaste(s),c=s.pyr[row]&&s.pyr[row][i];
 if(!w||!c||!exposed(s,row,i)||w.r+c.r!==13)return false;
 s.waste.pop();s.pyr[row][i]=null;s.removed+=2;check(s);return true;}
function removeWasteKing(s){const w=topWaste(s);if(!w||w.r!==13)return false;s.waste.pop();s.removed++;check(s);return true;}
function remaining(s){return s.pyr.flat().filter(Boolean).length;}
function anyMove(s){const open=[];for(let r=0;r<7;r++)for(let i=0;i<=r;i++)if(exposed(s,r,i))open.push(s.pyr[r][i]);
 if(open.some(c=>c.r===13))return true;
 for(let i=0;i<open.length;i++)for(let j=i+1;j<open.length;j++)if(open[i].r+open[j].r===13)return true;
 const w=topWaste(s);if(w&&(w.r===13||open.some(c=>c.r+w.r===13)))return true;
 return s.stock.length>0;}
function check(s){if(remaining(s)===0){s.over=true;s.won=true;}else if(!anyMove(s))s.over=true;}
function rating(s){if(s.won)return 'The golden pyramid falls!';if(s.over)return 'No pairs left — the pyramid stands.';
 return 'Pair exposed cards that sum to 13. Kings leave alone.';}
const api={deck,make,exposed,draw,topWaste,removeKing,pairPyramid,pairWaste,removeWasteKing,remaining,anyMove,check,rating};
if(typeof module!=='undefined')module.exports=api;root.PyramidLogic=api;
})(typeof window!=='undefined'?window:globalThis);
