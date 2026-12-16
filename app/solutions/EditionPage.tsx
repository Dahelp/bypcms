"use client";

import {useReferencePrices} from "../components/useReferencePrices";
import {parseComparisonTag, trackComparison, withComparisonSource} from "../../lib/comparison-tracking";
import {useEffect, useState} from "react";
import {LocaleLink as Link, useLocale} from "../components/PublicLocale";
import {BackToTop, Breadcrumbs, PublicFooter, PublicHeader} from "../components/PublicChrome";
import {publicEditions, publicModules} from "../modules/data";
import "./commerce/commerce.css";
import {editorialContent, type EditionName} from "./edition-content";
import {commerceContent} from "./commerce-content";

export default function EditionPage({editionName}:{editionName:EditionName}) {
  const locale = useLocale();
  const reference=useReferencePrices(locale==="en");
  const tx = (ru:string, en:string) => locale === "en" ? en : ru;
  const edition=publicEditions.find(item=>item.name===editionName)!;
  const content=editionName==="Commerce"?commerceContent(tx):editorialContent(editionName,tx);
  const {features,delivery,faq,demo}=content;
  const [term, setTerm] = useState<"annual"|"lifetime">("annual");
  const trackOrder=()=>{const source=parseComparisonTag(comparisonSource);if(source)trackComparison("product_order_click",source);};
  const [comparisonSource,setComparisonSource]=useState<string|null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("term");
    void Promise.resolve().then(() => {setTerm(initial === "lifetime" ? "lifetime" : "annual"); setComparisonSource(parseComparisonTag(new URLSearchParams(window.location.search).get("cmp")) ? new URLSearchParams(window.location.search).get("cmp") : null); setReady(true);});
  }, []);
  useEffect(() => {
    if (!ready) return;
    const url = new URL(window.location.href);
    url.searchParams.set("term", term);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new Event("bypcms:configuration"));
  }, [term, ready]);
  const order = withComparisonSource(`/order/?edition=${edition.name}&term=${term}&modules=&services=`,comparisonSource,"details");
  const slug=edition.name.toLowerCase();
  const issue={
    Business:{number:"01",photo:"house",subject:tx("Сайт компании","Company website"),caption:tx("Архитектура","Architecture"),mark:tx("СВОД","VAULT"),detail:tx("Проект","Project")},
    Commerce:{number:"02",photo:"headphones",subject:tx("Интернет-магазин","Online store"),caption:tx("Звук и техника","Audio equipment"),mark:"forma",detail:tx("Товар","Product")},
    Content:{number:"03",photo:"coast",subject:tx("Журнал и блог","Magazine and blog"),caption:tx("Исландия","Iceland"),mark:tx("Север","North"),detail:tx("Статья","Article")},
  }[editionName];
  const [screen,setScreen]=useState(0);
  const screens=[
    [tx("Главная","Home"),content.cover,content.coverAlt,content.coverNote],
    [issue.detail,content.desktop,content.desktopAlt,content.desktopCaption],
    [tx("Телефон","Mobile"),content.mobile,content.mobileAlt,content.mobileCaption],
  ];
  const [,picture,alt,caption]=screens[screen];
  const estimate=`/?edition=${edition.name}&term=${term}#builder`;
  const shelf=`/?edition=${edition.name}&term=${term}#products`;
  return <main className={"commerceProduct issue-"+slug} id="open-issue">
    <PublicHeader/>
    <Breadcrumbs items={[{label:tx("Главная", "Home"),href:"/"},{label:tx("Редакции", "Editions"),href:shelf},{label:edition.name}]}/>
    <section className="issueSpread publicContainer" aria-labelledby="commerce-title">
      <div className="issuePlate" aria-hidden="true">
        <img src={`/assembly/${issue.photo}.webp`} fetchPriority="high" alt=""/>
        <div className="plateType">
          <span>{issue.mark}</span>
          <small>{issue.caption}</small>
        </div>
      </div>
      <div className="issuePage">
        <div className="issueFolio"><span>BYPCMS</span><span>{tx("Редакция","Edition")} № {issue.number}</span></div>
        <div className="issueIntro">
          <h1 id="commerce-title">{edition.name}</h1>
          <p className="issueScript">{issue.subject}</p>
          <p>{content.lead}</p>
          <div className="commerceActions">
            <Link className="commerceButton" href="#license">{tx("Выбрать лицензию","Choose license")}</Link>
            <a href={demo} target="_blank" rel="noopener noreferrer">{tx("Открыть демо","Explore demo")}</a>
          </div>
        </div>
        <p className="issueIndex">{content.tagline}</p>
      </div>
      <div className="issueLeaf" aria-hidden="true">
        <img src={`/assembly/${slug}-cover.webp`} alt="" width="720" height="1080"/>
      </div>
    </section>
    <nav className="commerceSections publicContainer" aria-label={tx("На странице","On this page")}>
      <Link href="#experience">{tx("Тема","Theme")} {content.theme}</Link>
      <Link href="#features">{tx("Возможности","Capabilities")}</Link>
      <Link href="#delivery">{tx("Состав поставки","Included")}</Link>
      <Link href="#license">{tx("Стоимость","Pricing")}</Link>
      <Link href="#questions">{tx("Вопросы","Questions")}</Link>
    </nav>
    <section id="experience" className="commerceExperience" aria-labelledby="experience-title">
      <div className="publicContainer themeSpread">
        <div className="themeIntro">
          <p className="commerceEyebrow">{tx("Тема","Theme")} {content.theme}</p>
          <h2 id="experience-title">{content.experienceTitle}</h2>
          <p>{content.experienceLead}</p>
          <div className="screenSelect" role="group" aria-label={tx("Экран темы","Theme preview")}>
            {screens.map(([label],i)=><button type="button" key={label} aria-pressed={i===screen} onClick={()=>setScreen(i)}>{label}</button>)}
          </div>
        </div>
        <figure className="themeShot">
          <a className={screen===2?"phoneShot":""} href={picture} target="_blank" rel="noopener noreferrer" aria-label={tx("Открыть большой снимок","Open full-size screenshot")+" · "+alt}>
            <img key={picture} src={picture} alt={alt} loading="lazy"/>
          </a>
          <figcaption aria-live="polite">{caption}</figcaption>
        </figure>
        <div className="themeDemo">
          <p>{content.demoPrompt}</p>
          <a href={demo} target="_blank" rel="noopener noreferrer">{tx("Открыть","Open")} {content.theme}</a>
        </div>
      </div>
    </section>
    <section id="features" className="commerceFeatures publicContainer" aria-labelledby="features-title"><div><p className="commerceEyebrow">{tx("ДЛЯ ЕЖЕДНЕВНОЙ РАБОТЫ", "FOR YOUR EVERYDAY WORK")}</p><h2 id="features-title">{content.featuresTitle}</h2><p>{content.featuresLead}</p></div><div className="commerceFeatureList">{features.map(([title,description],index)=><article key={title}><span>{String(index+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
    <section id="delivery" className="commerceDelivery publicContainer" aria-labelledby="delivery-title"><p className="commerceEyebrow">{tx("ПОНЯТНЫЙ СОСТАВ ПОКУПКИ", "A CLEAR SCOPE OF PURCHASE")}</p><h2 id="delivery-title">{tx("Что вы получите", "What you receive")}</h2><div className="commerceDeliveryGrid">{delivery.map(([title,description])=><article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div><div className="commerceModuleLinks"><span>{tx("Включённые модули", "Included modules")}</span>{edition.modules.map(key=><Link key={key} href={`/modules/${key}/`}>{key==="forms"?tx("Формы и CRM", "Forms & CRM"):key==="content"?tx("Контент", "Content"):key==="payments"?tx("Платежи", "Payments"):publicModules.find(item=>item.slug===key)?.name}</Link>)}</div><details className="commerceLimits"><summary>{tx("Что согласуется отдельно и какие есть ограничения", "Separate services and current limitations")}</summary>{content.limitations.map(text=><p key={text}>{text}</p>)}</details></section>
    <section id="license" className="commercePricing publicContainer" aria-labelledby="license-title"><div><p className="commerceEyebrow">{content.pricingEyebrow}</p><h2 id="license-title">{tx("Выберите","Choose a")} <em>{tx("лицензию","license")}</em></h2><p>{content.pricingLead}</p><Link href="/legal/offer/">{tx("Условия лицензии и покупки", "License and purchase terms")}</Link><Link className="estimateEdition" href={estimate}>{tx("Рассчитать с услугами","Estimate with services")}</Link></div><div className="commercePricePanel"><div className="licenseHead"><img src={`/assembly/${slug}-cover.webp`} width="46" height="69" alt=""/><strong>{edition.name}</strong></div><fieldset><legend>{tx("Срок лицензии", "License term")}</legend><div className="commerceTerm">{(["annual","lifetime"] as const).map(value=><label key={value}><input type="radio" name="commerce-term" value={value} checked={term===value} onChange={()=>setTerm(value)}/><span>{value==="annual"?tx("На 1 год", "One year"):tx("Пожизненно", "Lifetime")}</span></label>)}</div></fieldset><div className="commercePrice" role="status" aria-live="polite" aria-atomic="true"><strong>{edition[term].toLocaleString(locale==="en"?"en-US":"ru-RU")} ₽{reference(edition[term],edition.name.toLowerCase()+"."+term)}</strong><span>{term==="annual"?tx("за год", "per year"):tx("один раз", "one time")}</span></div><p className="commerceTermDescription">{term==="annual"?tx("Совместимые обновления в течение года. Продление оплачивается отдельно; истечение срока само по себе не отключает публичный сайт.", "Compatible updates for one year. Renewal is separate; expiry by itself does not disable your public website."):tx("Без обязательного ежегодного платежа за лицензию. Обновления приобретённой редакции и модулей — без установленной даты окончания.", "No mandatory annual license payment. Updates for the purchased edition and modules have no set expiry date.")}</p><Link className="commerceButton" href={order} onClick={trackOrder}>{`${tx("Оформить", "Order")} ${edition.name}`}</Link><p className="commerceSmall">{tx("На следующем шаге проверите состав и укажете домен. Оплата — после проверки счёта. Услуги можно добавить отдельно.", "Review the configuration and enter your domain next. Pay after reviewing the invoice. Add services separately if needed.")}</p></div></section>
    <section className="commerceGettingStarted publicContainer" aria-labelledby="start-title"><h2 id="start-title">{content.startTitle}</h2><ol>{[
      [tx("Оформите заказ", "Place your order"),tx("Выберите срок, укажите домен и войдите в кабинет.", "Choose your license term, enter the domain and sign in.")],
      [tx("Проверьте и оплатите счёт", "Review and pay the invoice"),tx("Сверьте состав, стоимость и реквизиты в заказе.", "Check the items, price and payment details in your order.")],
      [tx("Получите сборку", "Receive your build"),tx("После подтверждения оплаты скачайте архив, ключ и инструкцию.", "After payment verification, download your archive, key and instructions.")],
      [tx("Установите и наполните", "Install and make it yours"),content.installStep],
    ].map(([title,description])=><li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <section id="questions" className="commerceFaq publicContainer" aria-labelledby="questions-title"><div><h2 id="questions-title">{tx("Частые","Common")} <em>{tx("вопросы","questions")}</em></h2><Link href="/contacts/">{tx("Задать свой вопрос", "Ask a question")}</Link></div><div>{faq.map(([title,body])=><details key={title}><summary>{title}</summary><p>{body}</p></details>)}</div></section>
    <section className="issueOrder publicContainer"><div><h2>{tx("Соберите свою смету", "Build your estimate")}</h2><p>{tx("Добавьте к лицензии дизайн, запуск или перенос данных. Стоимость обновится сразу.","Add design, setup or migration to your license. The estimate updates as you choose.")}</p></div><Link className="commerceButton" href={estimate}>{tx("Рассчитать","Estimate")} {edition.name}</Link></section>
    <section className="commerceFinal publicContainer">
      <div><h2>{tx("Другие редакции","Other editions")}</h2><Link href={shelf}>{tx("Сравнить все три","Compare all three")}</Link></div>
      {publicEditions.filter(item=>item.name!==editionName).map(item=>
        <Link key={item.name} href={`/solutions/${item.name.toLowerCase()}/?term=${term}#open-issue`}>
          <img loading="lazy" src={`/assembly/${item.name.toLowerCase()}-cover.webp`} alt="" width="72" height="108"/>
          {item.name}
        </Link>)}
    </section>
    <PublicFooter orderHref={order} onOrderClick={trackOrder}/><BackToTop/>
  </main>;
}
