"use client";
import {useReferencePrices} from "../components/useReferencePrices";
import {useState} from "react";
import {LocaleLink as Link,useLocale,usePublicText} from "../components/PublicLocale";
import {publicServices} from "../modules/data";
import {usePressQuery} from "../modules/Press";
import {BackToTop,Breadcrumbs,PublicFooter,PublicHeader} from "../components/PublicChrome";
import "./services.css";

const stages=[
  {name:["Проектирование","Planning"],keys:["ux-ui"]},
  {name:["Разработка и запуск","Build and launch"],keys:["frontend","migration","launch"]},
  {name:["После запуска","After launch"],keys:["support"]}
];
const processSteps=[
  ["Диагностика","Фиксируем цели, ограничения и ожидаемый результат."],
  ["План и договор","Определяем этапы, сроки, стоимость и критерии приёмки."],
  ["Реализация","Выполняем работу с промежуточными демонстрациями."],
  ["Запуск","Проверяем, передаём результат и сопровождаем проект."]
];
function Proof({en}:{en:boolean}){
  const [cut,setCut]=useState(37);
  const title=en?"House in the pines":"Дом в соснах";
  const layout=<><small>FORMA &nbsp; / &nbsp; 01</small><strong>{title}</strong><span>{en?"Architecture studio":"Архитектурное бюро"}</span></>;
  return <figure className="serviceProof">
    <div>{layout}</div>
    <div aria-hidden="true" style={{clipPath:"inset(0 "+(100-cut)+"% 0 0)"}}>{layout}</div>
    <i style={{left:cut+"%"}}/>
    <input type="range" min="0" max="100" value={cut} onChange={e=>setCut(+e.target.value)} aria-label={en?"Sketch share":"Доля эскиза"} aria-valuetext={cut+"%"}/>
    <figcaption>{en?"Drag to compare the sketch and the site":"Сдвиньте границу между эскизом и сайтом"}</figcaption>
  </figure>
}

export default function ServicesPage(){
  const t=usePublicText(),en=useLocale()==="en";
  const {params,update}=usePressQuery();
  const keys=(params.get("services")||"").split(",");
  const chosen=publicServices.filter(s=>keys.includes(s.slug));
  const slugs=chosen.map(s=>s.slug);
  const reference=useReferencePrices(en);
  const rub=(n:number)=>n.toLocaleString(en?"en-US":"ru-RU")+" ₽";
  const order="/order/?services_only=1&services=";
  const monthly=chosen.find(s=>s.billing==="monthly");
  const once=chosen.reduce((n,s)=>n+(s.billing==="once"?s.price:0),0);
  return <main className="pressPage">
    <PublicHeader active="services"/>
    <Breadcrumbs items={[{label:t("Главная"),href:"/"},{label:t("Услуги")}]}/>
    <section className="pressWrap serviceIntro">
      <div><h1>{en?"Studio":"Услуги"} <em>{en?"services":"студии"}</em></h1>
        <p>{en?"Start with a sketch or bring your own design. Choose the work you need, with or without a CMS licence.":"Начнём с эскиза или возьмём ваш макет. Работы можно заказать отдельно или вместе с лицензией BYPCMS."}</p>
        <a className="pressAction" href="#work">{en?"Choose services":"Выбрать услуги"}</a>
        <Link href="/concept-example/">{en?"Sample concept":"Пример концепции"}</Link>
      </div><Proof en={en}/>
    </section>
    <section id="work" className="pressWrap workList">
      <div>{stages.map(stage=><section key={stage.keys[0]}>
        <h2>{stage.name[en?1:0]}</h2>
        {stage.keys.map(key=>{
          const s=publicServices.find(service=>service.slug===key)!;
          const checked=slugs.includes(s.slug);
          return <article key={key}>
            <label><input type="checkbox" checked={checked} onChange={()=>update({services:(checked?slugs.filter(k=>k!==key):[...slugs,key]).join(",")})}/>
              <strong>{t(s.name)}</strong><span>{t("от")} {rub(s.price)} / {t(s.unit)}{reference(s.price,"service."+s.slug)}</span>
            </label>
            <p>{t(s.lead)}</p>
            <Link href={order+key}>{en?"Order separately":"Заказать отдельно"}</Link>
          </article>
        })}
      </section>)}</div>
      <aside className="jobSlip">
        <h2>{en?"Your brief":"Ваш заказ"}</h2>
        <div aria-live="polite">
          {!chosen.length&&<p>{en?"Tick a service to see its cost here.":"Отметьте нужные работы в списке. Здесь появится расчёт."}</p>}
          {chosen.map(s=><div key={s.slug}><span>{t(s.name)}</span><b>{rub(s.price)}{s.billing==="monthly"?(en?"/mo":"/мес"):""}{reference(s.price,"service."+s.slug)}</b></div>)}
          {!!once&&<strong>{en?"Once":"Разово"} · {t("от")} {rub(once)}{reference(once,...chosen.filter(s=>s.billing==="once").map(s=>"service."+s.slug))}</strong>}
          {monthly&&<strong>{en?"Monthly":"В месяц"} · {t("от")} {rub(monthly.price)}{reference(monthly.price,"service."+monthly.slug)}</strong>}
        </div>
        <p>{en?"Final pricing depends on scope and integrations. We agree it before signing.":"Стоимость зависит от объёма работ и интеграций. Согласуем её до подписания договора."}</p>
        {!!chosen.length&&<Link className="pressAction" href={order+slugs.join(",")}>{en?"Place order":"Оформить заказ"}</Link>}
        <Link href={"/?"+params.toString()+"#builder"}>{en?"Estimate with CMS":"Рассчитать с CMS"}</Link>
        {!!chosen.length&&<button onClick={()=>update({services:""})}>{en?"Clear":"Сбросить"}</button>}
      </aside>
    </section>
    <section className="pressWrap entryBody serviceSteps">
      <div><h2>{en?"How we":"Как мы"} <em>{en?"work":"работаем"}</em></h2>
        <p>{en?"We can share an initial concept and a private proposal before development.":"До начала разработки покажем концепцию и отправим предложение по закрытой ссылке."}</p>
        <Link href="/order/">{en?"Discuss a project":"Обсудить проект"}</Link>
      </div>
      <div>{processSteps.map(([title,desc],i)=><details key={title} open={i===0}><summary><small>0{i+1}</small>{t(title)}</summary><p>{t(desc)}</p></details>)}</div>
    </section>
    <PublicFooter/><BackToTop/>
  </main>
}
