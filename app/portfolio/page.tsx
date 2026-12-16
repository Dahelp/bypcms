"use client";
import {localizePortfolioProject} from "../../lib/portfolio-locale";
import {LocaleLink as Link,usePublicText,useLocale} from "../components/PublicLocale";
import {useEffect,useState} from "react";
import {BackToTop,Breadcrumbs,PublicFooter,PublicHeader} from "../components/PublicChrome";
import {portfolioProjects,type PortfolioProject} from "./data";
import PortfolioCase from "./PortfolioCase";
import "../modules/press.css";
import "./portfolio.css";
const publicUrl=(value:unknown)=>{const url=typeof value==="string"?value.trim():"";return /^(?:\/(?!\/)|https:\/\/)/i.test(url)?url:undefined;};
export default function PortfolioPage(){
 const t=usePublicText(),locale=useLocale(),tx=(ru:string,en:string)=>locale==="en"?en:ru;
 const[projects,setProjects]=useState<PortfolioProject[]>(portfolioProjects),[selectedSlug,setSelectedSlug]=useState(""),[loaded,setLoaded]=useState(false);
 useEffect(()=>{const querySlug=new URLSearchParams(window.location.search).get("project")||"";void Promise.resolve().then(()=>setSelectedSlug(querySlug));const controller=new AbortController();fetch("/api/index.php?action=portfolio.public",{signal:controller.signal}).then(response=>response.ok?response.json():null).then(payload=>{
  if(!Array.isArray(payload?.projects))return;
  const additional:PortfolioProject[]=payload.projects.filter((item:Record<string,unknown>)=>item.slug&&item.title&&!portfolioProjects.some(project=>project.slug===String(item.slug))).map((item:Record<string,unknown>)=>({
   slug:String(item.slug),title:String(item.title),category:String(item.category||""),edition:["Business","Commerce","Content"].includes(String(item.edition))?item.edition as PortfolioProject["edition"]:undefined,
   year:String(item.project_year||""),lead:String(item.lead||""),description:String(item.description||""),result:String(item.result_text||""),
   image:publicUrl(item.cover_image)||"/og.png",accent:"#ffc7a6",gallery:Array.isArray(item.gallery)?item.gallery.map(publicUrl).filter((url):url is string=>!!url):[],
   features:Array.isArray(item.features)?item.features.map(String):[],modules:Array.isArray(item.modules)?item.modules.map(String):[],services:Array.isArray(item.services)?item.services.map(String):[],demoUrl:publicUrl(item.project_url),
  }));setProjects([...portfolioProjects,...additional]);
 }).catch(()=>undefined).finally(()=>{if(!controller.signal.aborted)setLoaded(true)});return()=>controller.abort();},[]);
 const [focus,setFocus]=useState(0);
 const [group,setGroup]=useState("all");
 const selected=projects.find(project=>project.slug===selectedSlug);
 if(selected)return <PortfolioCase project={selected}/>;
 if(selectedSlug)return <main className="pressPage"><PublicHeader active="portfolio"/><section className="portfolioMissing publicContainer"><h1>{loaded?tx("Кейс не найден","Case not found"):tx("Загружаем кейс…","Loading case…")}</h1>{loaded&&<Link className="pressAction" href="/portfolio/">{tx("Вернуться к проектам","Back to projects")}</Link>}</section><PublicFooter/></main>;
 const ordered=[...projects].sort((a,b)=>{const priority=(p:PortfolioProject)=>p.kind==="client"?0:p.kind==="platform"?1:2;return priority(a)-priority(b)});
 const featured=["mlt-lifestyle","specialnayatechnica","kuhni-remiz","mlt-maschinen"].map(slug=>ordered.find(p=>p.slug===slug)!);
 const local=(p:PortfolioProject)=>localizePortfolioProject(p,locale,t);
 const current=local(featured[focus]);
 const route=(p:PortfolioProject)=>portfolioProjects.some(item=>item.slug===p.slug)?"/portfolio/"+encodeURIComponent(p.slug)+"/":"/portfolio/?project="+encodeURIComponent(p.slug);
 const groups:Record<string,string>={all:tx("Все","All"),client:tx("Клиентские проекты","Client work"),platform:tx("Наш продукт","Our product"),demo:tx("Демотемы","Demo themes")};
 const visible=ordered.filter(p=>group==="all"||(p.kind||"client")===group);
 return <main className="pressPage">
  <PublicHeader active="portfolio"/><Breadcrumbs items={[{label:t("Главная"),href:"/"},{label:t("Портфолио")}]}/>
  <section className="pressWrap folioShow">
   <div><h1>{tx("Наши","Selected")} <em>{tx("проекты","work")}</em></h1>
   <div aria-live="polite"><h2>{current.title}</h2><p>{current.lead}</p></div>
   <Link href={route(current)} className="pressAction">{tx("О проекте","View project")}</Link>
   <a href="#archive">{tx("Все проекты","All projects")}</a></div>
   <div className="folioDesk">
    <Link href={route(current)} className="folioStack" aria-label={current.title}>
     {featured.map((item,i)=><span key={item.slug} data-place={(i-focus+featured.length)%featured.length} aria-hidden="true">
      <img src={item.image} alt="" width="1251" height="712"/>
      <b>0{i+1} &nbsp; / &nbsp; {local(item).title}</b><small>{item.languages?.join(" · ")}</small>
     </span>)}
    </Link>
    <div className="folioStrip" role="group" aria-label={tx("Выбор проекта","Select project")}>
     {featured.map((item,i)=><button key={item.slug} aria-pressed={i===focus} onClick={()=>setFocus(i)} aria-label={local(item).title}>
      <img src={item.image} width="125" height="71" alt=""/>
     </button>)}
    </div>
   </div>
  </section>
  <section id="archive" className="pressWrap folioArchive">
   <div><h2>{tx("Все проекты","All projects")} <sup aria-live="polite">{visible.length}</sup></h2>
   <div>{Object.entries(groups).map(([id,name])=><button key={id} aria-pressed={group===id} onClick={()=>setGroup(id)}>{name}</button>)}</div></div>
   {visible.map(source=>{
    const project=local(source);
    const image=source.kind==="platform"&&locale==="en"?"/showcase/platform-en.jpg":project.image;
    return <Link key={project.slug} id={"work-"+project.slug} className="folioRow" href={route(project)}>
      <small>{String(ordered.indexOf(source)+1).padStart(2,"0")}</small>
      <img width="1251" height="712" loading="lazy" src={image} alt=""/>
      <div><h3>{project.title}</h3><span>{project.category}</span></div>
      <div>{source.kind==="demo"?tx("Демонстрационная тема","Demo theme"):source.kind==="client"?tx("Реализованный проект","Delivered project"):source.kind==="platform"?groups.platform:tx("Веб-проект","Web project")}
       <small>{project.edition||project.languages?.join(" / ")}</small></div>
    </Link>
   })}
  </section>
  <section className="pressWrap folioClose">
   <div><h2>{tx("Один сайт, два языка","One site, two languages")}</h2>
    <Link href="/portfolio/bypcms-platform/#languages">{tx("Сравнить RU и EN","Compare RU and EN")}</Link></div>
   <div><h2>{tx("Ваш проект","Your project")}</h2>
    <Link className="pressAction" href="/order/?services_only=1&services=ux-ui,frontend,launch">{tx("Обсудить разработку","Discuss development")}</Link>
    <Link href="/#builder">{tx("Выбрать сборку","Choose a build")}</Link></div>
  </section>
  <PublicFooter/><BackToTop/>
 </main>;
}
