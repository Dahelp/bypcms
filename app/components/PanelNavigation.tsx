"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";

export function PanelMark(){
 return <><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M11 3H3v18h8M13 3h8v18h-8M7 16 17 6"/></svg><span>BYP<b>CMS</b></span></>;
}

export default function PanelNavigation({children,className,title}:{children:ReactNode;className:string;title:string}){
 const [open,setOpen]=useState(false);
 const toggle=useRef<HTMLButtonElement>(null);
 const menu=useRef<HTMLElement>(null);
 useEffect(()=>{
   if(!open)return;
   const content=menu.current?.nextElementSibling;
   const resize=window.matchMedia("(min-width:951px)");
   const close=()=>setOpen(false);
   const escape=(event:KeyboardEvent)=>{
     if(event.key==="Escape"){close();toggle.current?.focus()}
   };
   menu.current?.querySelector<HTMLElement>('a.active, a[aria-current="page"], button.active, button[aria-current="page"]')?.focus();
   content?.setAttribute("inert","");
   resize.addEventListener("change",close);
   document.addEventListener("keydown",escape);
   return ()=>{
     content?.removeAttribute("inert");
     resize.removeEventListener("change",close);
     document.removeEventListener("keydown",escape);
   };
 },[open]);
 return <>
  <button type="button" ref={toggle} className="pressMenuToggle" aria-expanded={open} aria-controls="press-menu" onClick={()=>setOpen(!open)}>
    <PanelMark/><small>{title}</small><strong>{open?"Закрыть":"Меню"}</strong>
  </button>
  <aside className={className+" workspaceMenu"} id="press-menu" ref={menu}
    onClick={event=>{
      if(open&&(event.target as Element).closest("a,button")){
        setOpen(false);
        toggle.current?.focus({preventScroll:true});
      }
    }}>
    {children}
  </aside>
 </>;
}
