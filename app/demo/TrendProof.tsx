"use client";
import {useState} from "react";

// Illustrative series only. The demo has no connection to customer analytics.
const samples={
 commerce:[32,60,54,69,55,74,71,89,80,96,81,91,76,58,63,82,91,86,74,71,65,58,80,84,66,79,72,87,82,98],
 business:[4,3,7,9,5,8,7,5,3,8,10,7,6,9,14,9,7,5,11,8,6,9,12,10,16,11,6,8,13,16],
 content:[11,13,9,15,12,17,14,22,18,16,19,17,21,24,17,15,18,21,24,19,21,16,18,23,21,24,20,22,26,29]
};

export default function TrendProof({edition}:{edition:keyof typeof samples}){
 const [days,setDays]=useState(30);
 const [offset,setOffset]=useState(0);
 const values=samples[edition].slice(-days);
 const scale=edition==="business"?1:1000;
 const index=days-1-offset;
 const format=(i:number)=>(values[i]*scale).toLocaleString("ru-RU")+(edition==="commerce"?" ₽":"");
 const peak=Math.max(...values);
 const point=(i:number)=>[i*600/(days-1),168-150*values[i]/peak];
 const line=values.map((_,i)=>point(i).join(",")).join(" ");
 const [x,y]=point(index);
 return <article className="performanceWidget trendProof">
  <header><div><small>ДЕМО · ПО ДНЯМ</small><h2>{edition==="commerce"?"Продажи":edition==="business"?"Новые обращения":"Аудитория"}</h2></div>
   <select aria-label="Период графика" value={days} onChange={event=>{setDays(+event.target.value);setOffset(0)}}>
    <option value="7">7 дней</option><option value="14">14 дней</option><option value="30">30 дней</option>
   </select>
  </header>
  <div className="trendReadout"><span>День {index+1}</span> <b>{format(index)}</b></div>
  <div className="trendPlot">
   <svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true">
    <defs><pattern id="inkLines" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V6" stroke="#ab321c" strokeOpacity=".36" strokeWidth="2"/></pattern></defs>
    {[18,68,118,168].map(h=><path key={h} d={"M0 "+h+"H600"} stroke="#291d3226" strokeDasharray="3 4"/>)}
    <polygon points={"0,168 "+line+" 600,168"} fill="url(#inkLines)"/>
    <polyline key={days} points={line} pathLength="1" stroke="#ab321c" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" fill="none"/>
    <path d={"M"+x+" 0V168"} stroke="#291d32" strokeDasharray="4 4"/>
   </svg>
   <i style={{left:x/6+"%",top:y/1.8+"%"}}/>
   <input type="range" min="0" max={days-1} value={index} aria-label="День на графике" aria-valuetext={"День "+(index+1)+", "+format(index)} onChange={e=>setOffset(days-1-Number(e.target.value))} onPointerMove={e=>{
    if(e.pointerType!=="mouse"||e.buttons)return;
    const rect=e.currentTarget.getBoundingClientRect();
    const day=Math.round((e.clientX-rect.left)/rect.width*(days-1));
    setOffset(Math.max(0,Math.min(days-1,days-1-day)));
   }}/>
  </div>
  <div className="trendTicks"><span>1 день</span><span>{days} дн.</span></div>
 </article>
}
