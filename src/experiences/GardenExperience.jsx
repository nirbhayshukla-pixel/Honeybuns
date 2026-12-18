import React,{useState,useEffect,lazy,Suspense} from 'react';
const OriginalGarden=lazy(()=>import('./her-garden/App.jsx'));
import './her-garden/styles.css';
import './OriginalGarden.css';

export default function GardenExperience(){
 const [open,setOpen]=useState(false);useEffect(()=>{document.documentElement.classList.toggle('honey-garden-active',open);document.body.classList.toggle('honey-garden-active',open);return()=>{document.documentElement.classList.remove('honey-garden-active');document.body.classList.remove('honey-garden-active')}},[open]);
 return <section className="garden-experience" id="garden">
  <div className="garden-heading"><span className="eyebrow">A little place to wander</span><h2>Her <em>Garden.</em></h2><p>A whole valley of flowers, golden-hour light, butterflies, and a little magic waiting just for you.</p></div>
  <div className="original-garden-launch">
   <div className="garden-launch-copy"><span>THE ORIGINAL INTERACTIVE GARDEN</span><h3>Take a little walk<br/>through the flowers.</h3><p>Wander the valley. Follow the path. Let the day turn into night.</p><button type="button" onClick={()=>setOpen(true)}>Step into her garden <span>↗</span></button></div>
   <div className="garden-launch-art" aria-hidden="true"><div className="garden-art-sun"/><div className="garden-art-hill hill-one"/><div className="garden-art-hill hill-two"/><div className="garden-art-flower flower-one">✿</div><div className="garden-art-flower flower-two">✿</div><div className="garden-art-flower flower-three">✿</div></div>
  </div>
  {open&&<div className="real-garden-overlay"><Suspense fallback={<div className="garden-loading">Gathering the flowers…</div>}><OriginalGarden/></Suspense><button className="real-garden-exit" onClick={()=>setOpen(false)} aria-label="Return to Honeybuns">← Back to Honeybuns</button></div>}
  <p className="garden-credit">Original <a href="https://github.com/Argupta99/creative-code-reels/tree/main/her-garden" target="_blank" rel="noreferrer">Her Garden by @arpita_techai</a> · Integrated with love into Honeybuns</p>
 </section>
}