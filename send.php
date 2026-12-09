<?php
declare(strict_types=1);

// PHP 8.1+ with cURL, served over HTTPS. Configure these environment variables:
// KATRIN_TELEGRAM_BOT_TOKEN  — token from BotFather
// KATRIN_TELEGRAM_CHAT_IDS   — comma-separated recipient IDs (optional override)
// KATRIN_ADMIN_TOKEN        — independent, random secret of at least 32 characters
// KATRIN_ORDERS_DIR         — existing private writable directory outside the web root
// Set TELEGRAM_CONFIG.useServerEndpoint to true after configuring the endpoint.
// Apply rate limiting to POST /send.php at the hosting layer.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function cleanText(mixed $value, int $max, bool $optional = false): string
{
    if (!is_string($value) || strlen($value) > $max * 4) {
        throw new InvalidArgumentException('Некорректное текстовое поле.');
    }
    $clean = trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '');
    if (preg_match_all('/./us', $clean) > $max || (!$optional && $clean === '')) {
        throw new InvalidArgumentException('Проверьте длину обязательных полей.');
    }
    return $clean;
}

function whole(mixed $value, int $min, int $max): int
{
    if (!is_int($value) || $value < $min || $value > $max) {
        throw new InvalidArgumentException('Некорректная цена или количество.');
    }
    return $value;
}

function validateOrder(mixed $input): array
{
    if (!is_array($input) || ($input['dataConsent'] ?? null) !== true
        || ($input['offerAcceptance'] ?? null) !== true) {
        throw new InvalidArgumentException('Не подтверждены условия оформления заказа.');
    }
    $id = cleanText($input['id'] ?? null, 64);
    $name = cleanText($input['name'] ?? null, 80);
    $contact = cleanText($input['contact'] ?? null, 60);
    $method = cleanText($input['method'] ?? null, 20);
    $desiredDate = cleanText($input['desiredDate'] ?? null, 10);
    $comment = cleanText($input['comment'] ?? '', 300, true);
    if (!preg_match('/\Aorder-[a-z0-9-]+\z/', $id)
        || !in_array($method, ['Доставка', 'Самовывоз'], true)) {
        throw new InvalidArgumentException('Некорректный номер заказа или способ получения.');
    }
    $digits = preg_replace('/\D/', '', $contact);
    $phone = preg_match('/\A\+?[\d ().-]+\z/', $contact) && strlen($digits) >= 7 && strlen($digits) <= 15;
    if (!$phone && !preg_match('/\A@[a-zA-Z0-9_]{4,32}\z/', $contact)) {
        throw new InvalidArgumentException('Некорректный контакт.');
    }
    $moscow = new DateTimeZone('Europe/Moscow');
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $desiredDate, $moscow);
    if (!$date || $date->format('Y-m-d') !== $desiredDate || $date < new DateTimeImmutable('today', $moscow)) {
        throw new InvalidArgumentException('Некорректная дата получения.');
    }
    $rows = $input['items'] ?? null;
    if (!is_array($rows) || !array_is_list($rows) || count($rows) < 1 || count($rows) > 100) {
        throw new InvalidArgumentException('Проверьте состав заказа.');
    }
    $items = [];
    $subtotal = 0;
    foreach ($rows as $item) {
        if (!is_array($item)) {
            throw new InvalidArgumentException('Некорректная позиция заказа.');
        }
        $title = cleanText($item['title'] ?? null, 180);
        $quantity = whole($item['quantity'] ?? null, 1, 10000);
        $price = whole($item['price'] ?? null, 0, 10000000);
        $items[] = compact('title', 'quantity', 'price');
        $subtotal += $price * $quantity;
    }
    $packaging = $input['packaging'] ?? null;
    if ($packaging !== null) {
        if (!is_array($packaging) || !in_array($packaging['label'] ?? null, ['Лента', 'Упаковка'], true)) {
            throw new InvalidArgumentException('Некорректное оформление.');
        }
        $packaging = ['label' => $packaging['label'], 'cost' => whole($packaging['cost'] ?? null, 0, 10000000)];
    }
    $isPreorder = $input['isPreorder'] ?? null;
    if (!is_bool($isPreorder)) {
        throw new InvalidArgumentException('Некорректная отметка предзаказа.');
    }
    $discount = $isPreorder ? intdiv($subtotal * 5 + 50, 100) : 0;
    $total = $subtotal - $discount + ($packaging['cost'] ?? 0);
    if (($input['discount'] ?? null) !== $discount || ($input['total'] ?? null) !== $total) {
        throw new InvalidArgumentException('Суммы заказа не совпадают.');
    }
    $submittedAt = gmdate(DATE_ATOM);
    return compact('id', 'name', 'contact', 'method', 'desiredDate', 'comment', 'items',
        'packaging', 'isPreorder', 'discount', 'total', 'submittedAt')
        + ['status' => 'Новый', 'dataConsent' => true, 'offerAcceptance' => true];
}

function ordersPath(): string
{
    $configured = getenv('KATRIN_ORDERS_DIR') ?: '';
    $documentRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
    $directory = $configured !== '' ? realpath($configured) : false;
    $root = $documentRoot !== '' ? realpath($documentRoot) : false;
    if ($directory === false || $root === false || !is_dir($directory) || !is_writable($directory)) {
        throw new RuntimeException('Private order directory is missing.');
    }
    $rootPrefix = rtrim(str_replace('\\', '/', $root), '/') . '/';
    $directoryPrefix = rtrim(str_replace('\\', '/', $directory), '/') . '/';
    if (str_starts_with(strtolower($directoryPrefix), strtolower($rootPrefix))) {
        throw new RuntimeException('Order directory must be outside the document root.');
    }
    return $directory . DIRECTORY_SEPARATOR . 'orders.json';
}

function withOrders(string $path, callable $action): mixed
{
    $lock = fopen($path . '.lock', 'c');
    if ($lock === false) {
        throw new RuntimeException('Cannot open order lock.');
    }
    try {
        if (!flock($lock, LOCK_EX)) {
            throw new RuntimeException('Cannot lock order storage.');
        }
        $orders = is_file($path) ? json_decode((string) file_get_contents($path), true, 512, JSON_THROW_ON_ERROR) : [];
        if (!is_array($orders) || !array_is_list($orders)) {
            throw new RuntimeException('Invalid order storage.');
        }
        return $action($orders);
    } finally {
        fclose($lock);
    }
}

function writeOrders(string $path, array $orders): void
{
    $temp = tempnam(dirname($path), 'orders-');
    if ($temp === false) {
        throw new RuntimeException('Cannot write order storage.');
    }
    try {
        $json = json_encode($orders, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        if (file_put_contents($temp, $json, LOCK_EX) !== strlen($json) || !rename($temp, $path)) {
            throw new RuntimeException('Cannot save orders.');
        }
    } finally {
        if (is_file($temp)) unlink($temp);
    }
}

function escapeHtml(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function rubles(int $value): string
{
    return number_format($value, 0, '', ' ') . ' ₽';
}

function messageParts(array $order): array
{
    $id = escapeHtml($order['id']);
    $contact = escapeHtml($order['contact']);
    if (str_starts_with($order['contact'], '@')) {
        $username = escapeHtml(substr($order['contact'], 1));
        $contact = "<a href=\"https://t.me/$username\">$contact</a>";
    }
    $createdAt = (new DateTimeImmutable($order['submittedAt']))
        ->setTimezone(new DateTimeZone('Europe/Moscow'))->format('d.m.Y H:i');
    $lines = [
        "🌸 <b>Новый заказ №$id — katrin.arh</b>",
        "🕒 Оформлен: $createdAt (МСК)",
        '👤 Клиент: ' . escapeHtml($order['name']),
        "📞 Контакт: $contact",
        '🚚 Способ получения: ' . escapeHtml($order['method']),
        '📅 Желаемая дата: ' . escapeHtml(implode('.', array_reverse(explode('-', $order['desiredDate'])))),
        '', '<b>Состав заказа:</b>',
    ];
    foreach ($order['items'] as $item) {
        $lines[] = '• ' . escapeHtml($item['title']) . ' × ' . $item['quantity'] . ' — ' . rubles($item['price'] * $item['quantity']);
    }
    if ($order['packaging'] !== null) {
        $lines[] = '🎀 Оформление прайс-листа: ' . escapeHtml($order['packaging']['label']) . ' — ' . rubles($order['packaging']['cost']);
    }
    if ($order['isPreorder']) $lines[] = '🏷 Скидка за предзаказ (5%): −' . rubles($order['discount']);
    $lines[] = '💰 <b>Итого: ' . rubles($order['total']) . '</b>';
    if ($order['comment'] !== '') $lines[] = '💬 Комментарий: ' . escapeHtml($order['comment']);
    $parts = [];
    $part = '';
    foreach ($lines as $line) {
        if (strlen($part) + strlen($line) + 1 > 3900) {
            $parts[] = $part;
            $part = "<b>Заказ №$id — продолжение</b>";
        }
        $part .= ($part === '' ? '' : "\n") . $line;
    }
    $parts[] = $part;
    return $parts;
}

function notifyRecipients(array $order, string $token, array $chatIds): array
{
    if (!extension_loaded('curl') || !preg_match('/\A\d+:[a-zA-Z0-9_-]+\z/', $token)) {
        return ['notified' => 0, 'failed' => count($chatIds)];
    }
    $remaining = $chatIds;
    $deadline = microtime(true) + 8;
    foreach (messageParts($order) as $text) {
        if (!$remaining || microtime(true) >= $deadline) {
            $remaining = [];
            break;
        }
        $multi = curl_multi_init();
        $handles = [];
        foreach ($remaining as $chatId) {
            $handle = curl_init("https://api.telegram.org/bot$token/sendMessage");
            curl_setopt_array($handle, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_POST => true,
                CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
                CURLOPT_POSTFIELDS => json_encode([
                    'chat_id' => $chatId, 'text' => $text, 'parse_mode' => 'HTML',
                    'link_preview_options' => ['is_disabled' => true],
                ], JSON_THROW_ON_ERROR),
                CURLOPT_CONNECTTIMEOUT_MS => 2000,
                CURLOPT_TIMEOUT_MS => max(1, (int) (($deadline - microtime(true)) * 1000)),
            ]);
            curl_multi_add_handle($multi, $handle);
            $handles[] = [$chatId, $handle];
        }
        do {
            $result = curl_multi_exec($multi, $running);
            if ($running && $result === CURLM_OK && curl_multi_select($multi, 0.25) === -1) usleep(10000);
        } while ($running && $result === CURLM_OK && microtime(true) < $deadline);
        $remaining = [];
        foreach ($handles as [$chatId, $handle]) {
            $response = json_decode((string) curl_multi_getcontent($handle), true);
            if (curl_getinfo($handle, CURLINFO_RESPONSE_CODE) === 200 && ($response['ok'] ?? false) === true) {
                $remaining[] = $chatId;
            }
            curl_multi_remove_handle($multi, $handle);
        }
        curl_multi_close($multi);
    }
    return ['notified' => count($remaining), 'failed' => count($chatIds) - count($remaining)];
}

try {
    $method = $_SERVER['REQUEST_METHOD'] ?? '';
    if ($method === 'GET' && ($_GET['action'] ?? '') === 'orders') {
        $secret = getenv('KATRIN_ADMIN_TOKEN') ?: '';
        $provided = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        if (strlen($secret) < 32 || !hash_equals('Bearer ' . $secret, $provided)) {
            respond(401, ['ok' => false, 'error' => 'Требуется авторизация.']);
        }
        respond(200, withOrders(ordersPath(), static fn(array $orders): array => $orders));
    }
    if ($method !== 'POST') {
        header('Allow: GET, POST');
        respond(405, ['ok' => false, 'error' => 'Метод не поддерживается.']);
    }
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
        respond(415, ['ok' => false, 'error' => 'Ожидается JSON.']);
    }
    $body = file_get_contents('php://input', false, null, 0, 65537);
    if ($body === false || strlen($body) > 65536) {
        respond(413, ['ok' => false, 'error' => 'Слишком большой запрос.']);
    }
    $order = validateOrder(json_decode($body, true, 32, JSON_THROW_ON_ERROR));
    $path = ordersPath();
    $chatIds = array_values(array_unique(array_filter(
        array_map('trim', explode(',', getenv('KATRIN_TELEGRAM_CHAT_IDS') ?: '926266532,896762624')),
        static fn(string $id): bool => preg_match('/\A-?\d{1,20}\z/', $id) === 1
    )));
    $existing = withOrders($path, static function (array $orders) use ($path, $order): ?array {
        foreach ($orders as $saved) {
            if ($saved['id'] === $order['id']) return $saved;
        }
        $orders[] = $order;
        writeOrders($path, $orders);
        return null;
    });
    if ($existing !== null) {
        respond(200, ['ok' => true] + ($existing['notifications'] ?? ['notified' => 0, 'failed' => count($chatIds)]));
    }
    $receipt = notifyRecipients($order, getenv('KATRIN_TELEGRAM_BOT_TOKEN') ?: '', $chatIds);
    withOrders($path, static function (array $orders) use ($path, $order, $receipt): void {
        foreach ($orders as &$saved) {
            if ($saved['id'] === $order['id']) {
                $saved['notifications'] = $receipt;
                break;
            }
        }
        unset($saved);
        writeOrders($path, $orders);
    });
    if ($receipt['failed'] > 0) error_log('katrin.arh Telegram recipients failed: ' . $receipt['failed']);
    respond(201, ['ok' => true] + $receipt);
} catch (InvalidArgumentException $exception) {
    respond(422, ['ok' => false, 'error' => $exception->getMessage()]);
} catch (JsonException $exception) {
    respond(400, ['ok' => false, 'error' => 'Некорректный JSON или недоступен журнал заказов.']);
} catch (Throwable $exception) {
    error_log('katrin.arh order endpoint error: ' . get_class($exception));
    respond(500, ['ok' => false, 'error' => 'Не удалось обработать заказ.']);
}
