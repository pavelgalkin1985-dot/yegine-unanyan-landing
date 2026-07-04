# Подключение домена psyxomedegine.ru

Сайт остаётся в текущем GitHub Pages репозитории:

```text
https://github.com/pavelgalkin1985-dot/yegine-unanyan-landing
```

Публичный домен после подключения:

```text
https://psyxomedegine.ru/
```

## Что уже подготовлено в репозитории

- Production build собирается с относительным `VITE_BASE_PATH=./`, чтобы ассеты корректно открывались и на GitHub Pages URL, и на клиентском домене.
- Canonical, Open Graph URL и schema.org URL переведены на `https://psyxomedegine.ru/`.
- Значение для будущего GitHub Pages custom domain: `psyxomedegine.ru`.

`CNAME` будет опубликован после смены DNS, чтобы текущий сайт не падал до готовности домена.

## Инструкция для клиента Егине

Нужно зайти туда, где куплен домен `psyxomedegine.ru`, открыть управление DNS-записями / DNS-зоной и заменить текущие записи.

Важно: переносить домен к нам не нужно. Нужно только изменить DNS-записи.

### 1. Открыть DNS-зону домена

В личном кабинете регистратора:

1. Найти домен `psyxomedegine.ru`.
2. Открыть раздел вроде:
   - DNS;
   - DNS-зона;
   - Управление DNS;
   - Редактировать записи;
   - Zone editor.

Если вместо записей показываются только NS-серверы, нужно попросить поддержку регистратора: “Помогите добавить DNS-записи для GitHub Pages”.

### 2. Удалить старые записи

Сейчас домен смотрит не на GitHub Pages:

```text
psyxomedegine.ru      A   95.163.244.138
www.psyxomedegine.ru  A   95.163.244.138
```

Эти старые записи нужно удалить или заменить.

### 3. Добавить записи для основного домена

Для `psyxomedegine.ru` добавить 4 A-записи:

```text
Тип: A
Имя/Host: @
Значение: 185.199.108.153

Тип: A
Имя/Host: @
Значение: 185.199.109.153

Тип: A
Имя/Host: @
Значение: 185.199.110.153

Тип: A
Имя/Host: @
Значение: 185.199.111.153
```

TTL можно оставить автоматический или поставить `300`.

### 4. Добавить запись для www

Для `www.psyxomedegine.ru` добавить CNAME:

```text
Тип: CNAME
Имя/Host: www
Значение: pavelgalkin1985-dot.github.io
```

Важно: у `www` не должно одновременно быть старой A-записи на `95.163.244.138`.

### 5. Сохранить и прислать подтверждение

После сохранения клиенту нужно прислать нам скриншот DNS-записей или просто написать: “DNS сохранила”.

Обычно DNS обновляется от 10 минут до нескольких часов, иногда до 24 часов.

## Что делаем мы после DNS

1. Проверяем, что `psyxomedegine.ru` указывает на GitHub Pages.
2. Добавляем/публикуем `public-yegine/CNAME` со строкой:

   ```text
   psyxomedegine.ru
   ```

3. В GitHub репозитории открываем:

   ```text
   Settings → Pages → Custom domain
   ```

4. Вводим:

   ```text
   psyxomedegine.ru
   ```

5. Нажимаем `Save`.
6. Ждём DNS check.
7. Включаем `Enforce HTTPS`, когда GitHub разрешит.
8. Проверяем:
   - `https://psyxomedegine.ru/`
   - `https://www.psyxomedegine.ru/`
   - мобильную версию;
   - Telegram / VK / MAX кнопки.

## Проверочные команды

```powershell
Resolve-DnsName psyxomedegine.ru
Resolve-DnsName www.psyxomedegine.ru
curl.exe -I https://psyxomedegine.ru/
curl.exe -I https://www.psyxomedegine.ru/
```
