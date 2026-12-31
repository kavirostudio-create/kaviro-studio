(function(root){
// Pits 0-5 = you (bottom, left->right), 6-11 = house (top, right->left on screen).
// Sowing runs 0..11 then your store, then back to 0; house sows 6..11,0..5, house store.
function make(){return{pits:Array(12).fill(4),stores:[0,0],turn:0,over:false,winner:null,last:null};}
function sideEmpty(s,side){const a=side===0?0:6;return s.pits.slice(a,a+6).every(n=>n===0);}
function finish(s){for(let side=0;side<2;side++){const a=side===0?0:6;
  for(let i=a;i<a+6;i++){s.stores[side]+=s.pits[i];s.pits[i]=0;}}
  s.over=true;s.winner=s.stores[0]===s.stores[1]?-1:(s.stores[0]>s.stores[1]?0:1);return s;}
function clone(s){return{pits:s.pits.slice(),stores:s.stores.slice(),turn:s.turn,over:s.over,winner:s.winner,last:s.last};}
function move(s,pit){
  if(s.over)return{ok:false,reason:'over'};
  const side=s.turn,a=side===0?0:6;
  if(pit<a||pit>a+5||s.pits[pit]===0)return{ok:false,reason:'illegal'};
  // Sowing cycle: your pits, your store, house pits, house store.
  const cycle=[0,1,2,3,4,5,'P',6,7,8,9,10,11,'H'];
  let idx=cycle.indexOf(pit),seeds=s.pits[pit];s.pits[pit]=0;
  let extra=false,captured=0,lastPos=null;
  while(seeds>0){
    idx=(idx+1)%cycle.length;const pos=cycle[idx];
    if(pos==='P'&&side!==0)continue;
    if(pos==='H'&&side!==1)continue;
    seeds--;lastPos=pos;
    if(pos==='P'||pos==='H'){s.stores[side]++;if(seeds===0)extra=true;}
    else s.pits[pos]++;
  }
  if(typeof lastPos==='number'){
    const mine=side===0?lastPos<6:lastPos>=6;
    if(mine&&s.pits[lastPos]===1){const opp=11-lastPos;
      if(s.pits[opp]>0){captured=s.pits[opp]+1;s.stores[side]+=captured;
        s.pits[opp]=0;s.pits[lastPos]=0;}}
  }
  s.last=pit;
  if(sideEmpty(s,0)||sideEmpty(s,1))finish(s);
  else if(!extra)s.turn=1-side;
  return{ok:true,extra,captured,over:s.over};
}
function aiMove(s){
  if(s.over||s.turn!==1)return -1;
  let best=-1,bestScore=-Infinity;
  for(let pit=6;pit<12;pit++){if(!s.pits[pit])continue;
    const c=clone(s);const before=c.stores[1];const r=move(c,pit);
    let score=(c.stores[1]-before)*10+(r.extra?6:0)+(r.captured||0)*2;
    // prefer moves that do not hand the player an easy capture: penalise lone seeds opposite full pits
    for(let i=0;i<6;i++)if(c.pits[i]===1)score-=Math.min(4,c.pits[11-i]);
    if(score>bestScore){bestScore=score;best=pit;}}
  return best;
}
function rating(s){if(!s.over)return'';
  if(s.winner===0)return s.stores[0]-s.stores[1]>=10?'A bronze landslide!':'You take the board.';
  if(s.winner===-1)return'Dead heat — 24 seeds apiece.';
  return'The house keeps the seeds. Rematch?';}
const api={make,move,aiMove,sideEmpty,clone,rating};
if(typeof module!=='undefined')module.exports=api;root.MancalaLogic=api;
})(typeof window!=='undefined'?window:globalThis);
