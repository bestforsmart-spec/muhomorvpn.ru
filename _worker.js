const ORIGIN = 'https://muhomorvpn.ru';
const PAGES = {
  "/": "ВПН с пробной неделей, без подписки — Muhomor VPN для Happ и WireGuard",
  "/downloads/wireguard/": "Скачать Happ и WireGuard для iPhone, Android, Windows и macOS — Muhomor VPN",
  "/druzya": "Подари неделю — получи месяц · Muhomor VPN",
  "/nastroika": "Настройка Muhomor VPN: iPhone, Android, компьютер, телевизор и роутер",
  "/nastroika/android": "Настройка VPN на Android через Happ — Muhomor VPN",
  "/nastroika/iphone": "Настройка VPN на iPhone и iPad через OneXray — Muhomor VPN",
  "/nastroika/kompyuter": "Настройка VPN на компьютере: Windows, Mac и Linux — Muhomor VPN",
  "/nastroika/router": "Настройка VPN на роутере: Keenetic, ASUS, MikroTik, OpenWrt — Muhomor VPN",
  "/nastroika/televizor": "Настройка VPN на телевизоре: Android TV и Apple TV — Muhomor VPN",
  "/oferta": "Публичная оферта — Muhomor VPN",
  "/privacy": "Политика конфиденциальности — Muhomor VPN",
  "/soglashenie": "Пользовательское соглашение — Muhomor VPN",
  "/soglasie": "Согласие на обработку персональных данных — Muhomor VPN",
  "/vpn": "Справочник VPN: Happ, WireGuard, инструкции и безопасность — Muhomor VPN",
  "/vpn/amneziawg-chto-eto": "AmneziaWG: что это за протокол и чем отличается от WireGuard — Muhomor VPN",
  "/vpn/besplatnyy-probnyy-vpn": "Бесплатный пробный VPN на неделю: без карты и автосписаний — Muhomor VPN",
  "/vpn/bezopasnyy-dns-doh-dot": "Безопасный DNS: DoH и DoT — что это и как включить — Muhomor VPN",
  "/vpn/chto-takoe-vpn-prostymi-slovami": "Что такое VPN простыми словами и как он работает — Muhomor VPN",
  "/vpn/chto-takoe-wireguard": "Что такое WireGuard: протокол VPN простыми словами — Muhomor VPN",
  "/vpn/cifrovaya-gigiena-chek-list": "Цифровая гигиена: чек-лист защиты личных данных — Muhomor VPN",
  "/vpn/gotovyy-konfig-wireguard-dlya-keenetic": "Готовый конфиг WireGuard для Keenetic: оплата по СБП и «Мир» — Muhomor VPN",
  "/vpn/happ-chto-eto": "Happ (Хапп): что это за приложение и как им пользоваться — Muhomor VPN",
  "/vpn/happ-ili-wireguard": "Happ или WireGuard: что выбрать для телефона, ПК и роутера — Muhomor VPN",
  "/vpn/happ-na-pk": "Happ (Хапп) на ПК: установка на Windows и macOS — Muhomor VPN",
  "/vpn/happ-na-televizore": "Happ (Хапп) на телевизоре: VPN для Android TV и Apple TV — Muhomor VPN",
  "/vpn/happ-ne-podklyuchaetsya": "Happ (Хапп) не подключается: подписка, время, сеть, DNS — Muhomor VPN",
  "/vpn/happ-podpiska": "Подписка Happ (Хапп): что это и как добавить ссылку — Muhomor VPN",
  "/vpn/kak-nastroit-amneziawg": "Как настроить AmneziaWG: приложение, конфиг, скрытный режим — Muhomor VPN",
  "/vpn/kak-poluchit-wireguard-konfig": "Как получить конфиг WireGuard: файл .conf и QR-код в боте — Muhomor VPN",
  "/vpn/kak-proverit-skorost-vpn": "Как проверить скорость VPN: правильный замер и разбор — Muhomor VPN",
  "/vpn/kak-proverit-utechku-dns-ip": "Как проверить утечку DNS и IP при VPN: WebRTC и IPv6 — Muhomor VPN",
  "/vpn/kak-vybrat-vpn": "Как выбрать VPN: чек-лист критериев и красные флаги — Muhomor VPN",
  "/vpn/kak-zashchitit-dannye-v-otkrytom-wifi": "Как защитить данные в открытом Wi-Fi: чек-лист и настройки — Muhomor VPN",
  "/vpn/kak-zashifrovat-trafik-na-smartfone": "Как зашифровать трафик на смартфоне: DNS и WireGuard — Muhomor VPN",
  "/vpn/kill-switch-i-always-on-vpn": "Kill switch и always-on VPN: как включить на всех ОС — Muhomor VPN",
  "/vpn/kupit-klyuch-vpn": "Купить ключ VPN: VLESS для Happ и конфиг WireGuard — Muhomor VPN",
  "/vpn/kupit-podpisku-vpn": "Купить подписку VPN: 30, 60 или 90 дней без автопродления — Muhomor VPN",
  "/vpn/kupit-vpn-dlya-routera": "Купить VPN для роутера: Keenetic, ASUS, MikroTik, OpenWrt — Muhomor VPN",
  "/vpn/kupit-vpn-happ": "Купить VPN для Happ (Хапп): подписка от 320 ₽ за 30 дней — Muhomor VPN",
  "/vpn/kupit-wireguard-vpn": "Купить WireGuard VPN: готовый конфиг за 320 ₽ — Muhomor VPN",
  "/vpn/nastroit-happ-na-android": "Happ (Хапп) на Android: Google Play или APK, подписка — Muhomor VPN",
  "/vpn/nastroit-happ-na-iphone": "Happ на iPhone: вместо Happ Lite и TestFlight — OneXray — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-android": "WireGuard на Android: настройка, APK и постоянный VPN — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-asus": "WireGuard на роутере ASUS: VPN Fusion и Asuswrt-Merlin — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-iphone": "Как настроить WireGuard на iPhone: конфиг, QR-код, On-Demand — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-keenetic": "Как настроить WireGuard на Keenetic: пошаговая инструкция — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-linux": "Настройка WireGuard на Linux: wg-quick, Ubuntu, Debian — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-mac": "Настройка WireGuard на Mac: macOS 12+ и старые версии — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-mikrotik": "Настройка WireGuard на MikroTik: RouterOS 7 по шагам — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-openwrt": "Настройка WireGuard на OpenWrt через LuCI: инструкция — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-smart-tv": "Как настроить WireGuard на Smart TV: Android TV, Samsung, LG — Muhomor VPN",
  "/vpn/nastroit-wireguard-na-windows": "Настройка WireGuard на Windows 10 и 11: пошаговая инструкция — Muhomor VPN",
  "/vpn/opasnost-otkrytyh-wifi-setey": "Чем опасен открытый Wi-Fi: атаки, evil twin, перехват — Muhomor VPN",
  "/vpn/partnerka-vpn": "Подари неделю: пригласите друга в Muhomor VPN и получите месяц",
  "/vpn/probnaya-podpiska-happ": "Пробный VPN для Happ (Хапп): подписка на неделю без карты — Muhomor VPN",
  "/vpn/proverit-dostup-vpn": "Как проверить доступ VPN: срок, конфиг и продление — Muhomor VPN",
  "/vpn/skachat-happ": "Как скачать Happ (Хапп): iPhone, Android, Windows, Mac и ТВ — Muhomor VPN",
  "/vpn/split-tunneling-chto-eto": "Split tunneling: что такое раздельное туннелирование VPN — Muhomor VPN",
  "/vpn/vless-chto-eto": "VLESS: что это за протокол и чем отличается от WireGuard — Muhomor VPN",
  "/vpn/vless-klyuch": "VLESS-ключ: что это, где взять и как добавить в Happ — Muhomor VPN",
  "/vpn/vpn-bez-podpiski": "VPN без подписки: разовая оплата на 30, 60 или 90 дней — Muhomor VPN",
  "/vpn/vpn-bez-privyazki-karty": "VPN без привязки карты: пробный период и оплата СБП — Muhomor VPN",
  "/vpn/vpn-dlya-android": "VPN для Android: WireGuard из Google Play или APK — Muhomor VPN",
  "/vpn/vpn-dlya-igr": "VPN для игр: пинг, защита от DDoS и настройка WireGuard — Muhomor VPN",
  "/vpn/vpn-dlya-iphone": "VPN для iPhone и iPad: WireGuard, конфиг за минуту — Muhomor VPN",
  "/vpn/vpn-dlya-iphone-s-oplatoy-rossiyskoy-kartoy": "VPN для iPhone с оплатой российской картой и пробным периодом — Muhomor VPN",
  "/vpn/vpn-dlya-mac": "VPN для Mac: WireGuard на MacBook и iMac под macOS — Muhomor VPN",
  "/vpn/vpn-dlya-messengerov": "VPN для мессенджеров: защита переписки, звонков и IP — Muhomor VPN",
  "/vpn/vpn-dlya-poezdok": "VPN для поездок: отель, аэропорт, поезд и чужой Wi-Fi — Muhomor VPN",
  "/vpn/vpn-dlya-public-wifi": "VPN для публичного Wi-Fi: в отеле, аэропорту и кафе — Muhomor VPN",
  "/vpn/vpn-dlya-routera": "VPN для роутера: как защитить весь дом одним туннелем — Muhomor VPN",
  "/vpn/vpn-dlya-telegram": "VPN для Telegram: приватность, звонки и настройка за 5 минут — Muhomor VPN",
  "/vpn/vpn-dlya-udalennoy-raboty": "VPN для удалённой работы: защита связи из дома и кафе — Muhomor VPN",
  "/vpn/vpn-dlya-vsey-semyi": "VPN для всей семьи: один доступ на 5 устройств без подписки — Muhomor VPN",
  "/vpn/vpn-dlya-windows": "VPN для Windows 10 и 11: WireGuard для ПК и ноутбука — Muhomor VPN",
  "/vpn/vpn-i-rashod-batarei": "VPN расходует батарею? Почему WireGuard экономичнее других — Muhomor VPN",
  "/vpn/vpn-i-zakon-v-rossii": "Законно ли использовать VPN в России: закон 2026 — Muhomor VPN",
  "/vpn/vpn-ili-proxy": "VPN или прокси: чем отличаются и что выбрать под задачу — Muhomor VPN",
  "/vpn/vpn-na-mesyats": "VPN на месяц: цена за 30 дней, что входит и как оформить — Muhomor VPN",
  "/vpn/vpn-na-neskolko-ustroystv": "VPN на несколько устройств: телефон, ноутбук, роутер и ТВ — Muhomor VPN",
  "/vpn/vpn-na-routere-ili-na-ustroystve": "VPN на роутере или на устройстве: что лучше выбрать — Muhomor VPN",
  "/vpn/vpn-s-oplatoy-kartoy-mir-i-sbp": "VPN с оплатой картой МИР и через СБП: как платить в рублях — Muhomor VPN",
  "/vpn/vpn-s-telegram-podderzhkoy": "VPN с поддержкой в Telegram: как устроена помощь — Muhomor VPN",
  "/vpn/wireguard-konfig-razbor": "WireGuard конфиг: разбор файла .conf строка за строкой — Muhomor VPN",
  "/vpn/wireguard-medlenno-rabotaet": "WireGuard медленно работает: причины и как ускорить — Muhomor VPN",
  "/vpn/wireguard-ne-podklyuchaetsya": "WireGuard не подключается: причины и решения по шагам — Muhomor VPN",
  "/vpn/wireguard-vpn": "WireGuard VPN: готовый сервис или свой сервер — что выбрать — Muhomor VPN",
  "/vpn/wireguard-vs-openvpn": "WireGuard или OpenVPN: что лучше — сравнение VPN-протоколов — Muhomor VPN",
  "/vpn/zashchishchennyy-korporativnyy-dostup": "Защищённый удалённый доступ к корпоративной сети на WireGuard — Muhomor VPN"
};
// 21.12.2026: пробник по e-mail с главной → vpn-api
const TRIAL_UPSTREAM = "https://api.muhomorvpn.ru/site/api/trial";

function response(status) {
  return new Response(null, {status, headers: {'Cache-Control': 'no-store'}});
}

async function readEvent(request) {
  const bytes = new Uint8Array(2048);
  if (!request.body || Number(request.headers.get('Content-Length')) > bytes.length) return null;
  let length = 0;
  for await (const chunk of request.body) {
    if (length + chunk.length > bytes.length) return null;
    bytes.set(chunk, length);
    length += chunk.length;
  }
  return new URLSearchParams(new TextDecoder().decode(bytes.subarray(0, length)));
}

function json(status, body) {
  return new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'}});
}

async function trial(request, url) {
  if (url.origin !== ORIGIN) return json(404, {error: 'Не найдено'});
  if (request.method !== 'POST') return json(405, {error: 'Метод не поддерживается'});
  if (request.headers.get('Origin') !== ORIGIN) return json(403, {error: 'Запрос не с сайта'});
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json(415, {error: 'Нужен JSON'});
  const body = await request.text();
  if (body.length > 4096) return json(413, {error: 'Слишком большой запрос'});
  try {
    const r = await fetch(TRIAL_UPSTREAM, {method: 'POST', body, redirect: 'manual', signal: AbortSignal.timeout(20000),
      headers: {'Content-Type': 'application/json', 'Origin': ORIGIN,
        'X-Forwarded-For': request.headers.get('CF-Connecting-IP') || '',
        'User-Agent': request.headers.get('User-Agent') || ''}});
    const data = await r.json();
    // Доступ уже был: ссылку получает только владелец почты письмом, а не тот, кто ввёл адрес.
    if (data.reissued) return json(r.status, {success: true, reissued: true});
    return json(r.status, data);
  } catch {
    return json(502, {error: 'Сервис доступа временно недоступен, попробуйте через минуту или получите доступ в боте'});
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/_m/trial') return trial(request, url);
    if (url.pathname !== '/_m/e') return env.ASSETS.fetch(request);
    if (url.origin !== ORIGIN) return response(404);
    if (request.method !== 'POST') return response(405);
    if (request.headers.get('Origin') !== ORIGIN) return response(403);
    if (request.headers.get('DNT') === '1' || request.headers.get('Sec-GPC') === '1') return response(204);
    if (!request.headers.get('Content-Type')?.startsWith('application/x-www-form-urlencoded')) return response(415);
    const form = await readEvent(request);
    if (!form) return response(413);
    const page = form.get('page');
    if (!Object.hasOwn(PAGES, page)) return response(400);
    const trackingUrl = new URL(page, ORIGIN);
    const source = form.get('source');
    if (source === 'chatgpt.com' || source === 'google') trackingUrl.searchParams.set('utm_source', source);
    if (form.get('qa') === '1') trackingUrl.searchParams.set('pk_qa', '1');
    const payload = new URLSearchParams({
      idsite: '1', rec: '1', apiv: '1', send_image: '0',
      url: trackingUrl.href, action_name: PAGES[page]
    });
    if (form.get('qa') === '1') payload.set('new_visit', '1');
    const ref = form.get('ref');
    if (ref && ref.length <= 253 && /^(?:[a-z0-9-]+\.)+[a-z]{2,63}$/i.test(ref)) {
      payload.set('urlref', 'https://' + ref + '/');
    }

    const ip = request.headers.get('CF-Connecting-IP');
    if (!ip || !env.MATOMO_INGEST) return response(503);
    const {endpoint, key} = JSON.parse(env.MATOMO_INGEST);
    const headers = {
      'X-Muhomor-Metrics-Key': key, 'X-Muhomor-Visitor-IP': ip,
      'User-Agent': request.headers.get('User-Agent') || '',
      'Accept-Language': request.headers.get('Accept-Language') || '',
      'Content-Type': 'application/x-www-form-urlencoded'
    };
    try {
      const upstream = await fetch(endpoint, {method: 'POST', headers, body: payload,
        redirect: 'manual', signal: AbortSignal.timeout(6000)});
      return response(upstream.ok ? 204 : 502);
    } catch {
      return response(502);
    }
  }
};
