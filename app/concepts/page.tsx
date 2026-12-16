"use client";

import { useEffect, useState } from "react";
import {PublicBrand} from "../components/PublicChrome";
import "../notice.css";
import "./concepts.css";

type ConceptView = { title:string; html:string; locale:string; languages:string[]; asset_base:string };

export default function ConceptViewer() {
  const [slug,setSlug] = useState("");
  const [token,setToken] = useState("");
  const [locale,setLocale] = useState("");
  const [view,setView] = useState<ConceptView|null>(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(true);
  const [attempt,retry]=useState(0);
  useEffect(() => {
    const path=window.location.pathname.split("/").filter(Boolean);
    const params=new URLSearchParams(window.location.hash.slice(1));
    const raw=window.location.hash.slice(1);
    const project=path[0]==="concepts"&&path[1]?path[1]:new URLSearchParams(location.search).get("slug")||"";
    const key=params.get("key")||(/^[a-f0-9]{64}$/.test(raw)?raw:"");
    setSlug(project);
    setToken(key);
    setLoading(Boolean(project&&key));
  },[]);
  useEffect(() => {
    if (!slug || !token) return;
    let cancelled=false;
    setLoading(true);
    setError("");
    const request=new AbortController();
    const timer=setTimeout(()=>request.abort(),15000);
    fetch("/api/index.php?action=concepts.view",{method:"POST",headers:{"Content-Type":"application/json"},
      signal:request.signal,cache:"no-store",credentials:"omit",body:JSON.stringify({slug,token,locale})})
      .then(async r=>{const data=await r.json();if(!r.ok||!data.ok)throw new Error(data.error||"Не удалось открыть концепцию");return data as ConceptView})
      .then(data=>{if(!cancelled){setView(data);setError("")}})
      .catch(()=>{if(!cancelled){setView(null);setError("Проверьте ссылку и подключение к интернету. Если это не помогло, запросите новую ссылку у автора.")}})
      .finally(()=>{clearTimeout(timer);if(!cancelled)setLoading(false)});
    return ()=>{cancelled=true;clearTimeout(timer);request.abort()};
  },[slug,token,locale,attempt]);
  const assetBase=view?.asset_base?.match(/^\/[a-z0-9/_-]*\/$/)?view.asset_base:"/";
  const base=typeof window!=="undefined"?window.location.origin+assetBase:"/";
  const html=view?.html.replace(/<head([^>]*)>/i,`<head$1><base href="${base}"><meta name="robots" content="noindex,nofollow,noarchive">`) || "";
  return <main className="conceptViewer">
    <header><PublicBrand/>{view&&<nav aria-label="Язык концепции">{view.languages.map(lang=><button type="button" disabled={loading} aria-pressed={view.locale===lang} key={lang} className={view.locale===lang?"active":""} onClick={()=>setLocale(lang)}>{lang.toUpperCase()}</button>)}</nav>}</header>
    {view?<iframe title={view.title} srcDoc={html} sandbox="allow-scripts allow-forms" referrerPolicy="no-referrer"/>:<section aria-live="polite">
      <div className="pressMark" aria-hidden="true">§</div>
      <div><small>ПЕРСОНАЛЬНАЯ ПРЕЗЕНТАЦИЯ</small>
       <h1>{loading?"Открываем концепцию…":error?"Концепция не открылась":"Нужна персональная ссылка"}</h1>
       {!loading&&<>
        <p>{error||"Откройте полную ссылку из письма. Если письма нет, запросите ссылку у автора проекта."}</p>
        {error&&<button type="button" onClick={()=>retry(n=>n+1)}>Повторить</button>}
        <a href="/concept-example/">Посмотреть пример</a>
        <a href="/contacts/">Связаться с нами</a>
       </>}
      </div>
    </section>}
  </main>;
}
