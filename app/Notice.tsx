"use client";
import {useEffect,useState} from "react";
import {LocaleProvider,LocaleLink} from "./components/PublicLocale";
import {PublicHeader,PublicFooter} from "./components/PublicChrome";
import "./notice.css";

export default function Notice({retry}:{retry?:()=>void}){
 const [en,setEn]=useState(false);
 useEffect(()=>{setEn(location.pathname.startsWith("/en/"))},[]);
 const text=(ru:string,eng:string)=>en?eng:ru;
 return <LocaleProvider initialPath={retry ? undefined : "/404/"} locale={en?"en":"ru"}>
  <main className="pressNotice">
   <PublicHeader/>
   <section>
    <div className="pressMark" aria-hidden="true">{retry?"…":"404"}
     <svg viewBox="0 0 310 90"><path d="M5 74Q120 9 305 16Q223 33 151 75"/></svg>
    </div>
    <div>
     <h1>{retry?text("Страница не загрузилась","This page couldn’t load"):text("Страница не найдена","Page not found")}</h1>
     <p>{retry?text("Попробуйте ещё раз. Если ошибка повторится, напишите нам.","Try again. If the problem persists, contact us."):text("Проверьте адрес или найдите нужный раздел на главной.","Check the address or start from the home page.")}</p>
     {retry&&<button type="button" onClick={retry}>{text("Повторить","Try again")}</button>}
     <LocaleLink href="/">{text("На главную","Home")}</LocaleLink>
     <LocaleLink href="/contacts/">{text("Связаться с нами","Contact us")}</LocaleLink>
    </div>
   </section>
   <PublicFooter/>
  </main>
 </LocaleProvider>
}
