<?php
declare(strict_types=1);
// This page has no dependency on the active release, its scripts, or the database schema.
session_name('bypcms_session');session_set_cookie_params(['path'=>'/','secure'=>!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off','httponly'=>true,'samesite'=>'Lax']);session_start();$_SESSION['csrf']??=bin2hex(random_bytes(24));
header('Cache-Control: no-store');header('X-Frame-Options: SAMEORIGIN');header('X-Robots-Tag: noindex, nofollow');
$csrf=htmlspecialchars($_SESSION['csrf'],ENT_QUOTES,'UTF-8');
?><!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Восстановление BYPCMS</title><style>
*{box-sizing:border-box}
body{margin:0 auto;background:#f8f5ee;color:#291d32;font:16px/1.55 "Segoe UI",Arial,sans-serif;overflow-wrap:anywhere}
h1,h2,.imprint{font-family:Georgia,"Times New Roman",serif;font-weight:500;line-height:1.08;letter-spacing:-.035em;text-wrap:balance}
.imprint{display:inline-flex;align-items:center;font-size:26px;font-weight:bold;letter-spacing:-.05em}
.imprint svg{margin-right:7px}
.imprint b,.imprint svg,a{color:#aa301c}
a{text-underline-offset:4px}
h1{font-size:clamp(34px,5vw,60px);margin:28px 0 16px}
h2{font-size:clamp(27px,3vw,38px);margin:0 0 24px}
label{display:grid;min-width:0;gap:6px;font-size:14px;font-weight:600;grid-template-columns:minmax(0,1fr)}
input,button,.button{font:400 16px/1.4 "Segoe UI",Arial,sans-serif;color:inherit;padding:11px 12px;border:1px solid #897e83;border-radius:4px;min-height:46px;min-width:0;max-width:100%}
input{width:100%;background:#fffcf6}
button,.button{display:inline-block;background:#ab321c;color:white;border:0;text-align:center;text-decoration:none;cursor:pointer;font-weight:600;padding:13px 20px}
button:enabled:hover,.button:hover{background:#291d32}
button:disabled{opacity:.6;cursor:default}
:focus-visible{outline:3px solid #902b1a;outline-offset:3px}
.error,.errors{color:#882613;background:#ffe4d4;border-left:3px solid;padding:12px 16px;margin-bottom:20px}
@media(prefers-reduced-motion:no-preference){button,.button{transition:background .18s}.imprint svg{stroke-dasharray:44;animation:draw .55s ease-out}@keyframes draw{from{stroke-dashoffset:44}}}
body{max-width:920px;padding:clamp(16px,4vw,50px)}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:1px solid #291d3240;padding-bottom:22px}
header a{padding:10px 0}
body>p{max-width:64ch}
section{margin:30px 0;padding:clamp(18px,4vw,38px);background:#fffdf9;border-top:3px solid #ab321c}
#login{background:#ffc7a6}
form{display:flex;flex-wrap:wrap;align-items:end;gap:18px}
label{flex:1 1 210px}
pre{white-space:pre-wrap;overflow-wrap:anywhere}
[hidden]{display:none!important}
#jobs button{margin:6px 6px 6px 0}
@media(max-width:560px){form{display:grid;grid-template-columns:minmax(0,1fr)}h1{font-size:clamp(28px,8.5vw,36px)}}
</style></head><body><header><span class="imprint"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M11 3H3v18h8M13 3h8v18h-8M7 16 17 6"/></svg>BYP<b>CMS</b></span><a href="/admin/?section=updates">В панель обновлений</a></header><h1>Восстановление BYPCMS</h1><p>Этот экран работает независимо от установленной версии. Возобновите прерванный процесс либо восстановите копию до обновления.</p><p id="message" role="status"></p><button id="retry" hidden type="button">Повторить загрузку</button><section id="login" hidden><h2>Вход владельца</h2><form id="form"><label>Email<input name="email" type="email" required autocomplete="username"></label><label>Пароль<input name="password" type="password" required autocomplete="current-password"></label><button>Войти</button></form></section><section id="jobs" hidden></section><script>
let csrf=<?= json_encode(html_entity_decode($csrf,ENT_QUOTES)) ?>,busy=false;const message=document.querySelector('#message'),jobs=document.querySelector('#jobs'),login=document.querySelector('#login');
const retry=document.getElementById("retry");
retry.onclick=()=>load();
async function request(action,body){
  const response=await fetch('/updates/index.php?action='+action,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(action==='step'?180000:60000)}).catch(()=>null);
  const data=response&&await response.json().catch(()=>null);
  if(!response?.ok||!data?.ok){
    const reason=response?.status===401?(action==='recover.login'?'Проверьте почту и пароль.':'Для продолжения войдите в панель.')
      :response?.status===429?'Слишком много попыток. Попробуйте позже.'
      :response?.status===403?'Доступ ограничен. Проверьте права владельца и обновите страницу.'
      :'Сервис восстановления не ответил. Проверьте соединение и повторите загрузку.';
    throw Object.assign(new Error(reason),{status:response?.status});
  }
  if(action==='status'&&(!data.current||!Array.isArray(data.jobs)))throw new Error('Сведения об обновлениях не загрузились.');
  if(action==='recover.login'&&!data.csrf)throw new Error('Вход не подтверждён. Повторите попытку.');
  if(action==='step'&&!data.job)throw new Error('Не удалось получить состояние операции.');
  return data;
}
const stateLabels={running:'Выполняется',restoring:'Выполняется откат',recovery_required:'Нужно продолжить восстановление',completed:'Обновление установлено',rolled_back:'Предыдущая версия восстановлена',failed:'Обновление не начато'};
const phaseLabels={download:'Загрузка и проверка пакета',preflight:'Проверка совместимости и места',backup_files:'Резервная копия файлов',backup_database:'Резервная копия БД',migrations:'Миграции БД',switch:'Переключение версии',health:'Проверка новой версии',restore_prepare:'Проверка резервной копии',restore_database:'Восстановление БД',restore_files:'Восстановление файлов',restore_pointer:'Возврат предыдущей версии',done:'Завершено'};
const jobStatus=job=>(stateLabels[job.state]||job.state)+' · '+(phaseLabels[job.phase]||job.phase);
async function load(){
  if(retry.disabled&&!busy)return;
  retry.disabled=true;
  message.className='';
  message.textContent='Проверяем состояние обновлений…';
  try{
    const data=await request('status');login.hidden=true;jobs.hidden=false;jobs.replaceChildren();
    message.textContent='';retry.hidden=true;
    const current=document.createElement('p');current.textContent='Текущая версия: '+data.current.version+(data.maintenance?' · сайт в режиме обслуживания':'');jobs.append(current);
    for(const job of data.jobs){
      const active=['running','restoring','recovery_required'].includes(job.state);
      const box=document.createElement('section'),title=document.createElement('h2'),text=document.createElement('p');
      title.textContent=job.previous_version+' → '+job.version;text.textContent=(job.created_at?new Date(job.created_at*1000).toLocaleString('ru-RU')+' · ':'')+jobStatus(job)+(job.error?' · '+job.error:'');box.append(title,text);
      if(active){const resume=document.createElement('button');resume.textContent='Продолжить процесс';resume.onclick=()=>run(job.id,false);box.append(resume);}
      if(job.backup_ready&&(active||(job.state==='completed'&&data.current.release===job.id))){
        const restore=document.createElement('button');restore.textContent='Восстановить копию до обновления';
        restore.onclick=()=>{if(confirm('Вернуть БД и версию к состоянию до обновления? Изменения записей после создания копии будут потеряны.'))run(job.id,true);};box.append(restore);
      }
      jobs.append(box);
    }
    if(!data.jobs.length){const empty=document.createElement('p');empty.textContent='Операций обновления пока нет.';jobs.append(empty);}
  }catch(error){login.hidden=error.status!==401;retry.hidden=!login.hidden;jobs.hidden=true;message.textContent=error.message;message.className='error';}
  finally{retry.disabled=false;}
}
async function run(id,rollback){
  if(busy)return;busy=true;message.className='';document.querySelectorAll('button').forEach(b=>b.disabled=true);
  try{
    if(rollback)await request('rollback',{id});
    for(let i=0;i<10000;i++){const {job}=await request('step',{id});message.textContent=jobStatus(job);if(['completed','rolled_back','failed','recovery_required'].includes(job.state))break;}
    await load();
  }catch(error){message.textContent=error.message+' Уточните состояние операции перед продолжением.';retry.hidden=false;message.className='error';}
  finally{busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false);}
}
document.querySelector('#form').onsubmit=async event=>{event.preventDefault();const submit=event.target.querySelector('button');if(submit.disabled)return;submit.disabled=true;try{const form=new FormData(event.target);const result=await request('recover.login',Object.fromEntries(form));csrf=result.csrf;event.target.reset();await load();}catch(error){message.textContent=error.message;message.className='error';}finally{submit.disabled=false;}};
load();
</script></body></html>
