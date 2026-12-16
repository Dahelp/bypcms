<?php
declare(strict_types=1);
use BYPCMS\Core\{CommerceOrders,CommerceLegal,CommerceRefunds,Database};
$root=realpath($argv[1]??'');
if(!$root||!is_file($root.'/_storage/config.php'))throw new RuntimeException('Supply isolated fixture');
$config=require $root.'/_storage/config.php';
if(($config['database']['host']??'')!=='127.0.0.1'||($config['database']['port']??0)!==3319||($config['app']['url']??'')!=='http://127.0.0.1:8019'||empty($config['app']['debug']))throw new RuntimeException('Local test fixture required');
$config['commerce']=['test_api_base'=>'http://127.0.0.1:8049/v3'];
define('BYPCMS_ROOT',$root);define('BYPCMS_STORAGE',$root.'/_storage');
require_once __DIR__.'/../server/_core/Database.php';
require_once __DIR__.'/../server/_core/CommerceOrders.php';
$db=new Database($config);
$orders=new CommerceOrders($db,$config,$root);
$checks=0;
function check(bool $ok,string $why):void{global $checks;if(!$ok)throw new RuntimeException($why);$checks++;}
function rejects(callable $fn,string $why):void{try{$fn();}catch(RuntimeException|InvalidArgumentException $e){check(true,$why);return;}throw new RuntimeException($why);}
function control(array $data=[]):array{
    $ctx=stream_context_create(['http'=>['method'=>$data?'POST':'GET','header'=>'Content-Type: application/json','content'=>json_encode($data),'timeout'=>5]]);
    return json_decode(file_get_contents('http://127.0.0.1:8049/control',false,$ctx),true,32,JSON_THROW_ON_ERROR);
}
function draft(array $extra=[]):array{
    return $extra+['billing'=>'api','accept_terms'=>true,'accept_privacy'=>true,'legal_version'=>CommerceLegal::VERSION,'edition'=>'business','term'=>'annual','domain'=>'order.example.test','operation_id'=>bin2hex(random_bytes(16))];
}
function settle(array $order):array{
    global $orders;
    $pid=$order['attempt']['provider_id'];
    control(['id'=>$pid,'patch'=>['status'=>'succeeded','paid'=>true]]);
    $event=['type'=>'notification','event'=>'payment.succeeded','object'=>['id'=>$pid]];
    $orders->webhook($event);$orders->webhook($event);
    return $orders->view((int)$order['id']);
}
$buyer=$db->insert('INSERT INTO byp_customer_accounts(email,name,password_hash,created_at) VALUES(?,?,?,NOW())',[bin2hex(random_bytes(5)).'@example.test','Checkout QA',password_hash(bin2hex(random_bytes(16)),PASSWORD_DEFAULT)]);
$owner=(int)$db->one('SELECT u.id FROM byp_users u JOIN byp_roles r ON r.id=u.role_id WHERE r.slug="owner" LIMIT 1')['id'];
$inv=$orders->invoices;
$fixture=json_decode(file_get_contents(dirname($root).'/invoice-result.json'),true,32,JSON_THROW_ON_ERROR);
$inv->bank->save($fixture['bank_settings']);
if(!$inv->bank->get()['enabled'])throw new RuntimeException('Run invoices.integration.php first to configure the synthetic bank');
control(['test'=>true,'next'=>'normal','refundNext'=>'succeeded']);
$orders->settings->save(['payments_enabled'=>true,'checkout_enabled'=>false,'mode'=>'test','shop_id'=>'12345','shop_secret'=>'qa-payment-secret','receipt_mode'=>'npd_manual','npd_manual_confirmed'=>true,'smtp_enabled'=>false],$db);
$orders->settings->workerReport([]);
rejects(fn()=>$orders->create($buyer,draft(),true),'opt in required');
$orders->settings->save(['checkout_enabled'=>true],$db);
rejects(fn()=>$orders->create($buyer,draft()),'test checkout owner only');
$bank=$orders->create($buyer,draft(['billing'=>'invoice']));
check(!empty($bank['invoice']['accepted_at']),'manual route remains available');
rejects(fn()=>$orders->pay($bank['id'],$buyer,true),'cannot charge a bank order');
$input=draft(['amount_minor'=>1]);$o=$orders->create($buyer,$input,true);$id=(int)$o['id'];
check(!$o['invoice']&&$o['items']['billing']==='api'&&(int)$o['amount_minor']===990000,'fixed price without competing invoice');
check($orders->create($buyer,$input,true)['id']===$o['id'],'idempotent create');
rejects(fn()=>$orders->create($buyer,array_replace($input,['billing'=>'invoice']),true),'cannot switch method on retry');
$orders->settings->save(['checkout_enabled'=>false],$db);
check(!$orders->checkoutAvailable(true)&&$orders->view($id)['checkout_enabled'],'switch applies only to new orders');
$orders->settings->save(['checkout_enabled'=>true],$db);
rejects(fn()=>$orders->pay($id,$buyer,false),'unauthorized test');
rejects(fn()=>$orders->pay($id,$buyer+1,true),'wrong customer');
$before=control()['posts'];
$p=$orders->pay($id,$buyer,true);
check($orders->pay($id,$buyer,true)['attempt']['id']===$p['attempt']['id']&&control()['posts']===$before+1,'one charge in two tabs');
check(settle($p)['payment_state']==='paid','authenticated webhook');
$orders->fulfill($id);$orders->fulfill($id);
check($orders->view($id)['fulfillment_state']==='ready'&&(int)$db->one('SELECT COUNT(*) n FROM byp_license_order_links WHERE order_id=?',[$id])['n']===1,'exactly one license');
$refunds=new CommerceRefunds($db,$config,$orders);
$refund=$refunds->approve($id,$owner,['operation_id'=>bin2hex(random_bytes(16)),'amount'=>'9900.00','reason'=>'Возврат тестового заказа','license_action'=>'revoke','confirmed'=>true]);
check($refund['state']==='succeeded'&&!$orders->view($id)['purchase_url'],'refund disables access');
foreach([true,false]as $only){
    $q=$orders->create($buyer,draft(['services_only'=>$only,'services'=>['launch']]),true);
    $id=(int)$q['id'];
    rejects(fn()=>$orders->pay($id,$buyer,true),'unpriced inquiry');
    $terms=['scope'=>'Согласованный запуск проекта за пять дней с проверкой результата.','service_prices'=>['launch'=>'31000.00'],'operation_id'=>bin2hex(random_bytes(16))];
    rejects(fn()=>$inv->issue($id,$owner,$terms+['yookassa_url'=>'https://yookassa.ru/other']),'competing manual link');
    $bill=$inv->issue($id,$owner,$terms);
    rejects(fn()=>$orders->pay($id,$buyer,true),'unaccepted invoice');
    $inv->accept($id,$buyer,draft(['invoice_id'=>$bill['id']]));
    rejects(fn()=>$inv->confirm($id,$owner,['invoice_id'=>$bill['id'],'amount'=>$only?'31000.00':'40900.00','operation_id'=>bin2hex(random_bytes(16)),'confirmed'=>true,'reference'=>'qa-bank','paid_on'=>gmdate('Y-m-d')]),'manual confirmation blocked');
    $p=$orders->pay($id,$buyer,true);
    rejects(fn()=>$inv->cancel($id,$bill['id'],'Проверка конкуренции'),'no change during payment');
    if($only){
        control(['id'=>$p['attempt']['provider_id'],'patch'=>['status'=>'canceled','paid'=>false]]);
        check($orders->sync($id,$buyer)['payment_state']==='canceled','cancellation confirmed');
        $inv->cancel($id,$bill['id'],'Поменялись сроки работ');
        rejects(fn()=>$orders->pay($id,$buyer,true),'withdrawn invoice');
        $terms['operation_id']=bin2hex(random_bytes(16));
        $bill=$inv->issue($id,$owner,$terms);
        rejects(fn()=>$orders->pay($id,$buyer,true),'replacement needs fresh approval');
        $inv->accept($id,$buyer,draft(['invoice_id'=>$bill['id']]));
        $p=$orders->pay($id,$buyer,true);
    }
    $result=settle($p);
    check($result['invoice']['state']==='paid'&&(int)$result['amount_minor']===($only?3100000:4090000),'settled exact agreed amount');
    $orders->fulfill($id);
    check($orders->view($id)['fulfillment_state']===($only?'not_needed':'ready'),'license only for mixed purchase');
}
echo "$checks online checkout checks passed\n";
