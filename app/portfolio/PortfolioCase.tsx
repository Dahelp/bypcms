"use client";
import {localizePortfolioProject} from "../../lib/portfolio-locale";
import {useRef,useState} from "react";
import {LocaleLink as Link,usePublicText,useLocale} from "../components/PublicLocale";
import {BackToTop,Breadcrumbs,PublicHeader,PublicFooter} from "../components/PublicChrome";
import {portfolioProjects,type PortfolioProject} from "./data";
import type {CaseScreen,CaseText} from "./case-studies";
import "../modules/press.css";
import "./portfolio.css";
export default function PortfolioCase({project:source}:{project:PortfolioProject}) {
 const t=usePublicText(),locale=useLocale(),copy=(value:CaseText)=>value[locale];
 const project=localizePortfolioProject(source,locale,t),study=source.study;
 const tx=(ru:string,en:string)=>locale==="en"?en:ru;
 const demo=source.kind==="demo";
 const configure=project.edition&&["Business","Commerce","Content"].includes(project.edition)?`/solutions/${project.edition.toLowerCase()}/`:project.edition?`/?edition=${project.edition}#builder`:"/order/?services_only=1&services=ux-ui,frontend,launch";
 const nextProject=portfolioProjects[(portfolioProjects.findIndex(item=>item.slug===source.slug)+1)%portfolioProjects.length];
 const cover=locale==="en"&&source.kind==="platform"?"/showcase/platform-en.jpg":project.image;
 const screens:CaseScreen[]=[{src:cover,width:1251,height:712,title:{ru:"Первый экран",en:"Opening screen"},description:{ru:"",en:""}},
  ...(study?.screens||project.gallery?.map((src,i)=>({src,width:1251,height:712,title:{ru:"Экран "+(i+2),en:"Screen "+(i+2)},description:{ru:"",en:""}}))||[])];
 const viewer=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0);
 const back="/portfolio/#work-"+encodeURIComponent(project.slug);
 return <main className="pressPage folioCase">
  <PublicHeader active="portfolio"/>
  <Breadcrumbs items={[{label:t("Главная"),href:"/"},{label:t("Портфолио"),href:back},{label:project.title}]}/>
  <section className="caseHero pressWrap">
   <div><p className="caseCategory">{project.category}{project.year&&` · ${project.year}`}</p><h1>{project.title}</h1><p className="caseLead">{project.lead}</p>
    <div className="caseActions"><Link className="pressAction" href={project.edition?configure:"/contacts/?project="+encodeURIComponent(project.slug)+"#letter"}>{project.edition?tx("Подобрать сборку","Configure your build"):tx("Обсудить похожий проект","Discuss a similar project")}</Link>{project.demoUrl&&<Link className="portfolioTextLink" href={project.demoUrl} target={project.demoUrl.startsWith("https:")?"_blank":undefined} rel={project.demoUrl.startsWith("https:")?"noopener noreferrer":undefined}>{demo?tx("Открыть демо","Open demo"):tx("Открыть сайт","Open website")}</Link>}</div>
   </div>
   <ScreenAlbum screens={screens} title={project.title} viewer={viewer} index={index} setIndex={setIndex}/>
  </section>
  <dl className="caseFacts pressWrap">
    <div><dt>{tx("Тип проекта","Project type")}</dt><dd>{demo?tx("Демонстрационная тема","Demo theme"):source.kind==="platform"?tx("Собственный продукт","Our product"):source.kind==="client"?tx("Реализованный проект","Delivered project"):tx("Веб-проект","Website project")}</dd></div>
    {project.edition&&<div><dt>{tx("Основа","Built on")}</dt><dd>BYPCMS {project.edition}</dd></div>}
    {!!project.languages?.length&&<div><dt>{tx("Языки сайта","Website languages")}</dt><dd>{project.languages.join(" / ")}</dd></div>}
    {source.kind==="client"&&<div><dt>{tx("Наше участие","Our role")}</dt><dd>{tx("Полная разработка сайта","Full website development")}</dd></div>}
   </dl>
  <section className="caseBrief pressWrap" id="brief">
   <h2>{tx("Задача проекта","The brief")}</h2><div><p>{study?copy(study.task):project.description}</p>{study&&<p className="caseContext">{project.description}</p>}</div>
  </section>
  {screens.length>1&&<section className="pressWrap proofRoll" aria-label={tx("Экраны проекта","Project screens")}>
   {screens.slice(1).map((shot,i)=><button key={i} className={shot.mobile?"portrait":""} onClick={()=>{
      setIndex(i+1);
      viewer.current?.showModal();
    }}>
     <img loading="lazy" src={shot.src} alt="" width={shot.width} height={shot.height}/>
     <span><small>{String(i+2).padStart(2,"0")}</small>{shot.title[locale]}</span>
    </button>)}
  </section>}
  {!!study?.decisions.length&&<section className="caseDecisions pressWrap"><h2>{tx("Что сделали","Our approach")}</h2><div>{study.decisions.map(item=><article key={item.title.ru}><h3>{copy(item.title)}</h3><p>{copy(item.body)}</p></article>)}</div></section>}
  {study?.versions&&<LanguageDemo versions={study.versions} intro={study.versionsIntro} facts={study.versionFacts}/>}
  <section className="caseOutcome pressWrap"><h2>{tx("Что","The")} <em>{tx("получилось","result")}</em></h2><div><p>{study?copy(study.outcome):project.result}</p>{demo&&<p className="caseContext">{tx("Это демонстрация возможностей BYPCMS. Материалы и сценарии не являются результатами работы с реальным клиентом.","This demonstrates BYPCMS capabilities. Its content and journeys are not presented as customer project results.")}</p>}</div></section>
  <section className="caseScope pressWrap" aria-label={tx("Состав проекта","Project scope")}>
   <CaseList title={tx("Возможности сайта","Website features")} items={project.features}/>
   {!!project.modules.length&&<CaseList title={tx("Модули BYPCMS","BYPCMS modules")} items={project.modules.map(t)}/>}
   {!!project.services.length&&<CaseList title={tx("Наша работа","Our work")} items={project.services}/>}
  </section>
  <section className="caseNext pressWrap">
   <div><h2>{tx("Похожая","Similar")} <em>{tx("задача?","brief?")}</em></h2>
   <Link className="pressAction" href={"/contacts/?project="+encodeURIComponent(project.slug)+"#letter"}>{tx("Обсудить похожий проект","Discuss a similar project")}</Link>
   <Link href={configure}>{project.edition?tx("Подобрать сборку","Configure your build"):tx("Оформить заявку","Request development")}</Link></div>
   <nav><Link href={back}>{tx("Все проекты","All projects")}</Link>
    <Link href={"/portfolio/"+nextProject.slug+"/"}>{tx("Следующий проект","Next project")} · {locale==="en"?nextProject.en?.title||nextProject.title:nextProject.title}</Link></nav>
  </section>
  <PublicFooter/><BackToTop/>
 </main>;
}
function CaseList({title,items}:{title:string;items:string[]}){return <article><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>}
function Screenshot({screen}:{screen:CaseScreen}){
 const locale=useLocale(),tx=(ru:string,en:string)=>locale==="en"?en:ru;
 return <figure className={screen.mobile?"caseScreenshot caseScreenshot--mobile":"caseScreenshot"}><a href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={tx(`Открыть: ${screen.title.ru}`,`Open: ${screen.title.en}`)}><img src={screen.src} width={screen.width} height={screen.height} loading="lazy" alt={screen.title[locale]}/></a><figcaption><div><h3>{screen.title[locale]}</h3>{!screen.mobile&&screen.description[locale]&&<p>{screen.description[locale]}</p>}</div><a href={screen.src} target="_blank" rel="noopener noreferrer">{tx("Полный размер","Full size")}</a></figcaption></figure>;
}
function LanguageDemo({versions,intro,facts}:{versions:CaseStudyVersions;intro?:CaseText;facts?:CaseText[]}){
 const locale=useLocale(),[active,setActive]=useState<"ru"|"en">(locale),tx=(ru:string,en:string)=>locale==="en"?en:ru;
 const screen=versions[active];
 return <section className="caseLanguages pressWrap" id="languages" aria-labelledby="case-language-title"><div className="caseLanguageIntro"><h2 id="case-language-title">{tx("Один проект. Два языка.","One project. Two languages.")}</h2><p>{intro?intro[locale]:tx("Сравните реальные русскую и английскую версии. Откройте любую: Commerce и пожизненная лицензия уже выбраны.","Compare actual Russian and English versions. Open either one with Commerce and a lifetime license already selected.")}</p></div><div className="caseLanguageControls"><div role="tablist" aria-label={tx("Язык демонстрации","Preview language")}>{(["ru","en"] as const).map(language=><button key={language} data-language={language} id={`case-tab-${language}`} role="tab" type="button" aria-selected={active===language} aria-controls="case-language-panel" tabIndex={active===language?0:-1} onClick={()=>setActive(language)} onKeyDown={event=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;event.preventDefault();const next=event.key==="Home"?"ru":event.key==="End"?"en":active==="ru"?"en":"ru";setActive(next);(event.currentTarget.parentElement?.querySelector(`[data-language="${next}"]`) as HTMLButtonElement)?.focus();}}>{language==="ru"?tx("Русская версия","Russian version"):tx("Английская версия","English version")}</button>)}</div><a className="portfolioTextLink" href={screen.url||`${active==="en"?"/en/":"/"}?edition=Commerce&term=lifetime#builder`}>{tx("Открыть выбранную версию","Open selected version")}</a></div><div id="case-language-panel" role="tabpanel" aria-labelledby={`case-tab-${active}`} tabIndex={0}><Screenshot screen={screen}/></div><ul className="caseLanguageFacts">{facts?facts.map(fact=><li key={fact.ru}>{fact[locale]}</li>):<><li>{tx("Сохраняется страница","Same page")}</li><li>{tx("Сохраняется конфигурация","Same configuration")}</li><li>{tx("Переведён путь до заказа","Localized ordering journey")}</li></>}</ul></section>;
}
type CaseStudyVersions={ru:CaseScreen;en:CaseScreen};

function ScreenAlbum({screens,title,viewer,index,setIndex}:{screens:CaseScreen[];title:string;viewer:React.RefObject<HTMLDialogElement|null>;index:number;setIndex:(value:number)=>void}){
 const locale=useLocale(),en=locale==="en";
 const [zoom,setZoom]=useState(false);
 const screen=screens[index];
 const choose=(i:number)=>{
  setZoom(false);
  setIndex((i+screens.length)%screens.length);
 };
 return <div className="caseAlbum">
  <button className="casePrint" onClick={()=>viewer.current?.showModal()} aria-label={en?"Enlarge screenshot":"Увеличить снимок"}>
    <img key={screen.src} src={screen.src} alt={title+" · "+screen.title[locale]} width={screen.width} height={screen.height} fetchPriority="high"/>
  </button>
  <div className="albumTabs">
   {screens.length>1&&screens.map((s,i)=><button key={i} onClick={()=>choose(i)} aria-pressed={index===i} aria-label={s.title[locale]}>{String(i+1).padStart(2,"0")}</button>)}
   <a target="_blank" rel="noopener noreferrer" href={screen.src}>{en?"Full size":"Полный размер"}</a>
  </div>
  <div aria-live="polite"><strong>{screen.title[locale]}</strong>{screen.description[locale]&&<p>{screen.description[locale]}</p>}</div>
  <dialog ref={viewer} aria-label={title} onClose={()=>setZoom(false)} onKeyDown={e=>{
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();choose(index+(e.key==="ArrowRight"?1:-1))}
   }}>
   <div className="albumBar">
    {screens.length>1&&<><button onClick={()=>choose(index-1)}>{en?"Previous":"Назад"}</button><span aria-live="polite">{index+1} / {screens.length}</span><button onClick={()=>choose(index+1)}>{en?"Next":"Далее"}</button></>}
    <button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?(en?"Fit":"Вписать"):"200%"}</button>
    <button onClick={()=>viewer.current?.close()}>{en?"Close":"Закрыть"}</button>
   </div>
   <div key={index+String(zoom)} className={zoom?"albumView enlarged":"albumView"}><img src={screen.src} alt={screen.title[locale]}/></div>
  </dialog>
 </div>
}
