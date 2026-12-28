function app(i,x,y,s){
  c.save();c.translate(x,y);c.scale(s/60,s/60);
  const bg=['#fff','#2877e4','#fff','#fff','#33c862','#ff3444','#7498ff','#fff','#3086fa'];
  box(-30,-30,60,60,14,bg[i]);
  if(i===0)for(let n=0;n<8;n++){
    c.rotate(TAU/8);box(-6,-24,12,23,6,'hsla('+(n*45)+' 92% 55% / .75)');
  }
  else if(i===3){
    const g=c.createRadialGradient(0,0,1,0,0,26);
    g.addColorStop(0,'#150e10');g.addColorStop(.5,'#e43715');g.addColorStop(1,'white');
    dot(0,0,26,g);
  }else text(['','☑','✳','','●','▶','☁','♦','✉'][i],0,0,34,i===2?'#232329':i===7?'#e53130':'white');
  c.restore();
}
let focus=190,lift=0;
run(380,740,dt=>{
  focus=mix(focus,pointer.x,1-exp(-25*dt));lift=mix(lift,+pointer.down,1-exp(-20*dt));
  box(10,630,360,72,25,'#1b1e26');
  const sizes=[7,5,2,4,0,1,6,3,8].map((i,k)=>({i,w:29+lift*50*exp(-(((focus-190-(k-4)*38)/44)**2))}));
  const factor=342/sizes.reduce((a,b)=>a+b.w+8,0);
  let x=19;
  sizes.forEach(({i,w})=>{
    const size=w*factor;
    app(i,x+(w+8)*factor/2,666-(w-29)*.55,size);x+=(w+8)*factor;
  });
},()=>{});
