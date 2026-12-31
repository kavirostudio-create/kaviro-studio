(function(root){
const SUITS=['♠','♥','♦','♣'];
function makeDeck(){const deck=[];
  for(const suit of SUITS)for(let rank=2;rank<=14;rank++)deck.push({rank:rank,suit:suit});
  return deck}
function shuffle(deck,rng){rng=rng||Math.random;const d=deck.slice();
  for(let i=d.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));
    const t=d[i];d[i]=d[j];d[j]=t}
  return d}
function label(card){const names={11:'J',12:'Q',13:'K',14:'A'};
  return (names[card.rank]||card.rank)+card.suit}
function guess(current,next,choice){
  if(next.rank===current.rank)return'push';
  const higher=next.rank>current.rank;
  return (choice==='higher')===higher?'win':'lose'}
function points(streak){return 10+streak*5}
const api={makeDeck,shuffle,label,guess,points};
if(typeof module!=='undefined')module.exports=api;root.CardLogic=api
})(typeof window!=='undefined'?window:globalThis);
