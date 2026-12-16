"use client";
import {useEffect,useRef,useState} from "react";
import {useLocale,LocaleLink as Link} from "../components/PublicLocale";
import {PublicHeader,PublicFooter,Breadcrumbs} from "../components/PublicChrome";
import ru from "../../server/legal/documents/2026-11-13.1.json";
import en from "../../server/legal/documents/2026-11-13.1.en.json";
import "./legal.css";

const number=(i:number)=>String(i+1).padStart(2,"0");
const heading=(title:string)=>title.replace(/^\d+\.\s*/,"");

export default function LegalContent({document:slug}:{document:keyof typeof ru.documents}){
 const english=useLocale()==="en", data=english?en:ru, doc=data.documents[slug];
 const labels=english?["Purchase terms","Privacy","Consent","Refunds"]:["Условия покупки","Политика","Согласие","Возвраты"];
 const [active,setActive]=useState(0);
 const body=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const sections=Array.from(body.current!.querySelectorAll("section"));
   function track(){
     const line=Math.min(innerHeight*.32,240);
     let index=0;
     sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line)index=i});
     setActive(index);
   }
   track();
   window.addEventListener("scroll",track,{passive:true});
   window.addEventListener("resize",track);
   return ()=>{window.removeEventListener("scroll",track);window.removeEventListener("resize",track)};
 },[slug]);
 return <main className="legalPage">
  <PublicHeader/>
  <Breadcrumbs items={[{label:"Главная",href:"/"},{label:doc.title}]}/>
  <article className="folio">
   <nav className="folioTabs" aria-label={english?"BYPCMS documents":"Документы BYPCMS"}>
    {Object.entries(data.documents).map(([key,value],i)=>
     <Link key={key} href={`/legal/${key}/`} aria-label={value.title} aria-current={key===slug?"page":undefined}>
      <span>{number(i)}</span>{labels[i]}
     </Link>)}
   </nav>
   <header>
    <small><span>BYPCMS / {english?"Version":"Версия"} {data.version}</span><span>{data.published}</span></small>
    <h1>{doc.title}</h1>
    <p>{doc.lead}</p>
   </header>
   <div className="folioLayout">
    <aside>
     <h2>{english?"Contents":"Содержание"}</h2>
     <nav aria-label={english?"Contents":"Содержание"}>
      {doc.sections.map((s,i)=><a key={i} href={"#part-"+(i+1)} aria-current={active===i?"location":undefined}><span>{number(i)}</span>{heading(s.title)}</a>)}
     </nav>
     <button type="button" onClick={()=>window.print()}>{english?"Print or save as PDF":"Печать или сохранение в PDF"}</button>
    </aside>
    <div ref={body}>
     {doc.sections.map((s,i)=><section id={"part-"+(i+1)} tabIndex={-1} key={i}>
      <h2><i>{number(i)}</i> {heading(s.title)}</h2>
      {s.paragraphs.map((text,j)=><p key={j}>{text}</p>)}
     </section>)}
     <footer>
      <Link href="/contacts/">{english?"Contact and seller details":"Контакты и реквизиты"}</Link>
      <a href={`/legal/documents/${data.version}${english?".en":""}.json`} download>{english?"Download all documents (JSON)":"Все документы в JSON"}</a>
     </footer>
    </div>
   </div>
  </article>
  <PublicFooter/>
 </main>;
}
