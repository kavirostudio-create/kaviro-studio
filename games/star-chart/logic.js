(function(root){'use strict';
// Connect-the-dots constellation. Stars keep a minimum separation so every
// chart is readable and clickable on a phone.
function makeStars(rng,count,W,H){
  var stars=[],tries=0;
  while(stars.length<count&&tries<4000){
    tries++;
    var x=50+rng()*(W-100),y=50+rng()*(H-100),ok=true;
    for(var i=0;i<stars.length;i++){
      var dx=stars[i].x-x,dy=stars[i].y-y;
      if(dx*dx+dy*dy<62*62){ok=false;break}
    }
    if(ok)stars.push({x:x,y:y,r:7+rng()*5});
  }
  return stars;
}
function nearestStar(stars,x,y,maxDist){
  var best=-1,bestD=maxDist*maxDist;
  stars.forEach(function(s,i){
    var dx=s.x-x,dy=s.y-y,d=dx*dx+dy*dy;
    if(d<bestD){bestD=d;best=i}
  });
  return best;
}
// A click only advances the chart when it lands on the next star in order.
function judgeClick(nextIndex,clickedIndex){
  if(clickedIndex<0)return 'miss';
  return clickedIndex===nextIndex?'advance':'wrong';
}
function scoreFor(stars,seconds,mistakes,level){
  return Math.max(0,stars*100+level*250-Math.floor(seconds)*5-mistakes*40);
}
function starsForLevel(level){return Math.min(18,7+level*3)}
var api={makeStars:makeStars,nearestStar:nearestStar,judgeClick:judgeClick,
 scoreFor:scoreFor,starsForLevel:starsForLevel};
if(typeof module!=='undefined')module.exports=api;root.StarChart=api})(typeof window!=='undefined'?window:this);
