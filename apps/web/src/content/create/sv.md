---
title: "Göra moddar till Sons of the Forest: den kompletta guiden"
description: "Gör en modd till Sons of the Forest med RedLoader och SonsSdk: installation, din första modd, Harmony, Il2Cpp, flerspelare, test, paketering och publicering."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Den här guiden tar dig från en dator utan något installerat till en genomarbetad modd som fungerar i flerspelare och som spelare laddar ner från SOTF Mods, och visar sedan hur du håller den fungerande. Läs den i ordning första gången; senare kan du hoppa direkt till den del du behöver.

Du bör kunna läsa grundläggande C#. Du behöver inte kunna Unitys inre delar, reverse engineering eller nätverksprogrammering: guiden förklarar var och en av dem första gången du behöver det.

Allt här har kontrollerats mot **RedLoader 0.8.6** och spelets aktuella build på Steam. Den djupare, mer tekniska versionen av varje del finns i [repot sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), som länkas i slutet av varje avsnitt.

Kortversionen, om du vill se hela vägen först:

1. Installera spelet, [RedLoader](#setup) och .NET SDK.
2. Skapa ett projekt från mallen och [bygg din första modd](#first-mod). Det tar ungefär tio minuter.
3. Hitta spelklasserna du behöver med dnSpyEx och UnityExplorer, och [hooka dem med Harmony](#harmony).
4. [Få den att fungera i flerspelare](#multiplayer) och [testa den](#testing) i en riktig session.
5. [Paketera zip-filen](#packaging) och [publicera den på SOTF Mods](#publishing).

# Så fungerar moddning av Sons of the Forest

Sons of the Forest är ett Unity-spel byggt med **IL2CPP**: utvecklarnas C#-kod konverterades till C++ och kompilerades till maskinkod (`GameAssembly.dll`). Det får två följder som du kommer att märka hela tiden:

- Det finns **ingen C#-kod från spelet att läsa**. Du ser namnen på klasser, fält och metoder, men inte vad metoderna gör.
- Din C#-kod kan inte prata direkt med maskinkoden. Den går via **interop-wrappers**: genererade C#-klasser med samma namn som spelets klasser, vars metoder skickar vidare varje anrop till det inbyggda spelet.

Fyra delar gör moddning möjlig:

| Del | Vad det är |
| --- | --- |
| **RedLoader** | Modd-laddaren, en fork av MelonLoader. Den injiceras i spelet när det startar, genererar interop-wrappers för spelets kod och laddar din modd. |
| **SonsSdk** | RedLoaders SDK för det här spelet. Den ger dig en basklass för moddar (`SonsMod`), livscykelhändelser och hjälpfunktioner för föremål, sparfiler, inställningar, UI, ljud, ritningar och nätverk. |
| **HarmonyX** | Ett bibliotek som hookar spelets metoder, så att din kod körs före eller efter dem, eller ersätter dem. Det följer med RedLoader. |
| **Photon Bolt** | Spelets bibliotek för flerspelare. Moddar för flerspelare använder det via SonsSdks hjälpfunktioner för paket. |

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

Plattformen är stabil: spelets senaste innehållspatch kom den 15 januari 2025, och RedLoader 0.8.6 (februari 2025) är den senaste releasen. Det du lär dig och bygger i dag fortsätter att fungera om inte något av dem uppdateras (se [Efter release](#maintenance)).

# Förbered din dator

### Spelet

Installera Sons of the Forest från Steam. Standardmappen är:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Den här guiden kallar den `<GameDir>`. Om du installerade spelet någon annanstans, använd din sökväg överallt där du ser `<GameDir>`.

### RedLoader

1. Ladda ner `Redloader.zip` från [RedLoaders releaser](https://github.com/ToniMacaroni/RedLoader/releases).
2. Packa upp den i `<GameDir>`. Nu har du en mapp `_Redloader`, `version.dll` och `doorstop_config.ini` bredvid spelets exe-fil.
3. Starta spelet. Första starten genererar interop-wrappers (235 dll-filer) och tar några minuter. Om den tar mycket längre (runt 9 minuter) skannar Windows Defender varje genererad dll: lägg till ett undantag i Defender för `<GameDir>`.
4. På startskärmen ska du nu se en knapp **MODS**. Det betyder att RedLoader fungerar.

Installeraren RedManager, som länkas från [RedLoaders dokumentation](https://tonimacaroni.github.io/RedLoader/), gör samma sak och kan även installera tillägg. Spelare följer samma steg i vår [installationsguide](/install).

För att se ett loggfönster medan spelet körs, sätt `show_console = true` i `<GameDir>/UserData/_Redloader.cfg`.

### Utvecklingsverktyg

| Verktyg | Varför du behöver det |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 eller nyare | Bygger din modd. Moddar har `net6` som mål, och nyare SDK:er (upp till 10) bygger dem utan problem. |
| En C#-editor | Visual Studio, Rider eller VS Code med C#-tillägget. Vad som helst som öppnar en `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Bläddra bland spelets klasser, fält och metodsignaturer i ett fönster. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Dekompilera SonsSdk och RedLoader. De är vanlig C#, så du kan läsa exakt vad varje hjälpfunktion gör. |
| UnityExplorer_Sons 4.9.4 (valfritt) | En inspektör i spelet: bläddra bland levande objekt, läs och ändra fält, kör C#. F7 slår på och av den. Bara för utveckling; låt aldrig din modd bero på den. |
| Git och ett GitHub-konto (valfritt) | Versionshantering och ett publikt källkodsrepo. |
| Python 3 (valfritt) | Bara om du vill publicera från skript (se [Publicering](#publishing)). |

### Var saker finns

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

Sparfiler, Unitys egen logg (`Player.log`) och spelets inställningar finns i `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Sparplatserna för enspelarläget är de numrerade mapparna i `Saves\<steamid>\SinglePlayer\`.

Mer: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Din första modd

### Skapa projektet

Det finns två sätt. Välj ett.

**A. Den officiella mallen**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` är din spelmapp, `-c false` utelämnar mallens kommentarer. Sedan:

- radera `Config.cs`, `MyModUi.cs` och mappen `run` om du inte behöver inställningar eller ett UI än;
- ta bort raden `$schema` från `manifest.json` (den adressen ger 404);
- håll `MyMod.csproj.user` utanför git, eftersom den sparar din lokala sökväg till spelet.

**B. Mallarna i sotf-mods-skill**

Kopiera filerna från [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) till en ny mapp och byt namn på `MyMod` överallt: filnamn, namespace, `id` i manifestet och nätverks-id:t i `Net.cs`. Byt namn på `gitignore.template` till `.gitignore`. Det här projektet bygger utan varningar och innehåller redan de mönster för sparfiler, uppdateringsloop och flerspelare som används senare i guiden.

### Skriv den

Ersätt moddklassen med detta:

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

Vad varje rad gör:

- `SonsMod` är basklassen som RedLoader letar efter.
- `HarmonyPatchAll = true` tillämpar automatiskt varje Harmony-patch i ditt projekt (se [Harmony](#harmony)).
- `OnSdkInitialized` körs en gång, när startskärmen är klar. `OnGameStart` körs varje gång en värld har laddats klart.
- `RLog.Msg` skriver till `_Redloader/Latest.log`. Börja varje rad med moddens namn så att du hittar den.
- `[DebugCommand]` lägger till ett konsolkommando. Metoden **måste vara `static`**. 392 är föremåls-id:t för en pinne.

### Bygg och kör

```text
dotnet build
```

Bygget kopierar `MyMod.dll` till `<GameDir>/Mods/` och `manifest.json` till `<GameDir>/Mods/MyMod/`. Sedan:

1. Starta spelet. Din modd finns i menyn **MODS** på startskärmen.
2. Öppna `<GameDir>/_Redloader/Latest.log` och leta efter `[MyMod] SDK ready`.
3. Ladda en värld. `[MyMod] world loaded` dyker upp i loggen.
4. Tryck **F1** för att öppna konsolen, skriv `givesticks` och tryck Enter. Fem pinnar dyker upp i ditt inventarie.

**Moddar laddas inte om medan spelet körs.** Efter varje ändring: stäng spelet, bygg, starta det igen.

För att komma in i en värld snabbare, lägg till `--savegame <slot>` i spelets startalternativ i Steam (högerklicka på spelet, sedan Egenskaper, sedan Startalternativ). `<slot>` är mappnamnet för en sparfil i enspelarläget. Gör en separat sparfil för test; testa aldrig på en sparfil du bryr dig om.

Användbara varianter av bygget:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Mer: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Så är en modd uppbyggd

### Filerna

| Fil | Roll |
| --- | --- |
| `MyMod.csproj` | Projektet. Refererar till RedLoader, SonsSdk, Harmony och spelets interop-dll:er från `<GameDir>` med `Private=false`, så att ingen av dem kopieras till ditt bygge. |
| `Directory.Build.targets` | Kopierar modden till spelet efter varje bygge. I Release skapar den även zip-filen som spelare installerar. |
| `manifest.json` | Berättar för RedLoader vad din modd är. |
| `MyMod.cs` | Moddklassen. |
| fler `.cs`-filer | En funktion per fil när modden växer. |

Committa eller skicka aldrig med interop-dll:erna från `_Redloader/Game`. De genereras på varje spelares dator.

### Manifestet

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

- RedLoader läser `Mods/<dll name>/manifest.json`, så mappnamnet måste stämma med dll-filens namn.
- `id` är unikt, utan mellanslag, och ändras aldrig efter release. SOTF Mods använder det för att känna igen din modd: en ny version måste behålla samma `id`, och en ny modd kan inte återanvända ett `id` som redan är upptaget.
- `version` följer SemVer (`1.2.3`).
- `loaderVersion` kontrolleras: en modd som kräver en nyare laddare än den installerade vägras. Använd `0.8.6`.
- `platform`: `Client` (standard) laddas inte på en dedikerad server, `Server` laddas inte i en spelares spel, och `Universal` laddas på båda.
- `dependencies` listar id:n för moddar som din inte kan köras utan. Utelämna det om det inte finns några.

### Livscykeln

| Steg | När det körs | Använd det till |
| --- | --- | --- |
| konstruktor | när modden laddas | flaggor som `HarmonyPatchAll = true`, inget annat |
| `OnInitializeMod()` | tidigt, innan några spelobjekt finns | skapa inställningsposter |
| `OnSdkInitialized()` | **en gång**, på startskärmen | registrera föremål, ljud, sparfiler, nätverkspaket, inställnings-UI |
| `OnGameStart()` | **varje** gång en värld laddas | förberedelser per värld som behöver spelaren |
| `OnSonsSceneInitialized(scene)` | vid varje spelscen (`Title`, `Loading`, `Game`) | återställa ditt tillstånd när spelaren går tillbaka till startskärmen |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | precis innan en sparfil laddas | registrera allt som sparfilen behöver hitta (dina föremål) |

Tre saker om tidpunkter som orsakar de flesta tidiga buggar:

- **`LocalPlayer.IsInWorld` är false** medan inventariet, ritningsboken eller en meny är öppen, under mellansekvenser (introt varar ungefär 45 s) och efter döden. Logik som måste fortsätta köras (timers, maskiner) kan inte bero på den.
- **`OnSdkInitialized` körs aldrig på en dedikerad server**, eftersom en server inte har någon startskärm. Lägg din registrering i en metod `Setup()` som inte gör något andra gången, och anropa den från `OnSdkInitialized`, `OnBeforeLoadSave` och `OnGameStart`.
- **Statiska fält överlever** när du går tillbaka till startskärmen och laddar en annan värld. Återställ dem i `OnSonsSceneInitialized(ESonsScene.Title)`, annars läcker data från en värld över till nästa.

Skelettet i [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) visar alla tre: en idempotent `Setup()`, en återställning på startskärmen, en sparfil och en uppdateringsloop som körs fyra gånger per sekund och inte kan krascha spelet.

Mer: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Hitta rätt i spelets kod

Det mesta av din tid går åt här: att hitta vilken klass som gör vad. Interop-dll:erna innehåller **bara namn och signaturer**. Metodkropparna är stubbar som anropar maskinkoden, så en dekompilator visar vad som finns, inte hur det fungerar.

Den gyllene regeln: **anropa aldrig ett API du inte har sett** i en dump eller i det körande spelet. Namn som låter rätt är ofta fel. Spelaren är till exempel `TheForest.Utils.LocalPlayer`, inte något i namespace `Sons`.

### Läs signaturerna

- Öppna dll-filerna i `<GameDir>/_Redloader/Game` med **dnSpyEx**. Den mesta spelkoden finns i `Sons.dll`; titta även i `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` och `bolt`.
- Eller använd verktyget TypeDump i [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) för snabba sökningar från kommandoraden: medlemmar i en typ, typer vars namn innehåller ett ord, metoder med ett visst namn.
- Privata fält i spelets klasser syns som publika properties med samma namn (`_recipeDatabase`), så du kan läsa och skriva dem.
- Varje interop-metod har ett attribut `[CallerCount(n)]`. **`CallerCount(0)` är en varning**: maskinkoden kanske aldrig anropar metoden direkt (den har inlinats i sina anropare), så en hook på den kanske aldrig körs.

### Titta på det körande spelet

- **UnityExplorer** (F7) visar den levande scenen, inklusive objekt som spelet behåller mellan scener. Använd det för att se hur ett objekt är uppbyggt (vilket barn som har collidern, modellen, nätverkskomponenten) och för att läsa fältvärden medan du spelar.
- Konsolens SDK-kommandon hjälper också: `dump items` skriver varje föremål till en textfil i `<GameDir>`.
- För att ta reda på *när* något körs eller *vilket* värde något har under en handling, skriv en **sond**: en liten Harmony-patch som loggar anropet och dess argument. Utför handlingen i spelet och läs loggen.

### Läs SDK:n

SonsSdk och RedLoader är vanlig managed C#. Dekompilera dem (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`) för att se exakt vad en hjälpfunktion gör och när en händelse utlöses.

### Skriv ner det

Ha en anteckningsfil i projektet med varje fakta du har verifierat: typen, fältet, vad det gör och hur du kontrollerade det. Det är det billigaste sättet att aldrig behöva upprepa en timmes letande.

Mer: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Ändra spelet med Harmony

Med Harmony körs din kod när spelet anropar en av sina metoder:

- en **postfix** körs efter metoden och kan läsa eller ändra resultatet;
- en **prefix** körs före den och kan hoppa över originalet genom att returnera `false`.

Med `HarmonyPatchAll = true` i konstruktorn tillämpas varje klass märkt med `[HarmonyPatch]` när modden laddas.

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

`__instance` är objektet vars metod kördes. Argumenten finns tillgängliga via sina namn, och returvärdet som `ref T __result`.

Regler:

- **Filtrera först.** En hook körs för varje objekt av den typen, även vanliga spelobjekt och andra moddars objekt. Kontrollera på första raden att det är *ditt* föremål eller objekt, och lämna allt annat orört.
- **Håll hooks på heta metoder små.** Varje anrop går från maskinkoden in i din kod. Inga allokeringar, inga sökningar.
- **Om en patch aldrig körs** kan metoden vara inlinad i sina anropare (`CallerCount(0)`). Logga för att bekräfta och patcha sedan anroparen i stället.
- Metoder med genererade namn (explicita interfaceimplementationer) patchas via sitt namn som sträng, till exempel `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Använd prefix och postfix. Transpilers ändrar wrapperns kod, inte maskinkoden, så de gör inte det du förväntar dig.

Mer: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: reglerna som sparar dig timmar

”Det kompilerar men kraschar” betyder nästan alltid att någon av de här reglerna har brutits.

1. **En wrapper är inte objektet.** `GetComponent`, `transform.parent` och listindexerare returnerar en *ny* wrapper varje gång. `a == b` kan vara false för samma objekt, och `HashSet`, nycklar i `Dictionary`, `Contains` och `Distinct` jämför wrappers. Jämför och använd som nyckel `GetInstanceID()` eller `.Pointer`.
2. **Null-kontroller använder Unitys `==`.** Ett förstört Unity-objekt är inte null i C#: skriv `if (go == null)`, inte `go is null` eller `go?.x`.
3. **Typkonvertera med `TryCast<T>()`.** C#:s `is` och `as` ser bara wrapperns deklarerade typ. En `Component` som egentligen är en `ItemRenderable` behöver `c.TryCast<ItemRenderable>()` (null om den inte är det).
4. **Spelets samlingar är Il2Cpp-samlingar** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` fungerar; för LINQ, kopiera dem först till en vanlig `List<T>`.
5. **Typkonvertera delegater explicit**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Spelets händelser exponeras som metoderna `add_X` och `remove_X`.
6. **Skapa Il2Cpp-structs med `new X()`**, aldrig `default`: `default` omsluter ingenting och kastar ett undantag när spelet läser det.
7. **Korutiner** är vanliga `IEnumerator`-metoder som startas med `.RunCoro()` (från `RedLoader`). `yield return null` väntar en frame. Så här ”väntar du en frame” efter att ha spawnat något.
8. **Ändra kopior medan de är inaktiva.** `Object.Instantiate` av en aktiv prefab kör dess `Awake` direkt, med originalets värden. Instansiera under en inaktiv förälder, ändra fälten och aktivera den sedan.
9. **Undvik egna MonoBehaviour-klasser.** Injicerade klasser är osynliga för spelets skräpsamlare: objekt som bara de refererar till frigörs, och spelet kraschar i maskinkoden några minuter senare. Använd vanliga C#-klasser som drivs av uppdateringsloopen, håll spelobjekt i statiska listor och använd hooks för att få veta när objekt dyker upp.
10. **Vissa Unity-metoder är bortskalade** ur spelet trots att de kompilerar. Att anropa en sådan kastar `NotSupportedException: Method unstripping failed`. Prova den en gång och ha en reservlösning.
11. **Varje interop-anrop kostar ungefär 1 µs.** I loopar, cacha det du läser.

Mer: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Byggstenar

Korta versioner av det de flesta moddar behöver. Var och en länkar till det verifierade receptet i [kokboken](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), och [exempelmoddarna](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) visar var och en i en publicerad modd.

### Spelaren och inventariet

`TheForest.Utils.LocalPlayer` är den lokala spelaren: `Transform`, `MainCamTr` (kameran), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

När inventariet är fullt släpper `DropFakeItem(id, n)` överskottet som ett föremål att plocka upp. Föremålsdata kommer från `ItemDatabaseManager.ItemById(id)`. Vanliga id:n: pinne 392, sten 393, rep 403, ståltråd 418, silvertejp 419, fisk 436, kokkärl 517. `ItemTools.Identifiers` i SDK:n har en namngiven konstant för varje föremål i grundspelet.

### Ditt eget föremål

De snyggaste föremålen är **kloner av ett föremål från grundspelet** med nytt id, namn och beskrivning:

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

- Registrera det i `OnSdkInitialized` **och** i `OnBeforeLoadSave`, skyddat med `ItemTools.IsItemRegistered(MyId)`. Om du bara registrerar det i `OnGameStart` försvinner föremålet ur inventariet när en sparfil laddas direkt efter att spelet startats.
- Välj id:n långt från grundspelets (alla under 1000) och från andra moddars id:n. Ändra dem aldrig efter release.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` är det snabba sättet: den klonar en fjäder och tar din egen ikon.
- För att *synas* behöver ett föremål också modeller: på inventariemattan, i handen (för lokala och andra spelare) och som föremål att plocka upp i världen. Var och en är ett recept i kokbokens [avsnitt om föremål](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items).

### Ett tillverkningsrecept

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Bygg det en gång, och hoppa över det när receptdatabasen redan har ett recept för ditt resultat: recept överlever när du går tillbaka till startskärmen. Resultatet behöver också en modell på tillverkningsmattan ([tillverkning](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Byggbara konstruktioner (ritningar)

SonsSdks `CustomBlueprintManager` gör en modell till en ritning som spelaren placerar från ritningsboken och bygger bit för bit, som grundspelets konstruktioner. Varje del av modellen som har en `StructureCraftingNodeIngredient` är en ingrediens som spelaren lägger till.

Två saker är obligatoriska:

- **fixen för SDK-kraschen**: SonsSdk 0.8.6 har en bugg där en intern lista frigörs och spelet kraschar när en konstruktion placeras. Fixen är en rad som håller listan i ett statiskt fält;
- registrering **innan konstruktionerna laddas** från en sparfil, eller i flerspelare innan servern skickar dem.

Båda finns i [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer och Garden Beds (dess kompostlådor) är kompletta exempel.

### Ljud

Spelet använder FMOD och har ungefär 5700 ljudhändelser. Återanvänd dem innan du skickar med eget ljud:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Loopande ljud, tonhöjd, hur du hittar namn på händelser och dina egna ljudfiler (`SoundTools`) finns under [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Partiklar och effekter

`ImpactEffectManager.SpawnSurfaceImpactObject` spawnar spelets egna nedslag i jord, vatten, gnistor och trä. Du kan också bygga ett `ParticleSystem` i kod med ett material från grundspelet ([partiklar](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Inmatning

Läs spelets egna handlingar, så att spelarens egna tangentbindningar respekteras:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` är vänster musknapp, `SecondaryAction` den högra, `Take` är att trycka E, `Open` är att hålla in E, `Reload` är R ([inmatning](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Interaktionsikoner

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` visar spelets egen tangentikon på ett objekt, samma som spelare ser på vanliga föremål och dörrar. Skicka `true` som sista argument, annars visas ingenting. Id:n och egna ikoner: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Inställningar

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

Anropa `Config.Init()` i `OnInitializeMod` och sedan `SettingsRegistry.CreateSettings(this, null, typeof(Config));` i `OnSdkInitialized`. Spelarna får en inställningssida under **MODS**, som sparas i `UserData/MyMod.cfg`. Byt aldrig namn på en konfigurationsnyckel efter release.

### Spara din data

Implementera `ICustomSaveable<T>` i moddklassen och registrera den en gång med `SonsSaveTools.Register(this)`:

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

- Datan lagras som JSON i sparfilen. Använd enkla typer (tal, strängar, listor, små klasser), aldrig Unity-objekt.
- Ha ett fält `Version` så att du kan migrera gamla sparfiler senare.
- `IncludeInPlayerSave => false` är världsdata, som sparas av värden. `true` är data per spelare, till exempel det spelaren bär på.
- Att registrera två gånger kastar ett undantag, så gör det i din idempotenta `Setup()`.
- Kontrollen av `isClient` spelar roll i flerspelare (se [Flerspelare](#multiplayer)).

### Språk

Spelet finns på 16 språk. Ge dina föremål riktiga namn på varje språk du stöder, med engelska som reserv:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

Det aktuella språket är `LocalizationSettings.SelectedLocale?.Identifier.Code`. Sidrubriker i ritningsboken och namn på konstruktioner slås också upp i tabellen **Items**. Utan en pluralpost lägger spelet bara till ett ”s” ([lokalisering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Eget UI

SonsSdk innehåller **SUI**, ett UI-verktyg för paneler och inställningar, och du kan också bygga Unity UI (canvas, TextMeshPro) själv. Läs kokbokens [avsnitt om UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) innan din första panel: `RegisterNewPanel(id, true)` har en bugg i inmatningslåset som lämnar alla tangenter låsta efter att panelen stängts, och fixen beskrivs där. Quick Inventory är ett komplett exempel på ett 2D-UI.

# Flerspelare

Spelare förväntar sig co-op. En modd som bara fungerar i enspelarläget, ger klienter en sämre version eller får spelare att kopplas från, får dåliga recensioner.

### Roller

| Du är | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Enspelarläge | false | false | false |
| Värd | true | true | false |
| Dedikerad server | true | true | false (och det finns ingen lokal spelare) |
| Klient | true | false | true |

”Är det jag som bestämmer?” är `!BoltNetwork.isClient`: true i enspelarläget, hos värden och på en dedikerad server. Använd det, inte `isServer`, annars fungerar funktionen inte i enspelarläget.

### Upplägget som fungerar: värden bestämmer

1. **Värden äger tillståndet**: positioner, innehåll, timers, sparad data.
2. **Klienter skickar förfrågningar** till värden. Värden kontrollerar dem, tillämpar dem och skickar ut resultatet till alla.
3. **Varje spelare kör det visuella lokalt** utifrån tillståndet den tar emot: modeller, partiklar, ljud.
4. **Skicka hela tillståndet, inte ändringar.** ”Den här lådan har 7” klarar ett förlorat eller upprepat meddelande; ”+1” gör det inte.
5. **Spelare som ansluter sent frågar.** En klient skickar ”hej” i `OnGameStart` och värden svarar med hela tillståndet. Värden skickar också ut till alla när något ändras. Skicka aldrig ut på en timer: en klient som fortfarande laddar tappar de meddelandena och Bolt kastar fel.
6. **Varje spelare behöver modden.** Skriv det i README och på moddsidan.

### Egna meddelanden

Ärv från `Packets.NetEvent` och registrera den en gång med `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` är antalet byte du skriver. Läs tillbaka dem i samma ordning.
- Mål: `OnlyServer` (till värden), `Others`, `Everyone` eller en enskild anslutning.
- **Värden tar inte emot sina egna utskick**: tillämpa ändringen lokalt själv. I enspelarläget gör `Send` ingenting, och därför hanterar `Request` det fallet direkt.
- `from` är avsändarens anslutning hos värden, och `null` när värden själv är avsändaren.

Den kompletta versionen med hej, tillstånd och förfrågan är [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

För effekter som består av många delar (sprut, kast, skräp), skicka **ett** litet meddelande med indata och ett slumpfrö. Varje spelare simulerar samma visuella effekt utifrån fröet, och bara ägaren tillämpar resultatet i spelet.

### Nätverksobjekt

Grundspelets konstruktioner, ritningar och föremål som placeras via spelets egna system replikeras av sig själva. Ett helt nytt nätverksobjekt behöver en prefab med en `BoltEntity`, ett unikt prefab-id och `EntityManager.RegisterPrefab` **hos varje spelare**.

En klient som ansluter tar emot objekt **medan den fortfarande laddar**. Om ditt prefab-id inte är registrerat då kopplas klienten från direkt efter att den anslutit. Lösningen är att registrera från en Harmony-prefix på `Bolt.PrefabDatabase.Find`, så att registreringen sker i samma ögonblick som Bolt frågar första gången ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Inaktivera aldrig (`SetActive(false)`) ett objekt som har en Bolt-entitet i scenen. Det kopplas loss för gott och sessionen hamnar i desynk. Dölj dess renderers och colliders i stället.

### Sparfiler i flerspelare

En klient har sin egen sparfil och laddar **varje** registrerad sparbar när den ansluter, även världsdata. Därför avbryter `Load` direkt när `BoltNetwork.isClient`: annars återställer klienten inaktuella kopior av värdens objekt.

### Andra spelares händer

Andra spelare ser ditt eget föremål i handen bara om deras kopia av din avatar känner till dess prop. Lägg till den i en prefix på `CoopPlayerRemoteSetup.AddHeldItem` ([föremål i handen](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Dedikerade servrar

- Sätt `"platform": "Universal"` i manifestet.
- Kom ihåg att `OnSdkInitialized` inte körs där (den idempotenta `Setup()` från [Så är en modd uppbyggd](#anatomy) täcker det).
- Kontrollera `!LoaderEnvironment.IsDedicatedServer` innan du rör `LocalPlayer`, eftersom en server inte har någon spelare.
- RedLoader 0.8 körs inte på Linux-servrar i Docker.

Mer: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Prestanda

Spelet pressar redan många datorer till gränsen. En modd som kostar 1 ms per frame, eller fryser i 100 ms en gång per sekund, märks och avinstalleras. Spelare beskriver periodiska sökningar som ”hackar som en klocka”.

| Operation | Kostnad i en vanlig värld |
| --- | --- |
| Laddade objekt | ungefär 2,3 miljoner |
| `Object.FindObjectsOfType<T>()` | ungefär 135 ms per anrop |
| `Resources.FindObjectsOfTypeAll<T>()` | ungefär 145 ms per anrop |
| ett interop-anrop | ungefär 1 µs |

Reglerna:

1. **Sök aldrig igenom scenen varje frame eller på en timer.** Få veta om objekt via hooks i stället: en postfix på deras `Awake` eller `Start` lägger till dem i din lista. Gör en sökning under laddningen för det som redan finns.
2. **Begränsa arbetet per frame billigt.** Kontrollera avståndet i kvadrat till spelaren några gånger per sekund, och gör bara raycasts och tungt arbete när spelaren är nära eller håller ditt verktyg.
3. **Cacha det du härleder** från speldata (föremålsdata, ikoner, material, namn).
4. **Allokera ingenting i heta kodvägar**: ingen LINQ, inga closures eller strängformatering per frame.
5. **Rita inte om UI som inte har ändrats**, och skicka nätverksmeddelanden vid ändring, inte på en timer.
6. **Gör tunga förberedelser under laddningen**, aldrig under de första sekunderna av spelandet eller i konstruktorn.

För att mäta, ta tid på den misstänkta koden med en `Stopwatch` över många körningar, och jämför frametiden med modden på och av på samma plats, med blicken åt samma håll. Ett hack varje sekund betyder en timer med en sökning, en konstant kostnad betyder arbete per frame, och ett hack när en meny öppnas betyder att UI byggs.

Mer: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Testa

Att det kompilerar bevisar ingenting. De flesta buggar i SotF-moddar syns bara i det körande spelet: felaktiga typkonverteringar, modeller som laddas några frames för sent, hooks som aldrig körs, timing i flerspelare.

### Säkerheten först

- Testa på **kopior** av sparfiler, på en separat sparplats. Aldrig på en sparfil du spelar.
- Om ett test ändrar spelets språk, en inställning eller en fil, ändra tillbaka det. Språkinställningen delas av alla kopior av spelet på datorn.
- Ta bort test-dll:er och utvecklingsmoddar från `Mods/` när du är klar.

### Loopen

1. `dotnet build`, som kopierar modden till spelet.
2. Starta spelet med `--savegame <test slot>`. Det når världen på ungefär 80 s.
3. Prova funktionen.
4. Läs `Latest.log`: dina rader och eventuella undantag.
5. Titta på det, eller ta en skärmbild om det är visuellt. ”Loggen säger att det fungerade” och ”det ser rätt ut” är olika kontroller.
6. Stäng spelet, ändra koden, upprepa.

`<GameDir>/boot.txt` kör konsolkommandon vid varje världsladdning, ett per rad (till exempel `godmode on`). I konsolen hjälper grundspelets kommandon som `godmode` och `settimeofday` dig att förbereda en scen.

### Automatiska kontroller

För logik du testar om och om igen, skriv en liten **testmodd** som refererar till din modds dll, väntar på världen i en korutin, kontrollerar resultatet, skriver `[test] PASS` eller `[test] FAIL` till loggen och avslutar spelet. Håll den utanför din release.

För snabba experiment utan att starta om spelet innehåller sotf-mods-skill en **live-brygga** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): en utvecklingsmodd som laddar en ny experiment-dll i det körande spelet på ungefär 5 sekunder. Den kör bara experiment; din egen modd kräver fortfarande en omstart.

### Vad du ska testa

- En ny värld och en befintlig sparfil.
- Spara, avsluta till skrivbordet och ladda; spara sedan, gå till huvudmenyn och ladda. De beter sig olika.
- Ett fullt inventarie, döden, natten, en grotta om din funktion kan användas där.
- Ett annat språk (och byt sedan tillbaka).
- Inställningar som ändras medan du spelar.
- En session på 10 till 15 minuter utan undantag i loggen. Vissa krascher dyker upp först sent.

### Test i flerspelare

Du behöver en värd och en klient: en vän, en andra dator eller ett andra Steam-konto. Kontrollera vid varje release:

- klienten ser allt som värden ser, och tvärtom;
- klienten kan **använda** funktionen, inte bara titta på den;
- en klient som ansluter till en sparfil som redan innehåller dina objekt kopplas inte från;
- efter att värden sparat och laddat om har ingenting dubblerats eller försvunnit;
- ingen av loggarna visar fel.

Mer: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Kvalitet och finputs

Spelare avgör under den första minuten om en modd känns som en del av spelet. Sons of the Forest har nästan inget HUD och ingen magi, så håll dig till det.

- **Visa, berätta inte.** Inga meddelanden som ”Föremål placerat!” eller ”Modd laddad”. Visa tillståndet i världen: en låda som fylls, en maskin som surrar, en lampa som tänds.
- **Inga magiska mekaniker.** Saker händer av ett skäl som spelaren kan se (ett föremål i en plats, en kabel, vatten, tid som går), inte för att en meny säger det. ”Bygg den och använd den” slår ”tryck K för att få föremål”.
- **Använd spelets egna resurser**: grundspelets modeller, FMOD-ljud, partiklar, interaktionsikoner, tillverkningsmattan, ritningsboken. De passar grafikstilen och ljussättningen utan extra arbete.
- **Namnge saker som spelet gör**: kort och konkret (”Compost Bin”, inte ”Advanced Organic Recycler 3000”), översatt, med engelska som reserv.
- **Klienter får hela funktionen.** Det en spelare ser, ser alla spelare.
- **Få inställningar, bra standardvärden.** Använd SDK:ns inställningssida och spelets egna inmatningshandlingar.
- **Var robust.** Kasta aldrig undantag från en hook eller en uppdateringsloop: fånga felet, logga det en gång, fortsätt köra. Att ta bort din modd får aldrig förstöra en sparfil.
- **Litet avtryck.** Ingen kostnad per frame i viloläge, inga beroenden som spelare måste leta efter.
- **Skriv för spelare.** README säger vad modden gör, hur man använder den i spelet, dess inställningar, språk, stöd för flerspelare och hur man installerar den ([mall](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Skärmbilderna visar funktionen i världen, i bra ljus, utan någons Steam-namn.
- **Håll koden liten och tydlig**: en funktion per fil, tydliga namn, ingen död kod eller kvarglömd testkod.

Mer: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Paketera en release

1. Höj `version` i `manifest.json`.
2. Bygg med `dotnet build -c Release`. Zip-filen skrivs till `ReleaseBuild/MyMod.zip`.
3. Kontrollera zip-filen. Den måste gå att packa upp direkt i spelmappen:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Ingen `.pdb`, inga interop-dll:er, ingen `0Harmony.dll`, ingen UnityExplorer, inga testmoddar.
- Din csproj måste ha `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (mallarna har det redan). Utan det innehåller dll-filen hela sökvägen till din byggmapp, som innehåller ditt Windows-användarnamn.
- Bilder och andra filer kan bäddas in i dll-filen (`<EmbeddedResource Include="Assets\icons.png" />`) och laddas med `AssetLoaders.LoadTextureFromAssembly`.

Mer: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Publicera på SOTF Mods

SOTF Mods är där spelare hittar och laddar ner moddar för RedLoader. En modd har en **moddsida** (namn, beskrivning, bilder, taggar) och **versioner** (en zip-fil och en ändringslogg).

### Din första moddsida

[Skapa ett konto](/register) och [ladda sedan upp en ny modd](/dashboard/new/mod). Ha det här redo:

- ett namn och en sammanfattning på en eller två meningar som nämner stöd för flerspelare;
- en beskrivning (din README fungerar, utan rubriken och bilderna);
- skärmbilder (den första blir miniatyrbilden);
- kategori, taggar och licens;
- rollen i flerspelare: varje spelare behöver den, eller bara på klientsidan;
- zip-filen och den första ändringsloggen.

Sajten läser `manifest.json` från din zip-fil: `id` blir moddens id på sajten och `version` dess första version. Nya moddsidor granskas av en moderator innan de blir publika.

### Uppdateringar

Ladda upp den nya zip-filen som en ny version av samma modd, från [dina moddar](/dashboard/mods) i kontrollpanelen. Behåll samma `id` och höj `version`: att ladda upp den som en ny modd misslyckas, eftersom id:t redan är upptaget. Skriv ändringsloggen **för spelare**, i korta punkter om vad som har ändrats för dem:

```text
- Kompostlådorna visar nu hur fulla de är.
- Fixat: klienter kunde inte öppna lådan i flerspelare.
```

Inga klassnamn och ingen ”refaktorerad kod”.

### Publicera från skript (valfritt)

Sajten har ett API för skapare: skapa en API-nyckel på [API-sidan](/dashboard/api) i din kontrollpanel och läs [guiden till skapar-API:t](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) laddar upp en version och [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) skapar en ny moddsida som utkast, visar sajtens kontroller och skickar in den bara när du ber om det. Båda läser din API-nyckel från miljövariabeln `SOTF_API_KEY`. Klistra aldrig in nyckeln i en fil, på en kommandorad eller i en commit.

### Öppen källkod (rekommenderas)

Ett publikt GitHub-repo med källkoden, README, LICENSE (MIT är vanligt) och ändringsloggen hjälper spelare att lita på modden och hjälper andra moddare att lära sig. Kontrollera före varje push att inget privat finns med: API-nycklar, sökvägar under din Windows-användarmapp, e-postadresser, Steam-namn, sparfiler, loggar, `*.csproj.user`. Använd [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Mer: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Efter release: underhåll

### Versioner och kompatibilitet

- SemVer: patch (`1.0.1`) för rättningar, minor (`1.1.0`) för nya funktioner, major (`2.0.0`) när sparfiler eller inställningar ändras på ett inkompatibelt sätt.
- **Ändra aldrig** ett föremåls-id, recept-id, prefab-id, sparnamn eller konfigurationsnyckel efter release. Sparfiler och spelarnas inställningar beror på dem. Lägg till nya i stället.
- När formatet på din sparade data ändras, höj dess `Version` och konvertera gammal data vid laddning i stället för att kasta den.

### Felrapporter

Be om följande, i den här ordningen:

1. `<GameDir>/_Redloader/Latest.log` från sessionen där det hände. Den skrivs över vid nästa start, så de måste kopiera den innan de startar om. Spelare kan dela den med en privat länk via [Dela loggar](/logs).
2. Deras moddlista och versioner.
3. Enspelare eller flerspelare? Värd, klient eller dedikerad server?
4. Vad de gjorde precis innan.

Loggar kan innehålla spelarens Steam-namn och sökvägar: klistra inte in dem i publika ärenden.

### När spelet eller RedLoader uppdateras

1. Låt RedLoader generera om interop vid nästa start.
2. Bygg om varje modd. Kompileringsfel visar medlemmar som bytt namn eller tagits bort.
3. Testa dina hooks igen. En metod som brukade anropas kan nu vara inlinad.
4. Kontrollera de id:n du är beroende av.
5. Publicera rättade versioner och skriv i ändringsloggen vilken spelversion de rättar.

Om RedLoader själv uppdateras, läs först dess release notes (0.8.0 var en fullständig omskrivning) och höj `loaderVersion` bara om du behöver den nya versionen.

### Lägga ner en modd

Skriv det på moddsidan och i README, låt den senaste fungerande versionen gå att ladda ner och se till att dess sparade data fortfarande går att läsa.

Mer: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Felsökning

| Symptom | Trolig orsak | Lösning |
| --- | --- | --- |
| Ingen knapp MODS på startskärmen | RedLoader laddas inte | Kontrollera att `version.dll` ligger bredvid spelets exe-fil. Vissa Windows-uppdateringar förstör laddningen (RedLoader issue #48). Kontrollera ditt antivirusprogram. |
| De första starterna tar ungefär 9 minuter | Defender skannar de 235 genererade dll-filerna | Lägg till ett undantag i Defender för `<GameDir>`. |
| Din modd finns inte i listan MODS | Manifestet saknas eller ligger i fel mapp, eller `loaderVersion` är högre än den installerade laddaren | `Mods/MyMod.dll` och `Mods/MyMod/manifest.json` med matchande namn, `loaderVersion` `0.8.6`. |
| Laddas inte på en dedikerad server | `platform` är `Client` | Sätt den till `Universal`. |
| Ett konsolkommando gör ingenting | Metoden är inte `static`, eller så är du i flerspelare utan fusk | Gör den `static`. I flerspelare kräver konsolen fusk. |
| Ditt föremål försvinner ur inventariet efter laddning | Registrerat för sent | Registrera i `OnSdkInitialized` och `OnBeforeLoadSave`. |
| En Harmony-patch körs aldrig | Metoden är inlinad (`CallerCount(0)`), eller så patchade du fel överlagring | Bekräfta med en loggrad och patcha sedan anroparen. |
| `NotSupportedException: Method unstripping failed` | Den Unity-metoden är bortskalad ur spelet | Använd ett alternativ. |
| Att jämföra två objekt med `==` misslyckas, `Contains` missar | Il2Cpp-wrappers | Jämför `GetInstanceID()` eller `.Pointer`. |
| Spelet kraschar några minuter efter att du placerat din konstruktion, eller när inventariet öppnas | En av de två buggarna med skräpsamlaren i SonsSdk 0.8.6 | Tillämpa fixarna i [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Alla tangenter förblir låsta efter att din panel stängts | Bugg i SUI:s inmatningslås | Se kokbokens [avsnitt om UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui). |
| En klient ansluter och kopplas från direkt | Ett av dina prefab-id:n för Bolt är inte registrerat medan klienten laddar | Registrera från en prefix på `PrefabDatabase.Find` (se [Flerspelare](#multiplayer)). |
| En klient ser dubbletter av dina objekt efter att ha anslutit | Världsdata laddades från klientens egen sparfil | Avbryt direkt i `Load` när `BoltNetwork.isClient`. |
| Klienter ser funktionen men kan inte använda den | Handlingen körs bara lokalt hos värden | Skicka en förfrågan till värden (se [Flerspelare](#multiplayer)). |
| Spelet hackar varje sekund | En periodisk sökning i scenen | Använd hooks och listor (se [Prestanda](#performance)). |
| Interaktionsikonen visas aldrig | `refresh` var inte `true`, eller så har spelaren stängt av GUI:t | `CreateLinkUi(..., true)`. Om GUI:t är avstängt i spelets inställningar kan ingen moddikon visas. |
| Ett föremålsnamn visas som en nyckel, eller pluralformen är fel | Lokaliseringsposter saknas | `ItemsTable.AddEntry` för `I_<id>` och `I_<id>_PLURAL`. |
| Ditt Windows-användarnamn syns i dll-filen | Release-bygget bäddar in sökvägen till pdb-filen | `DebugType none` i Release. |
| Spelet öppnas på ett annat språk efter ett test | Ett test ändrade den delade språkinställningen | Byt tillbaka och anropa `PlayerPrefs.Save()`. |
| Spelet dör utan något användbart i `Latest.log` | En krasch i maskinkoden | Kontrollera `ErrorLog.log`, `Player.log` och programloggen i Windows Loggboken (händelserna 1000 och 1026). |

# Lär dig av riktiga moddar

De här fem moddarna har öppen källkod (MIT) och följer allt i den här guiden. Att läsa riktig, fungerande kod är det snabbaste sättet att lära sig.

| Modd | Vad den visar |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Klonade verktyg med sammansatta modeller, återanvändning av en konstruktion från grundspelet, egna ritningar, övertagande av kokkärlet, tillväxt och väder, nätverk där värden bestämmer med återbetalning, 16 språk |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Ett fiskeminispel: föremål och props i handen, upptäckt av vatten och vågor, en fiskelina, FMOD-loopar, en troféhållare, synk av enbart det kosmetiska, stöd för dedikerade servrar |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Ta kontroll över en NPC:s AI, gång med root motion, poser, en väska för att ge föremål, order via tactipad, ett rep, ögonblicksbilder och förfrågningar i flerspelare |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Föremål med egna ikoner, en ritningskonstruktion, elektricitet och kablar, återanvändning av en riktig enhet från spelet, Bolt-prefabs, världstillstånd där värden bestämmer |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Ett komplett 2D-UI: canvas, TextMeshPro, scrollning, dra och släpp, tillverkning från kod, övertagande av inventarietangenten, 16 språk |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) listar varje teknik som de här moddarna använder, med länkar till exakt fil och metod.

Resurser från gemenskapen:

- [RedLoaders dokumentation](https://tonimacaroni.github.io/RedLoader/)
- [Handledningar från gemenskapen](https://imaxel0.github.io/sotf-mods-tutorials/) (kapitlen om SUI, AssetBundles och Harmony). Obs: `LocalPlayer` finns i `TheForest.Utils`, debugkommandon måste vara `static`, och de manuella stegen för att lägga till `Sons.dll` behövs inte med mallen.

Om du arbetar med en AI-kodagent, ge den [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): det är samma kunskap, skriven för agenter.

# Ordlista

| Term | Betydelse |
| --- | --- |
| **IL2CPP** | Unitys sätt att leverera C# som maskinkod. Anledningen till att spelets kod inte går att läsa. |
| **Interop, wrappers** | Genererade C#-klasser som speglar spelets klasser och skickar vidare anrop till maskinkoden. |
| **RedLoader** | Modd-laddaren för Sons of the Forest. |
| **SonsSdk** | RedLoaders SDK för det här spelet: `SonsMod`, händelser och hjälpfunktioner för föremål, sparfiler, UI och nätverk. |
| **Harmony, prefix, postfix** | Biblioteket för hooks, kod som körs före en metod i spelet, och kod som körs efter den. |
| **Bolt** | Spelets bibliotek för flerspelare. |
| **Värd, klient, dedikerad server** | Spelaren som är värd, en spelare som ansluter, en server utan lokal spelare. |
| **Värden bestämmer** | Bara värden ändrar det delade tillståndet; klienterna frågar. |
| **`NetEvent`, paket** | Ett eget nätverksmeddelande från SonsSdk. |
| **Bolt-entitet, prefab-id** | Ett nätverksobjekt och numret som identifierar dess typ hos varje spelare. |
| **`ItemData`** | Definitionen av ett föremål: id, namn, flaggor, modeller. |
| **Layout item group** | Modellen av ett föremål på inventarie- eller tillverkningsmattan. |
| **Ritning, crafting node** | En konstruktion från ritningsboken, och dess spökbild som spelaren fyller med ingredienser. |
| **LinkUi** | Spelets interaktionsikon (tangenten som visas på objekt). |
| **FMOD-händelse** | Ett ljud i spelet, med namn som `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | RedLoaders logg för den aktuella sessionen, i `<GameDir>/_Redloader/`. |
| **SemVer** | Versionsnummer i formen major.minor.patch. |

# Checklista för release

Kopiera den här till varje release.

- [ ] Fungerar i enspelarläget, som värd och som klient, och klienten kan använda funktionen, inte bara se den.
- [ ] En klient som ansluter till en sparfil som redan har dina objekt kopplas inte från.
- [ ] Spara, avsluta och ladda, spara sedan, gå till menyn och ladda: ingenting dubblerat eller förlorat.
- [ ] Inga undantag i `Latest.log` efter en session på 10 till 15 minuter.
- [ ] Ingen mätbar kostnad per frame i viloläge, inget periodiskt hackande.
- [ ] Ingen spam av HUD-text; tillståndet visas i världen med grundspelets ikoner, ljud och modeller.
- [ ] Varje synlig text översatt, med engelska som reserv.
- [ ] SDK:ns kraschfixar tillämpade om du använder egna ritningar eller `ItemBuilder.AddInventoryItem`.
- [ ] `version` höjd, `loaderVersion` `0.8.6`, `platform` korrekt, `id` oförändrat.
- [ ] Rätt struktur i zip-filen: ingen pdb, inga interop-dll:er, inga lokala sökvägar i dll-filen.
- [ ] README och ändringslogg för spelare skrivna.
- [ ] Testmoddar, utvecklingsmoddar och testsparfiler borttagna; spelets inställningar återställda.
- [ ] Repot kontrollerat för nycklar, sökvägar, e-postadresser och Steam-namn före push.
