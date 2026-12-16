"use client";

import type {useReferencePrices} from "./useReferencePrices";
import {useEffect, useRef} from "react";
import {LocaleLink as Link, useLocale} from "./PublicLocale";
import {publicEditions} from "../modules/data";
import {comparisonTag, trackComparison, withComparisonSource, type ComparisonContext, type ComparisonTerm} from "../../lib/comparison-tracking";
import "./edition-comparison.css";

const themes = {Business:["Atelier", "Corporate", "Mono"], Commerce:["Gallery", "Market", "Luxe"], Content:["Journal", "Chronicle", "Focus"]};
const demos = {Business:"atelier", Commerce:"gallery", Content:"chronicle"};
type Edition=(typeof publicEditions)[number];

export default function EditionComparison({term, onTermChange,ready,reference}:{reference:ReturnType<typeof useReferencePrices>;term:ComparisonTerm;onTermChange:(term:ComparisonTerm)=>void;ready:boolean}) {
  const locale = useLocale();
  const tx = (ru:string,en:string) => locale === "en" ? en : ru;
  const intro = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ready || !intro.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        trackComparison("comparison_view", {edition:"all",term,locale}, true);
        observer.disconnect();
      }
    }, {threshold:0.5});
    observer.observe(intro.current);
    return () => observer.disconnect();
  }, [term,locale,ready]);
  const rows = [
    {label:tx("Услуги и портфолио","Company services and portfolio"),values:[true,false,false]},
    {label:tx("Заявки и работа с обращениями","Website inquiries and inquiry management"),values:[true,false,false]},
    {label:tx("Каталог, корзина и заказы","Products, cart and orders"),values:[false,true,false]},
    {label:tx("Приём платежей через ЮKassa","Accept payments with YooKassa"),values:[false,true,false]},
    {label:tx("Темы для блога и издания","Themes for a blog or publication"),values:[false,false,true]},
  ];
  const actions=(edition:Edition)=>{
    const context:ComparisonContext={edition:edition.name.toLowerCase() as ComparisonContext["edition"],term,locale};
    const tag=comparisonTag(context);
    const details=withComparisonSource(`/solutions/${context.edition}/?term=${term}`,tag);
    const order=withComparisonSource(`/order/?edition=${edition.name}&term=${term}&modules=&services=`,tag,"direct");
    return <>
      <div className="comparisonPrice" role="status" aria-atomic="true">
        <span className="comparisonRead">{edition.name} </span>{edition[term].toLocaleString(locale==="en"?"en-US":"ru-RU")} ₽{reference(edition[term],context.edition+"."+term)}
      </div>
      <Link className="comparisonOrder" href={order} aria-label={`${tx("Заказать","Order")} ${edition.name}`}
        onClick={()=>trackComparison("order_click",context)}>{tx("Заказать","Order")}</Link>
      <div className="comparisonLinks">
        <Link href={details} aria-label={`${tx("Подробнее о","Explore")} ${edition.name}`}
          onClick={()=>trackComparison("details_click",context)}>{tx("О редакции","Details")}</Link>
        <a href={`https://demo.bypcms.ru/${demos[edition.name]}/`} target="_blank" rel="noopener noreferrer"
          aria-label={`${tx("Демо","Demo")} ${edition.name}`} onClick={()=>trackComparison("demo_click",context)}>{tx("Демо","Demo")}</a>
      </div>
    </>;
  };
  const fold=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    const reveal=()=>{
      if(window.location.hash==="#compare" && fold.current) fold.current.open=true;
    };
    reveal();
    window.addEventListener("hashchange",reveal);
    return ()=>window.removeEventListener("hashchange",reveal);
  },[]);

  const title=tx("Сравнить редакции","Compare editions");
  return <div className="comparisonWrap">
    <details ref={fold} className="editionFold publicContainer" id="compare" onToggle={event=>{
      // Keep the open sheet when following the language switch or reloading.
      const hash=event.currentTarget.open?"#compare":"";
      if(hash===location.hash || (!hash && location.hash!=="#compare")) return;
      history.replaceState(history.state,"",location.pathname+location.search+hash);
      window.dispatchEvent(new Event("bypcms:configuration"));
    }}>
      <summary>
        <span className="lead">
          <strong>{tx("Сравнить","Compare")} <em>{tx("редакции","editions")}
            <svg viewBox="0 0 190 16" aria-hidden="true"><path d="M3 13Q90 -1 187 6Q142 7 110 14" stroke="currentColor" fill="none" strokeWidth="2"/></svg>
          </em></strong>
          <small>{tx("Возможности, темы и цены","Features, themes and prices")}</small>
        </span>
        <svg className="fold" viewBox="0 0 210 116" aria-hidden="true"><g stroke="#312436" strokeWidth="1.3" strokeLinejoin="round"><path fill="#f3c7ac" d="M18 20L80 9 135 23 194 12 194 97 135 108 80 94 18 105Z"/><path fill="#fffdf8" d="M13 16L75 5 130 19 189 8 189 93 130 104 75 90 13 101Z"/><path fill="#efe4d5" d="M75 5L130 19V104L75 90Z"/><path strokeWidth="6" stroke="#b23119" d="M22 30l30 -5"/><path strokeWidth="6" stroke="#1834a4" d="M84 23l24 6"/><path strokeWidth="6" stroke="#e9ac02" d="M139 33l30 -6"/><path id="comparisonRule" d="M22 44l44 -8m18 0 36 9m19 1 41 -8"/><use href="#comparisonRule" y="12"/><use href="#comparisonRule" y="24"/><use href="#comparisonRule" y="36"/></g><path d="M143 63q9 7 11 15Q165 53 198 30" fill="none" stroke="#b33117" strokeWidth="4" strokeLinecap="round"/></svg>
        <span className="plus" aria-hidden="true"/>
      </summary>
      <div className="sheet" id="comparison-table">
        <div className="toolbar" ref={intro} role="group" aria-label={tx("Срок лицензии","License term")}>
          <span>{tx("Срок лицензии","License term")}</span>
          {(["annual","lifetime"] as const).map(value=>
            <button type="button" key={value} aria-pressed={term===value} onClick={()=>onTermChange(value)}>
              {value==="annual"?tx("На год","One year"):tx("Бессрочно","Lifetime")}
            </button>)}
        </div>
        <table className="comparisonMatrix" aria-label={title} role="table">
          <thead role="rowgroup"><tr role="row">
            <th scope="col" role="columnheader">{tx("Для вашего сайта","For your website")}</th>
            {publicEditions.map(edition=><th scope="col" role="columnheader" key={edition.name}>
              <img src={`/assembly/${edition.name.toLowerCase()}-cover.webp`} alt="" loading="lazy" width="40" height="54"/>{edition.name}
            </th>)}
          </tr></thead>
          <tbody role="rowgroup">
            {rows.map(row=><tr key={row.label} role="row">
              <th scope="row" role="rowheader">{row.label}</th>
              {row.values.map((included,index)=>
                <td role="cell" key={publicEditions[index].name} className={included?"comparisonYes":"off"}>
                  <span className="comparisonRead">{included?tx("Включено","Included"):tx("Не входит","Not included")}</span>
                  {included?<svg aria-hidden="true" viewBox="0 0 34 24"><path d="M3 12Q8 14 11 21Q19 10 31 3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>:<span aria-hidden="true">—</span>}
                </td>)}
            </tr>)}
            <tr role="row"><th scope="row" role="rowheader">{tx("Готовые темы","Included themes")}</th>
              {publicEditions.map(edition=><td role="cell" key={edition.name}>
                {themes[edition.name].map(theme=><span className="themeName" key={theme}>{theme}</span>)}
              </td>)}
            </tr>
          </tbody>
          <tfoot role="rowgroup"><tr role="row">
            <th scope="row" role="rowheader">{tx("Лицензия на один сайт","Single-site license")}</th>
            {publicEditions.map(edition=><td role="cell" key={edition.name}>{actions(edition)}</td>)}
          </tr></tfoot>
        </table>
        <aside>
          {locale==="en"&&publicEditions.some(e=>reference(e[term],e.name.toLowerCase()+"."+term))&&
            <p>Prices marked ≈ are for reference. Payment is in Russian rubles (RUB).</p>}
          <p>{tx("Во всех редакциях есть редактор страниц, медиатека, SEO и карта сайта. В комплект входят CMS, установщик, инструкция и ключ для одного сайта.","All editions include a page editor, media library, SEO tools and a sitemap. Each comes with the CMS, installer, instructions and a single-site license key.")}</p>
          <details className="comparisonNotes">
            <summary>{tx("Обновления и дополнительные расходы","Updates and additional costs")}</summary>
            <p className="comparisonTermHelp">{term==="annual"?tx("Обновления в течение года. Продление оплачивается отдельно; истечение срока само по себе не отключает сайт.","Updates for one year. Renewal is separate; expiry by itself does not disable your website."):tx("Обновления приобретённой редакции и модулей без установленной даты окончания. Индивидуальная разработка и сопровождение согласуются отдельно.","Updates for the purchased edition and modules with no set expiry date. Custom development and ongoing support are agreed separately.")}</p>
            <p>{tx("Домен, хостинг, дизайн, наполнение, запуск и дополнительные языки согласуются отдельно. Демо доступны на русском. Для приёма платежей нужны аккаунт ЮKassa и настройка подключения.","Domain, hosting, design, content, launch and additional languages are agreed separately. Demos are in Russian. Payments require a YooKassa account and integration setup.")}</p>
          </details>
        </aside>
      </div>
    </details>
  </div>;
}
