import * as T from 'three';

export function createChristmasTree(small=false){
  const root=new T.Group();
  let blinkUntil=0;root.userData.treeBlink=()=>{blinkUntil=performance.now()+3200;};
  const standard=(color:number,roughness=.7,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const foliage=[0x124d32,0x20653c,0x2e7945,0x438a48,0x57994e].map(c=>standard(c,.85));
  const bark=standard(0x79513b),white=standard(0xfff9ed,.65),gold=standard(0xeebc54,.24,.65),red=standard(0xb92036,.36,.12);
  const sphere=new T.SphereGeometry(1,16,12);
  const put=(geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number,parent:T.Object3D=root)=>{const m=new T.Mesh(geometry,material);m.position.set(x,y,z);parent.add(m);return m;};
  const ell=(material:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,parent:T.Object3D=root)=>{const m=put(sphere,material,x,y,z,parent);m.scale.set(sx,sy,sz);return m;};
  const box=(material:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,parent:T.Object3D=root)=>put(new T.BoxGeometry(w,h,d),material,x,y,z,parent);
  let seed=1947;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  put(new T.CylinderGeometry(.43,.64,1.65,20),bark,0,.825,0);
  // Each bough is a smooth, curved solid, tapered at the outer tip.
  const profile=[new T.Vector2(.025,-1),new T.Vector2(.27,-.89),new T.Vector2(.51,-.65),new T.Vector2(.61,-.25),new T.Vector2(.55,.22),new T.Vector2(.34,.67),new T.Vector2(.045,1)];
  const curve=new T.SplineCurve(profile);
  const branchGeometry=new T.LatheGeometry(curve.getPoints(24),12);
  const levels=small?7:10;
  for(let layer=0;layer<levels;layer++){
    const u=layer/(levels-1),y=1.45+u*6.9;
    const r=3.45*Math.pow(1-u,.83)+.32;
    const count=Math.max(6,Math.round(r*(small?3.2:5.4)));
    ell(foliage[1],0,y+.27,0,r*.70,.79,r*.70);
    for(let j=0;j<count;j++){
      const a=j/count*Math.PI*2+layer*.71+(rand()-.5)*.12;
      const radius=r*(.72+rand()*.09);
      const p=put(branchGeometry,foliage[Math.floor(rand()*foliage.length)],Math.cos(a)*radius*.73,y-.18+rand()*.14,Math.sin(a)*radius*.73);
      const dir=new T.Vector3(-Math.cos(a),.58+u*.6,-Math.sin(a)).normalize();
      p.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);
      p.scale.set(Math.max(.19,r*.20),r*.58+.18,Math.max(.16,r*.19));
    }
  }
  const crown=ell(foliage[3],0,8.63,0,.39,.66,.39);crown.rotation.z=.12;
  // Gold garland wraps in a real three-dimensional spiral.
  const garlandPoints:T.Vector3[]=[];
  const radiusAt=(y:number)=>3.18*Math.pow(Math.max(0,1-(y-1.2)/7.6),.86)+.20;
  for(let i=0;i<=420;i++){const t=i/420,y=1.15+t*7.35,a=t*Math.PI*2*5.7,r=radiusAt(y);garlandPoints.push(new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r));}
  const path=new T.CatmullRomCurve3(garlandPoints);
  put(new T.TubeGeometry(path,300,.022,5,false),gold,0,0,0);
  // Shared bulb geometry and materials reduce draw calls and provide an animated shimmer.
  const lightMats=Array.from({length:6},()=>new T.MeshBasicMaterial({color:0xffe3a0}));
  const bulbGeo=new T.SphereGeometry(.105,10,8);
  const bulbMatrix=new T.Matrix4();const glowCanvas=document.createElement('canvas');glowCanvas.width=64;glowCanvas.height=64;const ctx=glowCanvas.getContext('2d')!;const gradient=ctx.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'rgba(255,255,220,1)');gradient.addColorStop(.18,'rgba(255,212,95,.85)');gradient.addColorStop(.48,'rgba(255,165,45,.28)');gradient.addColorStop(1,'rgba(255,165,45,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);const glowTex=new T.CanvasTexture(glowCanvas);const glowMat=new T.SpriteMaterial({map:glowTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.85});
  for(let k=0;k<6;k++){const count=small?8:20;const inst=new T.InstancedMesh(bulbGeo,lightMats[k],count);for(let j=0;j<count;j++){const p=path.getPoint((j*6+k)/(count*6));bulbMatrix.makeTranslation(p.x,p.y,p.z);inst.setMatrixAt(j,bulbMatrix);if(!small||j%2===0){const halo=new T.Sprite(glowMat);halo.position.copy(p);halo.scale.set(.7,.7,1);root.add(halo);}}root.add(inst);}
  const ornamentMats=[red,gold,standard(0xe8eee8,.21,.22),standard(0x317aa0,.26,.35),standard(0x80ad55,.32,.16)];
  const messages=['올해도 정말 수고했어요.','작은 행복이 눈처럼 쌓이기를!','달콤한 휴식이 함께하기를!','언제나 든든한 동료가 곁에 있기를!','예상하지 못한 행운이 찾아오기를!','소중한 사람들과 따뜻한 연말을!','내년에도 즐거운 길을 달려가요!'];
  for(let i=0;i<(small?16:39);i++){
    const y=1.55+(i%9)*.77,a=i*2.399,r=radiusAt(y)*.98;
    const g=new T.Group();g.position.set(Math.cos(a)*r,y-.10,Math.sin(a)*r);g.rotation.y=Math.PI/2-a;root.add(g);
    g.userData.message='🎄 '+messages[i%messages.length];
    if(i%8===0){
      // Bow with folded loops and two ribbons.
      ell(red,-.16,0,0,.23,.13,.10,g).rotation.z=.35;
      ell(red,.16,0,0,.23,.13,.10,g).rotation.z=-.35;
      ell(red,0,0,.07,.10,.095,.10,g);
      box(red,-.085,-.20,.01,.10,.32,.055,g).rotation.z=-.30;
      box(red,.085,-.20,.01,.10,.32,.055,g).rotation.z=.30;
    }else if(i%7===0){
      const points=[new T.Vector3(0,-.23,0),new T.Vector3(0,.18,0),new T.Vector3(.09,.29,0),new T.Vector3(.20,.25,0),new T.Vector3(.23,.13,0)];
      const cane=new T.CatmullRomCurve3(points);
      put(new T.TubeGeometry(cane,24,.045,8,false),white,0,0,0,g);
      for(let j=0;j<6;j++){const t=j/6,p=cane.getPoint(t),m=put(new T.TorusGeometry(.046,.015,6,12),red,p.x,p.y,p.z,g);m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),cane.getTangent(t).normalize());}
    }else if(i%6===0){
      const body=ell(red,0,-.05,0,.13,.23,.075,g);body.rotation.z=-.08;
      ell(red,.09,-.20,0,.20,.11,.075,g);box(white,0,.16,0,.30,.10,.18,g);
    }else{
      const m=ornamentMats[i%ornamentMats.length];ell(m,0,-.05,0,.14,.16,.14,g);
      put(new T.CylinderGeometry(.045,.065,.05,10),gold,0,.125,0,g);
      if(i%3===0){put(new T.TorusGeometry(.139,.012,6,20),gold,0,-.05,0,g).rotation.x=Math.PI/2;}
    }
  }
  const starShape=new T.Shape();
  for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.31:.77;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?starShape.lineTo(x,y):starShape.moveTo(x,y);}starShape.closePath();
  const starGeo=new T.ExtrudeGeometry(starShape,{depth:.20,bevelEnabled:true,bevelSize:.065,bevelThickness:.055,bevelSegments:3});
  const starMat=new T.MeshStandardMaterial({color:0xffdc78,metalness:.48,roughness:.22,emissive:0xeaa42b,emissiveIntensity:.48});
  const star=put(starGeo,starMat,0,9.46,-.1);star.userData.message='⭐ 새해에는 바라는 모든 일에 한 걸음 더 가까워지길!';
  // A second crossed star gives the topper an attractive silhouette from every side.
  const cross=put(starGeo,starMat,-.1,9.46,0);cross.rotation.y=Math.PI/2;cross.userData.message=star.userData.message;
  for(let i=0;i<(small?0:13);i++){
    const a=i*2.399,r=2.55+rand()*.9,w=.58+rand()*.48,h=.46+rand()*.46,d=.55+rand()*.32;
    const g=new T.Group();g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.rotation.y=a+.3;root.add(g);
    const wrapping=ornamentMats[i%ornamentMats.length];
    box(wrapping,0,h*.5,0,w,h,d,g);box(gold,0,h*.5,0,.13,h+.024,d+.024,g);box(gold,0,h*.5,0,w+.024,h+.024,.13,g);
    ell(gold,-.10,h+.085,0,.15,.065,.075,g).rotation.z=.25;ell(gold,.10,h+.085,0,.15,.065,.075,g).rotation.z=-.25;
  }
  const starHalo=new T.Sprite(glowMat);starHalo.position.set(0,9.46,0);starHalo.scale.set(2.6,2.6,1);root.add(starHalo);return {root,dispose(){glowTex.dispose();},animate(now:number){lightMats.forEach((m,i)=>{const k=now<blinkUntil?(Math.floor((blinkUntil-now)/320)%2===0?1.7:.06):.89+.11*Math.sin(now*.0026+i*1.3);m.color.setRGB(k,k*.85,k*.48);});starMat.emissiveIntensity=.85+.28*(.5+.5*Math.sin(now*.0018));glowMat.opacity=now<blinkUntil?(Math.floor((blinkUntil-now)/320)%2===0?1:.025):.72+.20*(.5+.5*Math.sin(now*.002));if(now<blinkUntil)starMat.emissiveIntensity=Math.floor((blinkUntil-now)/320)%2===0?2:.08;}};
}
