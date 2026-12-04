import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export function createWinterVillageDecor(){
 const root=new T.Group(), lights=new T.Group();root.add(lights);
 const std=(color:number)=>new T.MeshStandardMaterial({color,roughness:.86});
 const snow=std(0xe4efff), timber=std(0x573724), trim=std(0xc9a17b), slate=std(0x34445d), brass=std(0x927450);
 const glow=new T.MeshStandardMaterial({color:0xffd892,emissive:0xffa742,emissiveIntensity:1.6,roughness:.65});
 const sphere=new T.SphereGeometry(1,12,8);
 const mesh=(p:T.Object3D,g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o;};
 const box=(p:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,round=.045)=>mesh(p,new RoundedBoxGeometry(w,h,d,2,Math.min(round,w*.22,h*.22,d*.22)),m,x,y,z);
 const ell=(p:T.Object3D,m:T.Material,x:number,y:number,z:number,a:number,b:number,c:number)=>{const o=mesh(p,sphere,m,x,y,z);o.scale.set(a,b,c);return o;};
 const haloCanvas=document.createElement('canvas');haloCanvas.width=128;haloCanvas.height=128;const ctx=haloCanvas.getContext('2d')!;const gradient=ctx.createRadialGradient(64,64,0,64,64,63);gradient.addColorStop(0,'rgba(255,186,83,.72)');gradient.addColorStop(.3,'rgba(255,171,64,.25)');gradient.addColorStop(1,'rgba(255,171,64,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);const haloTexture=new T.CanvasTexture(haloCanvas);
 const halo=(p:T.Object3D,x:number,y:number,z:number,size:number)=>{const o=new T.Sprite(new T.SpriteMaterial({map:haloTexture,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.7}));o.position.set(x,y,z);o.scale.set(size,size,1);p.add(o);return o;};
 function pool(x:number,z:number,size:number){const o=mesh(root,new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:haloTexture,color:0xffc786,transparent:true,depthWrite:false,opacity:.48,polygonOffset:true,polygonOffsetFactor:-1}),x,.013,z);o.rotation.x=-Math.PI/2;}
 const houseColors=[0x9a5f3d,0xb18a60,0x765647,0x8b4c3e,0xb5a08b];
 const roofs=[0x3f506b,0x7e4237,0x4b625c];
 function house(x:number,z:number,index:number,scale=1){
  const g=new T.Group();root.add(g);g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);g.scale.setScalar(scale);
  const wall=std(houseColors[index%houseColors.length]),roof=std(roofs[index%roofs.length]),w=2.9+(index%3)*.24,d=2.8+(index%2)*.3,h=2.15,rise=1.35+(index%3)*.18;
  box(g,slate,0,.10,0,w+.22,.20,d+.25);box(g,wall,0,h/2+.1,0,w,h,d,.09);
  // Solid gables, two pitched roof planes, and overhanging snow caps.
  const shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath();
  const gable=mesh(g,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),wall,0,h+.10,-d/2);
  const slope=Math.hypot(w/2+.24,rise+.14),angle=Math.atan2(rise+.14,w/2+.24);
  for(const sign of [-1,1]){const panel=box(g,roof,sign*(w/4+.12),h+.10+rise/2,0,slope,.16,d+.45,.06);panel.rotation.z=-sign*angle;const cap=box(g,snow,sign*(w/4+.12),h+.23+rise/2,0,slope+.035,.17,d+.50,.08);cap.rotation.z=-sign*angle;
   for(let j=0;j<6;j++)ell(g,snow,sign*(w/2+.23),h+.14+(j%2)*.045,-d/2+j*d/5,.16,.13,.31);
  }
  box(g,snow,0,h+rise+.16,0,.24,.23,d+.48,.10);
  box(g,timber,w*.25,h+rise*.79,-d*.27,.39,1.15,.43);box(g,snow,w*.25,h+rise*.79+.58,-d*.27,.53,.14,.55,.05);
  // Recessed timber window frames and luminous amber panes.
  function window(px:number,py:number,pz:number,side=0,small=false){
   const f=new T.Group();g.add(f);f.position.set(px,py,pz);f.rotation.y=side;const ww=small?.60:.70,hh=small?.67:.88;
   box(f,timber,0,0,0,ww+.15,hh+.15,.14);box(f,glow,0,0,.085,ww,hh,.05,.025);
   box(f,trim,0,0,.125,.065,hh,.05);box(f,trim,0,0,.13,ww,.06,.05);
   box(f,snow,0,-hh/2-.07,.12,ww+.23,.10,.27,.045);
   halo(f,0,0,.16,1.55);
  }
  for(const s of [-1,1]){window(s*w*.31,1.33,d/2+.025);window(s*w*.28,1.27,-d/2-.025,Math.PI);window(s*w/2+.025,1.33,0,s*Math.PI/2);}
  window(0,h+.43,d/2+.035,0,true);window(0,h+.43,-d/2-.035,Math.PI,true);
  box(g,timber,0,.73,d/2+.06,.87,1.46,.14,.08);box(g,trim,0,.70,d/2+.15,.69,1.26,.06,.06);box(g,glow,0,1.06,d/2+.19,.35,.35,.03);ell(g,brass,.22,.67,d/2+.21,.045,.045,.045);
  box(g,slate,0,.075,d/2+.38,1.05,.15,.57);box(g,snow,0,.17,d/2+.55,1.18,.09,.38);
  for(const s of [-1,1]){box(g,timber,s*(w/2-.09),h/2+.1,d/2+.05,.16,h,.12);box(g,timber,s*(w/2-.09),h/2+.1,-d/2-.05,.16,h,.12);}
  box(g,timber,0,h-.09,d/2+.04,w,.13,.1);box(g,timber,0,h-.09,-d/2-.04,w,.13,.1);
  g.userData.message=['산타 본부: 새로운 대원을 기다려요!','선물 제작소: 오늘도 선물을 포장하고 있어요!','쿠키 공방: 달콤한 크리스마스를 준비해요!','북극 우체국: 따뜻한 마음을 배달해요!'][index%4];
  pool(x,z,5.2*scale);
  return g;
 }
 function lamp(x:number,z:number){
  const g=new T.Group();g.position.set(x,0,z);root.add(g);box(g,slate,0,.12,0,.35,.24,.35);mesh(g,new T.CylinderGeometry(.075,.105,1.75,10),timber,0,1.02,0);
  box(g,brass,0,1.99,0,.43,.12,.43);box(g,glow,0,2.24,0,.32,.42,.32);for(const a of [-1,1])for(const b of [-1,1])box(g,timber,a*.17,2.24,b*.17,.035,.47,.035);
  const roof=mesh(g,new T.ConeGeometry(.34,.30,4),slate,0,2.62,0);roof.rotation.y=Math.PI/4;ell(g,snow,0,2.66,0,.21,.09,.21);halo(g,0,2.24,0,1.9);pool(x,z,4.4);
 }
 function bench(x:number,z:number,a:number){const g=new T.Group();root.add(g);g.position.set(x,0,z);g.rotation.y=a;for(const s of [-1,1]){box(g,timber,s*.65,.27,0,.13,.54,.48);box(g,timber,s*.65,.65,-.18,.12,.80,.12);}box(g,trim,0,.50,0,1.65,.12,.51);box(g,trim,0,.83,-.20,1.65,.34,.10);box(g,snow,0,.57,0,1.51,.05,.36);}
 // Circular stone plaza with alternating paving rings.
 const paving=[std(0xa8a6a8),std(0xb7b1ae),std(0x989da9)];
 const plaza=mesh(root,new T.CylinderGeometry(8.05,8.05,.075,96),paving[0],0,.025,0);
 for(let j=0;j<3;j++){const ring=mesh(root,new T.RingGeometry(4.1+j*1.22,4.17+j*1.22,96),paving[2],0,.066,0);ring.rotation.x=-Math.PI/2;}
 for(let j=0;j<8;j++){const a=j*Math.PI/4+.18;lamp(Math.cos(a)*8.5,Math.sin(a)*8.5);}
 for(let j=0;j<4;j++){const a=j*Math.PI/2+.72;bench(Math.cos(a)*7.8,Math.sin(a)*7.8,-a+Math.PI/2);}
 pool(0,0,11);
 // Distant faceted snowy mountain range, visible when orbiting.
 let seed=783;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const rock=std(0x26354d),ridgeSnow=std(0x9babc2);
 for(let j=0;j<23;j++){const a=j*Math.PI*2/23,r=36+rand()*7,h=9+rand()*11,w=5+rand()*5;const mountain=new T.Group();mountain.position.set(Math.cos(a)*r,-1,Math.sin(a)*r);mountain.rotation.y=rand()*6.28;root.add(mountain);mesh(mountain,new T.ConeGeometry(w,h,5),rock,0,h/2,0);mesh(mountain,new T.ConeGeometry(w*.51,h*.50,5),ridgeSnow,0,h*.75,0);}
 const stars=new Float32Array(950*3);for(let i=0;i<950;i++){const a=rand()*Math.PI*2,y=5+rand()*66,r=Math.sqrt(Math.max(1,78*78-y*y));stars[i*3]=Math.cos(a)*r;stars[i*3+1]=y;stars[i*3+2]=Math.sin(a)*r;}const starGeo=new T.BufferGeometry();starGeo.setAttribute('position',new T.BufferAttribute(stars,3));root.add(new T.Points(starGeo,new T.PointsMaterial({color:0xdbe8ff,size:.10,transparent:true,opacity:.8,depthWrite:false})));
 // Crescent moon is an independent sky object, not a spotlight.
 const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d')!;c.fillStyle='#fff4d8';c.beginPath();c.arc(128,128,74,0,Math.PI*2);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(157,104,66,0,Math.PI*2);c.fill();const moonTex=new T.CanvasTexture(cv);moonTex.colorSpace=T.SRGBColorSpace;const moon=new T.Sprite(new T.SpriteMaterial({map:moonTex,transparent:true,depthWrite:false}));moon.position.set(-25,30,-42);moon.scale.set(10,10,1);root.add(moon);
 return {root,house,dispose(){haloTexture.dispose();moonTex.dispose();}};
}
