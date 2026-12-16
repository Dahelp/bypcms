"use client";
import {requestPanelEndpoint} from "./panel-api";
import {useCallback,useEffect,useRef,useState} from "react";
import "./license.css";
import PanelPending from "./PanelPending";
type Job={id:string;version:string;previous_version:string;created_at:number;state:string;phase:string;error:string;backup_ready:boolean;files_done?:number;files_total?:number;tables_done?:number;tables_total?:number};
type Release={id:string;version:string;from:string[];bytes:number;compatible?:boolean;installed?:boolean;newer?:boolean;notes?:string[]};
type State={checking?:boolean;current?:{version:string;release:string|null};client?:boolean;maintenance?:boolean;backup_directory?:string;jobs?:Job[];releases:Release[];candidate?:string|null;cron_command?:string;discovery?:{state:string;auto_check:boolean;last_attempt:number|null;last_success:number|null;next_check:number;error:string;worker_last_run?:number;latest:Release|null;unread:boolean}};
const phases:Record<string,string>={download:"Загрузка и проверка пакета",preflight:"Проверка совместимости и места",backup_files:"Резервная копия файлов",backup_database:"Резервная копия БД",migrations:"Миграции БД",switch:"Переключение версии",health:"Проверка новой версии",restore_prepare:"Проверка резервной копии",restore_database:"Восстановление БД",restore_files:"Восстановление файлов",restore_pointer:"Возврат предыдущей версии",done:"Завершено"};
const states:Record<string,string>={running:"Выполняется",restoring:"Выполняется откат",recovery_required:"Нужно продолжить восстановление",completed:"Обновление установлено",rolled_back:"Предыдущая версия восстановлена",failed:"Обновление не начато"};
export default function UpdateSettings({csrf,owner,publisher=false,onBusyChange}:{csrf:string;owner:boolean;publisher?:boolean;onBusyChange?:(busy:boolean)=>void}){
 const[data,setData]=useState<State|null>(null),[error,setError]=useState(""),[notice,setNotice]=useState(""),[busy,setBusy]=useState(false),[progress,setProgress]=useState<Job|null>(null),[confirmation,setConfirmation]=useState<{action:string;id?:string}|null>(null);
 const running=useRef(false),operation=useRef({package:"",id:""});
 useEffect(()=>{onBusyChange?.(busy);return()=>onBusyChange?.(false)},[busy,onBusyChange]);
 const confirmationDialog=useRef<HTMLDialogElement>(null),confirmationCancel=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(confirmation){confirmationDialog.current?.showModal();confirmationCancel.current?.focus();}},[confirmation]);
 const request=useCallback(async<T,>(action:string,body?:unknown):Promise<T>=>{
  const result=await requestPanelEndpoint<T>(action.startsWith("discovery.")?`/api/index.php?action=client.updates.${action.slice(10)}`:`/updates/index.php?action=${action}`,{method:body===undefined?"GET":"POST",body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(action==="step"?180000:60000)},csrf);
  if(["status","publisher","discovery.status","discovery.discover","discovery.preferences","discovery.read"].includes(action)){
    const state=result as State;
    if(!state.checking&&!Array.isArray(state.releases))throw new Error("Список выпусков не загрузился. Повторите проверку.");
  }
  if(["begin","step","rollback"].includes(action)&&!(result as {job?:Job}).job)throw new Error("Состояние операции не получено.");
  return result;
 },[csrf]);
 const discover=useCallback(async(force=false)=>{for(let i=0;i<25;i++){const result=await request<State>("discovery.discover",{force});if(!result.checking)return result;await new Promise(resolve=>setTimeout(resolve,1000));}throw new Error("Проверка ещё выполняется в другой вкладке. Повторите позже");},[request]);
 const load=useCallback(async()=>{if(!owner)return;let result=await request<State>(publisher?"publisher":"status");if(result.client)result=await request<State>("discovery.status");setData(result);},[owner,publisher,request]);
 useEffect(()=>{let live=true;if(owner)void (async()=>{let result=await request<State>(publisher?"publisher":"status");if(result.client)result=await discover();if(live)setData(result);})().catch(e=>{if(live)setError(e.message);});return()=>{live=false;};},[owner,publisher,request,discover]);
 async function run(action:string,id?:string){
  if(running.current)return;running.current=true;setBusy(true);setError("");setNotice("");setProgress(null);
  try{
   if(action==="publish"){await request("publish",{});setNotice("Подписанный выпуск опубликован");}
   else if(action==="check"){const result=await discover(true);setData(result);setNotice(result.discovery?.error?"Проверка не завершена. Прежний каталог сохранён.":"Каталог и лицензия проверены");}
   else if(action==="preferences")setData(await request<State>("discovery.preferences",{auto_check:id==="on"}));
   else if(action==="read")setData(await request<State>("discovery.read",{id}));
   else{
    let job:Job;
    if(action==="begin"){
      if(operation.current.package!==id)operation.current={package:id!,id:crypto.randomUUID().replaceAll("-","")};
      job=(await request<{job:Job}>("begin",{package:id,operation_id:operation.current.id,confirmed:true})).job;
    }else if(action==="rollback")job=(await request<{job:Job}>("rollback",{id})).job;
    else job={id:id!}as Job;
    for(let i=0;i<10000;i++){job=(await request<{job:Job}>("step",{id:job.id})).job;setProgress(job);if(["completed","rolled_back","failed","recovery_required"].includes(job.state))break;}
    setNotice(states[job.state]||job.state);operation.current={package:"",id:""};
   }
   setConfirmation(null);await load();
  }catch(e){setError((e instanceof Error?e.message:"Запрос прерван")+(["begin","step","rollback"].includes(action)?" Проверьте статус операции перед продолжением или откройте восстановление.":""));await load().catch(()=>{});}
  finally{running.current=false;setBusy(false);}
 }
 const candidatePublished=!!data?.candidate&&data.releases.some(release=>release.version===data.candidate);
 if(!owner)return <section className="licenseWorkspace"><p>Обновления и восстановление доступны владельцу установки.</p></section>;
 return <section className="licenseWorkspace" aria-busy={busy||(!data&&!error)}><header><div><small>{publisher?"ПУБЛИКАЦИЯ ВЫПУСКОВ":"ОБНОВЛЕНИЯ И РЕЗЕРВНЫЕ КОПИИ"}</small><h2>{publisher?"Подписанный каталог":`Текущая версия: ${data?.current?.version||"…"}`}</h2></div><a href="/updates/recovery.php">Независимое восстановление</a></header>
 {error&&<p className="licenseError" role="alert">{error}</p>}{notice&&<p role="status">{notice}</p>}
 {!data?<>{error?<button disabled={busy} onClick={()=>{if(running.current)return;running.current=true;setBusy(true);void load().then(()=>setError("")).catch(e=>setError(e.message)).finally(()=>{running.current=false;setBusy(false);});}}>{busy?"Загружаем…":"Повторить загрузку"}</button>:<PanelPending label="Загружаем сведения об обновлениях…"/>}</>:<>
 {publisher?<><p>Публикуется подготовленная сборка ядра. Клиент получает её только после проверки лицензии; подпись проверяется перед установкой.</p><button disabled={busy||!data.candidate||candidatePublished} onClick={()=>setConfirmation({action:"publish"})}>{candidatePublished?`Выпуск ${data.candidate} опубликован`:data.candidate?`Опубликовать ${data.candidate}`:"Подготовленной сборки пока нет"}</button></>:!data.client?<p>Эта установка — платформа. Выпуски клиентской CMS публикуются в <a href="/owner/?section=updates">Owner Center</a>.</p>:<><p>Перед миграциями сохраняются файлы и вся БД. На время резервирования и установки сайт перейдёт в обслуживание. Если закрыть вкладку, продолжить можно с этого экрана или через независимое восстановление.</p><button disabled={busy||data.maintenance} onClick={()=>void run("check")}>Проверить обновления</button></>}
 {data.discovery&&<section className="licenseConfirm"><h3>Обнаружение выпусков</h3><p role="status">{({never_checked:"Каталог ещё не проверяли",failed:"Не удалось проверить каталог",available:"Доступно обновление",current:"Новых совместимых выпусков нет",empty:"В каталоге пока нет выпусков",incompatible:"Есть новые выпуски, но они не подходят этой установке"} as Record<string,string>)[data.discovery.state]}</p>{data.discovery.error&&<p className="licenseError" role="alert">{data.discovery.error} Прежний каталог сохранён. Повторная ручная проверка доступна не чаще раза в минуту.</p>}<p>Последняя успешная проверка: {data.discovery.last_success?new Date(data.discovery.last_success*1000).toLocaleString("ru-RU"):"ещё не было"}.</p><label><input type="checkbox" checked={data.discovery.auto_check} disabled={busy} onChange={e=>void run("preferences",e.target.checked?"on":"off")}/> Проверять при входе владельца и по расписанию, раз в 6 часов</label><p>Проверка не скачивает и не устанавливает пакет. Установка — только после вашего подтверждения.</p>{data.discovery.latest&&data.discovery.unread&&<button disabled={busy} onClick={()=>void run("read",data.discovery!.latest!.id)}>Отметить уведомление прочитанным</button>}<p>Письма о выпусках включаются отдельно в <a href="https://bypcms.ru/account/" target="_blank" rel="noopener">кабинете покупателя BYPCMS ↗</a>.</p><details><summary>Проверка по расписанию</summary><p>Добавьте задачу в cron своего хостинга (путь к PHP уточните у хостинга):</p><code style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{data.cron_command}</code><p>{data.discovery.worker_last_run?`Последний запуск: ${new Date(data.discovery.worker_last_run*1000).toLocaleString("ru-RU")}`:"Cron ещё не запускался. Проверка при открытии панели доступна независимо от cron."}</p></details></section>}
 {data.releases.length===0&&<p>{data.discovery?.last_success?"В проверенном каталоге пока нет выпусков.":"Список появится после успешной проверки каталога."}</p>}
 {data.client&&data.backup_directory&&<details><summary>Где находятся резервные копии</summary><p>Каталог вне публичной части сайта для внешнего резервирования: <code>{data.backup_directory}</code></p></details>}
 {data.releases.map(release=><article className="licenseConfirm" key={release.id}><b>BYPCMS {release.version}</b><p>С версий: {release.from.join(", ")} · {(release.bytes/1048576).toFixed(1)} МБ</p>{release.notes?.length&&<ul>{release.notes.map(note=><li key={note}>{note}</li>)}</ul>}{!publisher&&data.client&&(release.installed?<p>Установлено</p>:release.newer===false?<p>Предыдущий выпуск</p>:release.compatible?<button disabled={busy||data.maintenance} onClick={()=>setConfirmation({action:"begin",id:release.id})}>Создать копию и обновить</button>:<p>Не подходит для текущей версии или комплектации.</p>)}</article>)}
 {progress&&<p role="status">{states[progress.state]} · {phases[progress.phase]||progress.phase}{progress.phase==="backup_files"?` · ${progress.files_done}/${progress.files_total}`:progress.phase==="backup_database"?` · ${progress.tables_done}/${progress.tables_total}`:""}</p>}
 {data.jobs?.map(job=><article className="licenseConfirm" key={job.id}><b>{job.previous_version} → {job.version}</b><p>{new Date(job.created_at*1000).toLocaleString("ru-RU")} · {states[job.state]} · {phases[job.phase]||job.phase}</p><p>{job.backup_ready?`Копия проверена: файлов ${job.files_total}, таблиц ${job.tables_total}`:"Копия ещё не завершена"}</p>{job.error&&<p className="licenseError">{job.error}</p>}{["running","restoring","recovery_required"].includes(job.state)&&<button disabled={busy} onClick={()=>void run("step",job.id)}>Продолжить процесс</button>}{job.backup_ready&&((job.state==="completed"&&data.current?.release===job.id)||["running","restoring","recovery_required"].includes(job.state))&&<button disabled={busy} onClick={()=>setConfirmation({action:"rollback",id:job.id})}>Восстановить копию</button>}</article>)}
 </>}
 {confirmation&&<dialog ref={confirmationDialog} className="licenseDialog" aria-labelledby="update-confirmation-title" aria-busy={busy} onCancel={event=>{event.preventDefault();if(!busy)setConfirmation(null);}}><h3 id="update-confirmation-title">{confirmation.action==="publish"?"Публикация выпуска":confirmation.action==="rollback"?"Восстановление резервной копии":"Установка обновления"}</h3><p>{confirmation.action==="rollback"?"Вернуть БД и версию к состоянию до обновления? Изменения записей после создания копии будут потеряны.":confirmation.action==="publish"?"Опубликовать подготовленную сборку для клиентских установок?":"Создать резервную копию и установить выпуск? На время операции сайт будет в обслуживании."}</p>{error&&<p className="licenseError" role="alert">{error}</p>}{busy&&<p role="status">{progress?`${states[progress.state]} · ${phases[progress.phase]||progress.phase}`:"Выполняется запрос…"}</p>}<div className="licenseButtons"><button disabled={busy} onClick={()=>void run(confirmation.action,confirmation.id)}>Подтвердить</button><button ref={confirmationCancel} disabled={busy} onClick={()=>setConfirmation(null)}>Отмена</button></div></dialog>}
 </section>;
}
