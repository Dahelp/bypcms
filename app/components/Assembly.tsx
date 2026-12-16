"use client";
import {useLayoutEffect, useRef, useState} from "react";
import {publicEditions} from "../modules/data";
import {useLocale} from "./PublicLocale";
import {DEMO_URL} from "./PublicChrome";
import {startAssembly} from "./assembly-motion";
import "./assembly.css";

const shots = ["/assembly/house.webp","/assembly/headphones.webp","/assembly/coast.webp"];
const examples = {
  ru: [
    ["Проектирование домов","Заголовок услуги","СВОД","Архитектурное бюро","Архитектура / Услуги","От эскиза до авторского надзора"],
    ["Наушники Forma","Название товара","forma","Звук и техника","Аудио / Коллекция 06","Беспроводные · 18 900 ₽"],
    ["На краю Исландии","Заголовок публикации","СЕВЕР","Журнал путешествий","Путешествия / Север","Полевые заметки · 7 минут"],
  ],
  en: [
    ["House design","Service title","VAULT","Architecture studio","Architecture / Services","From sketch to site supervision"],
    ["Forma headphones","Product name","forma","Audio equipment","Audio / Collection 06","Wireless · 18,900 ₽"],
    ["At the edge of Iceland","Article title","NORTH","Travel journal","Travel / North","Field notes · 7 min read"],
  ],
};

export default function Assembly({edition,choose,ready}:{ready:boolean;edition:string;choose:(name:string)=>void}) {
  const locale=useLocale(), en=locale==="en";
  const tx=(ru:string,eng:string)=>en?eng:ru;
  const root=useRef<HTMLDivElement>(null);
  const player=useRef<ReturnType<typeof startAssembly>|null>(null);
  const rows=examples[locale];
  const [values,setValues]=useState(()=>rows.map(row=>row[0]));
  const index=Math.max(0,publicEditions.findIndex(item=>item.name===edition));
  const [initial,label,brand,category,section,subtitle]=rows[index];
  const title=values[index].trim()||tx("Без названия","Untitled");
  const animate=useRef(true);
  useLayoutEffect(()=>{
    if(!ready)return;
    const motion=startAssembly(root.current!,index,en,animate.current);
    player.current=motion;
    animate.current=true;
    return ()=>motion.dispose();
  },[index,en,ready]);
  function edit(value:string) {
    player.current?.finish();
    setValues(old=>old.map((v,k)=>k===index?value:v));
  }
  function select(k:number,play:boolean) {
    if(k===index){if(play)player.current?.replay();else player.current?.finish();return}
    animate.current=play;
    choose(publicEditions[k].name);
  }
  return <div ref={root} className="assembly publicContainer">
    <section className="signature" aria-labelledby="home-title">
      <h1 id="home-title">{tx("У каждого сайта","Every site has")} <span>{tx("свой","its own")} <em>{tx("почерк","signature")}<svg viewBox="0 0 310 36" aria-hidden="true"><path d="M4 29Q129 0 303 10Q206 12 142 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength="1"/></svg></em></span></h1>
      <div><p>{tx("Создаём сайты на BYPCMS. Вы управляете текстом, товарами и услугами.","We build websites with BYPCMS. You manage the copy, products and services.")}</p>
        <div className="actions"><a className="btn" href={DEMO_URL}>{tx("Открыть демо","Open demo")}</a><a className="calc" href="#builder">{tx("Рассчитать стоимость","Estimate cost")}</a></div>
      </div>
    </section>
    <section className="lab" data-pending={ready?undefined:""} aria-label={tx("Пример редактирования","Editing example")}>
      <div className="controls">
        <div className="caption"><b>{tx("Пример","Example")}</b><span>{tx("Правки видны только вам","Only you see these edits")}</span></div>
        <div className="tabs">{publicEditions.map((item,k)=><button key={item.name} aria-pressed={k===index} onClick={()=>select(k,false)}>{item.name}</button>)}</div>
        <div className="field"><label className="tag" htmlFor="sample-copy">{label}</label><input id="sample-copy" autoComplete="off" maxLength={64} value={values[index]} onFocus={()=>player.current?.finish()} onChange={event=>edit(event.target.value)}/></div>
        <button className="reset" onClick={()=>edit(initial)}>{tx("Сбросить","Reset")}</button>
      </div>
      <div className={"scene s"+index} style={{"--shot":"url("+shots[index]+")"} as React.CSSProperties}>
        <div className="slices" aria-hidden="true">{[0,1,2,3,4].map(n=><div key={n} style={{"--n":n} as React.CSSProperties}><i/></div>)}</div>
        <div className="wire" aria-hidden="true"><div/><div/><div/><div/></div>
        <div className="mast"><b>{brand}</b><small>{category}</small></div>
        <div className="copy"><small>{section}</small><div className={"tag"+(title.length>26?" long":"")} id="result" role="img" aria-label={title}><span className="written">{title}</span><span className="pending"/></div><span>{subtitle}</span></div>
        <img className="flight" alt="" src={shots[index]} fetchPriority="high"/>
      </div>
      <div className="photos">{publicEditions.map((item,k)=><button key={item.name} aria-label={tx("Выбрать ","Choose ")+item.name} aria-pressed={index===k} onClick={()=>select(k,true)}><img alt="" src={shots[k]}/><span>0{k+1} &nbsp; {item.name}</span></button>)}</div>
      <div className="transport"><button className="play">{tx("Повторить","Replay")}</button><label htmlFor="clock" id="step">{tx("Сайт готов","Complete")}</label><input id="clock" aria-label={tx("Ход сборки","Assembly timeline")} type="range" min="0" max="8000" step="10" defaultValue="8000"/><output id="time" aria-hidden="true">0:08</output></div>
    </section>
  </div>
}
