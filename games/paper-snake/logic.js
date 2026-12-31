(function(root){
function make(size,rng){size=size||20;rng=rng||Math.random;
  const mid=Math.floor(size/2);
  const s={size:size,snake:[{x:mid,y:mid},{x:mid-1,y:mid},{x:mid-2,y:mid}],
    dir:{x:1,y:0},nextDir:{x:1,y:0},food:null,score:0,alive:true};
  s.food=spawnFood(s,rng);return s}
function spawnFood(s,rng){rng=rng||Math.random;const free=[];
  for(let y=0;y<s.size;y++)for(let x=0;x<s.size;x++)
    if(!s.snake.some(p=>p.x===x&&p.y===y))free.push({x:x,y:y});
  return free.length?free[Math.floor(rng()*free.length)]:null}
function turn(s,dir){if(dir.x===-s.dir.x&&dir.y===-s.dir.y)return s;
  s.nextDir={x:dir.x,y:dir.y};return s}
function step(s,rng){if(!s.alive)return s;s.dir=s.nextDir;
  const head={x:s.snake[0].x+s.dir.x,y:s.snake[0].y+s.dir.y};
  const eats=s.food&&head.x===s.food.x&&head.y===s.food.y;
  const body=eats?s.snake:s.snake.slice(0,-1);
  if(head.x<0||head.y<0||head.x>=s.size||head.y>=s.size||
     body.some(p=>p.x===head.x&&p.y===head.y)){s.alive=false;return s}
  s.snake.unshift(head);
  if(eats){s.score+=10;s.food=spawnFood(s,rng)}else s.snake.pop();
  return s}
function speed(score){return Math.max(80,180-Math.floor(score/50)*15)}
const api={make,spawnFood,turn,step,speed};
if(typeof module!=='undefined')module.exports=api;root.SnakeLogic=api
})(typeof window!=='undefined'?window:globalThis);
