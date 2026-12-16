"use client";
import { LocaleLink as Link, usePublicText, useLocale } from "../components/PublicLocale";
import { BackToTop, Breadcrumbs, PublicFooter, PublicHeader } from "../components/PublicChrome";
import {useEffect,useState} from "react";
import {portfolioProjects} from "../portfolio/data";
import "../modules/press.css";
import "./contacts.css";

export default function ContactsPage() {
 const t=usePublicText(),en=useLocale()==="en";
 const [message,setMessage]=useState(""),[status,setStatus]=useState(""),[topic,setTopic]=useState("project");
 const topics:Record<string,string>={project:en?"Website development":"Разработка сайта",license:en?"CMS licence":"Лицензия CMS",order:en?"Payment or refund":"Оплата или возврат"};
 useEffect(()=>{
   const slug=new URLSearchParams(location.search).get("project");
   if(!slug)return;
   const source=portfolioProjects.find(p=>p.slug===slug);
   const name=en?source?.en?.title||source?.title:source?.title;
   const reference=name||location.origin+"/portfolio/?project="+encodeURIComponent(slug);
   const text=en?"I’d like to discuss a project similar to "+reference+". ":"Хочу обсудить проект, похожий на «"+reference+"». ";
   const frame=requestAnimationFrame(()=>setMessage(previous=>previous||text));
   return ()=>cancelAnimationFrame(frame);
 },[en]);
 async function copy(value:string){
   try{
    await navigator.clipboard.writeText(value);
    setStatus(en?"Copied to clipboard":"Скопировано в буфер обмена");
   }catch{
    setStatus(en?"Select the text and copy it manually.":"Выделите текст и скопируйте вручную.");
   }
 }
 const mail="mailto:hello@bypcms.ru?subject="+encodeURIComponent(topics[topic])+"&body="+encodeURIComponent(message);
  return <main className="pressPage contactEdition">
    <PublicHeader />
    <Breadcrumbs items={[{ label: t("Главная"), href: "/" }, { label: t("Контакты и реквизиты") }]} />
    <section className="pressWrap postOffice">
     <div><h1>{en?"Get in":"На"} <em>{en?"touch":"связи"}</em></h1>
      <a href="mailto:hello@bypcms.ru">hello@bypcms.ru</a>
      <a href="tel:+79296252500">+7 929 625-25-00</a>
      <div><a href="#letter" className="pressAction">{en?"Write a letter":"Написать письмо"}</a>
      <a href="#seller-title">{en?"Seller details":"Реквизиты"}</a></div>
     </div>
    </section>
    <section className="postBand" id="letter">
     <div className="pressWrap postSheet">
      <div><h2>{en?"Your":"Ваше"} <em>{en?"letter":"письмо"}</em></h2>
       <label>{en?"Message":"Сообщение"}
        <textarea value={message} maxLength={700} rows={5} onChange={e=>{setMessage(e.target.value);setStatus("")}}
         placeholder={topic==="order"?(en?"Order number and question":"Номер заказа и ваш вопрос"):topic==="license"?(en?"Which edition are you considering?":"Какая редакция вас интересует?"):(en?"Tell us about your site":"Расскажите о вашем сайте")}/>
       </label>
      </div>
      <div>
       <svg viewBox="0 0 220 124" aria-hidden="true" className="postStamp">
        <g fill="none" stroke="currentColor" strokeWidth="2"><circle cx="155" cy="62" r="58"/><circle cx="155" cy="62" r="51"/>
        {[40,54,68,82].map(y=><path key={y} d={"M4 "+y+" q20 -12 45 0 t45 0"}/>)}</g>
        <text x="155" y="46" textAnchor="middle" fontSize="13">✦</text>
        <text x="155" y="69" textAnchor="middle" fontSize="18">BYPCMS</text>
        <text x="155" y="90" textAnchor="middle" fontSize="12">2026</text>
       </svg>
       <p>{en?"To":"Кому"} &nbsp; hello@bypcms.ru</p>
       <label>{en?"Subject":"Тема"}<select value={topic} onChange={e=>{setTopic(e.target.value);setStatus("")}}>
        {Object.entries(topics).map(([id,label])=><option key={id} value={id}>{label}</option>)}
       </select></label>
       <a className="pressAction" href={mail} onClick={()=>setStatus(en?"If nothing opened, copy your message and email us directly.":"Если почта не открылась, скопируйте текст и напишите нам напрямую.")}>{en?"Open email app":"Открыть почту"}</a>
       <button onClick={()=>copy(message.trim()?message:"hello@bypcms.ru")}>{message.trim()?(en?"Copy text":"Скопировать текст"):(en?"Copy address":"Скопировать адрес")}</button>
       <p role="status">{status||(en?"Review and send from your email app.":"Проверить и отправить письмо можно в почтовой программе.")}</p>
      </div>
     </div>
    </section>
    <div className="pressWrap contactDetails">
        <section className="contactsCard" aria-labelledby="seller-title">
          <h2 id="seller-title">{t("Сведения об исполнителе")}</h2>
          <dl>
            <div><dt>{t("ФИО")}</dt><dd>{t("Бабачков Юрий Петрович")}</dd></div>
            <div><dt>{t("Статус")}</dt><dd>{t("Самозанятый, плательщик НПД, без статуса ИП")}</dd></div><div><dt>{t("Телефон")}</dt><dd><a href="tel:+79296252500">+7 929 625-25-00</a></dd></div><div><dt>{t("ИНН")}</dt><dd className="contactsInn">550519989590</dd></div>
            <div><dt>{t("Электронная почта")}</dt><dd><a href="mailto:hello@bypcms.ru">hello@bypcms.ru</a></dd></div>
            <div><dt>{t("Сайт")}</dt><dd><a href="https://bypcms.ru/">bypcms.ru</a></dd></div>
          </dl>
        </section>
        <div><details className="contactsCard"><summary>{t("Как получить покупку")}</summary>
          <ol>
            <li>{t("Выберите редакцию, срок лицензии и дополнительные модули на")}{" "}<Link href="/order/">{t("странице оформления")}</Link>.</li>
            <li>{t("Войдите или зарегистрируйтесь в")}{" "}<Link href="/account/">{t("личном кабинете")}</Link> {" "}{t("и создайте заказ. Итоговая сумма показана до оплаты.")}</li>
            <li>{t("Основной способ — банковский перевод по счёту из заказа. Для услуг сначала примите точный состав, сумму и сроки. Дополнительно продавец может предложить ссылку на выставленный счёт ЮKassa.")}</li>
            <li>{t("После проверки фактического поступления оплаты продавцом в заказе появится ссылка на покупку: архив CMS, ключ лицензии и инструкция по установке. Физическая доставка не требуется.")}</li>
          </ol>
          <p>{t("Ключ и архив доступны в личном кабинете. После установки активируйте лицензию на домене, указанном в заказе. При продлении результат и новая дата окончания отображаются в заказе.")}</p>
        </details>
        <details className="contactsCard"><summary>{t("Индивидуальные работы")}</summary>
          <p>{t("Дизайн, разработка, перенос данных и сопровождение оформляются как заявки. Объём, окончательная стоимость, сроки и условия передачи результата согласовываются до оплаты.")}</p>
          <p>{t("Цены «от» на")}{" "}<Link href="/services/">{t("странице услуг")}</Link> {" "}{t("служат ориентиром. Заявка с индивидуальными работами не списывает деньги автоматически.")}</p>
        </details>
        <details className="contactsCard"><summary>{t("Вопросы по оплате и возвратам")}</summary>
          <p>{t("Для обращения по заказу или запроса возврата напишите на")}{" "}<a href="mailto:hello@bypcms.ru">hello@bypcms.ru</a>{t(". Укажите номер заказа и опишите вопрос.")}</p>
          <p>{t("Если оплата прошла, а покупка ещё не выдана, откройте заказ в")}{" "}<Link href="/account/">{t("кабинете")}</Link> {" "}{t("и нажмите «Проверить статус». Ошибка уведомления по почте не отменяет оплаченную покупку.")}</p>
          <p><Link href="/legal/offer/">{t("Условия покупки")}</Link> · <Link href="/legal/refunds/">{t("Порядок возврата")}</Link> · <Link href="/legal/privacy/">{t("Политика обработки данных")}</Link></p><p>{t("Сохраните номер заказа и документы, подтверждающие оплату: они помогут при обращении.")}</p>
        </details>
      </div>
    </div>
    <PublicFooter /><BackToTop />
  </main>;
}
