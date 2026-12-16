"use client";
import {useEffect,useState} from "react";

type Display={currency:"EUR"|"USD";prices:Record<string,[number,number]>};

// Reference amounts never replace the server's RUB quote. Omit partial or stale totals.
export function referencePrice(display:Display|null, rub:number, keys:string[]){
  if(!display||!keys.length)return "";
  let amount=0,base=0;
  for(const key of keys){
    const row=display.prices[key];
    if(!Array.isArray(row)||!Number.isSafeInteger(row[0])||!Number.isSafeInteger(row[1])||row[1]<=0)return "";
    base+=row[0];amount+=row[1];
  }
  if(Math.round(rub*100)!==base)return "";
  return "≈ "+new Intl.NumberFormat("en-US",{style:"currency",currency:display.currency,minimumFractionDigits:0,maximumFractionDigits:2}).format(amount/100);
}

export function useReferencePrices(english:boolean){
  const [display,setDisplay]=useState<Display|null>(null);
  useEffect(()=>{
    if(!english)return;
    const controller=new AbortController();
    fetch("/commerce/index.php?action=display.prices",{signal:controller.signal,cache:"no-store"})
      .then(response=>response.ok?response.json():null)
      .then(data=>{
        const book=data?.display;
        if(!controller.signal.aborted&&book?.prices&&["EUR","USD"].includes(book.currency))setDisplay(book);
      }).catch(()=>{/* The authoritative RUB price is already rendered. */});
    return ()=>controller.abort();
  },[english]);
  return (rub:number,...keys:string[])=>{
    const value=referencePrice(english?display:null,rub,keys);
    return value?<span className="currencyReference" title="Indicative price only. Payment is in RUB."
      style={{display:"block",fontSize:"0.86em",fontWeight:500,lineHeight:1.45,letterSpacing:"normal",whiteSpace:"normal",overflowWrap:"anywhere"}}>{value}</span>:null;
  };
}
