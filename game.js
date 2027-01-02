// Model CC 203 95 06. Roda/bogie memakai bawaan game.
function buatCC203(T){
const root=new T.Group();
const M=c=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.36,metalness:.18});
const white=M(0xe8e9ea),grey=M(0x9da1a5),orange=M(0xe8701a),black=M(0x1c1e21),dark=M(0x34383d),red=M(0xb3202a),glass=M(0x1d3444),yellow=M(0xfff2b0),steel=M(0x777c82);
function add(g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;root.add(o);return o}
const lamp=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff4c2,emissiveIntensity:.8});
function soft(w,h,d,rad){const g=new T.BoxGeometry(1,1,1,5,5,5),P=g.attributes.position,N=g.attributes.normal,H=[w/2,h/2,d/2],c=Math.min(rad,w*.45,h*.45,d*.45),v=new T.Vector3(),q=new T.Vector3();
 for(let i=0;i<P.count;i++){const a=[P.getX(i),P.getY(i),P.getZ(i)].map((t,k)=>{const j=Math.round((t+.5)*5);return[-H[k],c*.3-H[k],c-H[k],H[k]-c,H[k]-c*.3,H[k]][j]});
  v.fromArray(a);q.set(...a.map((t,k)=>Math.max(c-H[k],Math.min(H[k]-c,t))));v.sub(q).normalize();N.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(c).add(q);P.setXYZ(i,v.x,v.y,v.z)}
 return g}
const B=(w,h,d,m,x,y,z=0,rad=.07)=>add(soft(w,h,d,rad),m,x,y,z);
function cyl(r,h,m,x,y,z,ax){const o=add(new T.CylinderGeometry(r,r,h,20),m,x,y,z);if(ax=='z')o.rotation.x=Math.PI/2;if(ax=='x')o.rotation.z=Math.PI/2;return o}
function label(t,w,h,col,x,y,z,ry){const c=document.createElement('canvas');c.width=2048;c.height=Math.round(2048*h/w);const g=c.getContext('2d');g.fillStyle=col;g.font='italic 900 '+c.height*.8+'px Arial';g.textAlign='center';g.textBaseline='middle';g.lineWidth=c.height*.045;g.lineJoin='round';g.textAlign='left';
 const tw=g.measureText(t).width,fit=Math.min(1,1960/tw);g.translate(1024-tw*fit/2,c.height/2);g.scale(fit,1);let px=0;
 for(const ch of t){const cc=t==='KAI'&&ch==='A'?'#e8701a':col;g.fillStyle=g.strokeStyle=cc;g.strokeText(ch,px,0);g.fillText(ch,px,0);px+=g.measureText(ch).width};const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const o=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true}),x,y,z);o.rotation.y=ry}
const deck=M(0x4a5054),frame=M(0x2b3034),navy=M(0x1b3f8f),merah=M(0xc4161c),teal=M(0x1f6f8b);
B(17.6,.3,3,deck,0,1.75);B(17.6,.05,3.04,grey,0,1.93);
// hood panjang
B(13.2,1.05,2.15,white,-1.9,2.45,0,.1);B(13.2,1.52,2.15,white,-1.9,3.67,0,.1);B(13.1,.12,2.15,grey,-1.9,4.47,0,.03);
const datar=(pts,m,z)=>{const h=new T.Shape();pts.forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));add(new T.ExtrudeGeometry(h,{depth:.012,bevelEnabled:false}),m,0,0,z-.006)};
for(const s of[-1,1]){
 // pita merah, ujung kiri meruncing
 datar([[-8.45,2.75],[-6.4,2.75],[-7,3],[4.6,3],[4.6,1.98],[-6.2,1.98],[-8.45,2.6]],merah,s*1.085);
 datar([[-8.45,1.98],[-6.2,1.98],[-8.45,2.45]],navy,s*1.1);
 // kisi & lubang
 for(const[x,y,w,h]of[[-7.15,2.34,1.9,.6],[-5.5,2.4,.55,.54],[-4.15,3.32,.6,.55],[1.42,2.9,.55,1.8],[2.72,3.72,.65,.65],[4.02,2.9,.72,1.8]]){
  B(w,h,.04,dark,x,y,s*1.1);for(let yy=y-h/2+.08;yy<y+h/2;yy+=.11)B(w-.06,.025,.02,steel,x,yy,s*1.125)}
 for(let x=-8.1;x<4.6;x+=.98){B(.022,2.1,.015,grey,x,3.0,s*1.09);B(.04,.13,.035,steel,x+.14,3.35,s*1.1)}
 // corak gelombang
 label('KAI',1.9,.8,'#1d3f94',0,3.5,s*1.12,s>0?0:Math.PI);
 // pegangan & tangga
 for(const x of[-8.7,-7.6,4.6,8.75]){B(.05,1.15,.05,grey,x,2.5,s*1.44)}
 for(const[x,d]of[[-8.7,1],[8.75,-1]]){B(1.1,.05,.05,grey,x+d*.55,3.06,s*1.44);B(.12,.55,.16,merah,x,1.6,s*1.54);
  for(let k=0;k<3;k++)B(.7,.06,.38,steel,x+d*.35,.65+k*.34,s*1.36);B(.06,.95,.06,deck,x+d*.7,1.1,s*1.52)}
}
for(const x of[-6.3,-4.4,-.6]){cyl(.6,.02,dark,x,4.535,0);cyl(.14,.03,steel,x,4.54,0)}

// kabin dengan muka miring
function prism(pts,d,m){const h=new T.Shape();pts.forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));add(new T.ExtrudeGeometry(h,{depth:d-.06,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelOffset:-.03,bevelSegments:3}),m,0,0,-d/2+.03)}
prism([[4.6,1.93],[8.9,1.93],[8.9,2.9],[8.4,3.45],[7.5,4.45],[4.8,4.45],[4.6,4.25]],2.94,white);
B(2.6,.1,2.9,grey,6.15,4.48,0,.04);
const miring=Math.atan(.9/1);
for(const s of[-1,1]){
 datar([[5.86,3.46],[8.14,3.46],[7.56,4.18],[5.86,4.18]],black,s*1.478);
 for(const q of[[[5.93,3.52],[6.63,3.52],[6.63,4.12],[5.93,4.12]],[[6.71,3.52],[7.38,3.52],[7.38,4.12],[6.71,4.12]],[[7.46,3.52],[8.02,3.52],[7.54,4.12],[7.46,4.12]]])datar(q,glass,s*1.49);
 B(1.3,.25,.02,black,7,2.78,s*1.478);label('CC 203 95 06',1.22,.2,'#ffffff',7,2.78,s*1.495,s>0?0:Math.PI);
 label('DIPO INDUK BD',1.15,.15,'#14222b',7,2.45,s*1.48,s>0?0:Math.PI);
 // kaca depan: trapesium bersudut bulat, hitam, menempel di bidang miring
 const kaca=new T.Group();kaca.position.set(8.4+.743*.012,3.45+.669*.012,0);
 kaca.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(-.669,.743,0),new T.Vector3(.743,.669,0)));root.add(kaca);
 const pts=[[.11,.015],[1.38,.015],[1.38,.98],[.11,.98]],R0=.02,h=new T.Shape();
 for(let i=0;i<4;i++){const q=new T.Vector2(...pts[i]),a=new T.Vector2(...pts[(i+3)%4]).sub(q).setLength(R0).add(q),b=new T.Vector2(...pts[(i+1)%4]).sub(q).setLength(R0).add(q);
  i?h.lineTo(s*a.x,a.y):h.moveTo(s*a.x,a.y);h.quadraticCurveTo(s*q.x,q.y,s*b.x,b.y)}
 kaca.add(new T.Mesh(new T.ShapeGeometry(h,16),new T.MeshStandardMaterial({color:black.color,roughness:.36,metalness:.18,side:T.DoubleSide})));
 const g2=new T.Shape();[[.18,.095],[1.31,.095],[1.31,.9],[.18,.9]].forEach(([u,v],i)=>i?g2.lineTo(s*u,v):g2.moveTo(s*u,v));
 const isi=new T.Mesh(new T.ShapeGeometry(g2),new T.MeshStandardMaterial({color:glass.color,roughness:.36,metalness:.18,side:T.DoubleSide}));isi.position.z=.005;kaca.add(isi);
 const wiper=new T.Mesh(new T.BoxGeometry(.03,.4,.02),black);wiper.position.set(s*.55,.22,.02);wiper.rotation.z=-s*.5;kaca.add(wiper);
 // lampu bawah
 
}
// lampu ganda atas, kedua ujung
for(const[x,y,s]of[[7.55,4.5,1],[-8.52,4.0,-1]]){B(.18,.32,.66,black,x,y,0,.1);for(const z of[-.16,.16]){cyl(.14,.06,grey,x+s*.11,y,z,'x');cyl(.1,.05,lamp,x+s*.15,y,z,'x')}}
// corak di muka depan & belakang
label('KAI',1.5,.6,'#1d3f94',8.955,2.6,0,Math.PI/2);label('KAI',1.5,.6,'#1d3f94',-8.535,2.75,0,-Math.PI/2);
// bumper
for(const s of[-1,1]){const e=s*8.82;
 B(.2,.22,2.9,black,e,1.72);for(const z of[-1.15,1.15]){cyl(.09,.05,grey,e+s*.11,1.72,z,'x');cyl(.06,.05,lamp,e+s*.14,1.72,z,'x')}
 for(const z of[-.6,-.36,-.12,.12,.36,.6])cyl(.045,.05,steel,e+s*.11,1.72,z,'x');
 B(.28,.75,2.75,merah,s*8.72,1.2);B(.24,.3,2.4,merah,s*8.76,.7);
 B(.5,.22,.26,dark,s*9.1,1.2);B(.2,.34,.4,dark,s*9.38,1.2);
 for(const z of[-.8,.8]){cyl(.05,.5,black,s*8.92,.95,z);B(.12,.28,.12,merah,s*8.85,.38,z)}
}
// tangki
B(5.4,1.1,2.5,frame,0,1.07,0,.15);B(5,.3,2.2,deck,0,1.52);
root.rotation.y=Math.PI/2;root.scale.x=.86;
const g=new T.Group();g.add(root);return g}
// Model CC 206 13 53. Sumbu panjang asli X, diputar supaya searah rel (Z). Roda/bogie memakai bawaan game.
function buatCC206(T,mat){
const root=new T.Group();
const M=c=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.36,metalness:.18});
const white=M(0xe8e9ea),grey=M(0x9da1a5),orange=M(0xf37021),biru=M(0x1b2558),black=M(0x1c1e21),dark=M(0x34383d),red=M(0xb3202a),glass=M(0x1d3444),yellow=M(0xfff2b0),steel=M(0x777c82);
function add(g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;root.add(o);return o}
const lamp=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff4c2,emissiveIntensity:.8});
function soft(w,h,d,rad){const g=new T.BoxGeometry(1,1,1,5,5,5),P=g.attributes.position,N=g.attributes.normal,H=[w/2,h/2,d/2],c=Math.min(rad,w*.45,h*.45,d*.45),v=new T.Vector3(),q=new T.Vector3();
 for(let i=0;i<P.count;i++){const a=[P.getX(i),P.getY(i),P.getZ(i)].map((t,k)=>{const j=Math.round((t+.5)*5);return[-H[k],c*.3-H[k],c-H[k],H[k]-c,H[k]-c*.3,H[k]][j]});
  v.fromArray(a);q.set(...a.map((t,k)=>Math.max(c-H[k],Math.min(H[k]-c,t))));v.sub(q).normalize();N.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(c).add(q);P.setXYZ(i,v.x,v.y,v.z)}
 return g}
const B=(w,h,d,m,x,y,z=0,rad=.07)=>add(soft(w,h,d,rad),m,x,y,z);
function cyl(r,h,m,x,y,z,ax){const o=add(new T.CylinderGeometry(r,r,h,20),m,x,y,z);if(ax=='z')o.rotation.x=Math.PI/2;if(ax=='x')o.rotation.z=Math.PI/2;return o}
// rangka
B(19.2,.42,3,black,0,1.74);B(19.2,.05,3.04,grey,0,1.97);
// hood tengah
B(13,1.15,2.2,orange,0,2.555);B(13,.99,2.2,white,0,3.625);B(13,.33,2.2,grey,0,4.285,0,.03);
for(const s of[-1,1]){
 for(let i=-6;i<=6;i+=.85){B(.04,1.9,.03,grey,i,3.07,s*1.115)}
 // panel radiator, jendela kecil, kisi
 for(const[x,y,w,h,m]of[[-5.8,2.92,.9,1.65,black],[-4.65,2.92,.9,1.65,black],[-3.7,3.45,.35,.5,black],[-3.7,2.75,.5,.7,black],[-2.65,3.75,.55,.4,black],[5.25,3.85,1,.65,dark]])B(w,h,.04,m,x,y,s*1.145);
 for(let k=0;k<5;k++)B(.94,.03,.03,steel,5.25,3.61+k*.12,s*1.18);
 // pintu & pegangan tegak
 for(const x of[-6.15,-4.9,4.9,6.15])for(const[w,h,dx,y]of[[.05,1.4,-.25,2.7],[.05,1.4,.25,2.7],[.55,.05,0,3.4]])B(w,h,.05,white,x+dx,y,s*1.49);
 // corak biru tua & garis putih
 const tri=(pts,c,z)=>{const h=new T.Shape();pts.forEach((q,i)=>i?h.lineTo(...q):h.moveTo(...q));add(new T.ExtrudeGeometry(h,{depth:.01,bevelEnabled:false}),c===0x1b2558?biru:M(c),0,0,z-.005)};
 tri([[-6.45,1.98],[-2.9,1.98],[-4.2,2.3],[-6.45,2.55]],0x1b2558,s*1.175);
 tri([[-4.3,3.05],[-2.75,2.38],[-3.75,2.62]],0xffffff,s*1.18);
}
// atap: kipas & knalpot
for(const x of[-4.6,-3.2,3.6]){cyl(.65,.03,dark,x,4.455,0);cyl(.15,.04,steel,x,4.46,0)}
function label(t,w,h,col,x,y,z,ry){const c=document.createElement('canvas');c.width=2048;c.height=Math.round(2048*h/w);const g=c.getContext('2d');g.fillStyle=col;g.font='italic 900 '+c.height*.8+'px Arial';g.textAlign='center';g.textBaseline='middle';g.lineWidth=c.height*.045;g.lineJoin='round';g.textAlign='left';
 const tw=g.measureText(t).width,fit=Math.min(1,1960/tw);g.translate(1024-tw*fit/2,c.height/2);g.scale(fit,1);let px=0;
 for(const ch of t){const cc=t==='KAI'&&ch==='A'?'#e8701a':col;g.fillStyle=g.strokeStyle=cc;g.strokeText(ch,px,0);g.fillText(ch,px,0);px+=g.measureText(ch).width};const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const o=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,transparent:true}),x,y,z);o.rotation.y=ry}
// dua kabin: profil samping diekstrusi
function slab(pts,d,m,s){const h=new T.Shape();pts.forEach((p,i)=>i?h.lineTo(s*p[0],p[1]):h.moveTo(s*p[0],p[1]));const g=new T.ExtrudeGeometry(h,{depth:d-.05,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelOffset:-.02,bevelSegments:2});add(g,m,0,0,-d/2+.025)}
for(const s of[-1,1]){
 slab([[6.4,1.98],[9.3,1.98],[9.3,2.9],[6.4,2.9]],2.94,white,s);
 slab([[6.4,2.9],[9.3,2.9],[9.3,3.4],[9.18,4.3],[9.0,4.45],[6.6,4.45],[6.4,4.3]],2.94,white,s);
 for(const z of[-1,1]){
  B(1.46,.62,.03,black,s*7.9,3.75,z*1.48);B(.62,.5,.03,glass,s*8.24,3.75,z*1.5);B(.62,.5,.03,glass,s*7.56,3.75,z*1.5);
  B(.04,2.2,.02,grey,s*6.95,3.1,z*1.485);
  label('KAI',1.55,.72,'#1d3f94',s*7.85,2.68,z*1.49,z>0?0:Math.PI);
  B(1.5,.32,.02,black,s*7.85,3.17,z*1.48);label('CC 206 13 53',1.4,.24,'#ffffff',s*7.85,3.17,z*1.5,z>0?0:Math.PI);
  label('DIPO INDUK SDT',1.2,.16,'#14222b',s*7.85,2.25,z*1.49,z>0?0:Math.PI);
  // kaca depan miring
  const w=B(.04,.54,1.12,glass,s*9.28,3.82,z*.7);w.rotation.z=s*.133;B(.04,.64,1.22,black,s*9.255,3.82,z*.7).rotation.z=s*.133;
  // lampu
  B(.07,.26,.4,grey,s*9.32,3.2,z*1.18);for(const d of[-.09,.09])cyl(.075,.05,lamp,s*9.36,3.2,z*1.18+d,'x');B(.16,.55,.14,red,s*9.25,2.2,z*1.57);
  // buffer, tiang, tangga
  cyl(.13,.16,black,s*9.69,1.3,z*1,'x');cyl(.23,.1,black,s*9.8,1.3,z*1,'x');
  B(.05,.8,.05,white,s*9.52,2.4,z*1.4);
  for(let k=0;k<3;k++)B(.4,.06,.35,steel,s*9.41,.75+k*.34,z*1.38);
 }
 for(const z of[-.68,.68]){cyl(.2,.12,grey,s*9.28,4.38,z,'x');cyl(.14,.06,lamp,s*9.36,4.38,z,'x')}for(const z of[-.16,.16])cyl(.14,.14,black,s*9.19,4.38,z,'x');
 label('KAI',1.9,.85,'#1d3f94',s*9.31,2.82,0,s*Math.PI/2);
 B(.34,.75,3,red,s*9.45,1.55);
 B(.2,.22,.22,black,s*9.71,1.1);
 B(.22,.6,3,red,s*9.51,.9);B(.04,.3,2.5,black,s*9.63,1.76);for(const z of[-.95,.95]){cyl(.11,.05,grey,s*9.66,1.76,z,'x');cyl(.075,.05,lamp,s*9.69,1.76,z,'x')}
 for(const z of[-.6,-.43,-.26,-.09,.09,.26,.43,.6]){cyl(.065,.05,grey,s*9.66,1.76,z,'x');cyl(.04,.05,lamp,s*9.68,1.76,z,'x')}
}
// detail tambahan
for(const s of[-1,1]){
 for(let x=-2;x<=4;x+=.85){B(.05,.22,.05,steel,x+.62,2.75,s*1.14);B(.05,.22,.05,steel,x+.62,3.7,s*1.14)}
 // tangki udara & pipa
 cyl(.3,2.2,black,s*1.3,1.38,s*1.15,'x');
 // cermin, klakson, penghapus kaca
 for(const z of[-1,1]){B(.1,.38,.18,black,s*8.75,3.65,z*1.63);B(.05,.05,.2,black,s*8.75,3.65,z*1.52);
  const w=B(.04,.34,.04,black,s*9.33,3.74,z*.7);w.rotation.x=z*.6}
 B(.22,.08,2.5,white,s*9.2,4.3);
 for(const z of[-.25,0,.25]){const h=add(new T.CylinderGeometry(.11,.04,.5,12),steel,s*7.6,4.52,z);h.rotation.z=-s*Math.PI/2}
 
}
// tangki bahan bakar
B(5.2,1.05,2.5,black,0,1.1,0,.42);for(const z of[-1,1])cyl(.22,5,dark,0,1.5,z*1.25,'x');
root.rotation.y=Math.PI/2;root.scale.x=.86;
buatCC206.garis=[orange,biru];
const g=new T.Group();g.add(root);return g}
// Model CC 201 92 04. Sumbu panjang asli X (depan +X), diputar ke -Z. Roda/bogie memakai bawaan game.
function buatCC201(T){
const S=new T.Group(),M={},mat=c=>M[c]||(M[c]=new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.15}));
const W=0xf2f1f3,O=0xcd5822,G=0x8c9296,D=0x50585c,K=0x17191c,RD=0x96121a,Y=0xf2f1f3,GL=0x22384a,RF=0x6a818f,CT=0x8c9faf,BG=0x627274,TK=0x7c878a,FR=0x343937;
function add(g,c,x,y,z){const m=new T.Mesh(g,typeof c=='number'?mat(c):c);m.position.set(x,y,z);S.add(m);return m}
const box=(w,h,d,c,x,y,z)=>add(new T.BoxGeometry(w,h,d),c,x,y,z);
function cyl(r,l,c,x,y,z,axis){const m=add(new T.CylinderGeometry(r,r,l,12),c,x,y,z);if(axis=='z')m.rotation.x=Math.PI/2;if(axis=='x')m.rotation.z=Math.PI/2;return m}
/* ukuran diambil dari piksel gambar samping (diperbesar 4x) */
const X=p=>(p-710)/96,V=p=>.22+(368-p)/96;
const bx=(a,b,t,u,d,c,z=0)=>box((b-a)/96,(u-t)/96,d,c,X((a+b)/2),V((t+u)/2),z);
function prism(w,y0,y1,k,x0,x1,c){const s=new T.Shape([[-w,y0],[w,y0],[w,y1-k],[w-k*.6,y1-k*.25],[w-k*1.4,y1],[k*1.4-w,y1],[k*.6-w,y1-k*.25],[-w,y1-k]].map(p=>new T.Vector2(p[0],p[1])));const g=new T.ExtrudeGeometry(s,{depth:x1-x0,bevelEnabled:false});g.rotateY(Math.PI/2);g.translate(x0,0,0);return add(g,c,0,0,0)}
function label(txt,w,h,x,y,z,ry,polos){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle='#17191c';if(!polos)g.fillRect(0,0,512,c.height);g.fillStyle=polos?'#000':'#fff';g.font='bold '+c.height*.62+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,c.height/2,490);add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({transparent:!!polos,map:new T.CanvasTexture(c)}),x,y,z).rotation.y=ry}
const lamps=[];
function lamp(x,y,z,c){const m=new T.MeshBasicMaterial({color:c});cyl(.09,.07,K,x,y,z,'x');lamps.push([m,c]);cyl(.065,.09,m,x+Math.sign(x)*.012,y,z,'x')}

/* kap panjang, atap, pita jingga (hanya di kap) */
prism(.82,V(255),V(122),.22,X(135),X(1088),W);
prism(.66,V(122),V(108),.06,X(140),X(1086),RF);
for(const s of[1,-1]){
 bx(143,1048,200,248,.015,O,s*.826);
 for(let p=215;p<1080;p+=62){bx(p,p+2,128,252,.012,D,s*.832);bx(p+46,p+52,190,208,.03,K,s*.84)}
 for(const [a,b,t,u] of[[400,440,158,187],[880,927,127,165],[150,280,208,238],[312,348,208,238]])bx(a,b,t,u,.025,K,s*.838);
 const sw=box(.5,.045,.012,W,X(295),V(226),s*.855);sw.rotation.z=-.6;
 for(const a of[800,965])for(let i=0;i<12;i++)bx(a,a+50,138+i*7,141+i*7,.02,G,s*.84);
}
for(const p of[230,330]){cyl(.36,.06,D,X(p),V(106),0);cyl(.3,.03,K,X(p),V(102),0);box(.6,.02,.04,G,X(p),V(100),0);box(.04,.02,.6,G,X(p),V(100),0)}
bx(520,690,100,110,1,D);for(let p=530;p<690;p+=14)bx(p,p+6,97,101,.9,K);
bx(760,800,96,110,.35,K);bx(900,960,101,110,.7,D);

/* kabin */
/* wajah kabin: bahu membulat seperti gambar tampak depan */
function face(p,c){const g=new T.ExtrudeGeometry(new T.Shape(p.map(a=>new T.Vector2(a[0],a[1]))),{depth:X(1222)-X(1088),bevelEnabled:false});g.rotateY(Math.PI/2);g.translate(X(1088),0,0);add(g,c,0,0,0)}
face([[-.97,V(255)],[.97,V(255)],[.97,2.5],[-.97,2.5]],mat(W));
face([[-.97,2.5],[.97,2.5],[.82,2.72],[.6,2.88],[.36,2.97],[-.36,2.97],[-.6,2.88],[-.82,2.72]],[mat(W),mat(CT)]);
for(const s of[1,-1]){
 for(const [a,b] of[[1098,1124],[1132,1148],[1166,1180],[1186,1210]]){bx(a-3,b+3,150,196,.02,K,s*.978);bx(a,b,154,192,.02,GL,s*.986)}
 
 label('CC 201 92 04',.82,.16,X(1155),V(224),s*.99,s>0?0:Math.PI);
 label('Depo Induk SDT',.82,.12,X(1155),V(241),s*.99,s>0?0:Math.PI,true);
 for(const p of[1090,1219])cyl(.018,1.1,W,X(p),V(200),s*1.02);
}
const F=X(1222);
for(const s of[1,-1]){box(.03,.3,.43,K,F+.012,2.54,s*.255);box(.03,.25,.38,GL,F+.028,2.54,s*.255);const w=box(.02,.18,.018,K,F+.048,2.51,s*.24);w.rotation.x=s*.7;
 box(.03,.4,.27,K,F+.012,2.3,s*.735)}
for(const z of[.105,-.105]){cyl(.1,.05,TK,F+.03,2.82,z,'x');lamp(F+.075,2.82,z,0xfff3b0)}
box(.12,.07,.76,K,F-.12,3.01,0);for(const z of[.32,-.32])cyl(.06,.22,K,F-.1,3.05,z,'x');

/* hidung pendek */
prism(.55,V(255),2.3,.07,F,X(1280),W);
/* ujung kap panjang */
const E=X(135);
for(const z of[.13,-.13])lamp(E-.04,2.64,z,0xfff3b0);



/* rangka dan pagar */
bx(108,1305,252,272,2.1,FR);bx(108,1305,252,255,2.12,TK);
for(const s of[1,-1]){
 for(let p=120;p<1300;p+=30)cyl(.014,.02,K,X(p),V(263),s*1.06,'z');
 for(const p of[112,150,182,1232,1265,1298])cyl(.022,.72,W,X(p),V(218),s*1);
 for(const [a,b] of[[112,182],[1232,1298]])bx(a,b,182,185,.04,W,s*1);
 cyl(.015,9.6,W,X(620),V(196),s*.93,'x');
 for(let p=180;p<1090;p+=130)cyl(.015,.6,W,X(p),V(225),s*.93);
 for(const p of[140,1270])for(let i=0;i<3;i++){bx(p-22,p+22,285+i*22,290+i*22,.22,K,s*.96);if(!i)for(const q of[-22,22])bx(p+q-2,p+q+2,272,340,.04,D,s*1.06)}
}
/* ujung merah, coupler, lampu merah */
for(const [p,s] of[[108,-1],[1305,1]]){
 const x=X(p);
 
 prism(.75,.52,.95,.01,x-.14,x+.1,RD);box(.24,.62,1.98,RD,x-s*.02,1.22,0);
 box(.45,.16,.24,K,x+s*.25,1.12,0);box(.14,.24,.34,D,x+s*.5,1.12,0);
 for(const z of[.35,.6,-.35,-.6])cyl(.03,.4,K,x+s*.14,.95,z);
 box(.05,.26,1.98,TK,x+s*.11,1.38,0);for(const z of[.8,-.8]){box(.03,.23,.25,K,x+s*.145,1.38,z);lamp(x+s*.17,1.38,z,0xf4f6e8)}
 {const cv=document.createElement('canvas');cv.width=256;cv.height=128;const q=cv.getContext('2d');q.font='bold 72px Georgia, serif';q.textAlign='left';q.textBaseline='middle';let px=128-q.measureText('KAF').width/2;for(const [h,w] of[['K','#1746a2'],['A','#f07b16'],['F','#1746a2']]){q.fillStyle=w;q.fillText(h,px,68);px+=q.measureText(h).width}add(new T.PlaneGeometry(.36,.18),new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(cv)}),x+s*.165,1.38,0).rotation.y=s*Math.PI/2;add(new T.PlaneGeometry(1.5,.75),new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(cv)}),s>0?X(1280)+.015:E-.015,s>0?1.86:2.11,0).rotation.y=s*Math.PI/2}
 [[.6,0xff2a20],[.43,0x22d94a],[.26,0xffffff]].forEach(([d,c])=>{for(const z of[d,-d]){cyl(.06,.03,K,x+s*.14,1.38,z,'x');const m=new T.MeshBasicMaterial({color:c});lamps.push([m,c]);cyl(.043,.04,m,x+s*.16,1.38,z,'x')}});
}
/* tangki BBM dan udara */
bx(595,790,280,335,1.9,TK);
for(const s of[1,-1]){cyl(.13,2.1,D,X(692),V(292),s*.98,'x');cyl(.07,.05,W,X(760),V(320),s*.97,'z')}
{const cv=document.createElement('canvas');cv.width=256;cv.height=128;const q=cv.getContext('2d');q.font='bold 72px Georgia, serif';q.textBaseline='middle';let px=128-q.measureText('KAF').width/2;for(const [h,w] of[['K','#1746a2'],['A','#f07b16'],['F','#1746a2']]){q.fillStyle=w;q.fillText(h,px,68);px+=q.measureText(h).width}
 for(const s of[1,-1])add(new T.PlaneGeometry(1.8,.9),new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(cv)}),X(660),2.34,s*.9).rotation.y=s>0?0:Math.PI}

// gabungkan per material supaya ringan walau diklon ke kereta komputer
const kumpul=new Map();
for(const o of S.children){o.position.y-=.22;o.updateMatrix();const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;g.applyMatrix4(o.matrix);
 const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,multi=Array.isArray(o.material);
 for(const r of multi?g.groups:[{start:0,count:P.count,materialIndex:0}]){const m=multi?o.material[r.materialIndex]:o.material;
  if(!kumpul.has(m))kumpul.set(m,{p:[],n:[],u:[]});const k=kumpul.get(m);
  for(let i=r.start;i<r.start+r.count;i++){const y=P.getY(i);k.p.push(P.getX(i),y>1.21?1.21+(y-1.21)*1.1:y,P.getZ(i));k.n.push(N.getX(i),N.getY(i),N.getZ(i));k.u.push(U.getX(i),U.getY(i))}}}
const isi=new T.Group();
kumpul.forEach((k,m)=>{
 const g=new T.BufferGeometry();for(const[a,v,s]of[['position',k.p,3],['normal',k.n,3],['uv',k.u,2]])g.setAttribute(a,new T.Float32BufferAttribute(v,s));
 const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=!m.transparent;isi.add(o)});
// disesuaikan dengan ukuran lokomotif di game (panjang 15,8, dek y=1,75)
isi.scale.set(1.267,1.54,1.55);isi.rotation.y=Math.PI/2;isi.position.y=1.75-1.21*1.54;
const hasil=new T.Group();hasil.add(isi);return hasil}
const T=THREE,$=i=>document.getElementById(i);
const names=['Gambir','Cirebon','Semarang Tawang','Surabaya Pasar Turi','Surabaya Gubeng','Jember','Ketapang Banyuwangi'],D=2600,END=6*D;
// jalur berkelok, lurus di sekitar stasiun
const cx=s=>{const d=((s%D)+D)%D,w=Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,(d-60)/(D-360)))));return w*w*(45*Math.sin(s/170)+15*Math.sin(s/61))};
const head=s=>Math.atan((cx(s+2)-cx(s-2))/4);
const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.2;R.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(R.domElement);
const S=new T.Scene();S.fog=new T.Fog(0xcfe4ee,150,650);
const sky=document.createElement('canvas');sky.width=2;sky.height=256;{const g=sky.getContext('2d'),l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,'#3f86cf');l.addColorStop(.55,'#cfe4ee');g.fillStyle=l;g.fillRect(0,0,2,256)}S.background=new T.CanvasTexture(sky);
const C=new T.PerspectiveCamera(65,1,.3,900);
onresize=()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};onresize();
S.add(new T.HemisphereLight(0xdff0ff,0x4a6b35,.5));const sun=new T.DirectionalLight(0xfff0d0,1.25);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0006;
Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,far:250});S.add(sun,sun.target);
const M={},mat=c=>M[c]||(M[c]=new T.MeshStandardMaterial({color:c,roughness:.65,metalness:.15})),BG=new T.BoxGeometry(1,1,1);
function add(p,geo,c,x,y,z){const m=new T.Mesh(geo,typeof c=='number'?mat(c):c);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function box(p,w,h,d,c,x,y,z){const m=add(p,BG,c,x,y,z);m.scale.set(w,h,d);return m}
function ribbon(a,b,y,c){const v=[],ix=[];let n=0;for(let s=-400;s<=END+400;s+=4,n++){const x=cx(s);v.push(x+a,y,-s,x+b,y,-s);if(n){const k=n*2;ix.push(k-2,k-1,k,k-1,k+1,k)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();add(S,g,c,0,0,0).castShadow=false}
ribbon(-250,250,-.05,0x5f9440);const sm=t=>t*t*(3-2*t),bel_=s=>{const d=s-Math.round((s+130)/D)*D;return d<-370||d>110?0:d<-300?sm((d+370)/70):d>40?sm((110-d)/70):1},tuj=[],ke=s=>tuj[Math.round((s+130)/D)]??-4.2,X=s=>cx(s)+ke(s)*bel_(s),arah=s=>Math.atan((X(s+2)-X(s-2))/4);
function jalur(off,s0,s1,y){const strip=(a,b,h,c)=>{const v=[],ix=[];let n=0;for(let q=s0;q<=s1;q+=4,n++){const x=cx(q)+(off.call?off(q):off);v.push(x+a,h,-q,x+b,h,-q);if(n){const k=n*2;ix.push(k-2,k-1,k,k-1,k+1,k)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();add(S,g,c,0,0,0).castShadow=false};
strip(-1.9,1.9,y,0x7d746a);for(const x of[-.75,.75])strip(x-.07,x+.07,.45,0xd5dade)}
jalur(0,-400,END+400,.1);jalur(4.2,-400,END+400,.11);
for(let i=0;i<7;i++){jalur(q=>-4.2*bel_(q),i*D-370,i*D+110,.12);jalur(q=>4.2+4.2*bel_(q),i*D-370,i*D+110,.12)}
for(let i=0;i<7;i++)for(const o of[4.2,8.4])jalur(q=>o*bel_(q),i*D-370,i*D+110,.11);
function many(geo,c,n,f){const m=new T.InstancedMesh(geo,mat(c),n),o=new T.Object3D();for(let i=0;i<n;i++){o.scale.set(1,1,1);o.rotation.set(0,0,0);f(o,i);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.frustumCulled=false;m.castShadow=m.receiveShadow=true;S.add(m)}
const rnd=i=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};
many(new T.BoxGeometry(2.6,.18,.35),0x4d3928,Math.ceil((END+800)/.75)*2,(o,i)=>{const t=i%2,s=Math.floor(i/2)*.75-400;o.position.set(cx(s)+t*4.2,.25,-s);o.rotation.y=-head(s)});
many(new T.BoxGeometry(2.6,.18,.35),0x4d3928,9000,(o,n)=>{const i=Math.floor(n/1286),k=Math.floor((n%1286)/2),q=i*D-370+k*.75,t=n%2;o.position.set(cx(q)+(t?4.2+4.2*bel_(q):-4.2*bel_(q)),.26,-q)});
const batu=new T.MeshStandardMaterial({flatShading:true,roughness:1});
function kerikil(q0,len,n,off){const geo=new T.TetrahedronGeometry(.13);geo.boundingSphere=new T.Sphere(new T.Vector3(cx(q0+len/2),0,-q0-len/2),len/2+60);const m=new T.InstancedMesh(geo,batu,n),o=new T.Object3D(),c=new T.Color();
for(let i=0;i<n;i++){const k=q0+i*7.3,q=q0+rnd(k)*len;o.position.set(cx(q)+off(q,i)+(rnd(k+1)-.5)*3.6,.17+rnd(k+2)*.09,-q);o.rotation.set(rnd(k+3)*6,rnd(k+4)*6,0);o.scale.setScalar(.6+rnd(k+5)*.9);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.setHSL(.08,.07,.28+rnd(k+6)*.4))}m.receiveShadow=true;S.add(m)}
for(let q=-400;q<END+400;q+=400)kerikil(q,400,9000,(p,i)=>i%2?4.2:0);
for(let j=0;j<7;j++)kerikil(j*D-370,480,11000,(p,i)=>i%2?4.2+4.2*bel_(p):-4.2*bel_(p));
for(let i=0;i<7;i++){const z0=-i*D;const a=new T.Mesh(new T.BoxGeometry(13.4,.18,210),new T.MeshStandardMaterial({color:0x8fa3ad,transparent:true,opacity:.72}));a.position.set(4.3,6.7,z0+130);a.castShadow=true;S.add(a);
for(let z=30;z<=230;z+=20){for(const x of[2.1,10.5])box(S,.22,6.2,.22,0xe8ecef,x,3.6,z0+z);box(S,13.4,.22,.22,0x55636b,4.3,6.5,z0+z)}}
const lampuW=[];for(let i=0;i<7;i++)for(const d of[-372,112]){const q=i*D+d;box(S,.6,.45,1,0x222222,cx(q)-2.2,.5,-q);box(S,2.2,.08,.12,0xc0c6cb,cx(q)-1,.5,-q);box(S,.1,1.2,.1,0xeeeeee,cx(q)-2.4,1,-q);lampuW.push(add(S,new T.BoxGeometry(.5,.5,.12),new T.MeshBasicMaterial({color:0x22ff66}),cx(q)-2.4,1.7,-q))}
many(new T.IcosahedronGeometry(.9,2),0x4f9a3a,4000,(o,i)=>{const q=rnd(i+77)*(END+500)-100;o.position.set(cx(q)+(i%2?1:-1)*(((q+400)%D)<520?34:11)+rnd(i)*14*(i%2?1:-1),.4,-q);o.scale.set(1,.6+rnd(i+5),1)});
many(new T.IcosahedronGeometry(9,1),0xffffff,Math.ceil(END/170)*5,(o,i)=>{const k=Math.floor(i/5);o.position.set((rnd(k)-.5)*600+(i%5)*9,90+rnd(k+3)*30,-(k*170)+rnd(i)*12);o.scale.set(1.4,.45,1)});
const side=(o,i,min,span,y)=>{const s=rnd(i)*(END+500)-100,st=((s+320)%D)<400;let d=min+rnd(i+9)*span+(st?58:0);if(d>34&&d<68)d+=36;o.position.set(cx(s)+(i%2?1:-1)*d,y,-s)};
many(new T.CylinderGeometry(.2,.35,3,6),0x6b4a2c,2600,(o,i)=>side(o,i,8,90,1.5));
many(new T.IcosahedronGeometry(2.2,3),0x2f7d34,2600,(o,i)=>{side(o,i,8,90,4.2);o.scale.set(1,.7+rnd(i+3)*.7,1)});
many(new T.BoxGeometry(16,.1,22),0xa9c94a,750,(o,i)=>side(o,i+2000,16,60,.02));
many(new T.BoxGeometry(5,3,6),0xf1e6cf,580,(o,i)=>side(o,i+4000,20,50,1.5));
many(new T.ConeGeometry(4.6,2.2,4),0xb4492f,580,(o,i)=>{side(o,i+4000,20,50,4.1);o.rotation.y=Math.PI/4});
many(new T.ConeGeometry(90,75,9),0x567f86,Math.ceil((END+600)/160),(o,i)=>{const s=i*160-200;o.position.set((i%2?1:-1)*(280+rnd(i)*90),30,-s)});
many(new T.CylinderGeometry(.12,.12,7,5),0x8b8f93,Math.ceil(END/45),(o,i)=>{const s=i*45;o.position.set(cx(s)+(((s+320)%D)<400?32:7.5),3.5,-s)});
// terowongan dan jembatan
for(const s of[1,3,5].map(i=>i*D+450)){for(let k=0;k<60;k+=4){const a=add(S,new T.TorusGeometry(6,.9,6,20,Math.PI),0x77736c,cx(s+k)+2.1,1,-s-k);a.scale.z=2.6}}
for(const s of[0,2,4].map(i=>i*D+440))for(let k=0;k<70;k+=7)for(const x of[-3,7.2]){box(S,.35,3.5,.35,0xb8432f,cx(s+k)+x,1.8,-s-k);const b=box(S,.3,.3,7.1,0xb8432f,cx(s+k+3.5)+x,3.5,-s-k-3.5);b.rotation.y=-head(s+k+3.5)}
function label(text,w,bg){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,512,96);g.fillStyle='#fff';g.font='bold 48px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,50,490);return new T.Mesh(new T.PlaneGeometry(w,w*.1875),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:2}))}
const sph=new T.SphereGeometry(.23,10,8),cap=new T.CylinderGeometry(.27,.27,.15,10),body=new T.CylinderGeometry(.24,.34,.8,8);
function orang(p,x,z,baju,topi){for(const l of[-.14,.14])box(p,.18,.75,.2,0x202837,x+l,1.4,z);add(p,body,baju,x,2.15,z);add(p,sph,0xc68a62,x,2.75,z);if(topi)add(p,cap,topi,x,2.98,z)}
const roof=[0x2c8a57,0xb04432,0x97552f,0x3d6d8f,0x7a4a82,0x3a7a42,0xd06a1f],sig=[];
function gedung(g,i){const W=[0xbfd8a8,0xf7f3e8,0xf0ddb4,0x6fa8c8,0xe8e4da,0xc98b62,0xe9f4f6][i],R0=roof[i],H=[9,7,7,11,8,5.5,6][i];
box(g,3,H,284,W,-13,H/2,130);box(g,3.6,.5,286,R0,-13,H+.25,130);
const limas=(x,y,z,r,h,c,n=4)=>add(g,new T.ConeGeometry(r,h,n),c,x,y,z).rotation.y=Math.PI/4;
for(let z=10;z<270;z+=26){
if(i==0){limas(-13,H+2.2,z,6,4,R0);limas(-13,H+4.6,z,2.5,2,0xd9a520)}
if(i==1&&z%52==10){box(g,4,6,6,W,-13,H+3,z);box(g,4.4,.6,6.6,R0,-13,H+6.2,z);box(g,.2,3,2,0x3a2a22,-10.9,H+3,z)}
if(i==2){box(g,3.6,1.5,8,W,-13,H+1,z);add(g,new T.SphereGeometry(3.6,20,10,0,7,0,1.57),R0,-13,H+1.7,z);add(g,new T.TorusGeometry(2,.25,8,20,Math.PI),0xffffff,-11.4,4,z).rotation.y=Math.PI/2}
if(i==3)for(let y=2;y<11;y+=2.6){box(g,.15,2,22,0x1d4e74,-11.45,y,z);box(g,.3,.2,24,0xffffff,-11.4,y+1.2,z)}
if(i==4){const a=add(g,new T.CylinderGeometry(5,5,4,3),R0,-13,H+2.5,z);a.rotation.z=Math.PI/2;a.rotation.x=-Math.PI/2}
if(i==5){box(g,4.6,.3,22,R0,-12,H-.8,z).rotation.z=-.3;limas(-13,H+1.8,z,4,2.6,R0)}
if(i==6){add(g,new T.TorusGeometry(8,.7,8,24,Math.PI),0xffffff,-13,H,z).rotation.y=Math.PI/2}}
if(i==6){box(g,130,.1,400,0x2378a8,-130,.3,130);box(g,9,3,30,0xf5f5f5,-85,1.8,100);box(g,6,3,9,0xc62828,-85,4.6,95)}}
const warga=[];
const lalu=[],daerah=[];
function kendaraan(p,jenis,c){const v=new T.Group();p.add(v);const roda=(x,z,r)=>{const g=new T.CylinderGeometry(r,r,.22,20);g.rotateZ(Math.PI/2);add(v,g,0x15171a,x,r,z);const h=new T.CylinderGeometry(r*.5,r*.5,.25,14);h.rotateZ(Math.PI/2);add(v,h,0xc0c6cb,x,r,z)};
const badan=(pts,w,k)=>prisma(v,pts,w,k,true);
if(jenis==0){badan([[-2,.45],[2,.45],[2.05,1],[1.2,1.15],[-1.3,1.15],[-2.05,.95]],1.8,c);badan([[-1,1.15],[1.2,1.15],[.7,1.75],[-.5,1.75]],1.65,0x243646);box(v,1.5,.1,1.15,c,0,1.83,.1);for(const x of[-.85,.85])for(const z of[-1.3,1.3])roda(x,z,.38)}
else if(jenis==1){badan([[-.6,.5],[.6,.5],[.8,.85],[-.3,.95],[-.7,1.15]],.35,c);roda(0,-.75,.32);roda(0,.75,.32);box(v,.7,.06,.06,0x222222,0,1.25,-.65);box(v,.4,.65,.3,0x2a3342,0,1.3,.1);add(v,sph,c,0,1.85,0).scale.setScalar(1.15)}
else if(jenis==2){badan([[-3.3,.7],[-1.7,.7],[-1.7,2.7],[-2.8,2.7],[-3.3,1.8]],2.3,c);box(v,2.45,.7,.9,0x243646,0,2.15,-2.5);box(v,2.4,2.3,4.6,0xe6e2d8,0,2.1,.8);box(v,1.8,.3,6.4,0x222222,0,.75,0);for(const x of[-1.1,1.1])for(const z of[-2.4,1.3,2.5])roda(x,z,.52)}
else{badan([[-4.4,.6],[4.4,.6],[4.5,2.9],[4.1,3.2],[-4,3.2],[-4.5,2.6]],2.4,c);box(v,2.72,.9,7.4,0x1c3346,0,2.3,.1);box(v,2.74,.18,8.6,0xf4f4f4,0,1.4,0);for(const x of[-1.15,1.15])for(const z of[-3,3])roda(x,z,.52)}
return v}
const warna=[0xd32f2f,0x1565c0,0xf5f5f5,0x222428,0xf9a825,0x2e7d32,0x9ea7ad];
function kota(g,i){daerah.push(g);box(g,22,.1,250,0x55585c,-27,.4,130);

for(let z=12,k=0;z<250;z+=4.2,k++){box(g,5,.02,.12,0xffffff,-21,.46,z-2.1);if(rnd(k+i*31)<.6){const m=rnd(k+i)<.4,v=kendaraan(g,m?1:0,warna[(k+i)%7]);v.position.set(-21,.4,z);v.rotation.y=Math.PI/2}
if(k%2==0){const v=kendaraan(g,1,warna[(k+3)%7]);v.position.set(-31,.4,z);v.rotation.y=Math.PI/2}}
for(let z=10;z<260;z+=30){box(g,.18,6,.18,0x8b8f93,-38,3,z);add(g,sph,new T.MeshBasicMaterial({color:0xfff2b0}),-38,6.1,z)}
}
names.forEach((n,i)=>{const g=new T.Group();g.position.set(-4.2,0,-i*D);S.add(g);
box(g,6,1,290,0xc9c2b4,-5,.5,130);box(g,.35,.05,290,0xf2c200,-2.2,1.03,130);
const kanopi=new T.CylinderGeometry(7,7,280,[24,2,24,4,3,2,12][i],1,true,-.8,1.6),atap=add(g,kanopi,new T.MeshStandardMaterial({color:roof[i],side:2,flatShading:true}),-5,[1.5,1.8,1.2,3,1.6,1.4,2][i],130);atap.rotation.x=-Math.PI/2;if(i==3)atap.scale.z=.3;gedung(g,i);kota(g,i);
for(let z=2;z<=266;z+=12){box(g,.3,7,.3,0xeef0f2,-7,4,z);box(g,.1,2.6,3.5,0x2f4f66,-11.4,3,z+5);box(g,1.6,.5,.6,0x8a5a33,-6,1.3,z+4)}
for(const z of[8,90,180,255]){const l=label(n,9,'#123a63');l.position.set(-6.5,5.6,z);l.rotation.y=Math.PI/2;g.add(l)}
orang(g,-2.9,0,0xf4f4f4,0xc62828);orang(g,-3.4,45,0x14477d,0x0d2a4a);
for(const x of[2.1,6.3,10.5,14.7])box(g,.8,.22,290,0xc9c2b4,x,.5,130);
for(let k=0;k<44;k++){const o=new T.Group();orang(o,0,0,[0xc62828,0x1565c0,0x2e7d32,0xef6c00,0x6a1b9a,0xdddddd][k%6],k%5?0:0x222222);const x=-3-rnd(k+i)*3,z=4+k*6;o.position.set(x,0,z);g.add(o);warga.push({o,i,x,z,turun:k%4==0,f:rnd(k*3+i)*6})}
box(g,.2,5,.2,0x333333,2.1,2.5,-18);sig.push(add(g,sph,new T.MeshBasicMaterial({color:0xff2222}),2.1,5.2,-18));sig[i].scale.setScalar(1.8)});
const jpl=[];for(let i=0;i<6;i++){const q=i*D+380,g=new T.Group();g.position.set(cx(q),0,-q);g.rotation.y=-head(q);S.add(g);
box(g,122,.12,6,0x34373a,2,.33,0);for(let x=-30;x<34;x+=4)if(x<-3||x>7)box(g,2,.02,.15,0xffffff,x,.41,0);
const arms=[],lamps=[];for(const x of[-3.4,7.6]){box(g,.35,1.4,.35,0xdddddd,x,.9,-3.2);const p=new T.Group();p.position.set(x,1.4,-3.2);g.add(p);for(let k=0;k<8;k++)box(p,.16,.16,.8,k%2?0xffffff:0xd32222,0,0,.4+k*.8);arms.push(p);
box(g,.15,3,.15,0x222222,x,1.5,3.6);lamps.push(add(g,sph,new T.MeshBasicMaterial({color:0x441111}),x,3.1,3.6));lamps[lamps.length-1].scale.setScalar(1.7)}
box(g,2.6,2.8,3,0xf2c200,-7,1.4,-6);box(g,3.2,.3,3.6,0x14477d,-7,2.95,-6);box(g,.1,1,2,0x14324a,-5.65,1.8,-6);const l=label('JPL '+(12+i*7),2.6,'#c62828');l.position.set(-5.6,2.55,-6);l.rotation.y=Math.PI/2;g.add(l);
orang(g,-4.4,-4.2,0xf37021,0x14477d);box(g,.05,.9,.05,0x222222,-4,2.3,-4.2);box(g,.05,.35,.5,0x22aa44,-4,2.6,-3.95);
[[-7,1.5,0xc62828],[-11,1.5,0x1565c0],[-15,-1,0xeeeeee],[11,-1.5,0x2e7d32],[15,1,0x6a1b9a]].forEach(([x,z,c])=>{box(g,3.2,.8,1.7,c,x,1,z);box(g,1.7,.7,1.6,0x2a3b4a,x-.2,1.7,z)});
jpl.push({q,arms,lamps,a:-1.4})}
// kereta: profil diekstrusi
function prisma(p,pts,w,c,side){const sh=new T.Shape(pts.map(q=>new T.Vector2(q[0],q[1])));const g=new T.ExtrudeGeometry(sh,{depth:w-.3,bevelThickness:.15,bevelSize:.15,bevelSegments:3});g.translate(0,0,-(w-.3)/2);if(side)g.rotateY(-Math.PI/2);return add(p,g,c,0,0,0)}
const cyl=(r,h,n=20)=>{const g=new T.CylinderGeometry(r,r,h,n);g.rotateZ(Math.PI/2);return g};
const tapak=cyl(.5,.16,28),flens=cyl(.57,.04,28),piring=cyl(.36,.18),hub=cyl(.13,.3,10),as=cyl(.08,1.7,8),wheels=[];
const baja=new T.MeshStandardMaterial({color:0xaab0b6,metalness:.8,roughness:.3});
function bogie(p,z,n){const bg=new T.Group();bg.name='bogie';bg.position.z=z;p.add(bg);p=bg;z=0;for(const x of[-1.02,1.02]){box(p,.14,.3,n*1.3+.3,0x24282c,x,1.12,z);for(let k=0;k<n;k++){const q=z+(k-(n-1)/2)*1.25;box(p,.2,.26,.36,0x3b4045,x,.95,q);for(let j=0;j<3;j++)add(p,new T.TorusGeometry(.11,.03,6,10),0x8a6d2a,x,1.3+j*.07,q).rotation.x=Math.PI/2}}
box(p,2,.25,.6,0x24282c,0,1.15,z);
for(let k=0;k<n;k++){const w=new T.Group();w.position.set(0,.98,z+(k-(n-1)/2)*1.25);p.add(w);add(w,as,0x555b60,0,0,0);
for(const x of[-.75,.75]){const o=Math.sign(x);add(w,tapak,baja,x,0,0);add(w,flens,baja,x-o*.09,0,0);add(w,piring,0x3a3f44,x+o*.01,0,0);add(w,hub,0xc9a227,x+o*.05,0,0);
for(let j=0;j<4;j++){const h=j*Math.PI/2;add(w,cyl(.055,.2,8),0x111316,x+o*.01,Math.sin(h)*.23,Math.cos(h)*.23)}}wheels.push(w)}}
const units=[],doors=[];
const loco=new T.Group();units.push({g:loco,o:8});bogie(loco,-4.5,3);bogie(loco,4.5,3);
prisma(loco,[[-8,1.3],[8,1.3],[8,1.8],[-8,1.8]],3,0x2b3036,true);
prisma(loco,[[-7.7,1.8],[-3.6,1.8],[-3.6,4.5],[-6.4,4.5],[-7.5,3.3],[-7.7,2.7]],3,0xf5f5f3,true);
prisma(loco,[[-3.6,1.8],[7.8,1.8],[7.8,4],[7.2,4.3],[-3.6,4.3]],2.5,0xf5f5f3,true);
box(loco,3.06,.45,4.2,0xf37021,0,2.15,-5.5);box(loco,2.56,.45,11.4,0xf37021,0,2.15,2.1);box(loco,3.07,.25,4.2,0x14477d,0,2.55,-5.5);box(loco,2.57,.25,11.4,0x14477d,0,2.55,2.1);
const kaca=box(loco,2.5,1,.08,0x16232f,0,3.9,-7.1);kaca.rotation.x=.74;box(loco,.1,1.1,.12,0xf5f5f3,0,3.9,-7.12).rotation.x=.74;
for(const x of[-1.53,1.53])box(loco,.05,.8,1.3,0x16232f,x,3.6,-5);
for(const x of[-.95,.95])add(loco,sph,new T.MeshBasicMaterial({color:0xfff6b0}),x,2.2,-7.85);
for(let z=-2;z<7;z+=1.2)for(const x of[-1.27,1.27])box(loco,.04,1,.8,0xaab2b8,x,3.3,z);
for(const z of[0,3,5.5])add(loco,new T.CylinderGeometry(.8,.8,.2,16),0x555c62,0,4.4,z);
for(const x of[-1.55,1.55]){box(loco,.05,.06,11.4,0xf2c200,x*.98,2.85,2.1);for(let z=-3;z<=7.6;z+=1.5)box(loco,.05,.95,.05,0xf2c200,x*.98,2.35,z);
box(loco,.04,1.9,.75,0xd7d9d6,x,2.85,-4.2);box(loco,.08,.3,.06,0x222222,x,2.8,-3.95);
for(let z=3.6;z<7;z+=.22)box(loco,.04,1,.08,0x444a50,x*.83,3.3,z);
const n=label('CC 206 13 67',2.6,'#14477d');n.position.set(x*1.02,3.1,-5.9);n.rotation.y=x<0?-Math.PI/2:Math.PI/2;loco.add(n)}
prisma(loco,[[-1.4,.55],[1.4,.55],[1.1,1.3],[-1.1,1.3]],.35,0xf2c200).position.z=-8.05;
for(const x of[-.95,.95]){add(loco,new T.CylinderGeometry(.22,.22,.45,12),0x333333,x,1.55,-8.2).rotation.x=Math.PI/2;add(loco,sph,new T.MeshBasicMaterial({color:0xff3322}),x*1.3,2.55,-7.75).scale.setScalar(.6)}
box(loco,.35,.3,.8,0x1b1e21,0,1.4,-8.35);
const tangki=add(loco,new T.CylinderGeometry(.8,.8,4,18),0x3a4046,0,1.05,0);tangki.rotation.x=Math.PI/2;tangki.scale.x=1.4;
box(loco,.8,.35,.8,0x2b2f33,0,4.55,1.8);
for(const x of[-.3,.3]){const h=add(loco,new T.CylinderGeometry(.2,.06,.8,12),0xc9a227,x,4.75,-4.5);h.rotation.x=-Math.PI/2}
const kipas=[];for(const z of[4,5.8]){add(loco,new T.TorusGeometry(.75,.08,8,20),0x22262a,0,4.55,z).rotation.x=Math.PI/2}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=8;return new T.MeshStandardMaterial({map:t,metalness:.3,roughness:.35,transparent:true})}
const kotak=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()};
function ombak(g,w,y,c,t){g.strokeStyle=c;g.lineWidth=t;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+28,w*.6,y-30,w,y);g.stroke()}
function pintu(g,x){kotak(g,x,18,120,232,14,'#30383f');kotak(g,x+6,24,108,222,10,'#e9edf0');kotak(g,x+28,45,64,90,18,'#14324a');kotak(g,x+90,150,9,45,4,'#f37021')}
const sisi=tex(2048,256,g=>{g.fillStyle='#d5dade';g.fillRect(0,0,2048,256);g.fillStyle='#14477d';g.fillRect(0,172,2048,62);ombak(g,2048,170,'#f37021',14);ombak(g,2048,186,'#fff',5);
g.strokeStyle='#8fb4d8';g.lineWidth=2;for(let x=10;x<2048;x+=40)for(const[dx,dy]of[[0,-10],[0,10],[-10,0],[10,0]]){g.beginPath();g.ellipse(x+dx,212+dy,dx?9:5,dx?5:9,0,0,7);g.stroke()}
for(let i=0;i<10;i++){const x=200+i*168;kotak(g,x,40,140,100,28,'#444d55');kotak(g,x+7,47,126,86,22,'#14324a');kotak(g,x+16,55,45,22,10,'#8cc3de')}
for(const x of[55,1893])kotak(g,x,30,100,220,10,'#10161b');g.fillStyle='#14477d';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('ARGO WILIS  •  EKSEKUTIF',1024,28)});
const daun=tex(128,232,g=>{g.translate(-6,-24);pintu(g,6)});
const corak=tex(1024,128,g=>{ombak(g,1024,75,'#f37021',34);ombak(g,1024,100,'#14477d',26);ombak(g,1024,52,'#f2c200',8)});
function papan(p,w,h,m,x,y,z){const q=add(p,new T.PlaneGeometry(w,h),m,x,y,z);q.rotation.y=x<0?-Math.PI/2:Math.PI/2;return q}
for(const x of[-1,1]){papan(loco,11.2,1.1,corak,x*1.3,2.95,2.1);papan(loco,3.6,1,corak,x*1.53,2.5,-5.6);
box(loco,.04,.95,1.45,0x30383f,x*1.52,3.6,-5.2);box(loco,.05,.8,1.3,0x14324a,x*1.53,3.6,-5.2);box(loco,.06,.8,.05,0xc0c6cb,x*1.54,3.6,-5.2);
}
for(let i=0;i<12;i++){const g=new T.Group();units.push({g,o:25.9+i*19.4});bogie(g,-6.5,2);bogie(g,6.5,2);
prisma(g,[[-1.3,1.3],[1.3,1.3],[1.5,1.7],[1.5,3.7],[1.15,4.2],[.5,4.45],[-.5,4.45],[-1.15,4.2],[-1.5,3.7],[-1.5,1.7]],19,0xcfd5da).scale.x=.96;
for(const x of[-1.49,1.49]){papan(g,19,2,sisi,x*1.08,2.7,0);for(const z of[-8.4,8.4])doors.push({m:papan(g,1.1,2,daun,x*1.095,2.7,z),z})}
for(const z of[-5,0,5])box(g,1.5,.25,2.4,0x9aa2a8,0,4.5,z);
box(g,.5,.35,1.4,0x1b1e21,0,1.4,-9.9)}
function tangga(p,x,z){for(let k=0;k<3;k++)box(p,.14,.05,.6,0x6d767d,x,.72+k*.36,z);for(const d of[-.32,.32])box(p,.05,1.15,.05,0xf2c200,x*1.02,1.25,z+d)}
for(const x of[-1.62,1.62]){for(const z of[-6.9,7.2])tangga(loco,x*.95,z);box(loco,.12,.14,11,0x555c62,x*.9,1.2,1.5);for(const z of[-2,2])box(loco,.1,1.7,.14,0x22262a,x*.89,1.05,z);
for(const u of units.slice(1)){for(const[z,w]of[[-2.5,2.4],[1,3],[3.8,1.6]]){box(u.g,.7,.55,w,0x3a4046,x*.62,.95,z);box(u.g,.04,.12,w*.8,0x9aa2a8,x*.84,1,z)}}}
units.forEach((u,i)=>{const b=new T.Mesh(new T.PlaneGeometry(3.8,i?20:17),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=.47;u.g.add(b);S.add(u.g)});
const kab=new T.Group();S.add(kab);{const d=0xb9c0b4,h=0x2a3136,kacaM=new T.MeshBasicMaterial({color:0x9fd0ee,transparent:true,opacity:.09,depthWrite:false});
const b=(w,hh,dd,c,x,y,z)=>{const m=box(kab,w,hh,dd,c,x,y,z);m.castShadow=false;return m};
b(3,.1,3.8,0x3b4246,0,2.1,-5.3);b(3,.1,3.8,0xd8ddd2,0,4.75,-5.3);
b(3,1.2,.1,d,0,2.75,-7.1);b(3,.3,.1,d,0,4.6,-7.1);
for(const x of[-1.42,0,1.42]){b(.16,1.15,.12,d,x,3.9,-7.08);b(.03,1.15,.02,h,x+(x<1?.1:-.1),3.9,-7.01)}
for(const x of[-.71,.71]){b(1.26,1.1,.01,kacaM,x,3.9,-7.11);b(1.3,.05,.05,h,x,3.37,-7.02);b(1.3,.05,.05,h,x,4.44,-7.02);b(1.2,.18,.25,0x39443f,x,4.36,-6.95);
b(.025,.62,.02,0x111111,x-.15,3.66,-7).rotation.z=-.75;for(const q of[-1,1])for(const y of[3.44,4.2]){b(.16,.16,.03,d,x+q*.6,y<4?y-.02:y+.19,-7.04).rotation.z=Math.PI/4}}
b(2.9,.1,.75,h,0,3.12,-6.7);b(2.9,.75,.1,0x56636b,0,2.72,-6.33);
for(let i=0;i<5;i++){const x=-1+i*.5;b(.34,.22,.05,h,x,3.27,-6.85).rotation.x=-.4;add(kab,new T.CircleGeometry(.07,16),new T.MeshBasicMaterial({color:[0x44ff88,0x66ccff,0xffcc33,0xffffff,0xff5544][i]}),x,3.28,-6.81)}
for(let i=0;i<10;i++)add(kab,sph,[0xc62828,0x2e7d32,0xf2c200][i%3],-1.1+i*.24,3.2,-6.5).scale.setScalar(.15);
for(const x of[-1.48,1.48]){b(.08,1.2,3.8,d,x,2.75,-5.3);b(.08,.3,3.8,d,x,4.6,-5.3);for(const z of[-7,-5.6,-4.3,-3.5])b(.1,1.15,.14,d,x,3.9,z);
b(.01,1.1,3.6,kacaM,x,3.9,-5.3);b(.09,.05,1.3,h,x*.99,3.9,-6.3)}
b(3,2.65,.1,d,0,3.4,-3.4);b(.95,2.3,.06,0x6d7a6f,-.55,3.3,-3.47);b(.55,.6,.04,0x14324a,-.55,3.9,-3.51);b(.18,.05,.08,0xc9a227,-.22,3.2,-3.52);
b(.6,.12,.55,0x6b2b22,-.75,2.85,-5.6);b(.6,.8,.12,0x6b2b22,-.75,3.3,-5.3);
const miring=new T.Group();miring.position.set(0,3.35,-7.1);
kab.children.filter(m=>m.position.z<-6.9&&m.position.y>3.36).forEach(m=>{m.position.y-=3.35;m.position.z+=7.1;miring.add(m)});miring.rotation.x=.28;kab.add(miring);
const hid=(w,hh,dd,c,x,y,z)=>{const m=box(kab,w,hh,dd,c,x,y,z);m.castShadow=false;return m};
function moncong(p){const V=[[-1.52,1.85,-7.1],[1.52,1.85,-7.1],[1.52,3.28,-7.1],[-1.52,3.28,-7.1],[-1.05,1.85,-8.5],[1.05,1.85,-8.5],[1.05,2.98,-8.5],[-1.05,2.98,-8.5]],a=[];for(const[i,j,k,l]of[[4,5,6,7],[3,7,6,2],[0,4,7,3],[1,2,6,5]])for(const q of[i,j,k,i,k,l])a.push(...V[q]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();add(p,g,new T.MeshStandardMaterial({color:0xf5f5f3,side:2,roughness:.4}),0,0,0);
box(p,2.14,.22,.06,0xf37021,0,2.62,-8.52);box(p,2.14,.1,.07,0x14477d,0,2.42,-8.52);for(const s of[-1,1]){const e=box(p,.09,.08,1.45,0xf37021,s*1.28,3.16,-7.8);e.rotation.set(.21,-s*.324,0);box(p,.2,.14,.08,0xfff6b0,s*.75,2.82,-8.53);box(p,.05,.4,.05,0xf2c200,s,3.18,-8.45)}box(p,2.05,.05,.05,0xf2c200,0,3.38,-8.45);box(p,.55,.04,.8,0x8a9099,0,3.15,-7.8).rotation.x=.21}
const hidung=new T.Group();kab.add(hidung);box(hidung,2.1,.5,1.35,0xf1f1ee,0,2.95,-7.8);box(hidung,2.14,.12,.08,0xc8161d,0,2.8,-8.5);hidung.visible=false;kab.hidung=hidung;kab.miring=miring;miring.rotation.x=.08;
for(const x of[-1.3,1.3]){hid(.3,.12,2.6,0xd8ddd2,x,4.62,-5.6).rotation.z=x>0?-.6:.6}
const lcd=document.createElement('canvas');lcd.width=256;lcd.height=128;const lt=new T.CanvasTexture(lcd);
for(const x of[.2,.9]){hid(.56,.34,.06,0x111111,x,3.34,-6.62).rotation.x=-.3;add(kab,new T.PlaneGeometry(.5,.28),new T.MeshBasicMaterial({map:lt}),x,3.35,-6.58).rotation.x=-.3}
const tuas=[1.2,-.1].map((x,k)=>{const p=new T.Group();p.position.set(x,3.17,-6.45);kab.add(p);box(p,.04,.28,.04,0xc0c6cb,0,.14,0);box(p,.18,.07,.07,k?0xd32222:0xf37021,0,.3,0);return p});
kab.userData={lcd:lcd.getContext('2d'),lt,tuas};
kab.add(new T.PointLight(0xfff2dd,.55,5));kab.children[kab.children.length-1].position.set(0,4.5,-5)}
const say=t=>$('msg').textContent=t;
function umum(t){audio();say(t);for(const h of[1,2]){tone(784*h,0,.5,'sine',.7/h);tone(622*h,.45,.9,'sine',.7/h)};if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.volume=volUtama;u.rate=.85;u.pitch=1.1;const pulih=()=>vol.gain.setTargetAtTime(1.9*volUtama,ac.currentTime,.3);u.onstart=()=>vol.gain.setTargetAtTime(0,ac.currentTime,.1);u.onend=u.onerror=pulih;setTimeout(pulih,12000);setTimeout(()=>speechSynthesis.speak(u),1300)}}
// kendali
let rek,rek201,lokoSuara='206',janji,janjiK,nyala=false,starting=false,lamaW,th=0,br=0,v=0,pos=0,open=false,view=0,next=0,score=0,odo=0,air=0;
function set(id,n,max){const e=$(id);e.firstChild.style.bottom=2+n/max*100+'px';e.nextElementSibling.textContent=(id=='th'?'N':'B')+n}
function setTh(n){if(jeda)return;if(n>0&&!nyala)say('Nyalakan mesin dulu.');if(open||!nyala)n=0;th=Math.max(0,Math.min(8,n));if(th)setBr(0);set('th',th,8)}
function setBr(n){const b=Math.max(0,Math.min(4,n));if(ac&&b!==br)desis(b>br?.6:1.1,b>br?.22:.3,b>br?1800:3500);br=b;if(br&&th){th=0;set('th',0,8)}set('br',br,4)}
for(const[id,max,f]of[['th',8,setTh],['br',4,setBr]]){const e=$(id),mv=ev=>{const r=e.getBoundingClientRect();audio();f(Math.round((r.bottom-ev.clientY-15)/(r.height-30)*max))};e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);mv(ev)};e.onpointermove=ev=>{if(e.hasPointerCapture(ev.pointerId))mv(ev)};set(id,0,max)}
function door(){audio();const at=Math.round(pos/D);
if(open){open=false;$('dr').textContent='Buka pintu';clack(0,.3);return say('Pintu ditutup, sinyal hijau. Silakan berangkat.')}
if(v>.2||Math.abs(pos-at*D)>35)return say('Pintu hanya bisa dibuka saat berhenti di peron.');
open=true;setTh(0);$('dr').textContent='Tutup pintu';if(at==next){score+=Math.round(100-Math.abs(pos-at*D)*2);next++}
umum(at==6?'Selamat datang di Banyuwangi, tujuan akhir. Skor '+score:'Perhatian. Kereta Api Argo Wilis telah tiba di Stasiun '+names[at]+'.')}
let yaw=0,pit=0,zoom=1,gap=0;const jari=new Map(),cv=R.domElement;cv.style.touchAction='none';
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);jari.set(e.pointerId,[e.clientX,e.clientY])};
cv.onpointerup=cv.onpointercancel=e=>{jari.delete(e.pointerId);gap=0};
cv.onpointermove=e=>{const p=jari.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];jari.set(e.pointerId,[e.clientX,e.clientY]);
if(jari.size>1){const[a,b]=[...jari.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom=Math.max(.4,Math.min(4,zoom*gap/d));gap=d}else{yaw-=dx*.006;pit=Math.max(-.3,Math.min(1.3,pit+dy*.004))}};
cv.onwheel=e=>zoom=Math.max(.4,Math.min(4,zoom*(e.deltaY>0?1.1:.9)));
$('ms').onclick=()=>{audio();if(nyala){if(v>.2)return say('Hentikan kereta dulu sebelum mematikan mesin.');setTh(0);nyala=false;$('ms').textContent='Nyalakan mesin';return say('Mesin dimatikan.')}if(starting)return;starting=true;say('Menyalakan mesin diesel...');const jadi=()=>{starting=false;nyala=true;$('ms').textContent='Matikan mesin';say('Mesin hidup. Dorong throttle untuk berangkat.')};
janji.then(b=>{const src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;g.gain.value=1.4;src.connect(g).connect(out);src.start();setTimeout(jadi,(b.duration-.6)*1000)}).catch(()=>setTimeout(jadi,1500))};
const cam=()=>{yaw=pit=0;zoom=1;view=(view+1)%3;document.body.classList.toggle('cab',view==0)};document.body.classList.add('cab');
$('jl').onclick=()=>{const i=Math.max(0,Math.ceil((pos+380)/D));if(i>6)return say('Tidak ada stasiun berikutnya.');tuj[i]=(tuj[i]??-4.2)>8?-4.2:(tuj[i]??-4.2)+4.2;const n=Math.round(tuj[i]/4.2)+2;$('jl').textContent='Jalur stasiun: '+n;say('Jalur '+n+' dipilih untuk Stasiun '+names[i]+'.')};
const K=$('kl');K.onpointerdown=e=>{K.setPointerCapture(e.pointerId);horn()};K.onpointerup=K.onpointercancel=stop;onkeyup=e=>{if(e.key==' ')stop()};onblur=stop;$('dr').onclick=door;$('cm').onclick=cam;$('an').onclick=()=>umum('Para penumpang Kereta Api Argo Wilis, kereta menuju Stasiun '+names[Math.min(next,6)]+'.');
onkeydown=e=>{const k=e.key.toLowerCase();if(k=='w')setTh(th+1);else if(k=='s')setTh(th-1);else if(k=='b')setBr((br+1)%5);else if(k==' '){e.preventDefault();horn()}else if(k=='d')door();else if(k=='c')cam()};
const G=$('g').getContext('2d');
function gauge(){const k=v*3.6,a=Math.PI*(.8+1.4*k/140);G.clearRect(0,0,300,184);G.fillStyle='#0b0f12';G.beginPath();G.arc(150,105,100,0,7);G.fill();G.fillStyle='#fff';G.font='16px sans-serif';G.textAlign='center';
for(let i=0;i<=140;i+=20){const b=Math.PI*(.8+1.4*i/140);G.fillText(i,150+Math.cos(b)*76,110+Math.sin(b)*76)}
G.strokeStyle='#ff6a2a';G.lineWidth=5;G.beginPath();G.moveTo(150,105);G.lineTo(150+Math.cos(a)*65,105+Math.sin(a)*65);G.stroke();G.font='bold 26px sans-serif';G.fillText(Math.round(k)+' km/jam',150,165)}
const at=(s,y,x)=>new T.Vector3(cx(s)+x,y,-s),eye=new T.Vector3();
let last=performance.now();
const ai=[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(k=>600+k*1150).map(s=>({s,v:22,u:[0,1,1,1,1,1,1].map((t,k)=>{const c=units[t].g.clone();c.visible=true;S.add(c);return{g:c,o:k?25.9+(k-1)*19.4:8}})}));
const pintuS=units.slice(1).flatMap(u=>[u.o-8.4,u.o+8.4]);
function hidup(dt,t){const cur=Math.round(pos/D),siap=open&&Math.abs(pos-cur*D)<35;
for(const w of warga){const o=w.o;if(Math.abs(w.i*D-pos)>500){o.visible=!w.turun;o.position.set(w.x,0,w.z);w.st=0;continue}
let tx,tz,jalan=true;const sini=siap&&w.i==cur;
if(sini&&!w.st){const zl=w.i*D-pos;let best=1e9;for(const d of pintuS.slice(0,jumlah*2)){const q=zl+d;if(Math.abs(q-w.z)<Math.abs(best-w.z))best=q}w.st=1;w.dz=best;w.dx=(tuj[w.i]??-4.2)+4.2-1.7;if(w.turun){o.visible=true;o.position.set(w.dx,0,best)}}
if(w.st==1&&sini){tx=w.turun?-6.5:w.dx;tz=w.turun?w.dz+4:w.dz}
else{if(w.st==1&&!sini)w.st=2;tx=w.x;tz=w.z+Math.sin(t*.25+w.f)*5}
const dx=tx-o.position.x,dz=tz-o.position.z,d=Math.hypot(dx,dz);if(d>.15){const l=Math.min(d,1.7*dt)/d;o.position.x+=dx*l;o.position.z+=dz*l;o.rotation.y=Math.atan2(dx,dz)}else{jalan=false;if(w.st==1&&!w.turun)o.visible=false}
const a=jalan?Math.sin(t*7+w.f)*.5:0;o.children[0].rotation.x=a;o.children[1].rotation.x=-a}
for(const k of ai){const i=Math.round(k.s/D),tahan=(tuj[i]??-4.2)>8&&Math.abs(pos-i*D)<450&&k.s-i*D>400&&k.s-i*D<460;
if(!tahan&&!ai.some(b=>b!==k&&b.s<k.s&&k.s-b.s<230))k.s-=k.v*dt;if(k.s<-600)k.s=END+600;
const XA=q=>cx(q)+4.2+(ke(q)==4.2?4.2*bel_(q):0);const tampak=Math.abs(k.s-pos)<900;for(const u of k.u)u.g.visible=tampak;if(tampak)susun(k.u,k.s+8,-1,XA);}}
for(const m of[-51.2,51.2]){ribbon(m-7.5,m+7.5,.44,0x2f3235);ribbon(m-.15,m+.15,.47,0xf2c200);for(const e of[-7,7])ribbon(m+e-.1,m+e+.1,.47,0xeeeeee)
many(new T.BoxGeometry(.2,.02,4),0xffffff,Math.ceil((END+600)/9)*2,(o,i)=>{const q=Math.floor(i/2)*9-200;o.position.set(cx(q)+m+(i%2?3.6:-3.6),.48,-q);o.rotation.y=-head(q)})}
for(let k=0;k<52;k++){const x=[-55,-47.6,47.6,55][k%4];lalu.push({v:kendaraan(S,[0,1,0,2,1,3,0][k%7],warna[(k*3)%7]),x,arah:k%2?-1:1,s:-350+k*17.3,laju:8+(k%4)*1.5})}
// sambungan lentur: direntangkan dari ujung ke ujung tiap bingkai
const karet=new T.BoxGeometry(2.2,2.5,1),pA=new T.Vector3(),pB=new T.Vector3();
const buatSambung=list=>list.slice(1).map((u,k)=>({a:list[k].g,za:k?9.4:7.9,b:u.g,m:add(S,karet,0x30353a,0,0,0)}));
function rentang(set,tampil){for(const c of set){c.m.visible=tampil&&c.b.visible;if(!c.m.visible)continue;c.a.updateMatrixWorld();c.b.updateMatrixWorld();c.a.localToWorld(pA.set(0,2.8,c.za));c.b.localToWorld(pB.set(0,2.8,-9.4));c.m.position.copy(pA).add(pB).multiplyScalar(.5);c.m.lookAt(pB);c.m.scale.z=pA.distanceTo(pB)+.25}}
const sambungKita=buatSambung(units),sambungAI=ai.map(k=>buatSambung(k.u));
// kobong: api dari cerobong saat throttle naik ke N3, N7, atau N8 (dorongan turbo)
const api=new T.Group();api.position.set(0,4.75,1.8);loco.add(api);api.visible=false;let turbo=0,lamaN=0;
function lembut(stops){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
for(let i=0;i<14;i++){const x=64+(rnd(i)-.5)*44,y=64+(rnd(i+20)-.5)*44,r=22+rnd(i+40)*20,l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,stops[0]);l.addColorStop(.55,stops[1]);l.addColorStop(1,stops[2]);g.fillStyle=l;g.fillRect(0,0,128,128)}return new T.CanvasTexture(c)}
const tAsap=lembut(['rgba(40,38,36,.5)','rgba(25,24,23,.28)','rgba(20,20,20,0)']),tApi=lembut(['rgba(255,240,170,.55)','rgba(255,110,10,.3)','rgba(180,20,0,0)']);
const butir=(n,map,blending)=>[...Array(n)].map(()=>{const m=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,blending}));api.add(m);return m});
const asap=butir(70,tAsap,T.NormalBlending),lidah=butir(60,tApi,T.AdditiveBlending),nyalaApi=new T.PointLight(0xff7a1a,0,22);nyalaApi.position.y=1.5;api.add(nyalaApi);
// kode 3-7-8: tahan sebentar di N3, lalu N7, lalu N8
let diam=0,urut='',umur=-1;
function bakar(t,dt){if(th!==lamaN){lamaN=th;diam=0}else{const dulu=diam;diam+=dt;if(dulu<.7&&diam>=.7){urut=(urut+th).slice(-3);if(urut==='378'&&umur<0){umur=0;urut='';say('Kode 378: asap cerobong menebal...')}}}
if(!th&&umur>=0&&umur<11)umur=11;
if(umur<0){api.visible=false;turbo=0;return}
const dulu=umur;umur+=dt;if(umur>=13){umur=-1;return}
if(dulu<3&&umur>=3)say('Api mulai keluar dari cerobong.');
if(dulu<6&&umur>=6&&umur<11){say('Kobong! Turbo aktif.');if(ac){desis(2,.5,500);for(let j=0;j<5;j++)tone(500+j*380,j*.12,.6,'sine',.1)}}
api.visible=true;turbo=umur>=6&&umur<11?1:0;
// besar api: tidak ada, kecil, membesar, lalu padam
const besar=umur<3?0:umur<6?.45:umur<11?Math.min(1.7,.45+(umur-6)*1.5):0;
lidah.forEach((m,i)=>{m.visible=besar>0;const u=(t*(2.2+rnd(i)*1.5)+rnd(i+7))%1,sp=(.12+u*.55)*besar;
m.position.set((rnd(i+1)-.5)*sp+Math.sin(t*11+i)*u*.25,u*(1.2+besar*2.4),(rnd(i+2)-.5)*sp+u*u*v*.06);
const z=(.5+Math.sin(u*Math.PI)*.9)*besar;m.scale.set(z,z*1.45,1);m.material.opacity=1-u*u;m.material.color.setRGB(1,1-u*.55,1-u*.8)});
nyalaApi.intensity=besar*(1.6+Math.sin(t*23)*.4+Math.sin(t*37)*.3);
const tebal=umur<11?Math.min(1,.45+umur/3):(13-umur)/2;
asap.forEach((m,i)=>{const u=(t*(.38+rnd(i)*.14)+i/asap.length)%1;m.position.set((rnd(i+3)-.5)*u*4+Math.sin(t*1.3+i)*u,.5+besar*1.6+u*10,u*(1.5+v*.55)+(rnd(i+4)-.5)*u*3);
const z=1+u*7;m.scale.set(z,z,1);m.material.rotation=i+t*(rnd(i+5)-.5)*1.6;m.material.opacity=tebal*Math.min(1,u*8)*(1-u);const g=.35+u*.9;m.material.color.setRGB(g,g,g)})}
function susun(list,s0,dir,FX){const k=q=>(FX(q+1.5)-FX(q-1.5))/3;let ps=s0,prev=null;
list.forEach((u,i)=>{const h=i?6.5:4.5,depan=9.4;let q=i?ps-dir*((i>1?9.4:7.9)+depan+.6):s0,x,m,yaw;
for(let n=0;n<4;n++){const a=FX(q+dir*h),b=FX(q-dir*h);x=(a+b)/2;m=(a-b)/(2*h*dir);yaw=(dir>0?0:Math.PI)-Math.atan(m);
if(!i)break;const d=Math.hypot(x-Math.sin(yaw)*depan-prev.x,-q-Math.cos(yaw)*depan-prev.z);q+=dir*(d-.6)}
u.g.position.set(x,0,-q);u.g.rotation.y=yaw;
for(const c of u.g.children)if(c.name=='bogie')c.rotation.y=Math.atan(m)-Math.atan(k(q-dir*c.position.z));
const za=i?9.4:7.9;prev={x:x+Math.sin(yaw)*za,z:-q+Math.cos(yaw)*za};ps=q})}
// depo: tiga lokomotif
const PUTIH=0xf1f1ee,OR=0xf37021,MERAH=0xc8161d,KACA=0x14212d,GELAP=0x2b2f33,model={};
for(const m of [...loco.children])if(m.name!='bogie'&&m!==api&&!(m.geometry&&m.geometry.type=='PlaneGeometry'&&m.position.y<.5))loco.remove(m);
function plat(g,t,w,x,y,z,ry){const n=label(t,w,'#141618');n.position.set(x,y,z);n.rotation.y=ry;g.add(n)}
// kulit kabin bersudut: disambung dari irisan [z, setengahLebar, yBahu, yAtap]
function kulit(g,iris){const R=iris.map(([z,w,y1,y2])=>[[-w,1.7,z],[w,1.7,z],[w,y1,z],[w*.8,y2,z],[-w*.8,y2,z],[-w,y1,z]]),v=[];
for(let i=1;i<R.length;i++)for(let j=0;j<6;j++){const k=(j+1)%6;for(const p of[R[i-1][j],R[i-1][k],R[i][k],R[i-1][j],R[i][k],R[i][j]])v.push(...p)}
for(const r of[R[0],R[R.length-1]])for(let j=1;j<5;j++)v.push(...r[0],...r[j],...r[j+1]);
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();add(g,geo,new T.MeshStandardMaterial({color:PUTIH,side:2,roughness:.45}),0,0,0)}
function lampu(g,x,y,z,r,c){add(g,new T.CylinderGeometry(r*1.35,r*1.35,.05,18),GELAP,x,y,z).rotation.x=Math.PI/2;add(g,new T.CylinderGeometry(r,r,.08,18),new T.MeshBasicMaterial({color:c}),x,y,z).rotation.x=Math.PI/2}
function kabin(g,zf,zb,miring,tinggi,no){const d=Math.sign(zb-zf),t=4.3-tinggi,su=Math.atan2(miring,t),pj=Math.hypot(miring,t);
kulit(g,[[zf,1.46,tinggi-.06,tinggi],[zf+d*miring,1.4,4.14,4.32],[zf+d*(miring+.55),1.53,4.15,4.46],[zb,1.53,4.15,4.46]]);
// dua kaca depan terpisah, sudut luar atas terpotong
const bidang=(pts,o,c,halus)=>{const geo=new T.ShapeGeometry(new T.Shape(pts.map(([x,v])=>new T.Vector2(x,(v-.5)*pj))));
const m=add(g,geo,new T.MeshStandardMaterial({color:c,side:2,roughness:halus,metalness:.35}),0,tinggi+t*.5+Math.sin(su)*o,zf+d*miring*.5-d*Math.cos(su)*o);m.rotation.x=d*su};
for(const k of[-1,1]){const P=(a)=>a.map(([x,v])=>[x*k,v]);
bidang(P([[.09,.1],[1.33,.1],[1.33,.66],[1.12,.92],[.09,.92]]),.02,0x0b0d0f,.6);
bidang(P([[.17,.17],[1.25,.17],[1.25,.63],[1.07,.85],[.17,.85]]),.035,0x4a6f8c,.12);
bidang(P([[.55,.18],[.59,.18],[.9,.6],[.86,.61]]),.05,0x08090a,.5)}
box(g,.85,.34,.34,PUTIH,0,4.55,zf+d*(miring+.08));for(const x of[-.15,.15])lampu(g,x*1.3,4.56,zf+d*(miring-.11),.11,0xfff6b0);
box(g,2.92,.04,.03,0x9aa0a4,0,2.62,zf-d*.02);for(const x of[-.92,.92]){lampu(g,x,2.32,zf-d*.07,.11,0xfff6b0);lampu(g,x,1.98,zf-d*.07,.09,0xff2a1a)}
plat(g,no,1.25,0,tinggi-.24,zf-d*.03,d>0?Math.PI:0);

const c=(zf+d*(miring+.55)+zb)/2;for(const x of[-1,1]){const sx=x*1.54,ry=x<0?-Math.PI/2:Math.PI/2;
for(const q of[-.34,.34]){box(g,.02,.82,.62,0x0b0d0f,sx,3.55,c+q-d*.25);box(g,.025,.68,.5,KACA,x*1.545,3.55,c+q-d*.25)}
plat(g,no,1.2,x*1.56,2.78,c-d*.25,ry);box(g,.02,2.35,.62,0xd6d7d3,sx,2.92,zb-d*.42);box(g,.025,.55,.4,KACA,x*1.545,3.6,zb-d*.42);
for(const q of[.06,.78])box(g,.04,2,.04,0xf4f4f4,x*1.58,2.7,zb-d*q)}
add(g,new T.CylinderGeometry(.13,.05,.55,12),0x8b9196,.75,4.62,zf+d*(miring+.85)).rotation.x=d*Math.PI/2}
const garis=(()=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d');g.strokeStyle='rgba(30,34,38,.55)';g.lineWidth=3;
for(let x=6,i=0;x<1000;x+=78,i++){g.strokeRect(x,10,70,234);g.fillStyle='#333';g.fillRect(x+56,130,6,22);if(i%3==1)for(let y=24;y<112;y+=9){g.fillStyle='rgba(30,34,38,.7)';g.fillRect(x+9,y,52,4)}}
const t=new T.CanvasTexture(c);t.anisotropy=8;return new T.MeshStandardMaterial({map:t,transparent:true})})();
function kap(g,z0,z1,w,h){const L=z1-z0,c=(z0+z1)/2;box(g,w,h-1.7,L,PUTIH,0,(h+1.7)/2,c);
for(const x of[-1,1]){const p=prisma(g,[[z0,1.95],[z0+L*.76,1.95],[z0+L*.62,3.4],[z0,3.4]],.34,OR,true);p.position.x=x*(w/2-.13);
const q=add(g,new T.PlaneGeometry(L,h-1.75),garis,x*(w/2+.06),(h+1.75)/2,c);q.rotation.y=x*Math.PI/2}
box(g,w*.92,.3,L*.4,0xd9dbd8,0,h+.12,z1-L*.25);for(let z=z1-L*.4;z<z1-.6;z+=1.5){add(g,new T.CylinderGeometry(w*.3,w*.3,.12,24),0x3d4247,0,h+.3,z);add(g,new T.TorusGeometry(w*.3,.05,8,24),0x1d2023,0,h+.38,z).rotation.x=Math.PI/2}
box(g,.6,.4,.8,GELAP,0,h+.2,c-1)}
function dasar(){const g=new T.Group();box(g,3.1,.35,15.8,GELAP,0,1.45,0);box(g,3.14,.14,15.8,0x55595e,0,1.68,0);for(const e of[-1,1])box(g,3.18,.34,2.7,MERAH,0,1.7,e*6.55);
const tk=add(g,new T.CylinderGeometry(.75,.75,4.4,24),0x34383d,0,1,0);tk.rotation.x=Math.PI/2;tk.scale.x=1.55;
for(const e of[-1,1]){box(g,3.14,.85,.3,MERAH,0,1.32,e*7.95);box(g,2.5,.24,.06,GELAP,0,1.5,e*8.12);
for(let x=-1.35;x<=1.35;x+=.3)box(g,.07,.5,.08,0x7d0b10,x,.68,e*8.2);prisma(g,[[-1.5,.45],[1.5,.45],[1.3,.95],[-1.3,.95]],.25,MERAH).position.z=e*8.05;
box(g,.4,.3,.7,0x15171a,0,1.35,e*8.35);for(let x=-1.1;x<=1.1;x+=.3)if(Math.abs(x)>.3)add(g,new T.CylinderGeometry(.09,.09,.12,10),0x22262a,x,1.55,e*8.12).rotation.x=Math.PI/2;
for(const x of[-1,1]){add(g,new T.CylinderGeometry(.2,.2,.4,16),GELAP,x*1.05,1.2,e*8.25).rotation.x=Math.PI/2;
for(let k=0;k<3;k++)box(g,.4,.06,.5,GELAP,x*1.4,.7+k*.35,e*7.35)}}
for(const x of[-1.55,1.55]){box(g,.05,.05,9.5,0xf4f4f4,x,2.8,1);for(let z=-3.5;z<=5.5;z+=1.5)box(g,.05,1,.05,0xf4f4f4,x,2.3,z)}return g}
model[206]=buatCC206(T,mat);
model[203]=buatCC203(T);
model[201]=buatCC201(T);
// detail bodi
function rinci(g,z0,z1,w,h){const perak=0xaab0b4;
for(const x of[-1,1]){const tepi=x*(w/2+.09);
for(let z=z1-3.6;z<z1-.5;z+=1.1){box(g,.04,.62,.86,0x7e868b,tepi,h-.55,z);for(let y=0;y<6;y++)box(g,.07,.035,.82,0x2e3337,tepi,h-.83+y*.11,z)}
for(let z=z0+.55;z<z1-.4;z+=.78){box(g,.05,.16,.04,GELAP,tepi,2.55,z);box(g,.05,.04,.12,perak,tepi,3.55,z+.3);box(g,.05,.04,.12,perak,tepi,2.05,z+.3)}
box(g,.09,.07,z1-z0,0xc9ccc9,x*(w/2+.04),h-.06,(z0+z1)/2);
for(const z of[-2.5,2.5]){add(g,new T.CylinderGeometry(.24,.24,1.5,16),0x4a5056,x*1.3,1.12,z).rotation.x=Math.PI/2;for(const e of[-.55,.55])add(g,new T.TorusGeometry(.25,.025,6,18),perak,x*1.3,1.12,z+e)}
for(let z=-7;z<=7;z+=.7)box(g,.05,.07,.07,0xd5d8da,x*1.6,1.7,z);
add(g,new T.CylinderGeometry(.13,.13,.12,14),perak,x*1.3,1,1.2).rotation.z=Math.PI/2}
for(const e of[-1,1])for(const x of[-.75,-.5,.5,.75]){add(g,new T.TorusGeometry(.19,.035,8,14,Math.PI),0x111316,x,1.08,e*8.18).rotation.z=Math.PI;add(g,new T.CylinderGeometry(.05,.05,.14,8),0xd8c13a,x-.19,1.1,e*8.18)}
for(let z=z0+.8;z<z1-.6;z+=1.05){box(g,w*.55,.05,.75,0xbfc2bf,0,h+.02,z);for(const x of[-.3,.3])box(g,.05,.07,.6,0x70777c,x,h+.06,z)}
for(const x of[-w*.42,w*.42])box(g,.04,.04,z1-z0-1,perak,x,h+.17,(z0+z1)/2)}

// pantulan langit pada cat dan kaca
{const c=document.createElement('canvas');c.width=256;c.height=128;const q=c.getContext('2d'),l=q.createLinearGradient(0,0,0,128);for(const[p,w]of[[0,'#6fa8dd'],[.46,'#f2f6f8'],[.52,'#8a8f7c'],[1,'#3b4033']])l.addColorStop(p,w);q.fillStyle=l;q.fillRect(0,0,256,128);
const t=new T.CanvasTexture(c),pm=new T.PMREMGenerator(R),env=pm.fromEquirectangular(t).texture;pm.dispose();
for(const k in model)model[k].traverse(m=>{const a=m.material;if(a&&a.isMeshStandardMaterial){a.envMap=env;a.envMapIntensity=.55;a.roughness=Math.min(a.roughness,.42);a.needsUpdate=true}})}
for(const k in model){loco.add(model[k]);model[k].visible=k=='206'}
// kereta komputer memakai model loko yang sama, bergantian jenisnya
ai.forEach((kereta,i)=>{const g=kereta.u[0].g;for(const m of [...g.children])if(m.name!='bogie'&&!(m.geometry&&m.geometry.type=='PlaneGeometry'&&m.position.y<.5))g.remove(m);
const badan=model[['206','203','201'][i%3]].clone();badan.visible=true;g.add(badan)});
let jeda=true,jumlah=12,volUtama=1;
document.body.insertAdjacentHTML('beforeend',`<div id="menu"><div class="kartu"><h1>Masinis Nusantara 3D</h1>
<div class="hal" id="h-utama"><button data-ke="main">▶ Play</button><button data-ke="depo">Depo</button><button data-ke="set">Setting</button></div>
<div class="hal" id="h-depo" hidden><b>Lokomotif</b><div class="baris"><button data-l="206" class="pilih">CC 206</button><button data-l="203">CC 203</button><button data-l="201">CC 201</button></div><b>Warna garis</b><div class="baris"><button data-w="0" class="pilih">Oranye</button><button data-w="1">Merah</button><button data-w="2">Hijau</button></div>
<b>Rangkaian: <span id="jg">12</span> gerbong</b><input id="rg" type="range" min="4" max="12" value="12"><button data-ke="utama">Kembali</button></div>
<div class="hal" id="h-set" hidden><b>Grafik</b><div class="baris"><button data-g="0">Rendah</button><button data-g="1">Sedang</button><button data-g="2" class="pilih">Tinggi</button></div>
<b>Suara</b><input id="sv" type="range" min="0" max="100" value="100"><button data-ke="utama">Kembali</button></div></div></div>`);
$('top').insertAdjacentHTML('afterbegin','<button id="bm" style="float:right">Menu</button>');
const tandai=b=>{for(const x of b.parentNode.children)x.classList.toggle('pilih',x===b)};
$('bm').onclick=()=>{jeda=true;stop();$('menu').hidden=false};
$('menu').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{ke,w,g,l}=b.dataset;if(l){lokoSuara=l;tandai(b);for(const k in model)model[k].visible=k===l;kab.hidung.visible=l==='201';kab.miring.rotation.x={206:.08,203:.6,201:.05}[l]}
if(ke){view=ke==='depo'?1:0;yaw=pit=0;zoom=ke==='depo'?.75:1;document.body.classList.toggle('cab',view==0);$('menu').style.justifyContent=ke==='depo'?'flex-start':'center'}
if(ke==='main'){jeda=false;$('menu').hidden=true;audio()}else if(ke)for(const h of['utama','depo','set'])$('h-'+h).hidden=h!==ke;
if(w){tandai(b);const[c1,c2]=[[0xf37021,0x14477d],[0xc62828,0x7f1010],[0x2e9e57,0x135c33]][w];mat(0xf37021).color.set(c1);mat(0x14477d).color.set(c2);
buatCC206.garis.forEach((m,i)=>m.color.set(i?(w==0?0x1b2558:c2):c1).convertSRGBToLinear())}
if(g){tandai(b);R.setPixelRatio([.75,1,Math.min(devicePixelRatio,2)][g]);sun.castShadow=g>0;onresize()}};
$('rg').oninput=e=>{jumlah=+e.target.value;$('jg').textContent=jumlah;units.forEach((u,i)=>u.g.visible=i<=jumlah)};
$('sv').oninput=e=>{volUtama=e.target.value/100;if(vol)vol.gain.value=1.9*volUtama};
(function loop(now){requestAnimationFrame(loop);const dt=jeda?0:Math.min(Math.max(0,((now||last)-last)/1000),.05);last=now||last;
air+=(br-air)*dt*1.5;v+=(th*.25*(1-v/48)+(turbo>0?.45:0)-air*.7-.05-v*.004)*dt;v=Math.max(0,Math.min(120/3.6,v));pos=Math.min(END+20,pos+v*dt);if(pos>=END+20)v=0;
susun(units,pos-8,1,X);
for(const w of wheels)w.rotation.x-=v*dt/.5;
for(const d of doors)d.m.position.z+=((open?d.z+(d.z<0?1.3:-1.3):d.z)-d.m.position.z)*.08;
if(ac){const ct=ac.currentTime;const pakai=lokoSuara==='201'&&rek201?rek201:rek;for(const r of[rek,rek201])if(r){r.g.gain.setTargetAtTime(nyala&&r===pakai?(1.3+th*.1)*(hn?.4:1):0,ct,.5);r.src.playbackRate.setTargetAtTime(1+th*.045,ct,1.8)}eng[0].playbackRate.setTargetAtTime(nyala?.85+th*.14:.35,ct,1.6);eng[1].frequency.setTargetAtTime(500+th*190,ct,2.5);eng[2].gain.setTargetAtTime(rek?0:th*.004,ct,2);filt.frequency.value=500+th*100;engG.gain.setTargetAtTime(nyala&&!rek?.9+th*.12:0,ct,.35);eng[3].forEach((o,i)=>o.frequency.setTargetAtTime([46,92.7][i]*(1+th*.12),ct,1.6));roll.gain.value=Math.min(.55,v*.022);
odo+=v*dt;if(odo>18){odo=0;const j=Math.min(.45,3/Math.max(v,1));clack(0,.3);clack(j,.26);clack(j*2.2,.16)}
suaraRem()}
if(next<7&&pos>next*D+40){say('Stasiun '+names[next]+' terlewat.');score-=50;next++}
let bunyi=0;for(const J of jpl){const jd=J.q-pos,tutup=jd<220&&jd>-275;J.a+=((tutup?0:-1.4)-J.a)*Math.min(1,dt*1.5);J.arms.forEach(p=>p.rotation.x=J.a);J.lamps.forEach((l,k)=>l.material.color.set(tutup&&(Math.floor(last/450)+k)%2?0xff2222:0x441111));
if(tutup){bunyi=Math.max(bunyi,1-Math.min(1,Math.abs(jd)/260));if(jd>150&&!J.ingat){J.ingat=1;say('Perlintasan JPL di depan. Bunyikan klakson (semboyan 35).')}}}
if(ac&&bunyi&&last-bel>520){bel=last;ting^=1;const n=ting?988:784;tone(n,0,.5,'square',.02+bunyi*.07);tone(n*2.01,0,.35,'sine',bunyi*.05)}
const w=bel_(pos)>.5?1:0;if(w!==lamaW){if(lamaW!==undefined)say(w?'Wesel otomatis: masuk jalur '+(Math.round(ke(pos)/4.2)+2)+'.':'Wesel otomatis: kembali ke jalur utama.');lamaW=w}
lampuW.forEach(l=>l.material.color.set(Math.abs(-l.position.z-pos)<200?0xffc400:0x22ff66));
sig.forEach((l,i)=>l.material.color.set(Math.round(pos/D)==i&&open?0xff2222:0x22ff55));
loco.visible=view!=0;kab.visible=view==0;kab.position.copy(loco.position);kab.rotation.y=loco.rotation.y;const fov=view==0?76:65;if(C.fov!=fov){C.fov=fov;C.updateProjectionMatrix()}
if(view==0){kab.updateMatrixWorld();C.position.copy(kab.localToWorld(new T.Vector3(.5,4.15,-4.7)));const h=loco.rotation.y+yaw;C.lookAt(C.position.x-Math.sin(h)*20,C.position.y-2.4-pit*14,C.position.z-Math.cos(h)*20)}
else{const q=pos-(view==1?12:80),t=new T.Vector3(X(q),2,-q),r=(view==1?28:90)*zoom,a=(view==1?1.9:1)+yaw,p=Math.max(.04,Math.min(1.45,(view==1?.15:.5)+pit));
C.position.set(t.x+Math.sin(a)*Math.cos(p)*r,t.y+Math.sin(p)*r,t.z+Math.cos(a)*Math.cos(p)*r);C.lookAt(t)}
eye.copy(at(pos,0,0));sun.target.position.copy(eye);sun.position.set(eye.x+55,45,eye.z+25);
const i=Math.min(next,6),j=Math.round(i*D-pos);$('info').textContent='Tujuan '+names[i]+(j>0?' '+j+' m lagi':' (di peron)')+'. Skor '+score;
if(view==0){const{lcd:q,lt,tuas}=kab.userData;q.fillStyle='#06251c';q.fillRect(0,0,256,128);q.fillStyle='#5dffb0';q.textAlign='center';q.font='bold 60px monospace';q.fillText(Math.round(v*3.6),128,66);q.font='22px monospace';q.fillText('km/jam  N'+th+' B'+br,128,104);lt.needsUpdate=true;tuas[0].rotation.x=.6-th*.15;tuas[1].rotation.x=-.5+br*.25}
hidup(dt,last/1000);rentang(sambungKita,true);sambungAI.forEach((c,i)=>rentang(c,ai[i].u[0].g.visible));bakar(last/1000,dt);daerah.forEach((g,i)=>g.visible=Math.abs(i*D-pos)<1000);for(const k of lalu){k.s+=k.arah*k.laju*dt;if(k.s<pos-350)k.s+=900;if(k.s>pos+550)k.s-=900;k.v.position.set(cx(k.s)+k.x,.45,-k.s);k.v.rotation.y=(k.arah>0?0:Math.PI)-head(k.s)}gauge();R.render(S,C)})();
