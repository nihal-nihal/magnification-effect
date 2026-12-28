const palette=['#2a82ff','#ff5a55','#29282e','#11b16e','#8d5bfa','#ff922f','#eb476c','#3461d3','#168883','#383443','#7955ed'];
function icon(i,x,y,size){
  c.save();c.translate(x,y);c.scale(size/60,size/60);
  const g=c.createLinearGradient(0,-30,0,30);
  g.addColorStop(0,palette[i]);g.addColorStop(1,palette[i]+'cf');
  c.shadowColor='#1919222b';c.shadowBlur=8;c.shadowOffsetY=4;
  box(-30,-30,60,60,15,g);c.shadowColor='transparent';
  c.lineWidth=4;c.lineCap='round';c.strokeStyle='white';
  if(i===0){box(-19,-14,38,28,5,'white');c.strokeStyle=palette[0];c.lineWidth=2;c.beginPath();c.moveTo(-18,-12);c.lineTo(0,2);c.lineTo(18,-12);c.stroke()}
  else if(i===1){dot(-7,10,7,'white');box(-4,-14,4,24,1,'white');box(-4,-15,18,7,2,'white')}
  else if(i===2){dot(0,0,20,'white');c.strokeStyle='#28282a';c.lineWidth=3;c.beginPath();c.moveTo(0,-14);c.lineTo(0,0);c.lineTo(9,5);c.stroke()}
  else if(i===3){dot(0,-2,18,'white');c.beginPath();c.moveTo(-12,7);c.lineTo(-16,19);c.lineTo(-1,12);c.fill()}
  else text(['✦','☀','♥','➤','⌘','◎','✳'][i-4],0,1,34,'white');
  c.restore();
}
// Normalise the row after magnification so the outer icons stay reachable.
let focus=190,lift=0;
run(380,460,(dt)=>{
  focus=mix(focus,pointer.x,1-exp(-24*dt));
  lift=mix(lift,+pointer.down,1-exp(-16*dt));
  box(6,248,368,56,20,'#dededa');
  const sizes=palette.map((_,i)=>26+lift*53*exp(-pow((focus-190-(i-5)*31)/46,2)));
  const factor=338/sizes.reduce((a,b)=>a+b+5,0);
  let x=21;
  sizes.forEach((n,i)=>{
    const size=n*factor;
    const h=(n-26)*1.35;
    icon(i,x+size/2,276-h,size);
    x+=(n+5)*factor;
  });
  if(lift>.4){
    const i=clamp(round((focus-190)/31)+5,0,10);
    const title=['Mail','Music','Clock','Messages','Studio','Weather','Health','Maps','Shortcuts','Camera','Photos'][i];
    text(title,190,108,17);
  }
},()=>{});
