"use client";
import {useState} from "react";
import {LocaleLink as Link,usePublicText,useLocale} from "../components/PublicLocale";
import {publicModules,publicEditions} from "./data";
import {BackToTop,Breadcrumbs,PublicFooter,PublicHeader} from "../components/PublicChrome";
import {Print,poster,usePressQuery,availability} from "./Press";
import "./modules.css";

export default function ModulesPage(){
  const t=usePublicText(),en=useLocale()==="en";
  const {query,params,edition,update}=usePressQuery();
  const [hover,setHover]=useState("");
  const q=params.get("q")||"",state=params.get("state")||"";
  const rows=publicModules.filter(m=>
    (!edition||m.editions.includes(edition.name.toLowerCase()))&&
    (!state||m.readiness===state)&&
    [m.slug,t(m.name),t(m.lead),t(m.category),...m.features.map(([name])=>t(name))].join(" ").toLowerCase().includes(q.trim().toLowerCase()));
  const active=rows.find(m=>m.slug===hover)||rows[0];
  return <main className="pressPage">
    <PublicHeader active="modules"/>
    <Breadcrumbs items={[{label:t("Главная"),href:"/"},{label:t("Модули")}]}/>
    <section className="pressWrap indexIntro">
      <h1>{en?"Site":"Модули"} <em>{en?"modules":"сайта"}</em></h1>
      <p>{en?"Choose an edition to see what’s included. Modules are updated with the CMS.":"Выберите редакцию, чтобы увидеть её состав. Модули обновляются вместе с CMS."}</p>
    </section>
    <section className="pressWrap pressIndex">
      <div>
        <div className="indexTools">
          <label>{en?"Find a module":"Найти модуль"}<input type="search" placeholder={en?"Try “cart”":"Например, корзина"} value={q} onChange={e=>update({q:e.target.value})}/></label>
          <label>{en?"Compatibility":"Совместимость"}<select value={edition?.name||""} onChange={e=>update({edition:e.target.value})}><option value="">{en?"All editions":"Все редакции"}</option>{publicEditions.map(e=><option key={e.name}>{e.name}</option>)}</select></label>
          <label>{en?"Status":"Готовность"}<select value={state} onChange={e=>update({state:e.target.value})}><option value="">{en?"All":"Все"}</option><option value="ready">{en?"Ready":"Готов"}</option><option value="limited">{en?"Limited":"С ограничениями"}</option><option value="planned">{en?"Planned":"Запланирован"}</option></select></label>
        </div>
        <div className="indexCount"><span role="status">{en?"Found":"Найдено"} {rows.length} / {publicModules.length}</span>{(edition||state||q)&&<button onClick={()=>update({q:"",state:"",edition:""})}>{en?"Clear filters":"Сбросить фильтры"}</button>}</div>
        {!active&&<p>{en?"No matches. Try another edition or clear the filters.":"Ничего не найдено. Выберите другую редакцию или сбросьте фильтры."}</p>}
        {rows.map(m=><Link className={"indexLine"+(active===m?" current":"")} key={m.slug} href={"/modules/"+m.slug+"/"+query} onMouseEnter={()=>setHover(m.slug)} onFocus={()=>setHover(m.slug)}>
          <i aria-hidden="true" style={{backgroundImage:"url(/assembly/"+poster(m.slug)+".webp)"}}/><small>0{publicModules.indexOf(m)+1}</small><div><h2>{t(m.name)}</h2><span>{m.editions.length?(edition?.name||m.editions.map(s=>s[0].toUpperCase()+s.slice(1)).join(" · ")):(en?"In development, not for sale":"В разработке, не продаётся")}</span></div>
          <span>{availability(m,en,edition)}{m.readiness==="limited"&&<small>{en?"With limits":"С ограничениями"}</small>}</span>
        </Link>)}
        <Link className="pressAction" href={"/"+query+"#builder"}>{en?"Estimate cost":"Рассчитать стоимость"}</Link>
      </div>
      {active&&<aside aria-hidden="true"><Print key={active.slug} item={active}/><p>{t(active.lead)}</p></aside>}
    </section>
    <PublicFooter/><BackToTop/>
  </main>
}
