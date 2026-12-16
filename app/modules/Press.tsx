"use client";
import {useEffect,useState,useSyncExternalStore} from "react";
import {useLocale} from "../components/PublicLocale";
import {publicModules,publicEditions} from "./data";
import "./press.css";

export type Entry=typeof publicModules[number];

export function usePressQuery(){
  const [query,setQuery]=useState("");
  useEffect(()=>{
    const read=()=>setQuery(location.search);
    const frame=requestAnimationFrame(read);
    window.addEventListener("popstate",read);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("popstate",read)};
  },[]);
  function update(values:Record<string,string>){
    const url=new URL(location.href);
    for(const [key,value] of Object.entries(values)){
      if(value)url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state,"",url);
    setQuery(url.search);
    window.dispatchEvent(new Event("bypcms:configuration"));
  }
  const params=new URLSearchParams(query);
  const edition=publicEditions.find(e=>e.name.toLowerCase()===params.get("edition")?.toLowerCase());
  return {query,params,edition,update};
}

export function availability(item:Entry,en:boolean,edition?:typeof publicEditions[number]){
  if(item.readiness==="planned")return en?"Planned":"Запланирован";
  if(!edition)return en?"Included":"Включён";
  if(!item.editions.includes(edition.name.toLowerCase()))return en?"Unavailable":"Недоступен";
  return edition.modules.some(key=>key===item.slug)?(en?"Included":"Включён"):(en?"Optional":"Можно добавить");
}

export function poster(slug:string){
  return ["commerce","payments"].includes(slug)?"headphones": ["forms","seo"].includes(slug)?"house":"coast";
}

const subscribe=()=>()=>{};
export function Print({item,interactive=false}:{item:Entry;interactive?:boolean}){
  const en=useLocale()==="en";
  const {slug}=item;
  const ready=useSyncExternalStore(subscribe,()=>true,()=>false);
  const seo=slug==="seo",shop=slug==="commerce",pay=slug==="payments",planned=slug==="analytics";
  const [title,setTitle]=useState(seo?(en?"Architecture studio":"Бюро архитектуры"):(en?"Black sands":"Чёрные пески"));
  const [qty,setQty]=useState(1);
  const [paid,setPaid]=useState(false);
  const number=publicModules.findIndex(m=>m.slug===slug)+1;
  const amount=(18900*qty).toLocaleString(en?"en-US":"ru-RU")+" ₽";
  const labels:Record<string,string>={content:en?"Iceland":"Исландия",forms:en?"New enquiry":"Новая заявка",commerce:"Forma",analytics:en?"Audience":"Аудитория",seo:"studio.example",payments:en?"Order 018":"Заказ 018"};
  return <div className="printDesk">
    <div className="printPhoto" style={{backgroundImage:"url(/assembly/"+poster(slug)+".webp)"}}>
      <small>BYPCMS &nbsp; / &nbsp; 0{number}</small>
      <div className={"printCaption "+slug}>
        {planned&&<svg viewBox="0 0 400 105" aria-hidden="true"><path d="M0 100 L58 74 105 85 168 39 230 62 291 17 330 35 400 4" fill="none" stroke="#ffc7a6" strokeWidth="4"/></svg>}
        <small>{labels[slug]}</small>
        <strong key={String(paid)}>{shop?"Forma 06":pay?(paid?(en?"Paid":"Оплачено"):amount):planned?"2 480":slug==="forms"?(en?"House design":"Проект дома"):title||"…"}</strong>
        {shop&&<span>{amount}</span>}
      </div>
    </div>
    {interactive&&(seo||slug==="content")&&<label>{seo?(en?"Page title":"Заголовок в поиске"):(en?"Edit headline":"Измените заголовок")}<input disabled={!ready} value={title} maxLength={28} onChange={e=>setTitle(e.target.value)}/></label>}
    {interactive&&shop&&<div className="printControls">{en?"Quantity":"Количество"}<button disabled={!ready||qty===1} aria-label={en?"Remove one":"Уменьшить"} onClick={()=>setQty(qty-1)}>−</button><output>{qty}</output><button aria-label={en?"Add one":"Увеличить"} disabled={!ready||qty===99} onClick={()=>setQty(qty+1)}>+</button></div>}
    {interactive&&pay&&<div className="printControls">{en?"Simulation only":"Пример без списания"}<button disabled={!ready} aria-pressed={paid} onClick={()=>setPaid(!paid)}>{paid?(en?"Reset":"Сбросить"):(en?"Simulate payment":"Показать оплату")}</button></div>}
  </div>
}
