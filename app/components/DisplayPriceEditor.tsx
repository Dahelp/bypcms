"use client";
import {useState,useRef} from "react";
import {publicEditions,publicServices} from "../modules/data";
import "./display-prices.css";

const codes=["EUR","USD"] as const;
type Code=typeof codes[number];
type Row={RUB:number}&Partial<Record<Code,number>>;
export type PriceBook={revision:string;currency:Code|"RUB";items:Record<string,Row>};
const licenses=publicEditions.flatMap(e=>(["annual","lifetime"] as const).map(term=>({
  key:e.name.toLowerCase()+"."+term,label:e.name+" · "+(term==="annual"?"год":"бессрочно"),rub:e[term]
})));
const services=publicServices.map(s=>({key:"service."+s.slug,label:s.name+" · за "+s.unit,rub:s.price}));
const groups=[{title:"Лицензии",rows:licenses},{title:"Услуги",rows:services}];

export function DisplayPriceEditor({initial,request}:{initial:PriceBook;request:<T>(action:string,body?:unknown)=>Promise<T>}){
  const [book,setBook]=useState(initial);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [dirty,setDirty]=useState(false);
  const lock=useRef(false);
  return <form className="licenseWorkspace displayEditor" key={book.revision}
    onChange={()=>{setDirty(true);setError("");setMessage("")}}
    onReset={()=>{setDirty(false);setError("");setMessage("")}}
    onSubmit={async event=>{
      event.preventDefault();
      if(lock.current)return;
      const form=new FormData(event.currentTarget);
      lock.current=true;setBusy(true);setError("");setMessage("");
      try{
        const items:Record<string,Row>={};
        for(const {key,label,rub} of [...licenses,...services]){
          const row:Row={RUB:rub*100};
          for(const code of codes){
            const raw=String(form.get(key+code)??"").trim().replace(",",".");
            if(!raw)continue;
            if(!/^\d{1,7}(\.\d{1,2})?$/.test(raw)||Number(raw)<=0)
              throw new Error(label+" — укажите положительную цену "+code+" с точностью до двух знаков.");
            row[code]=Math.round(Number(raw)*100);
          }
          items[key]=row;
        }
        const result=await request<{display_prices:PriceBook}>("owner.display.prices",{revision:book.revision,currency:form.get("currency"),items});
        setBook(result.display_prices);setDirty(false);setMessage("Цены сохранены. Обновите открытую страницу витрины для проверки.");
      }catch(e){setError(e instanceof Error?e.message:"Не удалось сохранить цены. Повторите попытку.")}
      finally{lock.current=false;setBusy(false)}
    }}>
    <h2>Цены на английской версии</h2>
    <p>Покупатель увидит справочную цену рядом с суммой в рублях. Счета, оплата и возвраты остаются в ₽. Цены задаются вручную, без автоматического пересчёта.</p>
    <fieldset disabled={busy}>
      <label>Показывать на сайте
        <select name="currency" defaultValue={book.currency}>
          <option value="RUB">Только ₽</option><option value="EUR">Евро и ₽</option><option value="USD">Доллары США и ₽</option>
        </select>
      </label>
      <p>Оставьте поле пустым, чтобы показывать только рубли для этой позиции. После изменения базовой цены укажите валютную цену заново.</p>
      {groups.map(group=><section key={group.title}><h3>{group.title}</h3>
        {group.rows.map(({key,label,rub})=><div className="displayRow" key={key}>
          <div>{label}<br/><b>{key.startsWith("service.")?"от ":""}{rub.toLocaleString("ru-RU")} ₽</b></div>
          {codes.map(code=>{
            const value=book.items[key]?.[code];
            return <label key={code}>{code}
              <input aria-label={label+" "+code} name={key+code} inputMode="decimal" maxLength={10} placeholder="—"
                defaultValue={value==null?"":(value/100).toFixed(2)}/>
            </label>
          })}
        </div>)}
      </section>)}
      <div className="displayButtons">
        <button type="submit" disabled={!dirty}>{busy?"Сохранение…":"Сохранить цены"}</button>
        <button type="reset" disabled={!dirty}>Отменить правки</button>
      </div>
    </fieldset>
    {error&&<p role="alert">{error}</p>}<p role="status">{message}</p>
  </form>;
}
