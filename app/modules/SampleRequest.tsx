"use client";
import {useState} from "react";
import {LocaleLink as Link,useLocale} from "../components/PublicLocale";
import {DEMO_URL} from "../components/PublicChrome";
import {sampleServices} from "../demo/sample-services";

export default function SampleRequest(){
  const en=useLocale()==="en";
  const [service,setService]=useState(0);
  return <section className="sampleRequest">
    <div><small>{en?"Architecture studio / Services":"Бюро архитектуры / Услуги"}</small>
      <h2>{sampleServices[service][en?"en":"ru"]}</h2>
      <p>{en?"From sketch to site supervision":"От эскиза до авторского надзора"}</p>
    </div>
    <div><h2>{en?"Discuss a project":"Обсудить проект"}</h2>
      <label>{en?"Service":"Услуга"}
        <select value={service} onChange={event=>setService(Number(event.target.value))}>
          {sampleServices.map((s,k)=><option value={k} key={s.key}>{en?s.en:s.ru}</option>)}
        </select>
      </label>
      <p>{en?"This sample goes to your demo session only. No emails will be sent.":"Заявка появится только в вашей демосессии. Письма отправляться не будут."}</p>
      <a className="sampleAction" href={DEMO_URL+"?edition=business&section=leads&sample="+sampleServices[service].key}>
        {en?"Create a demo lead":"Создать пробную заявку"}
      </a>
      <Link href="/?edition=Business#builder">{en?"Estimate Business":"Рассчитать Business"}</Link>
    </div>
  </section>
}
