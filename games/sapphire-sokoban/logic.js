(function(root){
const LEVELS=[
'#####\n#@$.#\n# $ #\n# . #\n#####',
'#######\n#     #\n# @$ .#\n#  $  #\n#  .  #\n#     #\n#######',
'########\n#      #\n# @$ . #\n#  $   #\n#  . $ #\n#    . #\n#      #\n########'];
const DIRS={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]};
function parse(text){
 const rows=text.split('\n'),walls=new Set(),targets=new Set(),crates=[];
 let player=null;
 rows.forEach((row,r)=>{[...row].forEach((ch,c)=>{
  const k=r+','+c;
  if(ch==='#')walls.add(k);
  if(ch==='.'||ch==='*'||ch==='+')targets.add(k);
  if(ch==='$'||ch==='*')crates.push([r,c]);
  if(ch==='@'||ch==='+')player=[r,c];})});
 return{w:Math.max(...rows.map(r=>r.length)),h:rows.length,
  walls,targets,crates,player,moves:0,pushes:0};}
function clone(s){return{w:s.w,h:s.h,walls:s.walls,targets:s.targets,
 crates:s.crates.map(c=>c.slice()),player:s.player.slice(),
 moves:s.moves,pushes:s.pushes}}
function move(s,dir){
 const d=DIRS[dir];if(!d)return false;
 const nr=s.player[0]+d[0],nc=s.player[1]+d[1],k=nr+','+nc;
 if(s.walls.has(k))return false;
 const ci=s.crates.findIndex(([r,c])=>r===nr&&c===nc);
 if(ci>=0){
  const br=nr+d[0],bc=nc+d[1],bk=br+','+bc;
  if(s.walls.has(bk)||s.crates.some(([r,c])=>r===br&&c===bc))return false;
  s.crates[ci]=[br,bc];s.pushes++;}
 s.player=[nr,nc];s.moves++;return true;}
function won(s){return s.crates.every(([r,c])=>s.targets.has(r+','+c))}
function key(s){return s.player.join(',')+'|'+
 s.crates.map(c=>c.join(',')).sort().join(';')}
function solve(start){
 if(won(start))return[];
 const seen=new Set([key(start)]),queue=[[clone(start),[]]];
 while(queue.length){
  const[s,path]=queue.shift();
  for(const dir of Object.keys(DIRS)){
   const n=clone(s);
   if(!move(n,dir))continue;
   const p=path.concat(dir);
   if(won(n))return p;
   const k=key(n);
   if(!seen.has(k)){seen.add(k);queue.push([n,p])}}}
 return null;}
const api={LEVELS,DIRS,parse,clone,move,won,solve};
if(typeof module!=='undefined')module.exports=api;root.SokobanLogic=api
})(typeof window!=='undefined'?window:globalThis);
