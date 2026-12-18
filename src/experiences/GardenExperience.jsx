import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function Bloom({ position, color, onClick, scale=1 }) {
  return <group position={position} scale={scale} onClick={onClick}>
    <mesh position={[0,.55,0]}><cylinderGeometry args={[.025,.035,.95,8]}/><meshStandardMaterial color="#476b4a"/></mesh>
    <mesh position={[.02,.28,.08]} rotation={[0,0,-.65]}><sphereGeometry args={[.19,.12,.12]}/><meshStandardMaterial color="#63845a"/></mesh>
    {Array.from({length:8},(_,i)=><mesh key={i} position={[Math.cos(i*Math.PI/4)*.19,.98,Math.sin(i*Math.PI/4)*.19]} rotation={[0,0,Math.cos(i*Math.PI/4)*.35]}><sphereGeometry args={[.17,.18,.12]}/><meshStandardMaterial color={color} roughness={.5} /></mesh>)}
    <mesh position={[0,1,0]}><sphereGeometry args={[.13,16,16]}/><meshStandardMaterial color="#d9bd83" emissive="#6d4b22" emissiveIntensity={.2}/></mesh>
  </group>
}
function GardenScene({onBloom}) {
  const flowers=[[-2.8,0,-1.2,'#b66b86'],[-1.5,0,-2.3,'#e4b3bd'],[0,0,-1.8,'#b88bca'],[1.5,0,-2.4,'#c66c7c'],[2.6,0,-.8,'#e4b3bd'],[-2,0,1.2,'#c98a48'],[-.5,0,1.8,'#d9a75c'],[1.4,0,1.4,'#b66b86'],[2.5,0,2,'#d9a75c']];
  return <><color attach="background" args={['#17151e']}/><fog attach="fog" args={['#17151e',8,18]}/><ambientLight intensity={1.1}/><directionalLight position={[3,7,4]} intensity={2.2} color="#ffe3c3"/><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.02,0]}><circleGeometry args={[7,64]}/><meshStandardMaterial color="#263a2d" roughness={1}/></mesh>{flowers.map((f,i)=><Float key={i} speed={.5+i*.06} rotationIntensity={.08} floatIntensity={.12}><Bloom position={[f[0],f[1],f[2]]} color={f[3]} onClick={()=>onBloom(i)} scale={.7+(i%3)*.18}/></Float>)}<Sparkles count={90} scale={9} size={2} speed={.25} color="#e2c9a5"/><OrbitControls enablePan={false} minDistance={5} maxDistance={12} maxPolarAngle={Math.PI/2.05}/></>
}
export default function GardenExperience(){const [picked,setPicked]=useState(-1);const notes=['A rose for every little thing I adore about you.','May your days always have a little colour.','You make ordinary moments bloom.','A flower for the way you make me smile.','For every beach walk and bookshop date ahead.','You deserve a garden that never fades.','A little sunshine, just for you.','I hope you always feel loved here.','And one more bloom, because you are you.'];return <section className="garden-experience" id="garden"><div className="garden-heading"><span className="eyebrow">A little place to wander</span><h2>Her <em>Garden.</em></h2><p>Drag to look around. Tap a flower to find a little note from me.</p></div><div className="garden-canvas"><Canvas camera={{position:[0,5.5,8],fov:42}} dpr={[1,1.5]}><GardenScene onBloom={setPicked}/></Canvas><span className="garden-hint">Drag to explore · Tap a bloom</span></div><div className="garden-note" aria-live="polite">{picked>=0?notes[picked]:'A garden that keeps blooming, just for you.'}</div><p className="garden-credit">Inspired by <a href="https://github.com/Argupta99/creative-code-reels/tree/main/her-garden" target="_blank" rel="noreferrer">Her Garden by @arpita_techai</a> · A Honeybuns garden interpretation</p></section>}
