import React,{useState}from'react';
import './MemoriesExperience.css';

const moments=[
{n:'01',title:'The little things',date:'A memory waiting for its photograph',story:'The ordinary moments that somehow become the ones I keep closest.',type:'photo',image:'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2'},
{n:'02',title:'Your kind of sunshine',date:'A day I want to remember',story:'Your laugh, your smile, and the way a day feels lighter with you in it.',type:'clip',image:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8'},
{n:'03',title:'Somewhere by the sea',date:'A place for a future memory',story:'One day we will take this picture for real. Until then, this little space is saving its place for us.',type:'photo',image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'},
{n:'04',title:'A thousand tiny details',date:'The things only I notice',story:'The small things about you that never make it into a photograph, but stay with me anyway.',type:'photo',image:'https://images.unsplash.com/photo-1490730141103-6cac27aaab94'},
{n:'05',title:'A little moment on repeat',date:'A tiny clip I want to keep',story:'Some moments are only a few seconds long, but I could watch them a hundred times.',type:'clip',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e'},
{n:'06',title:'Our next favourite memory',date:'A space saved just for us',story:'A little blank page for the next adventure, the next laugh, the next picture together.',type:'photo',image:'https://images.unsplash.com/photo-1518837695005-2083093ee35b'},
{n:'07',title:'The way the day felt',date:'A memory in motion',story:'Not just how it looked. The sounds, the feeling, and the little things around us.',type:'clip',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'},
{n:'08',title:'Just us, somewhere',date:'A future photograph',story:'No rush to fill every page. The best parts are still waiting to happen.',type:'photo',image:'https://images.unsplash.com/photo-1464352451356-1b6f4f9f7f9b'}];

export default function MemoriesExperience(){
const[selected,setSelected]=useState(0);
const[viewer,setViewer]=useState(false);
const current=moments[selected];
const move=(step)=>setSelected(s=>(s+step+moments.length)%moments.length);
return <section className="memories-experience" id="memories">
<header className="memories-heading"><span className="eyebrow">A little album, still being written</span><h2>Little pieces<br/><em>of us.</em></h2><p>Not just the big days. The small ones, the silly ones, and the moments I wish I could press pause on.</p></header>
<div className="memory-gallery-top"><span>OUR LITTLE MEMORY ALBUM <i>— 08 moments & counting</i></span><div className="memory-gallery-arrows"><button aria-label="Previous memories" onClick={()=>move(-1)}>←</button><button aria-label="Next memories" onClick={()=>move(1)}>→</button></div></div>
<div className="memory-gallery-layout">
<div className="memory-feature" role="button" tabIndex="0" onClick={()=>setViewer(true)} onKeyDown={e=>e.key==='Enter'&&setViewer(true)}><img src={current.image} alt={current.title}/><div className="memory-feature-shade"/><div className="memory-feature-label"><span>{current.n} / 08 · {current.type==='clip'?'A LITTLE CLIP':'A PHOTOGRAPH'}</span><h3>{current.title}</h3><p>{current.date}</p><b>Open memory ↗</b></div></div>
<div className="memory-mosaic">{moments.map((m,i)=><button key={m.n} className={'memory-thumb '+(i===selected?'is-selected':'')} onClick={()=>setSelected(i)} aria-label={'View '+m.title}><img src={m.image} alt=""/><span>{m.n}</span>{m.type==='clip'&&<i>▶</i>}</button>)}</div></div>
<div className="memory-storyline"><span>THE LITTLE THINGS ARE THE BIG THINGS</span><p>{current.story}</p><span>♡</span></div>
{viewer&&<div className="memory-lightbox" role="dialog" aria-modal="true" onClick={()=>setViewer(false)}><button className="memory-close" onClick={()=>setViewer(false)}>× <span>close</span></button><button className="memory-view-arrow left" onClick={e=>{e.stopPropagation();move(-1)}}>←</button><article onClick={e=>e.stopPropagation()}><img src={current.image} alt={current.title}/><span className="eyebrow">{current.n} / 08 · {current.date}</span><h3>{current.title}</h3><p>{current.story}</p><small>Swap these sample images for our own photos and clips in the memories content file.</small></article><button className="memory-view-arrow right" onClick={e=>{e.stopPropagation();move(1)}}>→</button></div>}
</section>}
