"use client";

import { LocaleLink as Link, LanguageSwitch, usePublicText, useLocale } from "./PublicLocale";
import "./public-chrome.css";
import { useEffect, useState } from "react";

export const DEMO_URL = "https://demo.bypcms.ru/";

export function PublicBrand() {
  return <Link className="brand" href="/"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M11 3H3v18h8M13 3h8v18h-8M7 16 17 6"/></svg><span>BYP<b>CMS</b></span></Link>;
}

export function PublicHeader({ active = "" }: { active?: "services" | "modules" | "portfolio" | "order" | "" }) {
  const t = usePublicText();
  const en=useLocale()==="en";
  const [open,setOpen] = useState(false);
  useEffect(()=>{
    if(!open)return;
    const trigger=document.querySelector<HTMLButtonElement>(".publicMenuToggle");
    const menu=document.getElementById("public-navigation");
    const desktop=matchMedia("(min-width:1151px)");
    const close=()=>setOpen(false);
    const outside=(event:Event)=>{
      if(event.target instanceof Node&&!menu?.contains(event.target)&&!trigger?.contains(event.target))close();
    };
    menu?.querySelector<HTMLElement>("a")?.focus({preventScroll:true});
    document.addEventListener("focusin",outside);
    document.addEventListener("pointerdown",outside);
    desktop.addEventListener("change",close);
    const dismiss=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){setOpen(false);trigger?.focus()}
    };
    document.addEventListener("keydown",dismiss);
    return ()=>{
      document.removeEventListener("keydown",dismiss);
      document.removeEventListener("focusin",outside);
      document.removeEventListener("pointerdown",outside);
      desktop.removeEventListener("change",close);
    };
  },[open]);
  return <header className="publicHeader">
    <button type="button" className="skipReading" onClick={()=>{
      const title=document.querySelector<HTMLElement>("main h1")||document.querySelector<HTMLElement>("h1");
      if(title){title.tabIndex=-1;title.focus({preventScroll:true});title.scrollIntoView({block:"start",behavior:"instant"});}
    }}>{en?"Skip to content":"Перейти к содержанию"}</button>
    <div className="publicHeaderInner publicContainer">
      <PublicBrand/>
      <nav id="public-navigation" className={open ? "publicNavigation isOpen" : "publicNavigation"} aria-label={t("Основная навигация")} onClick={()=>setOpen(false)}>
        <Link href="/#products">{t("Решения")}</Link>
        <Link className={active === "modules" ? "active" : ""} href="/modules/">{t("Модули")}</Link>
        <Link className={active === "portfolio" ? "active" : ""} href="/portfolio">{t("Портфолио")}</Link>
        <Link href="/contacts/">{t("Контакты")}</Link>
        <Link className={active === "services" ? "active" : ""} href="/services">{t("Услуги")}</Link>
        <div className="mobileLanguages"><LanguageSwitch/></div><Link className="mobileAccount" href="/account/">{t("Кабинет")}</Link>
      </nav>
      <div className="publicHeaderActions"><LanguageSwitch/><Link className="publicAccountLink" href="/account/">{t("Кабинет")}</Link><a className="publicDemoLink" href={DEMO_URL}>{t("Демо")}</a><button className="publicMenuToggle" aria-expanded={open} aria-controls="public-navigation" aria-label={t(open ? t("Закрыть меню") : t("Открыть меню"))} onClick={()=>setOpen(!open)} onKeyDown={event=>{if(event.key==="Escape")setOpen(false)}}>{open ? t("Закрыть") : t("Меню")}</button></div>
    </div>
  </header>;
}

export function PublicFooter({orderHref="/order",onOrderClick}:{orderHref?:string;onOrderClick?:()=>void}={}) {
  const t = usePublicText();
  return <footer className="publicFooter">
    <div className="publicContainer">
      <nav className="footerDirectory" aria-label={t("Разделы сайта")}>
        <div>
          <h2>{t("Платформа")}</h2>
          <Link href="/#products">{t("Редакции")}</Link>
          <Link href="/modules/">{t("Модули")}</Link>
          <Link href="/#process">{t("Как это работает")}</Link>
          <a href={DEMO_URL}>{t("Демо")}</a>
        </div>
        <div>
          <h2>{t("Студия")}</h2>
          <Link href="/portfolio/">{t("Портфолио")}</Link>
          <Link href="/services/">{t("Услуги")}</Link>
          <Link href="/contacts/">{t("Контакты и реквизиты")}</Link>
        </div>
        <div>
          <h2>{t("Документы")}</h2>
          <Link href="/legal/offer/">{t("Условия покупки")}</Link>
          <Link href="/legal/refunds/">{t("Оплата и возвраты")}</Link>
          <Link href="/legal/privacy/">{t("Персональные данные")}</Link>
          <Link href="/legal/consent/">{t("Согласие")}</Link>
        </div>
        <div>
          <h2>{t("Начать")}</h2>
          <Link href="/#builder">{t("Калькулятор")}</Link>
          <Link href="/account/">{t("Личный кабинет")}</Link>
          <Link className="footerOrder" href={orderHref} onClick={onOrderClick}>{t("Оформить заказ")}</Link>
        </div>
      </nav>
      <div className="footerSignature">
        <PublicBrand/>
        <span>© {new Date().getFullYear()} BYPCMS</span>
        <LanguageSwitch/>
        <a href="mailto:hello@bypcms.ru">hello@bypcms.ru</a>
      </div>
    </div>
  </footer>;
}

export function BackToTop() {
  const t = usePublicText();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  if(!visible)return null;
  return <button className={`backToTop ${visible ? "visible" : ""}`} onClick={() => {
    document.querySelector<HTMLElement>(".publicHeader .brand")?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }} aria-label={t("Подняться наверх")}>{t("Наверх")}</button>;
}

export function Breadcrumbs({items}:{items:{label:string;href?:string}[]}) {
  const t = usePublicText();
  return <nav className="breadcrumbs publicContainer" aria-label={t("Хлебные крошки")}>
    {items.map((item,index)=><span key={`${item.label}-${index}`}>{item.href?<Link href={item.href}>{t(item.label)}</Link>:<b aria-current="page">{t(item.label)}</b>}{index<items.length-1&&<i>/</i>}</span>)}
  </nav>;
}
