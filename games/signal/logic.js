(function(root){function grade(ms){if(ms<180)return'Lightning';if(ms<250)return'Sharp';if(ms<350)return'Steady';if(ms<500)return'Warm';return'Sleepy'}
function best(list){return list.length?Math.min.apply(null,list):null}
const api={grade,best};if(typeof module!=='undefined')module.exports=api;root.SignalLogic=api})(typeof window!=='undefined'?window:globalThis);
