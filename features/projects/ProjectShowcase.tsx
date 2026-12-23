'use client';
import {useEffect,useRef,useState} from 'react';
import {ProjectCards} from './ProjectCards';
import {projects,type ProjectKey} from './data';
export function ProjectShowcase(){
 const [active,setActive]=useState<ProjectKey|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const trigger=useRef<HTMLElement|null>(null);
 useEffect(()=>{const key=window.location.hash.slice(1);if(Object.hasOwn(projects,key)){setActive(key as ProjectKey)}},[]);
 useEffect(()=>{if(active&&dialog.current&&!dialog.current.open)dialog.current.showModal()},[active]);
 const p=active?projects[active]:null;
 return <><ProjectCards onOpen={key=>{trigger.current=document.activeElement as HTMLElement;setActive(key)}}/><dialog ref={dialog} id="project-dialog" onClose={()=>{setActive(null);trigger.current?.focus()}} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}} aria-labelledby="dialog-title">{p&&<><button className="close" aria-label="Close project details" onClick={()=>dialog.current?.close()}>×</button><p className="eyebrow" id="dialog-category">{p.category}</p><h2 id="dialog-title">{p.title}</h2><p id="dialog-desc">{p.desc}</p><h3>Key capabilities</h3><ul id="dialog-list">{p.features.map(f=><li key={f}>{f}</li>)}</ul><p className="muted">{p.note}</p>{'link' in p&&typeof p.link==='string'&&<a className="btn outline" href={p.link} target="_blank" rel="noopener noreferrer">Explore repository</a>}</>}</dialog></>
}
