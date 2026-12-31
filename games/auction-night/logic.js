(function(root){'use strict';
var LOTS=[{name:'Brass telescope, 1890s',icon:'🔭',lo:180,hi:520},
{name:'Sealed crate of vinyl',icon:'🎵',lo:60,hi:340},{name:'Oil painting, unknown hand',icon:'🖼',lo:40,hi:900},
{name:'First-edition atlas',icon:'🗺',lo:120,hi:480},{name:'Mechanical watch, untested',icon:'⌚',lo:90,hi:650},
{name:'Theatre prop crown',icon:'👑',lo:30,hi:260},{name:'Vintage arcade cabinet',icon:'🕹',lo:200,hi:800},
{name:'Box of film cameras',icon:'📷',lo:110,hi:560},{name:'Signed chess set',icon:'♞',lo:70,hi:430},
{name:'Meteorite fragment',icon:'☄',lo:150,hi:950}];
function trueValue(lot,rng){return Math.round(lot.lo+rng()*(lot.hi-lot.lo))}
function estimate(lot,rng){var v=trueValue(lot,rng);return Math.max(10,Math.round(v*(0.65+rng()*0.7)/10)*10)}
function aiWants(current,valuation){return current+10<=valuation}
function aiRaise(current,rng){return current+(rng()<0.3?50:10)}
function profitFor(price,value){return value-price}
var api={LOTS:LOTS,trueValue:trueValue,estimate:estimate,aiWants:aiWants,aiRaise:aiRaise,profitFor:profitFor};
if(typeof module!=='undefined')module.exports=api;root.AuctionNight=api})(typeof window!=='undefined'?window:this);
