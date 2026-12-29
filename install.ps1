# Інсталяція MyBrowser на Windows однією командою (PowerShell):
#   irm https://raw.githubusercontent.com/veterpustyni514-alt/mybrowser/main/install.ps1 | iex
#
# Скачує останній реліз, перевіряє SHA256, ставить в %LOCALAPPDATA%\Programs\MyBrowser
# (без прав адміністратора) і запускає MyBrowser.
#
# Бета-версія (кожен коміт у main, до виходу версії) — по заявці, з ключем копії
# MyBrowser, чу заявку схвалили:
#   $env:MYBROWSER_BETA='<ключ>'; irm https://raw.githubusercontent.com/veterpustyni514-alt/mybrowser/main/install.ps1 | iex
# Дальше нові бета-версії MyBrowser пропонує сам.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$beta = $env:MYBROWSER_BETA -and $env:MYBROWSER_BETA -notin @('0', 'no', 'false')
if ($beta -and $env:MYBROWSER_BETA -notmatch '^[0-9a-f]{32}$') {
    throw 'Бета-версія — по заявці. Подайте її в MyBrowser: Налаштування → Система → «Бета-тест». Коли її схвалять, MyBrowser включить бета сам.'
}
$headers = @{}
$base = if ($beta) {
    $headers['Authorization'] = "Bearer $($env:MYBROWSER_BETA)"
    'https://179-254-172-240.sslip.io/b'
} else {
    'https://github.com/veterpustyni514-alt/mybrowser/releases/latest/download'
}
$name = 'MyBrowser-windows-x64.exe'
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("mybrowser-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmp | Out-Null

try {
    Write-Host $(if ($beta) { 'Скачую бета-версію MyBrowser...' } else { 'Скачую MyBrowser...' })
    # Замість сторінки помилки GitHub цілком — одна зрозуміла строка.
    function Get-File($url, $out) {
        try { Invoke-WebRequest $url -OutFile $out -UseBasicParsing -Headers $headers }
        catch {
            # На 404 GitHub ( або проксі) іноді просто рве з’єднання — коду відповіді немає.
            $code = [int]$_.Exception.Response.StatusCode
            if ($beta -and $code -in 401, 403) { throw 'Сервер бети не пустив з цим ключем: заявку ще не схвалили або доступ відкликано.' }
            if ($beta) { throw "Бета-версія не скачалася: її ще немає або немає зв’язку з сервером. Спробуйте пізніше. ($($_.Exception.Message))" }
            if ($code -eq 404) { throw "Файл не знайдено на GitHub: $url" }
            throw "Не вдалося скачати $url — перевірте інтернет або проксі. ($($_.Exception.Message))"
        }
    }
    Get-File "$base/$name" "$tmp\$name"
    Get-File "$base/SHA256SUMS.txt" "$tmp\SHA256SUMS.txt"

    $line = Get-Content "$tmp\SHA256SUMS.txt" | Where-Object { $_ -match ("\s" + [regex]::Escape($name) + '$') }
    $expected = ("$line" -split '\s+')[0]
    $actual = (Get-FileHash "$tmp\$name" -Algorithm SHA256).Hash.ToLower()
    if (-not $expected -or $expected -ne $actual) {
        $hint = if ($beta) { ' Якщо збірка якраз оновлювалася, запустіть інсталяцію ще раз через пару хвилин.' } else { '' }
        throw "Контрольна сума не співпала: файл пошкоджений або підмінений.$hint"
    }

    Write-Host 'Інсталюю...'
    # Мітка «скачано з інтернету» (якщо її поставив проксі або антивір) інакше
    # переїхала б на встановлену копію, і Windows питала б «Не вдається
    # перевірити видавця» при кожному запуску.
    Unblock-File "$tmp\$name" -ErrorAction SilentlyContinue
    Start-Process -FilePath "$tmp\$name" -ArgumentList '--install' -Wait
    $exe = Join-Path $env:LOCALAPPDATA 'Programs\MyBrowser\mybrowser.exe'
    if (-not (Test-Path $exe) -or (Get-FileHash $exe -Algorithm SHA256).Hash.ToLower() -ne $actual) {
        throw 'Не вдалося замінити mybrowser.exe. Закрийте MyBrowser і запустіть інсталяцію ще раз.'
    }
    if ($beta) {
        # Ключ бети — в профіль MyBrowser (src/update/beta.rs): інакше бета-збірка без ключа
        # повернулася б на звичайну версію.
        $profileDir = Join-Path $env:LOCALAPPDATA 'MyBrowser\data'
        New-Item -ItemType Directory -Force -Path $profileDir | Out-Null
        $json = '{"token":"' + $env:MYBROWSER_BETA + '","status":"approved"}'
        [IO.File]::WriteAllText((Join-Path $profileDir 'beta.json'), $json)
    }
    Unblock-File $exe -ErrorAction SilentlyContinue
    Write-Host "Готово: $exe"
    Write-Host 'Що MyBrowser надсилає сам і як це вимкнути: https://github.com/veterpustyni514-alt/mybrowser/blob/main/PRIVACY.md'
    Start-Process $exe
}
finally {
    Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
}
