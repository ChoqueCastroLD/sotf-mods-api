---
title: Sons of the Forest modları nasıl kurulur
seoTitle: "Sons of the Forest modları nasıl kurulur (2026): adım adım"
description: SotF Mods Launcher’ı kur ve modları oyunun içinden al ya da RedLoader’ı elle ayarla. Antivirüs uyarıları ve yamalar için çözümlerle adım adım.
tldr: SotF Mods Launcher’ı indir, yükleyiciyi çalıştır ve Steam’de Oyna’ya bas. Launcher oyundan önce açılır ve bu sitedeki herhangi bir modu ya da mod paketini gereken modlarla birlikte kurar. Mod yükleyicisi RedLoader zaten içinde gelir. Her şeyi elle de kurabilirsin; rehber iki yolu ve sık karşılaşılan sorunları anlatıyor.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Oyununu kontrol et
  redloader: Launcher’ı kur
  mods: Mod ekle
  verify: Oyunda kontrol et
  antivirus: Antivirüs uyarıları
  bepinex: BepInEx mi RedLoader mı?
  update: Güncelleme ve kaldırma
  dedicated: Özel sunucular
  troubleshooting: Sorun giderme
  oneclick: Eski yükleyiciler
faq:
  - q: Oyuna Steam’de sahip olmam gerekiyor mu?
    a: Evet. Sons of the Forest modları oyunun PC sürümüyle çalışır. RedLoader, Steam kurulumundaki oyun dosyalarını değiştirir; bu yüzden oyunun Windows’ta Steam’den kurulu olması gerekir (ya da Proton ile Linux ve Steam Deck’te).
  - q: Mod kullandığım için ban yer miyim?
    a: Sons of the Forest’ta hile önleme sistemi yok ve topluluk modları açıkça kullanıyor. Çok oyunculu modda yalnızca mod kullanmayı kabul eden oyuncularla oyna ve herkeste aynı modlar ve sürümler olsun.
  - q: Modlar kayıt dosyamı bozar mı?
    a: Çoğu mod kayda dokunmaz. Eşya, yapı veya dünya değişikliği ekleyen modlar oyunun ortasında kaldırılırsa iz bırakabilir; mod sayfası güvenle kaldırılıp kaldırılamayacağını söyler. Büyük modları denemeden önce kayıt klasörünü yedekle.
  - q: Bir mod kurduktan sonra neden hiçbir şey olmuyor?
    a: Genellikle launcher ya da RedLoader kurulu değildir, mod yanlış klasöre çıkarılmıştır, gerekli bir kütüphane eksiktir veya mod BepInEx için yapılmıştır. RedLoader konsolundan başlayarak Sorun giderme bölümündeki kontrolleri izle.
  - q: Oyun dosyaları nerede?
    a: Steam’de Sons of the Forest’a sağ tıkla, Yönet’i ve ardından Yerel dosyalara göz at’ı seç. Açılan klasörde SonsOfTheForest.exe bulunur; RedLoader ve modların oraya gider.
  - q: Oyun güncellemesinden sonra modlar çalışır mı?
    a: Her zaman değil. Bir yama, güncellenene kadar RedLoader’ı veya bazı modları bozabilir. Modun güncel oyun sürümünde çalışıp çalışmadığını görmek için mod sayfasına, yorumlara ve incelemelere bak.
---

# Oyununu kontrol et

Modlar **Steam’deki Sons of the Forest’ın PC sürümüyle** çalışır (Windows ya da Proton ile Linux ve Steam Deck). Başlamadan önce oyunu Steam’de güncelle: launcher ve çoğu mod en son yamayı takip eder.

Oyun klasörünü bul: Steam’de **Sons of the Forest**’a sağ tıkla, ardından **Yönet**’i ve **Yerel dosyalara göz at**’ı seç. Açılan klasörde `SonsOfTheForest.exe` bulunur. Genellikle şudur:

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> Oyun yeni mi güncellendi? Modun yeni sürümde çalışıp çalışmadığını görmek için mod sayfasına, yorumlara ve incelemelere bak.

# Launcher’ı kur

SOTF Mods’taki her mod, Sons of the Forest için yapılmış mod yükleyicisi RedLoader’a ihtiyaç duyar. SotF Mods Launcher onu zaten içerir, yani kurman gereken tek şey launcher.

## Seçenek A: SotF Mods Launcher (önerilen)

1. Yükleyiciyi [launcher sayfasından](/launcher) indir.
2. `SotF-Mods-Launcher-Setup.exe` dosyasını çalıştır. Oyunu hangi Steam kütüphanesinde olursa olsun bulur, eksikse Visual C++’ı kurar ve launcher’ı indirir.
3. Steam’de **Oyna**’ya bas. Launcher oyundan önce açılır. İlk açılış, RedLoader oyunu hazırlarken birkaç dakika sürer; sonrasında menü yaklaşık bir saniyede gelir.

## Seçenek B: RedLoader’ı elle kurmak

1. En son `RedLoader.zip` dosyasını [RedLoader’ın resmî sürümlerinden](https://github.com/ToniMacaroni/RedLoader/releases) indir.
2. Her şeyi oyun klasörüne, `SonsOfTheForest.exe` dosyasının yanına çıkar.
3. Oyunu bir kez başlat. RedLoader bir konsol penceresi açar ve klasörlerini oluşturur: `_RedLoader`, `Mods` ve `Libs`.

> [!WARNING]
> Launcher’ı yalnızca bu siteden ya da kendi GitHub sayfasından, RedLoader’ı da resmî GitHub sayfasından indir. Başka sitelerdeki kopyalar eski ya da değiştirilmiş olabilir.

# Mod ekle

**Launcher ile:** **MODS** menüsünü aç, modu bul ve kur. İhtiyaç duyduğu modlar da onunla birlikte kurulur. Bu sitede bir modun ya da mod paketinin kurma düğmesi onu doğrudan launcher’da açar.

**Elle:**

1. Mod sayfasında **Gereksinimler**’i oku ve önce gerekli tüm kütüphaneleri kur.
2. **İndir**’e tıkla ve `.zip` dosyasını aç.
3. Zip içindeki klasörleri koruyarak oyun klasörüne çıkar. Mod dosyaları `Mods` klasörüne (bir `.dll`, çoğu zaman aynı adlı bir klasörle), kütüphaneler varsa `Libs` klasörüne gider.
4. Zip yalnızca bir `.dll` içeriyorsa, onu doğrudan `Mods` klasörüne koy.

> [!IMPORTANT]
> Özel sunucu modları oyun klasörüne değil, sunucunun kendi klasörüne kurulur. Bkz. [Özel sunucular](#dedicated).

# Oyunda kontrol et

1. Oyunu her zamanki gibi Steam’den başlat. Launcher’da modun kurulu ve profilinde açık olduğunu kontrol et. RedLoader’ı elle kurduysan konsolu oyunun yanında açılır ve yüklediği her modu listeler; hatalar kırmızı görünür.
2. Başlık ekranında RedLoader panelini açmak için **F1**’e bas ve modlarının listede olduğunu kontrol et. Ayarları olan modlar ayarlarını orada gösterir.
3. Bir oyun başlat ya da yükle ve modu dene.

Listede bir mod eksikse [Sorun giderme](#troubleshooting) bölümüne git.

# Antivirüs uyarıları (hatalı alarmlar)

Bazı antivirüs programları ve Windows SmartScreen, launcher’ı, RedLoader’ı veya bir modu işaretleyebilir. Mod yükleyicileri oyuna kod enjekte eder; sezgisel taramaların aradığı şey tam da budur, bu yüzden temiz dosyalarda bile uyarı görmek yaygındır.

Bir dosyaya güvenmeden önce:

- **Yalnızca resmî kaynaktan indir**: SOTF Mods’taki mod sayfasından ya da launcher ve RedLoader’ın resmî GitHub sürümlerinden.
- **Sağlama toplamını karşılaştır.** SOTF Mods’taki her sürüm dosyanın SHA-256 değerini gösterir. Windows’ta PowerShell’de `Get-FileHash .\dosya.zip` (ya da `certutil -hashfile dosya.zip SHA256`) çalıştır ve sonucu karşılaştır.
- **Taramaya bak.** Yayımlanan her sürüm VirusTotal ile taranır; rapor sürüm sayfasında bağlantılıdır. Dosyayı [VirusTotal](https://www.virustotal.com)’e kendin de yükleyebilirsin.

Her şey tutuyorsa dosyayı karantinadan geri alabilir ve **yalnızca oyun klasörü için** bir istisna ekleyebilirsin. Antivirüsünü asla tamamen kapatma. Bir şey yanlış görünüyorsa modu sayfasından bildir: moderatörler bildirimleri hızla inceler.

# BepInEx mi RedLoader mı?

SOTF Mods, **RedLoader** için modları listeler. BepInEx için yapılmış modlar (başka sitelerde yaygındır) farklı bir yükleyiciye ihtiyaç duyar: RedLoader klasörlerine konduklarında hiçbir şey yapmazlar ve hata da göstermezler.

- Kurmadan önce modun RedLoader için yapıldığını kontrol et.
- İki yükleyiciyi aynı anda kurma. Daha önce BepInEx kullandıysan dosyalarını oyun klasöründen sil (`BepInEx`, `doorstop_config.ini` ve `winhttp.dll`).

# Güncelleme ve kaldırma

**Bir modu güncelle:** launcher modlarının güncellemelerini gösterir ve kurar. Elle yapıyorsan yeni sürümü indir ve eski dosyaların üzerine yaz. Önce değişiklik günlüğünü oku: bazı güncellemeler yeni bir kütüphane ya da temiz bir yapılandırma ister.

**Launcher’ı ya da RedLoader’ı güncelle:** launcher kendini günceller. Elle yapıyorsan yeni sürümü eskisinin üzerine çıkar. Bir oyun yamasından sonra oyun açılmıyorsa RedLoader’ın yeni bir sürümünü bekle.

**Bir modu kaldır:** launcher’dan kaldır ya da `.dll` dosyasını ve klasörünü `Mods` içinden sil. Önce mod sayfasına bak: bazı modlar oyunun ortasında güvenle kaldırılamaz.

**RedLoader’ı tamamen kaldır:** `_RedLoader`, `Mods` ve `Libs` klasörlerini ve RedLoader zip’inin `SonsOfTheForest.exe` yanına eklediği diğer dosyaları sil, ardından Steam’de **Özellikler**’i, sonra **Yüklü dosyalar**’ı aç ve **Oyun dosyalarının bütünlüğünü doğrula**’yı seç.

# Özel sunucular

RedLoader, Sons of the Forest özel sunucusunda da çalışır.

1. RedLoader’ı sunucu klasörüne (`SonsOfTheForestDS.exe` bulunan klasör) elle kurulumdaki gibi kur.
2. Yalnızca sayfasında özel sunucu desteği belirtilen modları sunucunun `Mods` klasörüne kur.
3. Her modun çok oyunculu notunu oku: bazıları yalnızca sunucuda, bazıları her oyuncunun oyununda da gerekir. Herkes aynı sürümleri kullanmalı.

Birçok oyun sunucusu sağlayıcısı, panelinde RedLoader’ı tek tıkla kurma seçeneği sunar. Seninki sunmuyorsa dosyaları dosya yöneticisiyle ya da FTP ile yükle.

# Sorun giderme

## Hiçbir şey olmuyor: ne konsol ne mod

Launcher ya da RedLoader çalışmıyor. Dosyalarının `SonsOfTheForest.exe`’nin yanında (alt klasörde değil) olduğundan, oyunu Steam’den başlattığından ve antivirüsün onları karantinaya almadığından emin ol. Emin değilsen yükleyiciyi yeniden çalıştır.

## Oyun açılışta çöküyor ya da kapanıyor

Bu genellikle bir oyun güncellemesinden sonra olur. [RedLoader sürümleri](https://github.com/ToniMacaroni/RedLoader/releases) arasında yeni oyun sürümünü destekleyen bir sürüm ara. Sorunlu modu bulmak için tüm modları `Mods` klasöründen çıkar ve onları birkaçar birkaçar geri ekle.

## Bir mod listede görünmüyor

Muhtemelen yanlış klasördedir, gerekli bir kütüphanesi eksiktir ya da BepInEx için yapılmıştır. RedLoader konsolundaki kırmızı satırları oku: eksik dosyayı veya kütüphaneyi yazarlar.

## “Windows bilgisayarınızı korudu”

SmartScreen, seyrek gördüğü programlar için uyarır. Yükleyiciyi [launcher sayfasından](/launcher) indirdiysen **Ek bilgi**’ye, ardından **Yine de çalıştır**’a tıkla. Bkz. [Antivirüs uyarıları](#antivirus).

## Yükleyici oyunu bulamıyor

Elle kur: [launcher sayfasında](/launcher), `SonsOfTheForest.exe` dosyasının bulunduğu klasöre çıkaracağın bir zip var.

## Oyuncular katılamıyor ya da çok oyunculuda senkron bozuluyor

Bir sunucuya launcher’dan katılmak, o sunucunun çalıştırdığı mod sürümlerinin aynısını kurar. Launcher olmadan, bir mod yalnızca sunucu sahibinin ihtiyaç duyduğunu söylemiyorsa herkes aynı modları ve sürümleri kullanmalı. Mod listelerinizi karşılaştırın ve aynı sürümlere güncelleyin.

# Eski yükleyiciler ve yöneticiler

Eski **SOTF Mods One-Click** yükleyicisi (`sotfmodsoneclick-setup`) artık siteyle çalışmıyor. Kurduysan **Windows Ayarları**’nda **Uygulamalar** bölümünden kaldır.

[SotF Mods Launcher](/launcher) hem onun hem de SotF Mods Manager’ın yerini alır. Elindeki modlar launcher’ın Default profili olur. RedLoader’ın geliştiricisinin mod yöneticisi [RedManager](https://github.com/ToniMacaroni/RedManager/releases), tercih edersen hâlâ çalışıyor.
