(function(root){
const FACES=['◆','●','▲','■','★','♥','♣','✦'];
function makeDeck(rng){rng=rng||Math.random;const d=FACES.concat(FACES).map((f,i)=>({face:f,id:i,open:false,done:false}));
 for(let i=d.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));const t=d[i];d[i]=d[j];d[j]=t}return d}
function isPair(a,b){return a&&b&&a.id!==b.id&&a.face===b.face}
function won(deck){return deck.every(c=>c.done)}
function score(moves,seconds){return Math.max(100,2000-moves*35-seconds*6)}
const api={FACES,makeDeck,isPair,won,score};
if(typeof module!=='undefined')module.exports=api;root.PairsLogic=api
})(typeof window!=='undefined'?window:globalThis);
