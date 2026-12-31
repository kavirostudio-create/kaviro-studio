(function(root){'use strict';
// Time-management bakery: build each customer's exact order before patience runs out.
var MENU=['Croissant','Baguette','Brioche','Tart','Eclair','Roll'];
function makeOrder(rng,level){
  var size=Math.min(4,2+Math.floor((level||1)/2)+(rng()<0.35?1:0)),items=[];
  while(items.length<size)items.push(MENU[Math.floor(rng()*MENU.length)]);
  return items;
}
function sameOrder(a,b){
  if(!a||!b||a.length!==b.length)return false;
  var pool=b.slice();
  for(var i=0;i<a.length;i++){
    var j=pool.indexOf(a[i]);
    if(j<0)return false;
    pool.splice(j,1);
  }
  return true;
}
function patienceFor(level){return Math.max(14,30-(level||1)*2)}
function scoreFor(order,patienceLeft,combo){
  return order.length*40+Math.floor(Math.max(0,patienceLeft))*2+Math.min(combo||0,8)*10;
}
function levelFor(served){return 1+Math.floor(served/6)}
var api={MENU:MENU,makeOrder:makeOrder,sameOrder:sameOrder,
 patienceFor:patienceFor,scoreFor:scoreFor,levelFor:levelFor};
if(typeof module!=='undefined')module.exports=api;root.BakeryRush=api})(typeof window!=='undefined'?window:this);
