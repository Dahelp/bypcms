<?php
declare(strict_types=1);
require_once __DIR__.'/../_core/PublicLocale.php';
require_once __DIR__.'/../_core/bootstrap.php';
require_once __DIR__.'/../_core/CommerceOrders.php';
header('Cache-Control: private, no-store');header('X-Robots-Tag: noindex, nofollow');header('X-Frame-Options: DENY');header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'");
$commerce=new \BYPCMS\Core\CommerceOrders($db,$config,BYPCMS_ROOT);$user=$auth->user();$owner=($user['role']??'')==='owner';
$r=$db->one('SELECT * FROM byp_commerce_invoices WHERE id=?',[(int)($_GET['id']??0)]);
try{if(!$r||(!$owner&&empty($_SESSION['customer_id'])))throw new RuntimeException();$o=$commerce->row((int)$r['order_id'],$owner?null:(int)$_SESSION['customer_id']);}catch(Throwable $e){http_response_code(404);exit(public_t('Счёт не найден. Войдите в свой кабинет и откройте заказ.'));}
if(\BYPCMS\Core\CommerceOrders::online($o)){
    header('Location: '.($owner?'/owner/?section=payments&order=':'/account/order.php?id=').(int)$o['id'],true,303);
    exit;
}
$seller=json_decode(\BYPCMS\Core\LicenseCrypto::decrypt($r['seller_cipher'],$config['app']['key']),true,32,JSON_THROW_ON_ERROR);$buyer=$db->one('SELECT name,email FROM byp_customer_accounts WHERE id=?',[$o['customer_id']]);$e=fn($v)=>htmlspecialchars((string)$v,ENT_QUOTES|ENT_SUBSTITUTE,'UTF-8');$money=fn($v)=>number_format((int)$v/100,2,',',' ').' ₽';
?><!doctype html><html lang="<?= public_lang() ?>"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?= public_text('Счёт ') ?><?= $e($r['number']) ?> — BYPCMS</title><link rel="stylesheet" href="/account/account.css"><style>
body{font:16px/1.55 golos-text,"Segoe UI",sans-serif;color:#291d32;max-width:920px;margin:auto;padding:clamp(16px,4vw,48px);overflow-wrap:anywhere}
h1,h2{font-family:literata,Georgia,serif;font-weight:500;line-height:1.2;letter-spacing:-.03em}
h1{font-size:clamp(28px,5vw,54px);margin:8px 0 20px}
h2{font-size:clamp(22px,3vw,30px)}
.buttons:first-child+p{border-top:1px solid;padding-top:24px;color:#a0311e;font-weight:600}
table{width:100%;border-collapse:collapse;table-layout:fixed;margin:28px 0 16px}
td,th{text-align:left;padding:12px 4px;border-bottom:1px solid #291d3240;vertical-align:top}
th{border-top:2px solid #291d32}
td:last-child,th:last-child{width:36%;text-align:right;font-variant-numeric:tabular-nums}
dl{display:grid;grid-template-columns:180px minmax(0,1fr);gap:10px 24px}
dt{color:#655b67}
dd{margin:0}
.scope{white-space:pre-wrap}
.notice{padding:18px;background:#ffdfca;border-left:3px solid #ab321c}
.buttons{display:flex;flex-wrap:wrap;gap:12px}
@media(max-width:540px){dl{display:block}dd{margin-bottom:14px}td,th{font-size:14px}}
@media print{.buttons{display:none}body{background:white;color:black;padding:0;font:11pt/1.45 Georgia,serif}h1{font-size:24pt}h2{font-size:16pt;break-after:avoid}tr,dl,.notice{break-inside:avoid}a{color:inherit}}
</style></head><body><p class="buttons"><a href="<?= $owner?'/owner/?section=payments&amp;order=':'/account/order.php?id=' ?><?= (int)$o['id'] ?>"><?= public_text('К заказу') ?></a></p><p><?= public_text('BYPCMS · Счёт на оплату') ?></p><h1>№ <?= $e($r['number']) ?></h1><p><?= public_text('Выставлен ') ?><?= $e(substr($r['created_at'],0,10)) ?><?= public_text('. Оплатить до ') ?><?= $e($r['expires_on']) ?><?= public_text(' включительно.') ?></p><p class="notice"><?= $r['state']==='paid'?public_t('Поступление оплаты подтверждено.'):($r['state']==='canceled'?public_t('СЧЁТ ОТМЕНЁН. Не оплачивайте. ').$e($r['canceled_reason']):($r['expires_on']<gmdate('Y-m-d')?public_t('СРОК ОПЛАТЫ ИСТЁК. Запросите новый счёт.'):(!$r['accepted_at']?public_t('ПРОЕКТ ДЛЯ СОГЛАСОВАНИЯ. Сначала примите состав и условия в заказе.'):public_t('Счёт принят. При переводе укажите его номер в назначении.')))) ?></p><dl><dt><?= public_text('Продавец') ?></dt><dd><?= $e($seller['recipient']) ?><?= public_text(', ИНН ') ?><?= $e($seller['inn']) ?><?= public_text('. Самозанятый без ИП, НПД.') ?></dd><dt><?= public_text('Банк') ?></dt><dd><?= $e($seller['bank']) ?></dd><dt><?= public_text('БИК') ?></dt><dd><?= $e($seller['bik']) ?></dd><dt><?= public_text('Счёт получателя') ?></dt><dd><?= $e($seller['account']) ?></dd><dt><?= public_text('Корр. счёт') ?></dt><dd><?= $e($seller['correspondent']) ?></dd><dt><?= public_text('Покупатель') ?></dt><dd><?= $e($seller['buyer_company']??'') ?> <?= $e($seller['buyer_name']??$buyer['name']) ?> · <?= $e($seller['buyer_email']??$buyer['email']) ?></dd><dt><?= public_text('Заказ / домен') ?></dt><dd>№<?= (int)$o['id'] ?> · <?= $e($seller['order_domain']??$o['domain']) ?></dd></dl><table><thead><tr><th><?= public_text('Наименование · количество 1') ?></th><th><?= public_text('Сумма') ?></th></tr></thead><tbody><?php foreach(json_decode($r['items_json'],true)as $item):?><tr><td><?= $e(public_t($item['name'])) ?></td><td><?= $e($money($item['minor'])) ?></td></tr><?php endforeach ?></tbody></table><h2><?= public_text('Итого: ') ?><?= $e($money($r['amount_minor'])) ?></h2><p><?= public_text('Без НДС. Назначение: оплата по счёту ') ?><?= $e($r['number']) ?><?= public_text(', заказ BYPCMS №') ?><?= (int)$o['id'] ?>.</p><h2><?= public_text('Состав, результат и сроки') ?></h2><p class="scope"><?= $e($r['scope']) ?></p><p><?= public_text('Основной способ — банковский перевод. Дополнительная оплата по счёту ЮKassa доступна только по ссылке в заказе. Не оплачивайте двумя способами. Поступление денег проверяет продавец; отправка платёжного поручения не подтверждает оплату.') ?></p><p><?= public_text('Счёт не является чеком. После поступления оплаты продавец формирует чек в «Мой налог» и передаёт покупателю. Услуги исполняются по согласованным выше условиям; выдача лицензии не означает завершение работ.') ?></p><p><a href="/legal/documents/<?= $e($r['legal_version']) ?>.json"><?= public_text('Зафиксированная версия условий ') ?><?= $e($r['legal_version']) ?></a><?= public_text('. Контакты: hello@bypcms.ru, +7 929 625-25-00.') ?></p><p class="buttons"><?= public_text('Для печати или сохранения PDF используйте меню браузера → Печать.') ?></p></body></html>
