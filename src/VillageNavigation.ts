// Lightweight ground navigation for the village. All coordinates are in world X/Z.
export type GroundPoint={x:number;z:number};
export type GroundObstacle=GroundPoint&({radius:number}|{halfX:number;halfZ:number;angle:number});
const STEP=.55, LIMIT=15.8, SIZE=59, MID=(SIZE-1)/2, CLEARANCE=.55;
export function createVillageNavigation(obstacles:GroundObstacle[]){
 const point=(id:number):GroundPoint=>({x:(id%SIZE-MID)*STEP,z:(Math.floor(id/SIZE)-MID)*STEP});
 const free=(p:GroundPoint)=>{
  if(Math.hypot(p.x,p.z)>LIMIT)return false;
  return !obstacles.some(o=>{
   const dx=p.x-o.x,dz=p.z-o.z;
   if('radius' in o)return Math.hypot(dx,dz)<o.radius+CLEARANCE;
   const c=Math.cos(o.angle),s=Math.sin(o.angle),x=dx*c-dz*s,z=dx*s+dz*c;
   return Math.abs(x)<o.halfX+CLEARANCE&&Math.abs(z)<o.halfZ+CLEARANCE;
  });
 };
 const cells=Array.from({length:SIZE*SIZE},(_,i)=>free(point(i)));
 const neighbors=(id:number)=>{
  const x=id%SIZE,z=Math.floor(id/SIZE),out:number[]=[];
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   if(x+dx<0||x+dx>=SIZE||z+dz<0||z+dz>=SIZE)continue;
   const j=id+dx+dz*SIZE;
   if(cells[j]&&(!dx||!dz||(cells[id+dx]&&cells[id+dz*SIZE])))out.push(j);
  }
  return out;
 };
 // Only use the largest connected walkable area, so destinations are reachable.
 const seen=new Uint8Array(cells.length);let connected:number[]=[];
 for(let i=0;i<cells.length;i++){if(!cells[i]||seen[i])continue;const queue=[i];seen[i]=1;for(let k=0;k<queue.length;k++)for(const j of neighbors(queue[k]))if(!seen[j]){seen[j]=1;queue.push(j);}if(queue.length>connected.length)connected=queue;}
 const allowed=new Set(connected);
 const nearest=(p:GroundPoint)=>{let best=connected[0]??-1,d=Infinity;for(const id of connected){const q=point(id),n=(q.x-p.x)**2+(q.z-p.z)**2;if(n<d){best=id;d=n;}}return best;};
 const randomPoint=(near?:GroundPoint)=>{if(!connected.length)return {x:0,z:0};if(near)return point(nearest(near));return point(connected[Math.floor(Math.random()*connected.length)]);};
 function clear(a:GroundPoint,b:GroundPoint){const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.14));for(let i=0;i<=n;i++){const t=i/n;if(!free({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}))return false;}return true;}
 function route(from:GroundPoint):GroundPoint[]{
  const start=nearest(from);if(start<0)return [];
  const candidates=connected.filter(id=>{const p=point(id);return Math.hypot(p.x-from.x,p.z-from.z)>5;});
  const pool=candidates.length?candidates:connected,goal=pool[Math.floor(Math.random()*pool.length)];
  const end=point(goal);if(clear(from,end))return [end];
  const prev=new Int32Array(cells.length);prev.fill(-1);prev[start]=start;
  const queue=[start];for(let k=0;k<queue.length&&prev[goal]===-1;k++)for(const j of neighbors(queue[k]))if(allowed.has(j)&&prev[j]===-1){prev[j]=queue[k];queue.push(j);}
  if(prev[goal]===-1)return [];
  const path:GroundPoint[]=[];for(let id=goal;;id=prev[id]){path.push(point(id));if(id===start)break;}path.reverse();
  // Remove unnecessary waypoints while preserving obstacle clearance.
  const result:GroundPoint[]=[];let anchor=from,index=0;
  while(index<path.length){let far=index;while(far+1<path.length&&clear(anchor,path[far+1]))far++;if(!clear(anchor,path[far]))return [];const p=path[far];result.push(p);anchor=p;index=far+1;}
  return result;
 }
 return {randomPoint,route};
}
