import {createRoot} from 'react-dom/client'
import {MagnifyGlass} from './MagnifyGlass'
const links = ['https://www.scrut.io','https://github.com/nihal-nihal','https://nextjs.org']
const previews = Object.fromEntries(links.map((url,i)=>[url,
  <div style={{width:960,height:800,background:['#07342d','#15171c','#f4f4f4'][i],color:i===2?'#121212':'white',padding:80,fontFamily:'system-ui'}}>
    <div style={{fontSize:42,fontWeight:600}}>{['Scrut','GitHub','NEXT.js'][i]}</div>
    <h2 style={{fontSize:78,lineHeight:1.06,letterSpacing:-4}}>{['Security and trust','nihal-nihal','Build for the web'][i]}</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(24,1fr)',gap:6}}>{Array.from({length:240},(_,j)=><div key={j} style={{height:26,borderRadius:5,background:['#4eefc0','#62e377','#141414'][i],opacity:.12+.88*Math.sin(j*4.83)**2}}/>)}</div>
  </div>]))
const link=(i:number,label:string)=><a target="_blank" rel="noreferrer" href={links[i]}>{label}</a>
createRoot(document.querySelector('main')!).render(
<MagnifyGlass size={Math.min(192,innerWidth*.44)} metal="#dbaa50" grip="#871b19" ornate background="#fcfcfb" previews={previews} pageWidth={960} pageHeight={800} previewZoom={1.38} edgeSize={65}>
 <p>I like the moment a drawing starts to behave like a real object. The little details make it work. A switch catches the light. A cable takes a second to settle.</p>
 <p>I design security tools at {link(0,'Scrut')}. After hours, I try out interactions and share them on {link(1,'GitHub')}. This playground lives inside a site built with {link(2,'Next.js')}.</p>
 <p>Sometimes the best way to understand how something works is to take it apart and put it back together.</p>
</MagnifyGlass>)
