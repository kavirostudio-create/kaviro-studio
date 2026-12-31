(function(root){
function judge(deltaMs){const d=Math.abs(deltaMs);
  if(d<=45)return'Perfect';if(d<=90)return'Great';if(d<=140)return'Good';return'Miss'}
function points(judgement,combo){const base={Perfect:300,Great:200,Good:100,Miss:0}[judgement]||0;
  return base+Math.min(combo,20)*5*(base?1:0)}
function makeChart(count,rng){rng=rng||Math.random;const notes=[];let lane=Math.floor(rng()*4);
  for(let i=0;i<count;i++){notes.push({time:1200+i*650,lane:lane});
    lane=(lane+1+Math.floor(rng()*3))%4}
  return notes}
function accuracy(counts){const total=counts.Perfect+counts.Great+counts.Good+counts.Miss;
  if(!total)return 0;
  return Math.round(100*(counts.Perfect+counts.Great*0.7+counts.Good*0.4)/total)}
const api={judge,points,makeChart,accuracy};
if(typeof module!=='undefined')module.exports=api;root.RhythmLogic=api
})(typeof window!=='undefined'?window:globalThis);
