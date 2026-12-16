"use client";
import {LocaleLink as Link,usePublicText,useLocale} from "../components/PublicLocale";
import {BackToTop,Breadcrumbs,DEMO_URL,PublicFooter,PublicHeader} from "../components/PublicChrome";
import {publicEditions} from "./data";
import {Print,usePressQuery,availability,type Entry} from "./Press";
import SampleRequest from "./SampleRequest";
import "./author-module.css";

const limits:Record<string,[string,string]>={
  seo:["Без расширенного аудита и журнала ошибок 404.","Advanced audits and 404 logs are not included."],
  forms:["Стандартная форма без конструктора и внешних CRM.","Standard form only, without custom fields or external CRM integration."],
  commerce:["Один промокод на магазин и фиксированная стоимость доставки.","One storewide promo code and a flat delivery fee."],
  payments:["Нужен собственный магазин ЮKassa. Кассу подключает продавец.","Requires a YooKassa account. The seller sets up fiscal receipts."]
};

export default function ModuleContent({item}:{item:Entry}){
  const t=usePublicText(),en=useLocale()==="en";
  const {query,edition,params}=usePressQuery();
  const planned=item.readiness==="planned";
  const compatible=publicEditions.filter(e=>item.editions.includes(e.name.toLowerCase()));
  const selected=compatible.find(e=>e===edition)||compatible[0];
  const term=params.get("term")==="lifetime"?"lifetime":"annual";
  const catalog="/modules/"+query;
  return <main className="pressPage">
    <PublicHeader active="modules"/>
    <Breadcrumbs items={[{label:t("Главная"),href:"/"},{label:t("Модули"),href:catalog},{label:t(item.name)}]}/>
    <section className="pressWrap entryHero">
      <div>
        <small>{en?"Module":"Модуль"} / {t(item.category)}</small>
        <h1>{t(item.name)}</h1>
        <p>{t(item.lead)}</p>
        <b>{availability(item,en,edition)}{edition&&!planned?" · "+edition.name:""}</b>
        {!planned&&<p>{en?"Included in ":"В составе "}{compatible.map(e=>e.name).join(", ")}. {limits[item.slug]?.[en?1:0]}</p>}
        {selected&&<a className="pressAction" href={DEMO_URL+"?edition="+selected.name.toLowerCase()}>{en?"Open demo":"Открыть демо"}</a>}
        <Link href={catalog}>{en?"All modules":"Все модули"}</Link>
      </div>
      <div><Print item={item} interactive/><small>{planned?(en?"Concept illustration":"Эскиз будущего модуля"):(en?"Example only. Changes stay on this page.":"Пример. Правки видны только на этой странице.")}</small></div>
    </section>
    {item.slug==="forms"&&<SampleRequest/>}
    {!planned&&<section className="pressWrap entryBody">
      <h2>{en?"Inside the":"Что входит"} <em>{en?"module":"в модуль"}</em></h2>
      <div>{item.features.map(([title,description],i)=><details key={title} open={i===0}>
        <summary><small>0{i+1}</small>{t(title)}</summary><p>{t(description)}</p>
      </details>)}</div>
    </section>}
    <section className="pressWrap entryShelf">
      <div><h2>{planned?(en?"Available editions":"Готовые редакции"):(en?"Compatible editions":"Подходящие редакции")}</h2>
        {selected&&<Link className="pressAction" href={"/?edition="+selected.name+"&term="+term+"#builder"}>{en?"Estimate ":"Рассчитать "}{selected.name}</Link>}
        <Link href="/#products">{en?"Compare editions":"Сравнить редакции"}</Link>
      </div>
      <nav>{(planned?publicEditions:compatible).map(e=><Link key={e.name} href={"/solutions/"+e.name.toLowerCase()+"/?term="+term+"#open-issue"}>
        <span style={{backgroundImage:"url(/assembly/"+e.name.toLowerCase()+"-cover.webp)"}}/>{e.name}
      </Link>)}</nav>
    </section>
    <PublicFooter/><BackToTop/>
  </main>
}
