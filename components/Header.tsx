'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
const links=[['Work','/work/'],['Services','/services/'],['Build Lab','/lab/'],['About','/about/'],['Start a project','/start/']] as const;
export function Header(){
  const [open,setOpen]=useState(false);
  const pathname=usePathname();
  return <header className="header"><Link className="wordmark" href="/" aria-label="Built by Rod home" onClick={()=>setOpen(false)}>builtby<span>rod</span><small>.me</small></Link><button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(v=>!v)}>Menu <span aria-hidden="true">☰</span></button><nav id="nav" className={open?'open':''} aria-label="Main navigation">{links.map(([label,href])=><Link key={href} href={href} className={href==='/start/'?'btn compact':undefined} aria-current={pathname?.replace(/\/$/,'')===href.replace(/\/$/,'')?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</nav></header>
}
