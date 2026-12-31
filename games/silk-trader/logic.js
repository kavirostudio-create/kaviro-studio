(function(root){
const GOODS=[
 {id:'silk',name:'Silk',base:42,vol:.22},
 {id:'spice',name:'Spice',base:28,vol:.3},
 {id:'tea',name:'Tea',base:18,vol:.18},
 {id:'jade',name:'Jade',base:75,vol:.26}];
function make(rng){rng=rng||Math.random;
 return{day:1,days:12,cash:300,news:'The caravan market opens at dawn.',
  goods:GOODS.map(g=>({...g,price:Math.round(g.base*(0.85+rng()*0.3)),owned:0,change:0}))}}
function buy(s,id,qty){const g=s.goods.find(x=>x.id===id);qty=qty||1;
 const n=Math.min(qty,Math.floor(s.cash/g.price));
 if(n<=0)return 0;s.cash-=n*g.price;g.owned+=n;return n}
function sell(s,id,qty){const g=s.goods.find(x=>x.id===id);qty=qty||1;
 const n=Math.min(qty,g.owned);if(n<=0)return 0;
 s.cash+=n*g.price;g.owned-=n;return n}
function worth(s){return s.cash+s.goods.reduce((n,g)=>n+g.owned*g.price,0)}
function nextDay(s,rng){rng=rng||Math.random;if(s.day>=s.days)return s;
 s.day++;let best=null;
 for(const g of s.goods){const shock=(rng()*2-1)*g.vol+(rng()<.12?(rng()<.5?.45:-.35):0);
  const old=g.price;
  g.price=Math.max(3,Math.round(g.price*(1+shock)+(g.base-g.price)*.08));
  g.change=g.price-old;if(!best||Math.abs(g.change)>Math.abs(best.change))best=g}
 s.news=best.change>0?best.name+' surges — merchants bid it up.':
  best.change<0?best.name+' slumps — caravans arrived heavy.':'A quiet day on the route.';
 if(s.day>=s.days)s.news+=' Final day — sell everything!';
 return s}
function over(s){return s.day>=s.days}
function verdict(s){const w=worth(s);
 return w>=600?'Legend of the Silk Road — '+w+' gold.':
 w>=450?'Master trader — '+w+' gold.':w>=300?'You beat the starting purse — '+w+' gold.':
 'The road was unkind — '+w+' gold.'}
const api={GOODS,make,buy,sell,worth,nextDay,over,verdict};
if(typeof module!=='undefined')module.exports=api;root.TraderLogic=api
})(typeof window!=='undefined'?window:globalThis);
