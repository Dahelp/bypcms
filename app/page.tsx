"use client";
import {useReferencePrices} from "./components/useReferencePrices";
import EditionComparison from "./components/EditionComparison";
import { useEffect, useState } from "react";
import { LocaleLink as Link, useLocale, usePublicText } from "./components/PublicLocale";
import { PublicHeader, PublicFooter, BackToTop, DEMO_URL } from "./components/PublicChrome";
import { publicEditions, publicModules, publicServices, moduleAvailable } from "./modules/data";
import { portfolioProjects } from "./portfolio/data";
import Assembly from "./components/Assembly";
import "./home.css";
import {estimateBuild} from "../lib/build-estimate";

export default function Home() {
  const locale=useLocale(), t=usePublicText(), tx=(ru:string,en:string)=>locale==="en"?en:ru;
  const [edition,setEdition]=useState("Business"), [term,setTerm]=useState<"annual"|"lifetime">("annual");
  const [extras,setExtras]=useState<string[]>([]), [services,setServices]=useState<string[]>([]), [ready,setReady]=useState(false);
  const [removed,setRemoved]=useState<string[]>([]);
  const selected=publicEditions.find(item=>item.name===edition)??publicEditions[0];
  const compatible=publicModules.filter(item=>moduleAvailable(item.slug,selected.name)&&!(selected.modules as readonly string[]).includes(item.slug));
  const selectedExtras=extras.filter(key=>compatible.some(item=>item.slug===key));
  const total=selected[term]+compatible.filter(item=>selectedExtras.includes(item.slug)).reduce((sum,item)=>sum+item.price,0);
  const estimateServices=publicServices.map(service=>({slug:service.slug,amountMinor:service.price*100,billing:service.billing}));
  const estimate=estimateBuild(total*100,estimateServices,services);
  const params=new URLSearchParams({edition:selected.name,term,modules:selectedExtras.join(","),services:services.join(",")});
  const reference=useReferencePrices(locale==="en");
  const licenseKey=selected.name.toLowerCase()+"."+term;
  const money=(value:number)=>value.toLocaleString(locale==="en"?"en-US":"ru-RU")+" ₽";
  useEffect(()=>{void Promise.resolve().then(()=>{const query=new URLSearchParams(window.location.search);const item=publicEditions.find(item=>item.name.toLowerCase()===(query.get("edition")||"").toLowerCase());if(item)setEdition(item.name);if(query.get("term")==="lifetime")setTerm("lifetime");setExtras([...new Set((query.get("modules")||"").split(","))].filter(key=>publicModules.some(item=>item.slug===key&&item.readiness!=="planned")));setServices([...new Set((query.get("services")||"").split(","))].filter(key=>publicServices.some(item=>item.slug===key)));setReady(true);});},[]);
  const extraKey=selectedExtras.join(","), serviceKey=services.join(",");
  useEffect(()=>{if(!ready)return;const url=new URL(window.location.href);url.searchParams.set("edition",selected.name);url.searchParams.set("term",term);if(extraKey)url.searchParams.set("modules",extraKey);else url.searchParams.delete("modules");if(serviceKey)url.searchParams.set("services",serviceKey);else url.searchParams.delete("services");window.history.replaceState(null,"",url.pathname+url.search+url.hash);window.dispatchEvent(new Event("bypcms:configuration"));},[ready,selected.name,term,extraKey,serviceKey]);
  function choose(name:string) {
    const next=publicEditions.find(item=>item.name===name);
    if(!next)return;
    setRemoved([...new Set([...selected.modules,...extras])].filter(key=>!moduleAvailable(key,name)));
    setEdition(name);
    setExtras(old=>old.filter(key=>moduleAvailable(key,name)&&!(next.modules as readonly string[]).includes(key)));
  }
  const faq=locale==="en"?[
    ["What is included in a build?","The CMS archive, a license key and the modules included in your edition. Website content, custom design, migration and launch services are agreed separately."],
    ["Can I try it before buying?","Yes. Open the demo to explore the website and its control panel. Demo projects use illustrative content; they are not customer case studies.","demo"],
    ["Annual or lifetime license?","An annual license is valid for one year and can be renewed. A lifetime license has no mandatory annual license payment. Scope and update terms are set out in the purchase terms."],
    ["How do I receive my build?","Create an order in your account. The seller prepares an invoice; after payment is verified, your CMS archive, license key and installation instructions become available in the order."],
    ["Can my website have multiple languages?","We can plan language versions, translated content and navigation as part of a custom project. Requirements, content, scope and cost are agreed before development."],
  ]:[
    ["Что входит в сборку?","Архив CMS, ключ лицензии и модули выбранной редакции. Наполнение сайта, индивидуальный дизайн, перенос данных и запуск согласуются отдельно."],
    ["Можно посмотреть до покупки?","Да. Откройте демо, чтобы изучить сайт и панель управления. В демонстрационных проектах используются иллюстративные материалы — это не клиентские кейсы.","demo"],
    ["На год или пожизненно?","Годовая лицензия действует один год и может быть продлена. Пожизненная не требует обязательного ежегодного платежа за лицензию. Состав поставки и условия обновлений указаны в условиях покупки."],
    ["Как получить свою сборку?","Создайте заказ в кабинете. Продавец подготовит счёт; после проверки поступления оплаты в заказе появятся архив CMS, ключ лицензии и инструкция по установке."],
    ["Можно сделать сайт на нескольких языках?","В индивидуальном проекте можно предусмотреть языковые версии, переводы контента и навигацию. Требования, материалы, объём и стоимость согласуются до разработки."],
  ];
  const project=portfolioProjects.find(item=>item.slug==="mlt-maschinen");
  const orderHref=`/order/?${params}`;
  const selectedServices=publicServices.filter(item=>services.includes(item.slug));
  const priceLabel=(estimate.hasServices?tx("от ","from "):"")+money(estimate.initialMinor/100);
  const termLabel=term==="annual"?tx("на год","one year"):tx("пожизненно","lifetime");
  const [chapter,setChapter]=useState(0);
  const steps=locale==="en"?[
    ["Try","Open the demo and change a page, a product or an article. Each edition has its own sample site."],
    ["Order","Review your selection and sign in to place an order. We confirm any extra work and send you an invoice."],
    ["Receive","After payment is verified, your account will contain the archive, license key and installation instructions."],
    ["Launch","Install the CMS on your hosting and activate the license. We can handle setup and migration if you prefer."],
  ]:[
    ["Демо","Измените страницу, товар или статью в демо. У каждой редакции свой пример сайта."],
    ["Заказ","Проверьте смету и войдите в кабинет. После оформления заказа мы согласуем дополнительные работы и выставим счёт."],
    ["Получение","После проверки оплаты в кабинете появятся архив CMS, ключ лицензии и инструкция по установке."],
    ["Запуск","Установите CMS на свой хостинг и активируйте лицензию. Настройку и перенос данных можно поручить нам."],
  ];
  const [comparison,setComparison]=useState(38);
  const current=publicEditions.findIndex(item=>item.name===selected.name);
  return <main className="salesHome"><PublicHeader/>
    <Assembly ready={ready} edition={selected.name} choose={choose}/>

    <section id="products" className="shelf" aria-labelledby="edition-title">
      <div className="publicContainer editionSpread">
        <h2 id="edition-title">{tx("Выберите","Choose your")} <em>{tx("редакцию","edition")}</em></h2>
        <div className="books" role="group" aria-label={tx("Обложки редакций","Edition covers")}>
          {publicEditions.map((item,k)=><button type="button" key={item.name} aria-pressed={current===k}
            className={"book position"+((k-current+3)%3)} onClick={()=>choose(item.name)}
            aria-label={tx("Обложка ","Cover ")+item.name}>
            <img src={`/assembly/${item.name.toLowerCase()}-cover.webp`} loading="lazy" alt="" width="720" height="1080"/>
          </button>)}
        </div>
        <div className="editionList">
          {publicEditions.map((item,k)=>{
            const active=selected.name===item.name;
            return <div key={item.name} className={active?"editionRow chosen":"editionRow"}>
              <button type="button" aria-pressed={active} onClick={()=>choose(item.name)}>
                <span className="volume">0{k+1}</span>
                <span className="editionName">{item.name}</span>
                <span className="editionPrice">{money(item[term])}{reference(item[term],item.name.toLowerCase()+"."+term)}<small>{term==="annual"?tx("в год","per year"):tx("один раз","once")}</small></span>
              </button>
              <p>{t(item.note)}</p>
              {active&&<div className="editionInfo">
                <p>{item.modules.map(key=>t(publicModules.find(m=>m.slug===key)?.name||key)).join(" · ")}</p>
                <div>
                  <a className="salesButton" href="#builder">{tx("Рассчитать","Estimate")} {item.name}</a>
                  <Link className="salesTextLink" href={`/solutions/${item.name.toLowerCase()}/?term=${term}#open-issue`}>{tx("О редакции","Details")}</Link>
                </div>
              </div>}
            </div>
          })}
        </div>
      </div>
    </section>

    <EditionComparison reference={reference} term={term} onTermChange={setTerm} ready={ready}/>
    <section className="quoteDesk" id="builder" aria-labelledby="build-title">
      <div className="publicContainer salesBuilder">
        <div className="salesBuilderForm">
          <h2 id="build-title">{tx("Ваша","Your")} <em>{tx("смета","estimate")}</em></h2>
          <div className="salesConfig">
            <fieldset className="estimateEditions">
              <legend>{tx("Редакция","Edition")}</legend>
              {publicEditions.map(item=><label key={item.name}>
                <input type="radio" name="estimate-edition" value={item.name} checked={selected.name===item.name} onChange={()=>choose(item.name)}/>
                <span style={{backgroundImage:"url(/assembly/"+item.name.toLowerCase()+"-cover.webp)"}}/>
                <b>{item.name}</b>
              </label>)}
            </fieldset>
            <fieldset className="salesTerm"><legend>{tx("Лицензия","License")}</legend>
              {(["annual","lifetime"] as const).map(value=><label key={value}>
                <input type="radio" name="license-term" value={value} checked={term===value} onChange={()=>setTerm(value)}/>
                <span>{value==="annual"?tx("На год","One year"):tx("Пожизненно","Lifetime")}</span>
              </label>)}
            </fieldset>
          </div>
          <div className="included">
            {tx("Включено","Included")} · {selected.modules.map((key,i)=><span key={key}>
              {i>0?", ":""}<Link href={`/modules/${key}/`}>{t(publicModules.find(m=>m.slug===key)?.name||key)}</Link>
            </span>)}
          </div>
          {removed.length>0&&<p role="status" className="estimateRemoved">{tx("В новую редакцию не входят","Not included in this edition")} · {removed.map(key=>t(publicModules.find(m=>m.slug===key)?.name||key)).join(", ")}</p>}
          {compatible.length>0&&<fieldset className="salesExtras">
            <legend>{tx("Дополнительные модули","Extra modules")}</legend>
            {compatible.map(item=><label key={item.slug}>
              <input type="checkbox" checked={selectedExtras.includes(item.slug)}
                onChange={()=>setExtras(old=>old.includes(item.slug)?old.filter(key=>key!==item.slug):[...old,item.slug])}/>
              <span>{t(item.name)}</span><span>{money(item.price)}</span>
            </label>)}
          </fieldset>}
          <fieldset className="salesServices">
            <legend>{tx("Что поручить нам?","How can we help?")}</legend>
            {publicServices.map(item=><label key={item.slug}>
              <input type="checkbox" checked={services.includes(item.slug)}
                onChange={()=>setServices(old=>old.includes(item.slug)?old.filter(key=>key!==item.slug):[...old,item.slug])}/>
              <span>{t(item.name)}</span>
              <span>{tx("от ","from ")}{money(item.price)} / {t(item.unit)}{reference(item.price,"service."+item.slug)}</span>
            </label>)}
          </fieldset>
          <div className="quoteLinks">{services.length>0&&<button type="button" onClick={()=>setServices([])}>{tx("Убрать услуги","Clear services")}</button>}<Link href={"/services/?"+params}>{tx("Состав работ","What's included")}</Link><Link href={"/modules/?"+params}>{tx("Все модули","All modules")}</Link></div>
        </div>
        <details className="salesReceipt" id="receipt" open>
          <summary className="mobileEstimate">{tx("Смета","Estimate")} · {priceLabel}</summary>
          <div className="paper">
            <div className="paperHead" key={selected.name}>
              <div><span>BYPCMS</span><h3>{selected.name}</h3></div>
              <img src={`/assembly/${selected.name.toLowerCase()}-cover.webp`} alt="" loading="lazy" width="60" height="90"/>
            </div>
            <div className="paperRow"><span>{tx("Лицензия","License")} · {termLabel}</span><b>{money(selected[term])}{reference(selected[term],licenseKey)}</b></div>
            {compatible.filter(m=>selectedExtras.includes(m.slug)).map(item=>
              <div className="paperRow extra" key={item.slug}><span>{t(item.name)}</span><b>{money(item.price)}</b></div>)}
            {selectedServices.map(item=><div className="paperRow extra" key={item.slug}>
              <span>{t(item.name)}{item.billing==="monthly"&&tx(" · 1-й месяц"," · 1st month")}</span><b>{tx("от ","from ")}{money(item.price)}{reference(item.price,"service."+item.slug)}</b>
            </div>)}
            <div className="buildEstimateTotal" role="status" aria-atomic="true">
              <span>{tx("Итого на старте","Initial estimate")}</span>
              <strong key={estimate.initialMinor}>{priceLabel}{reference(estimate.initialMinor/100,licenseKey,...selectedServices.map(s=>"service."+s.slug))}</strong>
            </div>
            {estimate.monthlyMinor>0&&<p>{tx("Далее от ","Then from ")}{money(estimate.monthlyMinor/100)}{tx(" в месяц за сопровождение."," a month for support.")}</p>}
            {term==="annual"&&<p>{tx("Продление через год по действующему тарифу.","Renew after a year at the current rate.")}</p>}
            <Link className="salesButton" href={orderHref}>{tx("Перейти к заказу","Continue to order")}</Link>
            <p>{tx("Сейчас без оплаты. Стоимость услуг согласуем до выставления счёта.","No payment now. We agree service fees before invoicing.")}</p>
          </div>
        </details>
      </div>
      <div className="publicContainer printRun" id="process">
        <h3>{tx("Как запустить сайт","How to launch")}</h3>
        <div>
          <div className="chapterNav">{steps.map(([title],k)=><button key={title} aria-pressed={chapter===k} onClick={()=>setChapter(k)}>{title}</button>)}</div>
          <p aria-live="polite">{steps[chapter][1]} {chapter===0&&<a href={DEMO_URL+"?edition="+selected.name.toLowerCase()}>{tx("Открыть демо","Try the demo")}</a>}{chapter===1&&<Link href={orderHref}>{tx("К заказу","Review order")}</Link>}{chapter===2&&<Link href="/account/">{tx("Кабинет","Account")}</Link>}{chapter===3&&<Link href="/services/">{tx("Услуги","Services")}</Link>}</p>
        </div>
      </div>
    </section>

    {project&&<section className="projectProof publicContainer" id="portfolio" aria-labelledby="case-name">
      <div className="proofHeading">
        <div><Link href="/portfolio/">{tx("Портфолио","Portfolio")}</Link><h2 id="case-name">{project.title}</h2></div>
        <p>{tx("Для немецкого поставщика станков мы заново спроектировали каталог, страницы услуг и панель управления.","We redesigned the catalogue, service pages and control panel for a German machinery supplier.")}</p>
      </div>
      <div className="proofImage" style={{"--cut":comparison+"%"} as React.CSSProperties}>
        <img src={project.image} loading="lazy" width="1251" height="712" alt={tx("Новая главная MLT Maschinen","New MLT Maschinen homepage")}/>
        <img className="prior" src="/showcase/mlt-maschinen-before.jpg" loading="lazy" width="1251" height="850" alt={tx("Прежняя главная MLT Maschinen","Original MLT Maschinen homepage")}/>
        <div className="cutLine" aria-hidden="true"><i/></div>
        <input type="range" min="0" max="100" value={comparison}
          aria-label={tx("Сравнить версии сайта","Compare site versions")}
          aria-valuetext={tx("Прежняя версия","Original site")+" "+comparison+"%"}
          onChange={event=>setComparison(event.target.valueAsNumber)}/>
      </div>
      <div className="proofTools">
        <div><button aria-pressed={comparison===100} onClick={()=>setComparison(100)}>{tx("До","Before")}</button>
          <button aria-pressed={comparison>0&&comparison<100} onClick={()=>setComparison(50)}>{tx("Сравнить","Compare")}</button>
          <button aria-pressed={comparison===0} onClick={()=>setComparison(0)}>{tx("После","After")}</button></div>
        <Link href={`/portfolio/${project.slug}/`}>{tx("Разбор проекта","Case study")}</Link>
      </div>
    </section>}
    <section className="salesFaq publicContainer" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{tx("Частые","Common")} <em>{tx("вопросы","questions")}</em></h2>
      <div>
        {faq.map(([question,answer,topic])=>
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
            {topic==="demo"&&<div className="faqExamples">
              <Link href="/modules/forms/">{tx("Попробовать модуль «Формы и CRM»","Try Forms & CRM")}</Link>
              <a href={DEMO_URL+"?edition=business&section=leads"}>{tx("Заявки в демопанели","Leads in the demo")}</a>
              <Link href="/portfolio/">{tx("Все проекты","All projects")}</Link>
            </div>}
          </details>
        )}
      </div>
    </section>
    <section className="postscript">
      <div className="publicContainer">
        <div className="letter">
          <h2>{tx("С чего","Where to")} <em>{tx("начать?","start?")}</em></h2>
          <p>{tx("Расскажите, что должен уметь ваш сайт. Вместе выберем редакцию и определим объём работы.","Tell us what your website needs to do. We’ll help you choose an edition and plan the work.")}</p>
          <a href="mailto:hello@bypcms.ru">hello@bypcms.ru</a>
          <Link href="/contacts/">{tx("Все контакты","All contacts")}</Link>
        </div>
        <img className="engraving" src="/assembly/pen.webp" loading="lazy" width="1080" height="720" alt=""/>
      </div>
    </section>
    <PublicFooter orderHref={orderHref}/><BackToTop/>
  </main>;
}
