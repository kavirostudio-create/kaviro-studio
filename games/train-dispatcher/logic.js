(function(root){'use strict';
// Routing under pressure: one junction switch, three colour-coded stations.
var STATIONS=['crimson','azure','emerald'];
function destinationFor(switchPos){
  return STATIONS[Math.max(0,Math.min(2,switchPos))];
}
function judge(trainColour,switchPos){
  return trainColour===destinationFor(switchPos);
}
function moveSwitch(switchPos,delta){
  return Math.max(0,Math.min(2,switchPos+delta));
}
function speedFor(routed){return Math.min(230,95+routed*7)}
function spawnGapFor(routed,rng){
  return Math.max(1.15,2.6-routed*0.07)*(0.85+rng()*0.4);
}
function scoreFor(combo){return 100+Math.min(combo||0,10)*15}
var api={STATIONS:STATIONS,destinationFor:destinationFor,judge:judge,
 moveSwitch:moveSwitch,speedFor:speedFor,spawnGapFor:spawnGapFor,scoreFor:scoreFor};
if(typeof module!=='undefined')module.exports=api;root.TrainDispatcher=api})(typeof window!=='undefined'?window:this);
