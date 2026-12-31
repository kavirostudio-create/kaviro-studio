(function(root){
const SIZE=8,LENGTHS=[4,3,3,2];
function place(rng){const ships=[],used=new Set();
 for(const len of LENGTHS){let placed=false,guard=0;
  while(!placed&&guard++<500){const horiz=rng()<0.5;
   const x=Math.floor(rng()*(horiz?SIZE-len+1:SIZE));
   const y=Math.floor(rng()*(horiz?SIZE:SIZE-len+1));
   const cells=Array.from({length:len},(_,i)=>horiz?[x+i,y]:[x,y+i]);
   if(cells.some(c=>used.has(c[0]+','+c[1])))continue;
   cells.forEach(c=>used.add(c[0]+','+c[1]));
   ships.push({cells,hits:0,sunk:false});placed=true;}}
 return ships;}
function make(rng){return{size:SIZE,ships:place(rng||Math.random),
 shots:new Set(),hits:0,misses:0,over:false,won:false};}
function shoot(s,x,y){if(s.over||x<0||y<0||x>=SIZE||y>=SIZE)return null;
 const key=x+','+y;if(s.shots.has(key))return null;s.shots.add(key);
 const ship=s.ships.find(sh=>sh.cells.some(c=>c[0]===x&&c[1]===y));
 if(!ship){s.misses++;return{result:'miss'};}
 ship.hits++;s.hits++;
 if(ship.hits===ship.cells.length){ship.sunk=true;
  if(s.ships.every(sh=>sh.sunk)){s.over=true;s.won=true;}
  return{result:'sunk',length:ship.cells.length,won:s.won};}
 return{result:'hit'};}
function score(s){return Math.max(0,s.hits*100-s.misses*15+(s.won?500:0));}
function rating(s){if(!s.won)return 'The fleet still sails…';
 const m=s.misses;if(m<=8)return 'Admiral of the Sapphire Sea!';
 if(m<=16)return 'Sharp gunnery, captain.';if(m<=26)return 'Fleet sunk, powder well spent.';
 return 'Sunk at last — the sea forgives.';}
const api={SIZE,LENGTHS,make,shoot,score,rating};
if(typeof module!=='undefined')module.exports=api;root.FleetLogic=api
})(typeof window!=='undefined'?window:globalThis);
