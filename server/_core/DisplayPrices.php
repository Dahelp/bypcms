<?php
declare(strict_types=1);
namespace BYPCMS\Core;

use InvalidArgumentException;
use RuntimeException;

/** Informational prices only. Never used by quotes, invoices or the payment gateway. */
final class DisplayPrices {
    private string $path;

    // Initial reference amounts in kopecks and cents, CBR 2026-12-16: 89.6457 RUB/EUR.
    // Freeze the RUB side too, so a catalog change invalidates the old reference.
    private const INITIAL = ['currency'=>'EUR', 'items'=>[
        'content.annual'=>['RUB'=>790000,'EUR'=>8812],
        'content.lifetime'=>['RUB'=>1990000,'EUR'=>22198],
        'business.annual'=>['RUB'=>990000,'EUR'=>11043],
        'business.lifetime'=>['RUB'=>2490000,'EUR'=>27776],
        'commerce.annual'=>['RUB'=>1990000,'EUR'=>22198],
        'commerce.lifetime'=>['RUB'=>4990000,'EUR'=>55664],
        'service.ux-ui'=>['RUB'=>6500000,'EUR'=>72508],
        'service.frontend'=>['RUB'=>8500000,'EUR'=>94818],
        'service.launch'=>['RUB'=>2500000,'EUR'=>27888],
        'service.migration'=>['RUB'=>1800000,'EUR'=>20079],
        'service.support'=>['RUB'=>1200000,'EUR'=>13386],
    ]];

    public function __construct(string $root) {
        $this->path = UpdateRuntime::storage($root).'/commerce/display-prices.json';
    }

    private function catalog(): array {
        $items = [];
        foreach (CommerceOrders::EDITIONS as $slug => $edition) {
            foreach (['annual','lifetime'] as $term) $items["$slug.$term"] = $edition[$term];
        }
        foreach (CommerceOrders::SERVICES as $slug => $service) $items["service.$slug"] = $service[1];
        return $items;
    }

    public function read(): array {
        $data = UpdateRuntime::json($this->path, self::INITIAL);
        $prices = [];
        foreach ($this->catalog() as $key => $rub) {
            if (($data['items'][$key]['RUB'] ?? null) !== $rub) continue;
            $prices[$key] = $data['items'][$key];
        }
        return ['currency'=>$data['currency'] ?? 'RUB', 'items'=>$prices, 'revision'=>hash('sha256',json_encode($data,JSON_THROW_ON_ERROR))];
    }

    public function save(array $input): array {
        $currency = $input['currency'] ?? '';
        if (!in_array($currency,['RUB','EUR','USD'],true) || !is_array($input['items'] ?? null)) {
            throw new InvalidArgumentException('Проверьте валюту и список цен.');
        }
        $catalog = $this->catalog();
        $items = [];
        foreach ($input['items'] as $key => $row) {
            if (!isset($catalog[$key]) || !is_array($row) || ($row['RUB'] ?? null) !== $catalog[$key] ||
                array_diff(array_keys($row),['RUB','EUR','USD'])) {
                throw new InvalidArgumentException('Каталог изменился. Обновите страницу и проверьте цены.');
            }
            foreach (['EUR','USD'] as $code) {
                if (!array_key_exists($code,$row)) continue;
                if (!is_int($row[$code]) || $row[$code]<1 || $row[$code]>999999999) {
                    throw new InvalidArgumentException('Цена должна быть от 0,01 до 9 999 999,99.');
                }
                $items[$key]['RUB'] = $catalog[$key];
                $items[$key][$code] = $row[$code];
            }
        }
        if ($currency!=='RUB' && !array_column($items,$currency)) {
            throw new InvalidArgumentException('Добавьте хотя бы одну цену в выбранной валюте.');
        }
        $lock = @fopen($this->path.'.lock','c');
        if (!$lock || !flock($lock,LOCK_EX)) throw new RuntimeException('Не удалось заблокировать прайс. Повторите позже.');
        try {
            if (($input['revision'] ?? null) !== $this->read()['revision']) {
                throw new InvalidArgumentException('Прайс уже изменён. Обновите страницу и проверьте цены.');
            }
            UpdateRuntime::atomic($this->path,['currency'=>$currency,'items'=>$items]);
            return $this->read();
        } finally {
            fclose($lock);
        }
    }

    public function published(): array {
        $data = $this->read();
        $currency = $data['currency'];
        $prices = [];
        if ($currency !== 'RUB') foreach ($data['items'] as $key => $row) {
            if (isset($row[$currency])) $prices[$key] = [$row['RUB'],$row[$currency]];
        }
        return ['currency'=>$currency,'prices'=>$prices];
    }
}
