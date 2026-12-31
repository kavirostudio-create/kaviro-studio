(function(root){
const WHEEL=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const REDS=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
function color(n){return n===0?'green':REDS.has(n)?'red':'black'}
function spin(rng){rng=rng||Math.random;
 const index=Math.floor(rng()*WHEEL.length);
 return{index,number:WHEEL[index],color:color(WHEEL[index])}}
function wins(bet,n){if(n===0)return bet==='zero';
 switch(bet){case'red':return color(n)==='red';case'black':return color(n)==='black';
  case'even':return n%2===0;case'odd':return n%2===1;
  case'low':return n<=18;case'high':return n>=19;
  case'd1':return n<=12;case'd2':return n>=13&&n<=24;case'd3':return n>=25;
  default:return false}}
function multiplier(bet){return bet.startsWith('d')?3:bet==='zero'?36:2}
function payout(bet,n,stake){return wins(bet,n)?stake*multiplier(bet):0}
function settle(chips,bet,stake,result){
 const back=payout(bet,result.number,stake);
 return{chips:chips-stake+back,back,profit:back-stake}}
const api={WHEEL,REDS,color,spin,wins,multiplier,payout,settle};
if(typeof module!=='undefined')module.exports=api;root.RouletteLogic=api
})(typeof window!=='undefined'?window:globalThis);
