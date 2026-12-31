(function(root){
function makeDeck(){const d=[];for(const s of['♠','♥','♦','♣'])for(let r=2;r<=14;r++)d.push({rank:r,suit:s});return d}
function shuffle(d,rng){rng=rng||Math.random;const a=d.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function value(hand){let v=0,aces=0;for(const c of hand){if(c.rank===14){v+=11;aces++}else v+=Math.min(10,c.rank)}
 while(v>21&&aces){v-=10;aces--}return v}
function isBlackjack(h){return h.length===2&&value(h)===21}
function dealerPlay(dealer,deck){const h=dealer.slice(),d=deck.slice();
 while(value(h)<17&&d.length)h.push(d.pop());return{hand:h,deck:d}}
function outcome(player,dealer){const p=value(player),d=value(dealer);
 if(p>21)return'lose';if(isBlackjack(player)&&!isBlackjack(dealer))return'blackjack';
 if(isBlackjack(dealer)&&!isBlackjack(player))return'lose';
 if(d>21||p>d)return'win';if(p<d)return'lose';return'push'}
function payout(result,bet){return result==='blackjack'?Math.floor(bet*2.5):result==='win'?bet*2:result==='push'?bet:0}
function label(c){return({11:'J',12:'Q',13:'K',14:'A'}[c.rank]||c.rank)+c.suit}
const api={makeDeck,shuffle,value,isBlackjack,dealerPlay,outcome,payout,label};
if(typeof module!=='undefined')module.exports=api;root.BlackjackLogic=api
})(typeof window!=='undefined'?window:globalThis);
