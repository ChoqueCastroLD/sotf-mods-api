---
title: "Sons of the Forest modu yapmak: eksiksiz rehber"
description: "RedLoader ve SonsSdk ile Sons of the Forest modu yap: kurulum, ilk mod’un, Harmony, Il2Cpp, çok oyunculu, test, paketleme ve SOTF Mods’ta yayımlama."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Bu rehber seni hiçbir şey kurulu değilken başlatıp oyuncuların SOTF Mods’tan indirdiği, özenli ve çok oyunculuya hazır bir mod’a götürür, ardından onu nasıl çalışır durumda tutacağını gösterir. İlk seferde sırayla oku; sonra ihtiyacın olan bölüme atla.

Temel düzeyde C# okuyabilmen yeterli. Unity’nin iç yapısını, tersine mühendisliği ya da ağ programlamayı bilmen gerekmiyor: rehber her birini ilk ihtiyaç duyduğunda anlatıyor.

Buradaki her şey **RedLoader 0.8.6** ve oyunun güncel Steam build’i üzerinde kontrol edildi. Her bölümün daha ayrıntılı ve teknik sürümü [sotf-mods-skill deposunda](https://github.com/ChoqueCastroLD/sotf-mods-skill) duruyor; bağlantısı her bölümün sonunda var.

Önce yolun tamamını görmek istersen kısa hâli şöyle:

1. Oyunu, [RedLoader](#setup)’ı ve .NET SDK’yı kur.
2. Şablondan bir proje oluştur ve [ilk mod’unu derle](#first-mod). Yaklaşık on dakika sürer.
3. İhtiyacın olan oyun sınıflarını dnSpyEx ve UnityExplorer ile bul ve [Harmony ile hook’la](#harmony).
4. [Çok oyunculuda çalışmasını sağla](#multiplayer) ve gerçek bir oturumda [test et](#testing).
5. [Zip’i paketle](#packaging) ve [SOTF Mods’ta yayımla](#publishing).

# Sons of the Forest modlama nasıl işler

Sons of the Forest, **IL2CPP** ile yapılmış bir Unity oyunudur: geliştiricilerin C# kodu C++’a çevrilip yerel makine koduna derlenmiştir (`GameAssembly.dll`). Bunun sürekli hissedeceğin iki sonucu var:

- **Okunacak bir oyun C# kodu yok.** Sınıfların, alanların ve metotların adlarını görebilirsin ama metotların ne yaptığını göremezsin.
- C# kodun yerel kodla doğrudan konuşamaz. **Interop wrapper**’lar üzerinden geçer: oyunun sınıflarıyla aynı adı taşıyan, üretilmiş C# sınıflarıdır ve metotları her çağrıyı yerel oyuna iletir.

Modlamayı dört parça mümkün kılar:

| Parça | Ne olduğu |
| --- | --- |
| **RedLoader** | Mod yükleyicisi, MelonLoader’ın bir fork’u. Oyun başlarken içine enjekte edilir, oyunun kodu için interop wrapper’ları üretir ve mod’unu yükler. |
| **SonsSdk** | RedLoader’ın bu oyun için SDK’sı. Sana bir mod temel sınıfı (`SonsMod`), yaşam döngüsü olayları ve eşyalar, kayıtlar, ayarlar, arayüz, sesler, blueprint’ler ve ağ için yardımcılar verir. |
| **HarmonyX** | Oyun metotlarına hook atan bir kütüphane; böylece kodun onlardan önce ya da sonra çalışır veya onların yerine geçer. RedLoader ile birlikte gelir. |
| **Photon Bolt** | Oyunun çok oyunculu kütüphanesi. Çok oyunculu modlar onu SonsSdk’nın paket yardımcıları üzerinden kullanır. |

```text
your mod (a C# .dll in Mods/)
   |  calls classes such as LocalPlayer, ItemDatabaseManager
   v
interop wrappers (_RedLoader/Game/*.dll, generated on your PC)
   |  forward every call
   v
the native game (GameAssembly.dll)

SonsSdk:   ready-made helpers on top of the wrappers
HarmonyX:  hooks that run your code when the game calls one of its methods
```

Platform sabit: oyunun son içerik yaması 15 Ocak 2025’te çıktı ve RedLoader 0.8.6 (Şubat 2025) son sürüm. Bugün öğrendiğin ve yaptığın şeyler, bunlardan biri güncellenmedikçe çalışmaya devam eder (bkz. [Yayından sonra](#maintenance)).

# Bilgisayarını hazırla

### Oyun

Sons of the Forest’ı Steam’den kur. Varsayılan klasör şudur:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Bu rehber ona `<GameDir>` diyor. Oyunu başka bir yere kurduysan `<GameDir>` gördüğün her yerde kendi yolunu kullan.

### RedLoader

1. [RedLoader sürümlerinden](https://github.com/ToniMacaroni/RedLoader/releases) `Redloader.zip` dosyasını indir.
2. `<GameDir>` içine çıkar. Artık oyunun exe’sinin yanında bir `_Redloader` klasörü, `version.dll` ve `doorstop_config.ini` var.
3. Oyunu başlat. İlk açılış interop wrapper’ları (235 dll) üretir ve birkaç dakika sürer. Çok daha uzun sürüyorsa (9 dakika civarı) Windows Defender üretilen her dll’i tarıyordur: `<GameDir>` için bir Defender istisnası ekle.
4. Başlık ekranında artık bir **MODS** düğmesi görmelisin. Bu, RedLoader’ın çalıştığı anlamına gelir.

[RedLoader belgelerinden](https://tonimacaroni.github.io/RedLoader/) bağlantısı verilen RedManager yükleyicisi aynı işi yapar ve ek bileşenleri de kurabilir. Oyuncular aynı adımları [kurulum rehberimizde](/install) izler.

Oyun çalışırken bir log penceresi görmek için `<GameDir>/UserData/_Redloader.cfg` içinde `show_console = true` ayarla.

### Geliştirme araçları

| Araç | Neden gerekli |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 veya daha yenisi | Mod’unu derler. Modlar `net6` hedefler ve daha yeni SDK’lar (10’a kadar) onları sorunsuz derler. |
| Bir C# editörü | Visual Studio, Rider ya da C# eklentisiyle VS Code. `.csproj` açabilen herhangi bir şey. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Oyunun sınıflarına, alanlarına ve metot imzalarına bir pencerede göz atarsın. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | SonsSdk ve RedLoader’ı decompile eder. Normal C# oldukları için her yardımcının tam olarak ne yaptığını okuyabilirsin. |
| UnityExplorer_Sons 4.9.4 (isteğe bağlı) | Oyun içi bir inceleyici: canlı nesnelere göz at, alanları oku ve düzenle, C# çalıştır. F7 ile açılıp kapanır. Yalnızca geliştirme için; mod’unu asla ona bağımlı yapma. |
| Git ve bir GitHub hesabı (isteğe bağlı) | Sürüm kontrolü ve herkese açık bir kaynak deposu. |
| Python 3 (isteğe bağlı) | Yalnızca script’lerle yayımlamak istersen (bkz. [Yayımlama](#publishing)). |

### Neyin nerede olduğu

```text
<GameDir>/
  _Redloader/
    net6/          RedLoader.dll, SonsSdk.dll, 0Harmony.dll, Il2CppInterop dlls
    Game/          the generated interop dlls: Sons.dll, Endnight.dll, bolt.dll, UnityEngine.*.dll ...
    Latest.log     the log of the current session (overwritten at every start)
    ErrorLog.log   fatal loader errors
  Mods/            installed mods: MyMod.dll + MyMod/manifest.json
  Libs/            shared libraries
  UserData/        _Redloader.cfg and each mod's settings file
```

Kayıtlar, Unity’nin kendi log’u (`Player.log`) ve oyun ayarları `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest` içindedir. Tek oyunculu kayıt yuvaları `Saves\<steamid>\SinglePlayer\` içindeki numaralı klasörlerdir.

Daha fazlası: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# İlk mod’un

### Projeyi oluştur

İki yol var. Birini seç.

**A. Resmî şablon**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` oyun klasörün, `-c false` şablonun yorum satırlarını dışarıda bırakır. Sonra:

- henüz ayarlara ya da arayüze ihtiyacın yoksa `Config.cs`, `MyModUi.cs` dosyalarını ve `run` klasörünü sil;
- `manifest.json` içinden `$schema` satırını kaldır (o URL 404 döndürüyor);
- `MyMod.csproj.user` dosyasını git’e ekleme, çünkü yerel oyun yolunu saklıyor.

**B. sotf-mods-skill şablonları**

[`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) içindeki dosyaları yeni bir klasöre kopyala ve `MyMod` adını her yerde değiştir: dosya adları, namespace, manifest’teki `id` ve `Net.cs` içindeki ağ id’si. `gitignore.template` dosyasının adını `.gitignore` yap. Bu proje hiç uyarı vermeden derlenir ve bu rehberde ileride kullanılan kayıt, update döngüsü ve çok oyunculu kalıplarını zaten içerir.

### Kodu yaz

Mod sınıfını şununla değiştir:

```csharp
using RedLoader;
using SonsSdk;
using SonsSdk.Attributes;
using TheForest.Utils;

namespace MyMod;

public class MyMod : SonsMod
{
    public MyMod() => HarmonyPatchAll = true;

    protected override void OnSdkInitialized() => RLog.Msg("[MyMod] SDK ready");

    protected override void OnGameStart() => RLog.Msg("[MyMod] world loaded");

    [DebugCommand("givesticks")]
    static void GiveSticks(string args) => LocalPlayer.Inventory.AddItem(392, 5, true, false, null);
}
```

Her satırın yaptığı:

- `SonsMod`, RedLoader’ın aradığı temel sınıftır.
- `HarmonyPatchAll = true`, projendeki her Harmony patch’ini otomatik uygular (bkz. [Harmony](#harmony)).
- `OnSdkInitialized` başlık ekranı hazır olduğunda bir kez çalışır. `OnGameStart` her dünya yüklenmesi bittiğinde çalışır.
- `RLog.Msg`, `_Redloader/Latest.log` dosyasına yazar. Her satırı mod’unun adıyla başlat ki bulabilesin.
- `[DebugCommand]` bir konsol komutu ekler. Metot **`static` olmak zorunda**. 392 bir dalın eşya id’sidir.

### Derle ve çalıştır

```text
dotnet build
```

Build, `MyMod.dll` dosyasını `<GameDir>/Mods/` içine, `manifest.json` dosyasını da `<GameDir>/Mods/MyMod/` içine kopyalar. Sonra:

1. Oyunu başlat. Mod’un başlık ekranındaki **MODS** menüsünde listelenir.
2. `<GameDir>/_Redloader/Latest.log` dosyasını aç ve `[MyMod] SDK ready` satırını ara.
3. Bir dünya yükle. Log’da `[MyMod] world loaded` görünür.
4. Konsolu açmak için **F1**’e bas, `givesticks` yaz ve Enter’a bas. Envanterinde beş dal belirir.

**Modlar hot reload desteklemez.** Her değişiklikten sonra: oyunu kapat, derle, yeniden başlat.

Bir dünyaya daha hızlı girmek için Steam’de oyunun başlatma seçeneklerine `--savegame <slot>` ekle (oyuna sağ tıkla, sonra Özellikler, sonra Başlatma Seçenekleri). `<slot>`, tek oyunculu bir kaydın klasör adıdır. Test için ayrı bir kayıt oluştur; önem verdiğin bir kayıtta asla test yapma.

İşe yarayan build varyantları:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Daha fazlası: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Bir mod’un yapısı

### Dosyalar

| Dosya | Görevi |
| --- | --- |
| `MyMod.csproj` | Proje. RedLoader, SonsSdk, Harmony ve oyunun interop dll’lerine `<GameDir>` üzerinden `Private=false` ile referans verir, böylece hiçbiri build’ine kopyalanmaz. |
| `Directory.Build.targets` | Her build’den sonra mod’u oyuna kopyalar. Release’te oyuncuların kurduğu zip’i de oluşturur. |
| `manifest.json` | RedLoader’a mod’unun ne olduğunu söyler. |
| `MyMod.cs` | Mod sınıfı. |
| diğer `.cs` dosyaları | Mod büyüdükçe dosya başına bir özellik. |

`_Redloader/Game` içindeki interop dll’lerini asla commit’leme ve dağıtma. Her oyuncunun bilgisayarında üretilirler.

### Manifest

```json
{
  "id": "MyMod",
  "name": "My Mod",
  "author": "YourName",
  "version": "1.0.0",
  "description": "One or two sentences that say what the player gets.",
  "loaderVersion": "0.8.6",
  "type": "Mod",
  "platform": "Universal",
  "url": "https://sotf-mods.com/"
}
```

- RedLoader `Mods/<dll name>/manifest.json` dosyasını okur, bu yüzden klasör adı dll adıyla aynı olmalı.
- `id` benzersizdir, boşluk içermez ve yayından sonra asla değişmez. SOTF Mods mod’unu tanımak için onu kullanır: yeni bir sürüm aynı `id`’yi korumalı ve yeni bir mod zaten alınmış bir `id`’yi tekrar kullanamaz.
- `version` SemVer’e uyar (`1.2.3`).
- `loaderVersion` kontrol edilir: kurulu olandan daha yeni bir yükleyici isteyen mod reddedilir. `0.8.6` kullan.
- `platform`: `Client` (varsayılan) özel sunucuda yüklenmez, `Server` bir oyuncunun oyununda yüklenmez, `Universal` ikisinde de yüklenir.
- `dependencies`, mod’unun onlarsız çalışamadığı modların id’lerini listeler. Yoksa hiç yazma.

### Yaşam döngüsü

| Adım | Ne zaman çalışır | Ne için kullanılır |
| --- | --- | --- |
| constructor | mod yüklendiğinde | `HarmonyPatchAll = true` gibi bayraklar, başka hiçbir şey |
| `OnInitializeMod()` | erken, henüz hiçbir oyun nesnesi yokken | ayar girdilerini oluşturmak |
| `OnSdkInitialized()` | başlık ekranında **bir kez** | eşyaları, sesleri, kayıtları, ağ paketlerini, ayar arayüzünü kaydetmek |
| `OnGameStart()` | bir dünya **her** yüklendiğinde | oyuncuya ihtiyaç duyan, dünyaya özel hazırlık |
| `OnSonsSceneInitialized(scene)` | her oyun sahnesinde (`Title`, `Loading`, `Game`) | oyuncu başlık ekranına döndüğünde durumunu sıfırlamak |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | bir kayıt yüklenmeden hemen önce | kaydın bulması gereken her şeyi kaydetmek (eşyaların) |

İlk hataların çoğuna yol açan üç zamanlama gerçeği:

- **`LocalPlayer.IsInWorld` false olur**: envanter, blueprint kitabı ya da bir menü açıkken, ara sahnelerde (giriş yaklaşık 45 sn sürer) ve ölümden sonra. Çalışmaya devam etmesi gereken mantık (zamanlayıcılar, makineler) buna bağlı olamaz.
- **`OnSdkInitialized` özel sunucuda asla çalışmaz**, çünkü sunucunun başlık ekranı yoktur. Kayıt işlemlerini ikinci seferde hiçbir şey yapmayan bir `Setup()` metoduna koy ve onu `OnSdkInitialized`, `OnBeforeLoadSave` ve `OnGameStart` içinden çağır.
- **Static alanlar** başlık ekranına dönüşte ve başka bir dünya yüklendiğinde **korunur**. Onları `OnSonsSceneInitialized(ESonsScene.Title)` içinde sıfırla, yoksa bir dünyanın verisi diğerine sızar.

[`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) içindeki iskelet üçünü de gösterir: idempotent bir `Setup()`, başlık ekranında sıfırlama, bir kayıt ve saniyede dört kez çalışan, oyunu çökertemeyen bir update döngüsü.

Daha fazlası: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Oyunun kodunda yolunu bulmak

Zamanının çoğu burada geçer: hangi sınıfın ne yaptığını bulmak. Interop dll’leri **yalnızca adları ve imzaları** içerir. Metot gövdeleri yerel kodu çağıran taslaklardır; bu yüzden bir decompiler sana neyin var olduğunu gösterir, nasıl çalıştığını değil.

Altın kural: bir dump’ta ya da çalışan oyunda **görmediğin bir API’yi asla çağırma**. Doğru gibi görünen adlar çoğu zaman yanlıştır. Örneğin oyuncu `Sons` namespace’inde bir şey değil, `TheForest.Utils.LocalPlayer`’dır.

### İmzaları oku

- `<GameDir>/_Redloader/Game` içindeki dll’leri **dnSpyEx** ile aç. Oynanış kodunun çoğu `Sons.dll` içindedir; `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` ve `bolt` içine de bak.
- Ya da komut satırından hızlı aramalar için [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) içindeki TypeDump aracını kullan: bir türün üyeleri, adında bir kelime geçen türler, belirli bir ada sahip metotlar.
- Oyun sınıflarının private alanları aynı adla public property olarak görünür (`_recipeDatabase`), böylece onları okuyup yazabilirsin.
- Her interop metodunun bir `[CallerCount(n)]` niteliği vardır. **`CallerCount(0)` bir uyarıdır**: yerel kod o metodu hiç doğrudan çağırmıyor olabilir (çağıranların içine inline edilmiştir), bu yüzden ona atılan hook hiç çalışmayabilir.

### Çalışan oyunu izle

- **UnityExplorer** (F7) canlı sahneyi, oyunun sahneler arasında tuttuğu nesneler dahil gösterir. Bir nesnenin nasıl kurulduğunu (collider, model ya da ağ bileşeni hangi alt nesnede) görmek ve oynarken alan değerlerini okumak için kullan.
- Konsolun SDK komutları da yardımcı olur: `dump items`, her eşyayı `<GameDir>` içinde bir metin dosyasına yazar.
- Bir şeyin *ne zaman* çalıştığını ya da bir eylem sırasında bir değerin *ne* olduğunu öğrenmek için bir **probe** yaz: çağrıyı ve argümanlarını log’a yazan küçük bir Harmony patch’i. Eylemi oyunda yap ve log’u oku.

### SDK’yı oku

SonsSdk ve RedLoader normal managed C#’tır. Bir yardımcının tam olarak ne yaptığını ve bir olayın ne zaman tetiklendiğini görmek için onları decompile et (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`).

### Not al

Projende, doğruladığın her gerçeği yazdığın bir not dosyası tut: tür, alan, ne yaptığı ve nasıl kontrol ettiğin. Bir saatlik aramayı asla tekrarlamamanın en ucuz yolu budur.

Daha fazlası: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Harmony ile oyunu değiştirmek

Harmony, oyun kendi metotlarından birini çağırdığında senin kodunun çalışmasını sağlar:

- **postfix** metottan sonra çalışır ve sonucu okuyabilir ya da değiştirebilir;
- **prefix** ondan önce çalışır ve `false` döndürerek orijinali atlayabilir.

Constructor’ında `HarmonyPatchAll = true` varsa, `[HarmonyPatch]` ile işaretlenmiş her sınıf mod yüklendiğinde uygulanır.

```csharp
using HarmonyLib;
using RedLoader;
using Sons.Gameplay.Gardening;

[HarmonyPatch(typeof(GardenPlot), nameof(GardenPlot.Awake))]
static class OnPlanterAwake
{
    static void Postfix(GardenPlot __instance) =>
        RLog.Msg($"[MyMod] planter at {__instance.transform.position}");
}
```

`__instance`, metodu çalışan nesnedir. Argümanlara adlarıyla, dönüş değerine `ref T __result` olarak erişirsin.

Kurallar:

- **Önce filtrele.** Bir hook o türün her nesnesi için çalışır; vanilla nesneler ve diğer modların nesneleri dahil. İlk satırda bunun *senin* eşyan ya da nesnen olduğunu kontrol et ve geri kalan her şeyi değiştirmeden bırak.
- **Sık çağrılan metotlardaki hook’ları minik tut.** Her çağrı yerel koddan seninkine geçer. Bellek ayırma yok, arama yok.
- **Bir patch hiç tetiklenmiyorsa** metot çağıranların içine inline edilmiş olabilir (`CallerCount(0)`). Log ile doğrula, sonra çağıranı patch’le.
- Üretilmiş adlara sahip metotlar (açık interface implementasyonları) string adlarıyla patch’lenir, örneğin `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Prefix ve postfix kullan. Transpiler’lar yerel kodu değil wrapper’ın kodunu düzenler, bu yüzden beklediğin şeyi yapmazlar.

Daha fazlası: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: sana saatler kazandıran kurallar

"Derleniyor ama çöküyor" neredeyse her zaman bu kurallardan birinin çiğnendiği anlamına gelir.

1. **Wrapper nesnenin kendisi değildir.** `GetComponent`, `transform.parent` ve liste indeksleyicileri her seferinde *yeni* bir wrapper döndürür. Aynı nesne için `a == b` false olabilir; `HashSet`, `Dictionary` anahtarları, `Contains` ve `Distinct` wrapper’ları karşılaştırır. Karşılaştırmayı ve anahtarlamayı `GetInstanceID()` ya da `.Pointer` ile yap.
2. **Null kontrolleri Unity’nin `==` operatörünü kullanır.** Yok edilmiş bir Unity nesnesi C# null’u değildir: `go is null` ya da `go?.x` değil, `if (go == null)` yaz.
3. **Cast için `TryCast<T>()` kullan.** C#’taki `is` ve `as` yalnızca wrapper’ın bildirilen türünü görür. Aslında bir `ItemRenderable` olan bir `Component` için `c.TryCast<ItemRenderable>()` gerekir (değilse null döner).
4. **Oyun koleksiyonları Il2Cpp koleksiyonlarıdır** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` çalışır; LINQ için önce onları normal bir `List<T>`’ye kopyala.
5. **Delegate’leri açıkça cast et**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Oyun olayları `add_X` ve `remove_X` metotları olarak sunulur.
6. **Il2Cpp struct’larını `new X()` ile oluştur**, asla `default` ile değil: `default` hiçbir şeyi sarmaz ve oyun onu okuduğunda hata fırlatır.
7. **Coroutine**’ler `.RunCoro()` ile (`RedLoader`’dan) başlatılan sıradan `IEnumerator` metotlarıdır. `yield return null` bir kare bekler. Bir şeyi oluşturduktan sonra "bir kare beklemenin" yolu budur.
8. **Kopyaları inaktifken düzenle.** Aktif bir prefab’ın `Object.Instantiate` ile kopyalanması, orijinalin değerleriyle `Awake`’ini hemen çalıştırır. İnaktif bir parent altında instantiate et, alanları değiştir, sonra aktif et.
9. **Kendi MonoBehaviour sınıflarından kaçın.** Enjekte edilen sınıflar oyunun garbage collector’ı için görünmezdir: yalnızca onların referans verdiği nesneler serbest bırakılır ve oyun dakikalar sonra yerel olarak çöker. Update döngüsüyle çalışan sade C# sınıfları kullan, oyun nesnelerini static listelerde tut ve nesnelerin ne zaman ortaya çıktığını öğrenmek için hook kullan.
10. **Bazı Unity metotları** derlense bile oyundan **çıkarılmıştır** (stripped). Birini çağırmak `NotSupportedException: Method unstripping failed` fırlatır. Bir kez dene ve bir yedek planın olsun.
11. **Her interop çağrısı yaklaşık 1 µs tutar.** Döngülerde okuduğun şeyi önbelleğe al.

Daha fazlası: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Yapı taşları

Çoğu mod’un ihtiyaç duyduğu şeylerin kısa hâlleri. Her biri [cookbook](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md) içindeki doğrulanmış tarife bağlanır, [örnek modlar](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) da her birini yayımlanmış bir mod’un içinde gösterir.

### Oyuncu ve envanter

`TheForest.Utils.LocalPlayer` yerel oyuncudur: `Transform`, `MainCamTr` (kamera), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Envanter doluyken `DropFakeItem(id, n)` fazlasını yerden alınabilir bir eşya olarak bırakır. Eşya verisi `ItemDatabaseManager.ItemById(id)` üzerinden gelir. Yaygın id’ler: dal 392, taş 393, ip 403, tel 418, koli bandı 419, balık 436, pişirme kabı 517. SDK’daki `ItemTools.Identifiers`, her vanilla eşya için adlandırılmış bir sabit içerir.

### Kendi eşyan

En iyi görünen eşyalar, yeni bir id, ad ve açıklamayla **bir vanilla eşyanın klonlarıdır**:

```csharp
var item = Object.Instantiate(ItemDatabaseManager.ItemById(477));
item._id = MyId;
item._name = "MyClub";
item._uiData._itemId = MyId;
item._uiData._title = "My Club";
item._uiData._translationKey = null;
item._uiData._description = "A club with a story.";
ItemTools.RegisterItem(item);
```

- Onu `ItemTools.IsItemRegistered(MyId)` korumasıyla `OnSdkInitialized` **ve** `OnBeforeLoadSave` içinde kaydet. Yalnızca `OnGameStart` içinde kaydedersen, soğuk başlangıçtan bir kayıt yüklendiğinde eşya envanterden kaybolur.
- Vanilla id’lerden (hepsi 1000’in altında) ve diğer modların id’lerinden uzak id’ler seç. Yayından sonra onları asla değiştirme.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` hızlı yoldur: bir tüyü klonlar ve kendi ikonunu alır.
- Bir eşyanın *görünmesi* için modeller de gerekir: envanter matında, elde (yerel ve uzak oyuncular) ve dünyada yerden alınabilir eşya olarak. Her biri cookbook’un [eşyalar bölümünde](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) bir tariftir.

### Bir üretim tarifi

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Onu bir kez oluştur ve tarif veritabanında sonucun için zaten bir tarif varsa atla: tarifler başlık ekranına dönüşte korunur. Sonucun üretim matında da bir modele ihtiyacı var ([üretim](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### İnşa edilebilir yapılar (blueprint’ler)

SonsSdk’nın `CustomBlueprintManager`’ı bir modeli, oyuncunun blueprint kitabından yerleştirdiği ve vanilla yapılar gibi parça parça inşa ettiği bir blueprint’e dönüştürür. Modelin `StructureCraftingNodeIngredient` taşıyan her parçası, oyuncunun eklediği bir malzemedir.

İki şey zorunludur:

- **SDK çökme sabitlemesi**: SonsSdk 0.8.6’da dahili bir listenin serbest bırakıldığı ve bir yapı yerleştirildiğinde oyunun çöktüğü bir hata var. Çözüm, o listeyi static bir alanda tutan tek bir satır;
- bir kayıttan **yapılar yüklenmeden önce**, çok oyunculuda ise sunucu onları göndermeden önce kayıt.

İkisi de [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures) bölümünde. Bring the Printer ve Garden Beds (kompost kutuları) eksiksiz örneklerdir.

### Sesler

Oyun FMOD kullanır ve yaklaşık 5700 ses olayı vardır. Kendi sesini eklemeden önce onları yeniden kullan:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Döngüsel sesler, perde, olay adlarını bulmak ve kendi ses dosyaların (`SoundTools`) [ses](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound) bölümünde.

### Parçacıklar ve efektler

`ImpactEffectManager.SpawnSurfaceImpactObject`, oyunun kendi toprak, su, kıvılcım ve ahşap çarpma efektlerini oluşturur. Bir vanilla materyalle kodda bir `ParticleSystem` da kurabilirsin ([parçacıklar](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Girdi

Oyunun kendi eylemlerini oku ki oyuncunun tuş atamalarına uyulsun:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` sol fare tuşu, `SecondaryAction` sağ fare tuşu, `Take` E’ye basmak, `Open` E’yi basılı tutmak, `Reload` R’dir ([girdi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Etkileşim ipuçları

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)`, oyunun kendi tuş ikonunu bir nesnenin üzerinde gösterir; oyuncuların vanilla eşyalarda ve kapılarda gördüğünün aynısı. Son argüman olarak `true` ver, yoksa hiçbir şey görünmez. Id’ler ve özel ikonlar: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Ayarlar

```csharp
public static class Config
{
    public static ConfigCategory Category;
    public static ConfigEntry<float> Range;

    public static void Init()
    {
        Category = ConfigSystem.CreateFileCategory("MyMod", "My Mod", "MyMod.cfg");
        Range = Category.CreateEntry("range", 10f, "Range", "Meters.");
        Range.SetRange(1f, 50f);
    }
}
```

`OnInitializeMod` içinde `Config.Init()`, ardından `OnSdkInitialized` içinde `SettingsRegistry.CreateSettings(this, null, typeof(Config));` çağır. Oyuncular **MODS** altında `UserData/MyMod.cfg` dosyasına kaydedilen bir ayarlar sayfası alır. Yayından sonra bir config anahtarının adını asla değiştirme.

### Verini kaydetmek

Mod sınıfında `ICustomSaveable<T>` arayüzünü uygula ve onu `SonsSaveTools.Register(this)` ile bir kez kaydet:

```csharp
public class Data { public int Version = 1; public List<float> Values = new(); }

public string Name => "MyMod";
public bool IncludeInPlayerSave => false;
public Data Save() => _state;
public void Load(Data data)
{
    if (BoltNetwork.isClient) return;
    _state = data ?? new Data();
}
```

- Veri, kaydın içinde JSON olarak saklanır. Sade türler kullan (sayılar, string’ler, listeler, küçük sınıflar), asla Unity nesneleri değil.
- Eski kayıtları ileride taşıyabilmek için bir `Version` alanı tut.
- `IncludeInPlayerSave => false` dünya verisidir ve host tarafından kaydedilir. `true` oyuncuya özel veridir, örneğin oyuncunun üzerinde taşıdıkları.
- İki kez kaydetmek hata fırlatır, bu yüzden bunu idempotent `Setup()` metodunda yap.
- `isClient` kontrolü çok oyunculuda önemlidir (bkz. [Çok oyunculu](#multiplayer)).

### Diller

Oyun 16 dilde gelir. Eşyalarına desteklediğin her dilde gerçek adlar ver, yedek olarak İngilizce kalsın:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

Geçerli dil `LocalizationSettings.SelectedLocale?.Identifier.Code` ile alınır. Blueprint kitabı sayfa başlıkları ve yapı adları da **Items** tablosundan çözülür. Çoğul girdisi yoksa oyun sadece bir "s" ekler ([yerelleştirme](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Özel arayüz

SonsSdk, paneller ve ayarlar için bir arayüz araç takımı olan **SUI**’yi içerir; Unity UI’ı (canvas, TextMeshPro) kendin de kurabilirsin. İlk panelinden önce cookbook’un [UI bölümünü](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) oku: `RegisterNewPanel(id, true)` içinde panel kapandıktan sonra her tuşu kilitli bırakan bir girdi kilidi hatası var ve çözümü orada anlatılıyor. Quick Inventory, 2D arayüzün eksiksiz bir örneğidir.

# Çok oyunculu

Oyuncular co-op bekler. Yalnızca tek oyunculuda çalışan, istemcilere eksik bir sürüm veren ya da oyuncuların bağlantısını koparan bir mod sonunda kötü incelemeler alır.

### Roller

| Sen | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Tek oyunculu | false | false | false |
| Host | true | true | false |
| Özel sunucu | true | true | false (ve yerel oyuncu yok) |
| İstemci | true | false | true |

"Kontrol bende mi?" sorusunun karşılığı `!BoltNetwork.isClient`’tır: tek oyunculuda, host’ta ve özel sunucuda true. `isServer` değil bunu kullan, yoksa özellik tek oyunculuda çalışmaz.

### İşe yarayan tasarım: host-authoritative

1. **Durumun sahibi host’tur**: konumlar, içerikler, zamanlayıcılar, kaydedilen veri.
2. **İstemciler host’a istek gönderir.** Host istekleri kontrol eder, uygular ve sonucu yayınlar.
3. **Her oyuncu görselleri** aldığı durumdan **yerel olarak çalıştırır**: modeller, parçacıklar, sesler.
4. **Değişiklikleri değil, durumun tamamını gönder.** "Bu kutuda 7 var" kaybolan ya da tekrarlanan bir mesajdan sağ çıkar; "+1" çıkmaz.
5. **Sonradan katılanlar sorar.** İstemci `OnGameStart` içinde "hello" gönderir ve host tam durumla yanıt verir. Host ayrıca bir şey her değiştiğinde yayın yapar. Asla bir zamanlayıcıyla yayın yapma: hâlâ yüklenen bir istemci o mesajları kaçırır ve Bolt hata fırlatır.
6. **Her oyuncunun mod’a ihtiyacı var.** Bunu README’de ve ilanda belirt.

### Özel mesajlar

`Packets.NetEvent`’ten bir alt sınıf türet ve onu `Packets.Register(Net.Event)` ile bir kez kaydet:

```csharp
public class Net : Packets.NetEvent
{
    public static readonly Net Event = new();
    public override string Id => "MyMod_Net";

    public void Request(int value)
    {
        if (!BoltNetwork.isClient) { Apply(value); return; }
        var p = NewPacket(5, GlobalTargets.OnlyServer);
        p.Packet.WriteByte(1);
        p.Packet.WriteInt(value);
        Send(p);
    }

    public override void Read(UdpPacket packet, BoltConnection from)
    {
        var kind = packet.ReadByte();
        if (kind == 1 && BoltNetwork.isServer) Apply(packet.ReadInt());
    }

    static void Apply(int value) { }
}
```

- `NewPacket(size, target)`: `size` yazdığın bayt sayısıdır. Onları aynı sırayla geri oku.
- Hedefler: `OnlyServer` (host’a), `Others`, `Everyone` ya da tek bir bağlantı.
- **Host kendi yayınlarını almaz**: değişikliği yerelde kendin uygula. Tek oyunculuda `Send` hiçbir şey yapmaz; `Request`’in bu durumu doğrudan ele almasının nedeni bu.
- `from`, host’ta gönderenin bağlantısıdır; gönderen host’un kendisiyse `null` olur.

Hello, durum ve istek içeren tam sürüm [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs) dosyasında.

Birçok parçadan oluşan efektler (püskürtmeler, fırlatmalar, enkaz) için girdileri ve rastgele bir seed’i içeren **tek** küçük bir mesaj gönder. Her oyuncu o seed’den aynı görselleri simüle eder ve oynanış sonucunu yalnızca sahibi uygular.

### Ağ nesneleri

Oyunun kendi sistemleriyle yerleştirilen vanilla yapılar, blueprint’ler ve yerden alınabilir eşyalar kendiliğinden senkronize olur. Yepyeni bir ağ nesnesi için `BoltEntity` içeren bir prefab, benzersiz bir prefab id’si ve **her oyuncuda** `EntityManager.RegisterPrefab` gerekir.

Katılan bir istemci nesneleri **hâlâ yüklenirken** alır. Prefab id’in o zamana kadar kayıtlı değilse istemcinin bağlantısı katıldıktan hemen sonra kopar. Çözüm, `Bolt.PrefabDatabase.Find` üzerindeki bir Harmony prefix’inden kayıt yapmaktır; böylece kayıt, Bolt ilk kez sorduğu anda gerçekleşir ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Sahnede Bolt entity’si olan bir nesneyi asla deaktif etme (`SetActive(false)`). Kalıcı olarak kopar ve oturumun senkronunu bozar. Onun yerine renderer’larını ve collider’larını gizle.

### Çok oyunculuda kayıtlar

İstemci kendi kaydını tutar ve katılırken kayıtlı **her** saveable’ı yükler, dünya verisi dahil. `Load`’un `BoltNetwork.isClient` olduğunda erken dönmesinin nedeni bu: yoksa istemci host’un nesnelerinin eski kopyalarını geri yükler.

### Diğer oyuncuların elleri

Diğer oyuncular elinde tuttuğun özel eşyayı ancak avatarının onlardaki kopyası o prop’u tanıyorsa görür. Onu `CoopPlayerRemoteSetup.AddHeldItem` üzerinde bir prefix içinde ekle ([held item](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Özel sunucular

- Manifest’te `"platform": "Universal"` ayarla.
- `OnSdkInitialized`’ın orada çalışmadığını unutma ([Bir mod’un yapısı](#anatomy) bölümündeki idempotent `Setup()` bunu karşılar).
- `LocalPlayer`’a dokunmadan önce `!LoaderEnvironment.IsDedicatedServer` kontrol et, çünkü sunucuda oyuncu yoktur.
- RedLoader 0.8 Linux Docker sunucularında çalışmaz.

Daha fazlası: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Performans

Oyun zaten birçok bilgisayarı sınırına kadar zorluyor. Kare başına 1 ms maliyeti olan ya da saniyede bir 100 ms donan bir mod fark edilir ve kaldırılır. Oyuncular periyodik taramaları "saat gibi takılma" diye tarif ediyor.

| İşlem | Normal bir dünyadaki maliyeti |
| --- | --- |
| Yüklü nesneler | yaklaşık 2,3 milyon |
| `Object.FindObjectsOfType<T>()` | çağrı başına yaklaşık 135 ms |
| `Resources.FindObjectsOfTypeAll<T>()` | çağrı başına yaklaşık 145 ms |
| tek bir interop çağrısı | yaklaşık 1 µs |

Kurallar:

1. **Sahneyi asla her karede ya da bir zamanlayıcıyla arama.** Bunun yerine nesneleri hook’lar üzerinden öğren: `Awake` ya da `Start` üzerindeki bir postfix onları listene ekler. Zaten var olanlar için yükleme sırasında tek bir arama yap.
2. **Kare başına işi ucuz bir kontrolle sınırla.** Oyuncuya olan karesel mesafeyi saniyede birkaç kez kontrol et; raycast’leri ve ağır işi yalnızca oyuncu yakındayken ya da aletini tutarken yap.
3. **Oyun verisinden türettiğin şeyleri önbelleğe al** (eşya verisi, ikonlar, materyaller, adlar).
4. **Sık çalışan yollarda hiç bellek ayırma**: kare başına LINQ, closure ya da string biçimlendirme yok.
5. **Değişmeyen arayüzü yeniden çizme**, ağ mesajlarını da bir zamanlayıcıyla değil değişiklik olduğunda gönder.
6. **Ağır hazırlığı yükleme sırasında yap**, asla oyunun ilk saniyelerinde ya da constructor’da değil.

Ölçmek için şüpheli kodu bir `Stopwatch` ile birçok çalıştırma boyunca ölç ve aynı noktada, aynı yöne bakarken mod açık ve kapalıyken kare süresini karşılaştır. Her saniye bir takılma, tarama yapan bir zamanlayıcı demektir; sabit bir maliyet kare başına iş demektir; bir menü açılınca takılma ise arayüz kurulumu demektir.

Daha fazlası: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Test

Derlenmesi hiçbir şey kanıtlamaz. SotF modlarındaki hataların çoğu yalnızca çalışan oyunda ortaya çıkar: yanlış cast’ler, birkaç kare geç yüklenen modeller, hiç tetiklenmeyen hook’lar, çok oyunculu zamanlamaları.

### Önce güvenlik

- **Kayıtların kopyaları** üzerinde, ayrı bir yuvada test et. Oynadığın bir kayıtta asla.
- Bir test oyun dilini, bir ayarı ya da bir dosyayı değiştirirse onu geri al. Dil ayarı, bilgisayardaki oyunun tüm kopyalarınca paylaşılır.
- İşin bittiğinde test dll’lerini ve geliştirme modlarını `Mods/` içinden kaldır.

### Döngü

1. `dotnet build`; mod’u oyuna kopyalar.
2. Oyunu `--savegame <test slot>` ile başlat. Dünyaya yaklaşık 80 sn’de ulaşır.
3. Özelliği dene.
4. `Latest.log` dosyasını oku: kendi satırların ve olası exception’lar.
5. Görselse ona bak ya da ekran görüntüsü al. "Log çalıştığını söylüyor" ile "doğru görünüyor" farklı kontrollerdir.
6. Oyunu kapat, kodu değiştir, tekrarla.

`<GameDir>/boot.txt`, her dünya yüklenişinde konsol komutlarını satır başına bir tane olacak şekilde çalıştırır (örneğin `godmode on`). Konsolda `godmode` ve `settimeofday` gibi vanilla komutlar bir sahneyi hazırlamana yardımcı olur.

### Otomatik kontroller

Tekrar tekrar test ettiğin mantık için mod’unun dll’ine referans veren, dünyayı bir coroutine içinde bekleyen, sonucu kontrol eden, log’a `[test] PASS` ya da `[test] FAIL` yazan ve oyundan çıkan küçük bir **test mod’u** yaz. Onu sürümünün dışında tut.

Oyunu yeniden başlatmadan hızlı deneyler için sotf-mods-skill bir **live bridge** içerir ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): yeni bir deney dll’ini çalışan oyuna yaklaşık 5 saniyede yükleyen bir geliştirme mod’u. Yalnızca deneyleri çalıştırır; mod’unun kendisi yine yeniden başlatma ister.

### Neyi test etmeli

- Yeni bir dünya ve mevcut bir kayıt.
- Kaydet, masaüstüne çık ve yükle; sonra kaydet, ana menüye dön ve yükle. İkisi farklı davranır.
- Dolu bir envanter, ölüm, gece, özelliğin orada kullanılabiliyorsa bir mağara.
- Başka bir dil (sonra geri al).
- Oynarken değiştirilen ayarlar.
- Log’da hiç exception olmadan 10 ile 15 dakikalık bir oturum. Bazı çökmeler ancak geç ortaya çıkar.

### Çok oyunculu testleri

Bir host’a ve bir istemciye ihtiyacın var: bir arkadaş, ikinci bir bilgisayar ya da ikinci bir Steam hesabı. Her sürümde kontrol et:

- istemci host’un gördüğü her şeyi görüyor, tersi de geçerli;
- istemci özelliği sadece izlemiyor, **kullanabiliyor**;
- senin nesnelerini zaten içeren bir kayda katılan istemcinin bağlantısı kopmuyor;
- host olarak kaydedip yeniden yükledikten sonra hiçbir şey çoğalmıyor ya da kaybolmuyor;
- iki log’da da hata yok.

Daha fazlası: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Kalite ve cila

Oyuncular ilk dakikada bir mod’un oyunun parçası gibi hissettirip hissettirmediğine karar verir. Sons of the Forest’ta neredeyse hiç HUD ve hiç büyü yok, buna uy.

- **Anlatma, göster.** "Eşya yerleştirildi!" ya da "Mod yüklendi" mesajları yok. Durumu dünyada göster: dolan bir kutu, uğuldayan bir makine, yanan bir ışık.
- **Büyülü mekanikler yok.** Şeyler bir menü öyle dediği için değil, oyuncunun görebildiği bir nedenle olur (yuvadaki bir eşya, bir tel, su, geçen zaman). "İnşa et ve kullan", "eşya almak için K’ye bas"tan iyidir.
- **Oyunun kendi asset’lerini kullan**: vanilla modeller, FMOD sesleri, parçacıklar, etkileşim ikonları, üretim matı, blueprint kitabı. Sanat tarzına ve ışıklandırmaya bedavaya uyarlar.
- **Şeyleri oyunun adlandırdığı gibi adlandır**: kısa ve somut ("Advanced Organic Recycler 3000" değil "Compost Bin"), çevrilmiş ve İngilizce yedekli.
- **İstemciler özelliğin tamamını alır.** Bir oyuncunun gördüğünü her oyuncu görür.
- **Az ayar, iyi varsayılanlar.** SDK’nın ayarlar sayfasını ve oyunun kendi girdi eylemlerini kullan.
- **Sağlam ol.** Bir hook’tan ya da update döngüsünden asla hata fırlatma: hatayı yakala, bir kez log’a yaz, çalışmaya devam et. Mod’unu kaldırmak bir kaydı asla bozmamalı.
- **Küçük ayak izi.** Boştayken kare maliyeti yok, oyuncuların peşine düşmesi gereken bağımlılıklar yok.
- **Oyuncular için yaz.** README, mod’un ne yaptığını, oyunda nasıl kullanıldığını, ayarlarını, dillerini, çok oyunculu desteğini ve nasıl kurulduğunu anlatır ([şablon](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Ekran görüntüleri özelliği dünyada, iyi ışıkta ve kimsenin Steam adı görünmeden gösterir.
- **Kodu küçük ve anlaşılır tut**: dosya başına bir özellik, açık adlar, ölü kod ya da artakalan test kodu yok.

Daha fazlası: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Sürümü paketlemek

1. `manifest.json` içinde `version` değerini artır.
2. `dotnet build -c Release` ile derle. Zip `ReleaseBuild/MyMod.zip` olarak yazılır.
3. Zip’i kontrol et. Doğrudan oyun klasörüne çıkarılabilmeli:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- `.pdb` yok, interop dll’leri yok, `0Harmony.dll` yok, UnityExplorer yok, test modları yok.
- csproj dosyanda `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` olmalı (şablonlarda zaten var). Bu olmadan dll, Windows kullanıcı adını da içeren build klasörünün tam yolunu barındırır.
- Görseller ve diğer dosyalar dll’e gömülebilir (`<EmbeddedResource Include="Assets\icons.png" />`) ve `AssetLoaders.LoadTextureFromAssembly` ile yüklenebilir.

Daha fazlası: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# SOTF Mods’ta yayımlamak

SOTF Mods, oyuncuların RedLoader modlarını bulup indirdiği yerdir. Bir mod’un bir **ilanı** (ad, açıklama, görseller, etiketler) ve **sürümleri** (bir zip ve bir değişiklik günlüğü) vardır.

### İlk ilanın

[Bir hesap oluştur](/register), sonra [yeni bir mod yükle](/dashboard/new/mod). Bunları hazır tut:

- bir ad ve çok oyunculu desteğinden bahseden bir ya da iki cümlelik bir özet;
- bir açıklama (README’n işini görür, başlık ve görseller olmadan);
- ekran görüntüleri (ilki küçük resim olur);
- kategori, etiketler ve lisans;
- çok oyunculu rolü: her oyuncunun ihtiyacı var ya da yalnızca istemci tarafı;
- zip ve ilk değişiklik günlüğü.

Site zip’inden `manifest.json` dosyasını okur: `id` mod’un sitedeki id’si, `version` de ilk sürümü olur. Yeni ilanlar herkese açılmadan önce bir moderatör tarafından incelenir.

### Güncellemeler

Yeni zip’i aynı mod’un yeni bir sürümü olarak, panelindeki [modların](/dashboard/mods) sayfasından yükle. Aynı `id`’yi koru ve `version`’ı artır: yeni bir mod olarak yüklemek başarısız olur, çünkü id zaten alınmış. Değişiklik günlüğünü **oyuncular için** yaz, onlar açısından neyin değiştiğine dair kısa maddelerle:

```text
- Kompost kutuları artık ne kadar dolu olduklarını gösteriyor.
- Düzeltildi: çok oyunculuda istemciler kutuyu açamıyordu.
```

Sınıf adları ve "kod refactor edildi" gibi ifadeler yok.

### Script’lerle yayımlamak (isteğe bağlı)

Sitenin içerik üreticileri için bir API’si var: panelindeki [API sayfasında](/dashboard/api) bir API anahtarı oluştur ve [creator API rehberini](/developers/api.md) oku. [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) bir sürüm yükler, [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) ise yeni bir ilanı taslak olarak oluşturur, sitenin kontrollerini gösterir ve yalnızca sen istediğinde gönderir. İkisi de API anahtarını `SOTF_API_KEY` ortam değişkeninden okur. Anahtarı asla bir dosyaya, komut satırına ya da commit’e yapıştırma.

### Açık kaynak (önerilen)

Kaynak kodu, README, LICENSE (MIT yaygın) ve değişiklik günlüğü içeren herkese açık bir GitHub deposu, oyuncuların mod’a güvenmesine ve diğer modcuların öğrenmesine yardımcı olur. Her push’tan önce içinde özel bir şey olmadığını kontrol et: API anahtarları, Windows kullanıcı klasörünün altındaki yollar, e-postalar, Steam adları, kayıtlar, log’lar, `*.csproj.user`. [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template) dosyasını kullan.

Daha fazlası: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Yayından sonra: bakım

### Sürümler ve uyumluluk

- SemVer: düzeltmeler için patch (`1.0.1`), özellikler için minor (`1.1.0`), kayıtlar ya da ayarlar uyumsuz biçimde değiştiğinde major (`2.0.0`).
- Yayından sonra bir eşya id’sini, tarif id’sini, prefab id’sini, kayıt adını ya da config anahtarını **asla değiştirme**. Kayıtlar ve oyuncuların ayarları onlara bağlıdır. Onun yerine yenilerini ekle.
- Kayıt biçimin değiştiğinde `Version` değerini artır ve eski veriyi atmak yerine yüklerken dönüştür.

### Hata bildirimleri

Şunları bu sırayla iste:

1. Sorunun yaşandığı oturumdan `<GameDir>/_Redloader/Latest.log`. Bir sonraki açılışta üzerine yazıldığı için yeniden başlatmadan önce kopyalamaları gerekir. Oyuncular onu [Log paylaş](/logs) sayfasından özel bir bağlantıyla paylaşabilir.
2. Mod listeleri ve sürümleri.
3. Tek oyunculu mu, çok oyunculu mu? Host, istemci ya da özel sunucu mu?
4. Hemen öncesinde ne yaptıkları.

Log’lar oyuncunun Steam adını ve yollarını içerebilir: onları herkese açık issue’lara yapıştırma.

### Oyun ya da RedLoader güncellendiğinde

1. RedLoader’ın bir sonraki açılışta interop’u yeniden üretmesine izin ver.
2. Her mod’u yeniden derle. Derleme hataları, adı değişen ya da kaldırılan üyeleri gösterir.
3. Hook’larını yeniden test et. Eskiden çağrılan bir metot artık inline edilmiş olabilir.
4. Bağlı olduğun id’leri kontrol et.
5. Düzeltilmiş sürümleri, değişiklik günlüğünde hangi oyun sürümü için düzeltme olduklarını belirterek yayımla.

RedLoader’ın kendisi güncellenirse önce sürüm notlarını oku (0.8.0 baştan yazılmış bir sürümdü) ve `loaderVersion` değerini yalnızca yeni sürüme ihtiyacın varsa artır.

### Bir mod’u emekliye ayırmak

Bunu ilanda ve README’de belirt, çalışan son sürümü indirilebilir tut ve kayıt verisinin okunabilir kalmasını sağla.

Daha fazlası: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Sorun giderme

| Belirti | Olası neden | Çözüm |
| --- | --- | --- |
| Başlık ekranında MODS düğmesi yok | RedLoader yüklenmiyor | `version.dll` dosyasının oyunun exe’sinin yanında olduğunu kontrol et. Bazı Windows güncellemeleri yüklemeyi bozar (RedLoader issue #48). Antivirüsünü kontrol et. |
| İlk açılışlar yaklaşık 9 dakika sürüyor | Defender üretilen 235 dll’i tarıyor | `<GameDir>` için bir Defender istisnası ekle. |
| Mod’un MODS listesinde yok | Manifest eksik ya da yanlış klasörde, veya `loaderVersion` kurulu yükleyiciden yüksek | Adları eşleşen `Mods/MyMod.dll` ve `Mods/MyMod/manifest.json`, `loaderVersion` `0.8.6`. |
| Özel sunucuda yüklenmiyor | `platform` değeri `Client` | `Universal` yap. |
| Bir konsol komutu hiçbir şey yapmıyor | Metot `static` değil ya da hileler kapalıyken çok oyunculudasın | `static` yap. Çok oyunculuda konsol hileleri gerektirir. |
| Eşyan yüklemeden sonra envanterden kayboluyor | Çok geç kaydedilmiş | `OnSdkInitialized` ve `OnBeforeLoadSave` içinde kaydet. |
| Bir Harmony patch’i hiç tetiklenmiyor | Metot inline edilmiş (`CallerCount(0)`) ya da yanlış overload’u patch’lemişsin | Bir log satırıyla doğrula, sonra çağıranı patch’le. |
| `NotSupportedException: Method unstripping failed` | O Unity metodu oyundan çıkarılmış | Bir alternatif kullan. |
| İki nesneyi `==` ile karşılaştırmak başarısız, `Contains` bulamıyor | Il2Cpp wrapper’ları | `GetInstanceID()` ya da `.Pointer` karşılaştır. |
| Oyun yapını yerleştirdikten dakikalar sonra ya da envanteri açarken çöküyor | SonsSdk 0.8.6’daki iki garbage collector hatasından biri | [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector) içindeki düzeltmeleri uygula. |
| Panelin kapandıktan sonra her tuş kilitli kalıyor | SUI girdi kilidi hatası | Cookbook’un [UI bölümüne](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) bak. |
| Bir istemci katılıyor ve hemen bağlantısı kopuyor | Bolt prefab id’lerinden biri istemci yüklenirken kayıtlı değil | Bir `PrefabDatabase.Find` prefix’inden kaydet (bkz. [Çok oyunculu](#multiplayer)). |
| İstemci katıldıktan sonra nesnelerinin kopyalarını görüyor | Dünya verisi istemcinin kendi kaydından yüklenmiş | `BoltNetwork.isClient` olduğunda `Load` içinde erken dön. |
| İstemciler özelliği görebiliyor ama kullanamıyor | Eylem yalnızca host’ta yerel olarak çalışıyor | Host’a bir istek gönder (bkz. [Çok oyunculu](#multiplayer)). |
| Oyun her saniye takılıyor | Sahnenin periyodik taranması | Hook ve liste kullan (bkz. [Performans](#performance)). |
| Etkileşim ikonu hiç görünmüyor | `refresh` `true` değildi ya da oyuncu GUI’yi kapattı | `CreateLinkUi(..., true)`. Oyun ayarlarında GUI kapalıysa hiçbir mod ipucu görünemez. |
| Bir eşya adı anahtar olarak görünüyor ya da çoğulu yanlış | Eksik yerelleştirme girdileri | `I_<id>` ve `I_<id>_PLURAL` için `ItemsTable.AddEntry`. |
| Windows kullanıcı adın dll’in içinde görünüyor | Release build’i pdb yolunu gömüyor | Release’te `DebugType none`. |
| Oyun bir testten sonra başka bir dilde açılıyor | Bir test paylaşılan dil ayarını değiştirmiş | Geri al ve `PlayerPrefs.Save()` çağır. |
| Oyun `Latest.log` içinde işe yarar hiçbir şey olmadan kapanıyor | Yerel bir çökme | `ErrorLog.log`, `Player.log` ve Windows Olay Görüntüleyicisi’ndeki Uygulama log’una bak (1000 ve 1026 olayları). |

# Gerçek modlardan öğren

Bu beş mod açık kaynaklıdır (MIT) ve bu rehberdeki her şeye uyar. Gerçek, çalışan kodu okumak öğrenmenin en hızlı yoludur.

| Mod | Ne gösteriyor |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Birleştirilmiş modellerle klonlanmış aletler, bir vanilla yapının yeniden kullanımı, özel blueprint’ler, pişirme kabını devralma, büyüme ve hava durumu, iadeli host-authoritative ağ yapısı, 16 dil |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Bir balık tutma mini oyunu: eşyalar ve el prop’ları, su ve dalga algılama, olta misinası, FMOD döngüleri, bir ödül standı, yalnızca görsel senkron, özel sunucu desteği |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Bir NPC’nin yapay zekâsını kontrol etme, root motion ile yürüme, pozlar, eşya verme çantası, tactipad emirleri, bir ip, çok oyunculuda anlık durumlar ve istekler |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Özel ikonlu eşyalar, bir blueprint yapısı, elektrik ve kablolama, gerçek bir oyun cihazının yeniden kullanımı, Bolt prefab’ları, host-authoritative dünya durumu |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Eksiksiz bir 2D arayüz: canvas, TextMeshPro, kaydırma, sürükle bırak, koddan üretim, envanter tuşunu devralma, 16 dil |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md), bu modların kullandığı her tekniği tam dosya ve metot bağlantılarıyla listeler.

Topluluk kaynakları:

- [RedLoader belgeleri](https://tonimacaroni.github.io/RedLoader/)
- [Topluluk rehberleri](https://imaxel0.github.io/sotf-mods-tutorials/) (SUI, AssetBundles ve Harmony bölümleri). Not: `LocalPlayer` `TheForest.Utils` içindedir, debug komutları `static` olmalıdır ve şablonla birlikte `Sons.dll` eklemek için elle yapılan adımlara gerek yoktur.

Bir yapay zekâ kodlama ajanıyla çalışıyorsan ona [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md) dosyasını ver: aynı bilgi, ajanlar için yazılmış hâli.

# Sözlük

| Terim | Anlamı |
| --- | --- |
| **IL2CPP** | Unity’nin C#’ı yerel kod olarak dağıtma yöntemi. Oyunun kodunun okunamamasının nedeni. |
| **Interop, wrapper’lar** | Oyunun sınıflarını yansıtan ve çağrıları yerel koda ileten, üretilmiş C# sınıfları. |
| **RedLoader** | Sons of the Forest için mod yükleyicisi. |
| **SonsSdk** | RedLoader’ın bu oyun için SDK’sı: `SonsMod`, olaylar ve eşyalar, kayıtlar, arayüz ve ağ için yardımcılar. |
| **Harmony, prefix, postfix** | Hook kütüphanesi, bir oyun metodundan önce çalışan kod ve ondan sonra çalışan kod. |
| **Bolt** | Oyunun çok oyunculu kütüphanesi. |
| **Host, istemci, özel sunucu** | Oyunu kuran oyuncu, katılan bir oyuncu, yerel oyuncusu olmayan bir sunucu. |
| **Host-authoritative** | Paylaşılan durumu yalnızca host değiştirir; istemciler ister. |
| **`NetEvent`, paket** | SonsSdk’dan özel bir ağ mesajı. |
| **Bolt entity, prefab id** | Ağ üzerinden senkronize olan bir nesne ve türünü her oyuncuda tanımlayan numara. |
| **`ItemData`** | Bir eşyanın tanımı: id, adlar, bayraklar, modeller. |
| **Layout item group** | Bir eşyanın envanter ya da üretim matındaki modeli. |
| **Blueprint, crafting node** | Blueprint kitabındaki bir yapı ve oyuncunun malzemelerle doldurduğu hayalet hâli. |
| **LinkUi** | Oyunun etkileşim ikonu (nesnelerin üzerinde gösterilen tuş). |
| **FMOD event** | `event:/physics/water/water_impact_small` gibi adlandırılan bir oyun sesi. |
| **`Latest.log`** | RedLoader’ın geçerli oturum log’u, `<GameDir>/_Redloader/` içinde. |
| **SemVer** | major.minor.patch biçiminde sürüm numaraları. |

# Sürüm kontrol listesi

Bunu her sürüme kopyala.

- [ ] Tek oyunculuda, host olarak ve istemci olarak çalışıyor; istemci özelliği sadece görmüyor, kullanabiliyor.
- [ ] Senin nesnelerini zaten içeren bir kayda katılan istemcinin bağlantısı kopmuyor.
- [ ] Kaydet, çık ve yükle, sonra kaydet, menüye dön ve yükle: hiçbir şey çoğalmıyor ya da kaybolmuyor.
- [ ] 10 ile 15 dakikalık bir oturumdan sonra `Latest.log` içinde exception yok.
- [ ] Boştayken ölçülebilir kare maliyeti yok, periyodik takılma yok.
- [ ] HUD’da yazı yağmuru yok; durum dünyada vanilla ikonlar, sesler ve modellerle gösteriliyor.
- [ ] Görünen her metin çevrilmiş, İngilizce yedekli.
- [ ] Özel blueprint’ler ya da `ItemBuilder.AddInventoryItem` kullanıyorsan SDK çökme düzeltmeleri uygulanmış.
- [ ] `version` artırılmış, `loaderVersion` `0.8.6`, `platform` doğru, `id` değişmemiş.
- [ ] Zip yapısı doğru: pdb yok, interop dll’leri yok, dll’de yerel yol yok.
- [ ] README ve oyunculara yönelik değişiklik günlüğü yazılmış.
- [ ] Test modları, geliştirme modları ve test kayıtları kaldırılmış; oyunun ayarları geri alınmış.
- [ ] Push’tan önce depo anahtarlar, yollar, e-postalar ve Steam adları için kontrol edilmiş.
