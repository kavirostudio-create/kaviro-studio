(function(root){
// Video poker, Jacks or Better. Free chips only.
const SUITS=['♠','♥','♦','♣'];
function makeDeck(){const d=[];for(let s=0;s<4;s++)for(let r=2;r<=14;r++)d.push({r,s});return d;}
function shuffle(deck,rng){const r=rng||Math.random;const d=deck.slice();
  for(let i=d.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[d[i],d[j]]=[d[j],d[i]];}return d;}
function label(c){return({11:'J',12:'Q',13:'K',14:'A'}[c.r]||c.r)+SUITS[c.s];}
const PAYS=[['Royal Flush',250],['Straight Flush',50],['Four of a Kind',25],['Full House',9],
['Flush',6],['Straight',4],['Three of a Kind',3],['Two Pair',2],['Jacks or Better',1]];
function evaluate(hand){
  const ranks=hand.map(c=>c.r).sort((a,b)=>a-b);
  const flush=hand.every(c=>c.s===hand[0].s);
  const uniq=[...new Set(ranks)];
  const wheel=JSON.stringify(ranks)==='[2,3,4,5,14]';
  const straight=uniq.length===5&&(ranks[4]-ranks[0]===4||wheel);
  const counts={};ranks.forEach(r=>counts[r]=(counts[r]||0)+1);
  const groups=Object.entries(counts).map(([r,n])=>({r:+r,n})).sort((a,b)=>b.n-a.n||b.r-a.r);
  let name='No win',mult=0;
  if(straight&&flush&&ranks[0]===10){name='Royal Flush';mult=250;}
  else if(straight&&flush){name='Straight Flush';mult=50;}
  else if(groups[0].n===4){name='Four of a Kind';mult=25;}
  else if(groups[0].n===3&&groups[1].n===2){name='Full House';mult=9;}
  else if(flush){name='Flush';mult=6;}
  else if(straight){name='Straight';mult=4;}
  else if(groups[0].n===3){name='Three of a Kind';mult=3;}
  else if(groups[0].n===2&&groups[1].n===2){name='Two Pair';mult=2;}
  else if(groups[0].n===2&&groups[0].r>=11){name='Jacks or Better';mult=1;}
  return{name,mult};
}
function make(){return{balance:500,bet:10,hand:[],held:[false,false,false,false,false],
  deck:[],phase:'bet',result:null,won:0,hands:0};}
function deal(s,rng){if(s.phase==='draw')return false;
  if(s.balance<s.bet){s.bet=Math.max(0,s.balance);if(!s.bet)return false;}
  s.balance-=s.bet;s.deck=shuffle(makeDeck(),rng);s.hand=s.deck.splice(0,5);
  s.held=[false,false,false,false,false];s.phase='draw';s.result=null;s.won=0;return true;}
function toggleHold(s,i){if(s.phase!=='draw'||i<0||i>4)return false;s.held[i]=!s.held[i];return true;}
function draw(s){if(s.phase!=='draw')return null;
  for(let i=0;i<5;i++)if(!s.held[i])s.hand[i]=s.deck.pop();
  s.result=evaluate(s.hand);s.won=s.result.mult*s.bet;s.balance+=s.won;
  s.hands++;s.phase='bet';return s.result;}
function cycleBet(s){if(s.phase==='draw')return s.bet;
  s.bet=s.bet>=50?10:s.bet+10;if(s.bet>s.balance)s.bet=10;return s.bet;}
function rating(s){if(s.balance>=1000)return'Emerald high roller!';
  if(s.balance>=500)return'You beat the house felt.';
  if(s.balance>0)return'The felt keeps a little. Again?';
  return'Out of chips — take 500 fresh ones.';}
const api={SUITS,PAYS,makeDeck,shuffle,label,evaluate,make,deal,toggleHold,draw,cycleBet,rating};
if(typeof module!=='undefined')module.exports=api;root.PokerLogic=api;
})(typeof window!=='undefined'?window:globalThis);
