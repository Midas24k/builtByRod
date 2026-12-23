'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export function ScrollEffects(){
  const pathname=usePathname();
  useEffect(()=>{
    if(!('IntersectionObserver' in window)) return;
    document.body.classList.add('js');
    const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.08});
    document.querySelectorAll('.reveal').forEach(e=>reveal.observe(e));
    return ()=>{reveal.disconnect();document.body.classList.remove('js')};
  },[pathname]);
  return null;
}
