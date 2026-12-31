(function(root){
const CATEGORIES=['Ones','Twos','Threes','Fours','Fives','Sixes',
  'Three of a kind','Four of a kind','Full house','Small straight',
  'Large straight','Garden (five)','Chance'];
function roll(dice,held,rng){rng=rng||Math.random;
  return dice.map((d,i)=>held&&held[i]?d:1+Math.floor(rng()*6))}
function counts(dice){const c=[0,0,0,0,0,0,0];dice.forEach(d=>c[d]++);return c}
function sum(dice){return dice.reduce((a,b)=>a+b,0)}
function score(dice,cat){const c=counts(dice),s=sum(dice);
  const faces=[1,2,3,4,5,6];
  const upper={Ones:1,Twos:2,Threes:3,Fours:4,Fives:5,Sixes:6};
  if(upper[cat])return c[upper[cat]]*upper[cat];
  switch(cat){
    case 'Three of a kind':return faces.some(f=>c[f]>=3)?s:0;
    case 'Four of a kind':return faces.some(f=>c[f]>=4)?s:0;
    case 'Full house':return faces.some(f=>c[f]===3)&&faces.some(f=>c[f]===2)?25:0;
    case 'Small straight':{
      const has=f=>c[f]>0;
      return [[1,2,3,4],[2,3,4,5],[3,4,5,6]].some(seq=>seq.every(has))?30:0}
    case 'Large straight':{
      const key=dice.slice().sort().join('');
      return key==='12345'||key==='23456'?40:0}
    case 'Garden (five)':return faces.some(f=>c[f]===5)?50:0;
    case 'Chance':return s;
    default:return 0}}
function bestCategory(dice,used){let best=null,bestScore=-1;
  for(const cat of CATEGORIES){if(used&&used[cat]!==undefined)continue;
    const v=score(dice,cat);if(v>bestScore){bestScore=v;best=cat}}
  return{category:best,score:bestScore}}
const api={CATEGORIES,roll,counts,sum,score,bestCategory};
if(typeof module!=='undefined')module.exports=api;root.DiceLogic=api
})(typeof window!=='undefined'?window:globalThis);
