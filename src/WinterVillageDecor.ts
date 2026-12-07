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
 const buildings=[
 {name:'산타 본부',desc:'마감은 늘 촉박하지만 산타는 오늘도 여유롭습니다.',wall:0xb77958,roof:0xa62e36,door:0xa62e36,w:3.65,d:3.15,h:2.65,rise:1.65,icon:'🎅'},
 {name:'선물 제작소',desc:'아이디어는 무한하지만 인력은 한정적입니다.',wall:0xb9a175,roof:0x27664b,door:0x27664b,w:3.7,d:2.8,h:2.12,rise:1.2,icon:'🎁'},
 {name:'쿠키 공방',desc:'시식도 엄연한 품질 검수 업무입니다.',wall:0xb77b45,roof:0x8b4f30,door:0xa85037,w:2.9,d:2.7,h:2.1,rise:1.55,icon:'🍪'},
 {name:'북극 우체국',desc:'읽지 않은 편지가 999+개 있습니다.',wall:0xc3b39d,roof:0x315f91,door:0x315f91,w:3.25,d:2.8,h:2.3,rise:1.25,icon:'✉'},
 {name:'루돌프 휴게소',desc:'배송팀은 산타의 직접 배송을 응원합니다.',wall:0x95623e,roof:0x774537,door:0x66412b,w:3.5,d:3.0,h:1.95,rise:1.15,icon:'🥕'},
 {name:'눈사람 쉼터',desc:'난방 금지. 직원이 녹을 수 있습니다.',wall:0xd2e1e6,roof:0x76abb7,door:0x5f9eae,w:2.7,d:2.5,h:1.9,rise:1.45,icon:'❄'},
 {name:'북극 카페',desc:'카페인 없이는 크리스마스도 없습니다.',wall:0xc39a76,roof:0x6c4840,door:0x695044,w:3.2,d:2.8,h:2.1,rise:1.3,icon:'☕'},
 {name:'요정 기숙사',desc:'퇴근한 요정은 호출하지 말아 주세요.',wall:0x9db393,roof:0x395d43,door:0x395d43,w:2.65,d:2.7,h:2.8,rise:1.55,icon:'🌙'},
 {name:'북극 노동청',desc:'크리스마스라고 야근이 당연한 건 아닙니다.',wall:0xa9b5c5,roof:0x384c69,door:0x36527a,w:3.2,d:2.9,h:2.6,rise:1.15,icon:'✓'},
 {name:'행운 상점',desc:'2027년의 행운을 미리 준비하고 있습니다.',wall:0xb5a0ca,roof:0x6f4a92,door:0x745495,w:2.8,d:2.6,h:2.15,rise:1.85,icon:'★'}
 ];
 const signTextures:T.Texture[]=[];
 const sign=(g:T.Group,name:string,icon:string,y:number,z:number)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=160;const c=cv.getContext('2d')!;c.fillStyle='#fff1d5';c.beginPath();c.roundRect(5,5,502,150,25);c.fill();c.strokeStyle='#a67c42';c.lineWidth=9;c.stroke();c.fillStyle='#49362d';c.textAlign='center';c.textBaseline='middle';c.font='bold 43px sans-serif';c.fillText(icon+' '+name,256,80,470);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;signTextures.push(tex);const m=mesh(g,new T.PlaneGeometry(1.85,.58),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide}),0,y,z);return m;};
 const festiveRed=std(0xc9383e),festiveGreen=std(0x307c4c),ivory=std(0xfff2dc),cookie=std(0xb66f35),orange=std(0xff8a32),hay=std(0xcda75d),blue=std(0x37679c);
 function house(x:number,z:number,index:number,scale=1){
  const g=new T.Group();root.add(g);g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);g.scale.setScalar(scale);
  const kind=buildings[index%buildings.length];const wall=std(kind.wall),roof=std(kind.roof),door=std(kind.door),{w,d,h,rise}=kind;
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
  box(g,timber,0,.73,d/2+.06,.87,1.46,.14,.08);box(g,door,0,.70,d/2+.15,.69,1.26,.06,.06);box(g,glow,0,1.06,d/2+.19,.35,.35,.03);ell(g,brass,.22,.67,d/2+.21,.045,.045,.045);
  box(g,slate,0,.075,d/2+.38,1.05,.15,.57);box(g,snow,0,.17,d/2+.55,1.18,.09,.38);
  for(const s of [-1,1]){box(g,timber,s*(w/2-.09),h/2+.1,d/2+.05,.16,h,.12);box(g,timber,s*(w/2-.09),h/2+.1,-d/2-.05,.16,h,.12);}
  box(g,timber,0,h-.09,d/2+.04,w,.13,.1);box(g,timber,0,h-.09,-d/2-.04,w,.13,.1);
  sign(g,kind.name,kind.icon,h-.37,d/2+.19);
  const front=d/2+.65;
  function parcel(x:number,z:number,size:number,color:T.Material){box(g,color,x,size/2,z,size,size,size);box(g,ivory,x,size/2,z,.085,size+.025,size+.025);box(g,ivory,x,size/2,z,size+.025,size+.025,.085);}
  function disk(x:number,y:number,z:number,r:number,material:T.Material){const o=mesh(g,new T.CylinderGeometry(r,r,.09,24),material,x,y,z);o.rotation.x=Math.PI/2;return o;}
  switch(index%10){
    case 0:{const tower=box(g,wall,0,h+rise+.43,-.35,.92,.95,.88);const top=mesh(g,new T.ConeGeometry(.77,.75,4),roof,0,h+rise+1.27,-.35);top.rotation.y=Math.PI/4;disk(0,h+rise+.43,.13,.32,ivory);box(g,timber,0,h+rise+.48,.20,.035,.22,.025);box(g,timber,.09,h+rise+.41,.20,.18,.035,.025);const wreath=mesh(g,new T.TorusGeometry(.35,.12,10,25),festiveGreen,0,1.55,d/2+.22);for(let j=0;j<7;j++){const a=j*6.28/7;ell(g,festiveRed,Math.cos(a)*.35,1.55+Math.sin(a)*.35,d/2+.31,.065,.065,.065);}parcel(-1.12,front,.48,festiveRed);parcel(1.12,front,.55,festiveGreen);break;}
    case 1:parcel(-1.35,front,.65,festiveRed);parcel(-1.33,front+.67,.44,blue);parcel(1.35,front,.66,festiveGreen);parcel(1.34,front+.65,.42,festiveRed);break;
    case 2:{for(const x of [-w*.43,w*.43]){const pole=mesh(g,new T.CylinderGeometry(.085,.085,1.4,12),ivory,x,.75,front);for(let j=0;j<6;j++){const band=mesh(g,new T.CylinderGeometry(.09,.09,.085,12),festiveRed,x,.2+j*.21,front);band.rotation.z=.22;}const hook=mesh(g,new T.TorusGeometry(.19,.085,10,22,Math.PI),ivory,x+.18,1.45,front);}for(let j=0;j<5;j++){const biscuit=disk(-.6+j*.3,.32,front-.2,.12,cookie);biscuit.userData.egg='cookie';}break;}
    case 3:box(g,festiveRed,w*.48,.59,front,.48,1.18,.45,.10);box(g,timber,w*.48,.86,front+.24,.32,.065,.03);box(g,snow,w*.48,1.18,front,.57,.10,.52);parcel(-1.2,front,.40,trim);break;
    case 4:for(let j=0;j<3;j++)box(g,hay,-1.05,.25+j*.04,front+j*.25,.66,.40,.55,.09);for(let j=0;j<3;j++){const carrot=mesh(g,new T.ConeGeometry(.10,.47,12),orange,1.16,.22+j*.11,front);carrot.rotation.z=-1.1;ell(g,festiveGreen,1.36,.27+j*.11,front,.14,.06,.07);}break;
    case 5:for(const x of [-1.15,1.15]){ell(g,snow,x,.32,front,.33,.32,.33);ell(g,snow,x,.83,front,.23,.23,.23);ell(g,orange,x,.84,front+.23,.055,.055,.12);for(const a of [-1,1])ell(g,timber,x+a*.08,.9,front+.2,.035,.035,.035);}break;
    case 6:mesh(g,new T.CylinderGeometry(.48,.48,.09,24),trim,1.1,.70,front);mesh(g,new T.CylinderGeometry(.07,.10,.65,12),timber,1.1,.35,front);box(g,ivory,1.1,.81,front,.22,.23,.22,.06);mesh(g,new T.TorusGeometry(.095,.028,8,16),ivory,1.25,.82,front);break;
    case 7:box(g,trim,0,h*.66,d/2+.28,1.55,.12,.62);for(let j=0;j<6;j++)box(g,timber,-.68+j*.27,h*.66+.22,d/2+.57,.045,.44,.045);box(g,timber,0,h*.66+.46,d/2+.57,1.55,.065,.065);break;
    case 8:disk(0,h+.45,d/2+.21,.32,ivory);box(g,timber,0,h+.53,d/2+.28,.035,.24,.025);box(g,timber,.08,h+.42,d/2+.28,.16,.035,.025);for(let j=0;j<3;j++)box(g,ivory,1.12,.19+j*.10,front,.52,.09,.37);break;
    case 9:{const star=new T.Shape();for(let j=0;j<10;j++){const a=Math.PI/2+j*Math.PI/5,r=j%2?.14:.34;j?star.lineTo(Math.cos(a)*r,Math.sin(a)*r):star.moveTo(Math.cos(a)*r,Math.sin(a)*r);}star.closePath();mesh(g,new T.ExtrudeGeometry(star,{depth:.08,bevelEnabled:true,bevelSize:.025,bevelThickness:.025}),glow,0,h+rise+.32,d/2+.12);ell(g,glow,1.16,.62,front,.23,.23,.23);box(g,door,1.16,.25,front,.46,.50,.46);break;}
  }
  g.userData.footprint={halfX:(w/2+.30)*scale,halfZ:(d/2+.95)*scale};
  g.userData.building={name:kind.name,desc:kind.desc,height:(h+rise+(index%10===0?1.8:.85))*scale};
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
 const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d')!;c.fillStyle='#fff4d8';c.beginPath();c.arc(128,128,74,0,Math.PI*2);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(157,104,66,0,Math.PI*2);c.fill();const moonTex=new T.CanvasTexture(cv);moonTex.colorSpace=T.SRGBColorSpace;const moon=new T.Sprite(new T.SpriteMaterial({map:moonTex,transparent:true,depthWrite:false}));moon.position.set(-25,30,-42);moon.scale.set(10,10,1);moon.userData.egg='moon';root.add(moon);
 return {root,house,moon,dispose(){haloTexture.dispose();moonTex.dispose();signTextures.forEach(t=>t.dispose());}};
}
