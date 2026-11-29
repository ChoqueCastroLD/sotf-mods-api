---
title: "Mods maken voor Sons of the Forest: de complete gids"
description: "Maak een mod voor Sons of the Forest met RedLoader en SonsSdk: installatie, je eerste mod, Harmony, Il2Cpp, multiplayer, testen en publiceren op SOTF Mods."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Deze gids brengt je van een pc zonder tools naar een verzorgde mod die in multiplayer werkt en die spelers van SOTF Mods downloaden. Daarna laat hij zien hoe je de mod werkend houdt. Lees hem de eerste keer op volgorde; spring later naar het deel dat je nodig hebt.

Je moet eenvoudige C# kunnen lezen. Kennis van de binnenkant van Unity, reverse engineering of netwerkcode is niet nodig: de gids legt elk onderwerp uit op het moment dat je het voor het eerst nodig hebt.

Alles hier is gecontroleerd met **RedLoader 0.8.6** en de huidige Steam-build van de game. De uitgebreidere, technischere versie van elk deel staat in de [sotf-mods-skill-repository](https://github.com/ChoqueCastroLD/sotf-mods-skill), gelinkt aan het eind van elke sectie.

De korte versie, als je eerst het hele traject wilt zien:

1. Installeer de game, [RedLoader](#setup) en de .NET SDK.
2. Maak een project vanuit de template en [build je eerste mod](#first-mod). Dat kost ongeveer tien minuten.
3. Zoek met dnSpyEx en UnityExplorer de gameklassen die je nodig hebt en [hook ze met Harmony](#harmony).
4. [Laat de mod werken in multiplayer](#multiplayer) en [test hem](#testing) in een echte sessie.
5. [Pak de zip in](#packaging) en [publiceer hem op SOTF Mods](#publishing).

# Hoe modden voor Sons of the Forest werkt

Sons of the Forest is een Unity-game die met **IL2CPP** is gebouwd: de C#-code van de ontwikkelaars is omgezet naar C++ en gecompileerd tot native machinecode (`GameAssembly.dll`). Dat heeft twee gevolgen die je steeds zult merken:

- Er is **geen C#-code van de game om te lezen**. Je ziet de namen van klassen, velden en methodes, maar niet wat de methodes doen.
- Je C#-code kan niet rechtstreeks met native code praten. Dat gaat via **interop-wrappers**: gegenereerde C#-klassen met dezelfde namen als de klassen van de game, waarvan de methodes elke aanroep doorgeven aan de native game.

Vier onderdelen maken modden mogelijk:

| Onderdeel | Wat het is |
| --- | --- |
| **RedLoader** | De modloader, een fork van MelonLoader. Hij wordt bij het opstarten in de game geïnjecteerd, genereert de interop-wrappers voor de code van de game en laadt je mod. |
| **SonsSdk** | De SDK van RedLoader voor deze game. Je krijgt een basisklasse voor je mod (`SonsMod`), lifecycle-events en hulpfuncties voor items, saves, instellingen, UI, geluid, blueprints en netwerk. |
| **HarmonyX** | Een bibliotheek die methodes van de game hookt, zodat je code ervoor of erna draait, of ze vervangt. Wordt meegeleverd met RedLoader. |
| **Photon Bolt** | De multiplayerbibliotheek van de game. Multiplayermods gebruiken hem via de packet-hulpfuncties van SonsSdk. |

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

Het platform is stabiel: de laatste contentpatch van de game was op 15 januari 2025 en RedLoader 0.8.6 (februari 2025) is de laatste release. Wat je vandaag leert en bouwt, blijft werken tenzij een van beide wordt bijgewerkt (zie [Na de release](#maintenance)).

# Je pc voorbereiden

### De game

Installeer Sons of the Forest via Steam. De standaardmap is:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Deze gids noemt die map `<GameDir>`. Heb je de game ergens anders geïnstalleerd, gebruik dan je eigen pad overal waar je `<GameDir>` ziet.

### RedLoader

1. Download `Redloader.zip` van de [RedLoader-releases](https://github.com/ToniMacaroni/RedLoader/releases).
2. Pak hem uit in `<GameDir>`. Je hebt nu een map `_Redloader`, `version.dll` en `doorstop_config.ini` naast de exe van de game.
3. Start de game. De eerste start genereert de interop-wrappers (235 dll's) en duurt een paar minuten. Duurt het veel langer (rond de 9 minuten), dan scant Windows Defender elke gegenereerde dll: voeg in Defender een uitzondering toe voor `<GameDir>`.
4. In het titelscherm zie je nu een knop **MODS**. Dan werkt RedLoader.

De installer RedManager, gelinkt vanuit de [RedLoader-documentatie](https://tonimacaroni.github.io/RedLoader/), doet hetzelfde en kan ook extra's installeren. Spelers volgen dezelfde stappen in onze [installatiegids](/install).

Wil je een logvenster zien terwijl de game draait, zet dan `show_console = true` in `<GameDir>/UserData/_Redloader.cfg`.

### Ontwikkeltools

| Tool | Waarom je hem nodig hebt |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 of nieuwer | Bouwt je mod. Mods targeten `net6`, en nieuwere SDK's (tot en met 10) bouwen ze zonder problemen. |
| Een C#-editor | Visual Studio, Rider of VS Code met de C#-extensie. Alles wat een `.csproj` kan openen. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Bekijk de klassen, velden en methodesignaturen van de game in een venster. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Decompileer SonsSdk en RedLoader. Dat is gewone C#, dus je kunt precies lezen wat elke hulpfunctie doet. |
| UnityExplorer_Sons 4.9.4 (optioneel) | Een inspector in de game: blader door live objecten, lees en bewerk velden, voer C# uit. F7 zet hem aan en uit. Alleen voor ontwikkeling; laat je mod er nooit van afhangen. |
| Git en een GitHub-account (optioneel) | Versiebeheer en een openbare repo voor de broncode. |
| Python 3 (optioneel) | Alleen als je vanuit scripts wilt publiceren (zie [Publiceren](#publishing)). |

### Waar alles staat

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

Savegames, Unity's eigen log (`Player.log`) en de game-instellingen staan in `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. De singleplayer-saveslots zijn de genummerde mappen in `Saves\<steamid>\SinglePlayer\`.

Meer: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Je eerste mod

### Het project aanmaken

Er zijn twee manieren. Kies er een.

**A. De officiële template**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` is je gamemap, `-c false` laat de opmerkingen van de template weg. Daarna:

- verwijder `Config.cs`, `MyModUi.cs` en de map `run` als je nog geen instellingen of UI nodig hebt;
- haal de regel `$schema` uit `manifest.json` (die URL geeft een 404);
- houd `MyMod.csproj.user` buiten git, want daarin staat je lokale gamepad.

**B. De templates van sotf-mods-skill**

Kopieer de bestanden uit [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) naar een nieuwe map en hernoem `MyMod` overal: bestandsnamen, de namespace, de `id` in het manifest en de netwerk-id in `Net.cs`. Hernoem `gitignore.template` naar `.gitignore`. Dit project bouwt zonder waarschuwingen en bevat al de patronen voor saves, de update-loop en multiplayer die later in deze gids terugkomen.

### De code schrijven

Vervang de modklasse door dit:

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

Wat elke regel doet:

- `SonsMod` is de basisklasse waar RedLoader naar zoekt.
- `HarmonyPatchAll = true` past automatisch elke Harmony-patch in je project toe (zie [Harmony](#harmony)).
- `OnSdkInitialized` draait één keer, als het titelscherm klaar is. `OnGameStart` draait elke keer dat een wereld klaar is met laden.
- `RLog.Msg` schrijft naar `_Redloader/Latest.log`. Begin elke regel met de naam van je mod, zodat je hem terugvindt.
- `[DebugCommand]` voegt een consolecommando toe. De methode **moet `static` zijn**. 392 is de item-id van een stok.

### Bouwen en starten

```text
dotnet build
```

De build kopieert `MyMod.dll` naar `<GameDir>/Mods/` en `manifest.json` naar `<GameDir>/Mods/MyMod/`. Daarna:

1. Start de game. Je mod staat in het menu **MODS** van het titelscherm.
2. Open `<GameDir>/_Redloader/Latest.log` en zoek naar `[MyMod] SDK ready`.
3. Laad een wereld. `[MyMod] world loaded` verschijnt in de log.
4. Druk op **F1** om de console te openen, typ `givesticks` en druk op Enter. Er verschijnen vijf stokken in je inventaris.

**Mods worden niet live herladen.** Na elke wijziging: sluit de game, build en start hem opnieuw.

Om sneller in een wereld te komen, voeg je `--savegame <slot>` toe aan de opstartopties van de game in Steam (klik met rechts op de game, dan Eigenschappen, dan Opstartopties). `<slot>` is de mapnaam van een singleplayer-savegame. Maak een aparte savegame om te testen; test nooit op een savegame die je belangrijk vindt.

Handige buildvarianten:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Meer: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Anatomie van een mod

### De bestanden

| Bestand | Rol |
| --- | --- |
| `MyMod.csproj` | Het project. Verwijst naar RedLoader, SonsSdk, Harmony en de interop-dll's van de game in `<GameDir>` met `Private=false`, zodat geen van die bestanden in je build wordt gekopieerd. |
| `Directory.Build.targets` | Kopieert de mod na elke build naar de game. In Release maakt hij ook de zip die spelers installeren. |
| `manifest.json` | Vertelt RedLoader wat je mod is. |
| `MyMod.cs` | De modklasse. |
| meer `.cs`-bestanden | Eén functie per bestand naarmate de mod groeit. |

Commit of verspreid nooit de interop-dll's uit `_Redloader/Game`. Die worden op de pc van elke speler gegenereerd.

### Het manifest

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

- RedLoader leest `Mods/<dll name>/manifest.json`, dus de mapnaam moet gelijk zijn aan de naam van de dll.
- `id` is uniek, zonder spaties, en verandert na de release nooit meer. SOTF Mods herkent je mod eraan: een nieuwe versie moet dezelfde `id` houden, en een nieuwe mod kan geen `id` gebruiken die al bezet is.
- `version` volgt SemVer (`1.2.3`).
- `loaderVersion` wordt gecontroleerd: een mod die een nieuwere loader vraagt dan de geïnstalleerde, wordt geweigerd. Gebruik `0.8.6`.
- `platform`: `Client` (de standaard) laadt niet op een dedicated server, `Server` laadt niet in de game van een speler, en `Universal` laadt op allebei.
- `dependencies` bevat de id's van mods zonder welke de jouwe niet kan draaien. Laat het weg als die er niet zijn.

### De lifecycle

| Stap | Wanneer hij draait | Gebruik hem voor |
| --- | --- | --- |
| constructor | als de mod wordt geladen | flags zoals `HarmonyPatchAll = true`, verder niets |
| `OnInitializeMod()` | vroeg, voordat er gameobjecten bestaan | instellingen aanmaken |
| `OnSdkInitialized()` | **één keer**, in het titelscherm | items, geluiden, saves, netwerkpackets en de instellingen-UI registreren |
| `OnGameStart()` | **elke** keer dat een wereld wordt geladen | voorbereiding per wereld waarvoor de speler nodig is |
| `OnSonsSceneInitialized(scene)` | bij elke gamescène (`Title`, `Loading`, `Game`) | je state resetten als de speler teruggaat naar het titelscherm |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | vlak voordat een savegame wordt geladen | alles registreren wat de savegame moet kunnen vinden (je items) |

Drie timingfeiten die de meeste beginnersbugs veroorzaken:

- **`LocalPlayer.IsInWorld` is false** zolang de inventaris, het blueprintboek of een menu open is, tijdens cutscenes (de intro duurt ongeveer 45 s) en na de dood. Logica die moet blijven draaien (timers, machines) kan er niet van afhangen.
- **`OnSdkInitialized` draait nooit op een dedicated server**, want een server heeft geen titelscherm. Zet je registratie in een methode `Setup()` die de tweede keer niets doet, en roep die aan vanuit `OnSdkInitialized`, `OnBeforeLoadSave` en `OnGameStart`.
- **Statische velden blijven bestaan** als je teruggaat naar het titelscherm en een andere wereld laadt. Reset ze in `OnSonsSceneInitialized(ESonsScene.Title)`, anders lekken gegevens van de ene wereld naar de volgende.

Het skelet in [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) laat alle drie zien: een idempotente `Setup()`, een reset in het titelscherm, een save en een update-loop die vier keer per seconde draait en de game niet kan laten crashen.

Meer: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# De weg vinden in de code van de game

Hier gaat de meeste tijd in zitten: uitzoeken welke klasse wat doet. De interop-dll's bevatten **alleen namen en signaturen**. De bodies van methodes zijn stubs die native code aanroepen, dus een decompiler laat zien wat er bestaat, niet hoe het werkt.

De gouden regel: **roep nooit een API aan die je niet hebt gezien** in een dump of in de draaiende game. Namen die logisch klinken, kloppen vaak niet. De speler is bijvoorbeeld `TheForest.Utils.LocalPlayer`, niet iets in de namespace `Sons`.

### De signaturen lezen

- Open de dll's in `<GameDir>/_Redloader/Game` met **dnSpyEx**. De meeste gameplaycode zit in `Sons.dll`; kijk ook in `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` en `bolt`.
- Of gebruik de tool TypeDump in [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) om snel te zoeken vanaf de opdrachtregel: members van een type, types waarvan de naam een woord bevat, methodes met een bepaalde naam.
- Private velden van gameklassen verschijnen als public properties met dezelfde naam (`_recipeDatabase`), dus je kunt ze lezen en schrijven.
- Elke interop-methode heeft een attribuut `[CallerCount(n)]`. **`CallerCount(0)` is een waarschuwing**: de native code roept die methode misschien nooit direct aan (ze is in de aanroepers ge-inlined), dus een hook erop draait misschien nooit.

### De draaiende game bekijken

- **UnityExplorer** (F7) toont de live scène, ook objecten die de game tussen scènes bewaart. Gebruik hem om te zien hoe een object is opgebouwd (welk child de collider, het model en de netwerkcomponent heeft) en om veldwaarden te lezen terwijl je speelt.
- De SDK-commando's in de console helpen ook: `dump items` schrijft elk item naar een tekstbestand in `<GameDir>`.
- Wil je weten *wanneer* iets draait of *welke* waarde iets heeft tijdens een actie, schrijf dan een **probe**: een kleine Harmony-patch die de aanroep en de argumenten logt. Voer de actie uit in de game en lees de log.

### De SDK lezen

SonsSdk en RedLoader zijn gewone managed C#. Decompileer ze (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`) om precies te zien wat een hulpfunctie doet en wanneer een event wordt afgevuurd.

### Schrijf het op

Houd in je project een notitiebestand bij met elk feit dat je hebt gecontroleerd: het type, het veld, wat het doet en hoe je het hebt gecontroleerd. Zo voorkom je het makkelijkst dat je een uur zoekwerk herhaalt.

Meer: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# De game aanpassen met Harmony

Met Harmony draait je code wanneer de game een van zijn methodes aanroept:

- een **postfix** draait na de methode en kan het resultaat lezen of wijzigen;
- een **prefix** draait ervoor en kan het origineel overslaan door `false` terug te geven.

Met `HarmonyPatchAll = true` in je constructor wordt elke klasse met `[HarmonyPatch]` toegepast als de mod laadt.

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

`__instance` is het object waarvan de methode draaide. Argumenten zijn beschikbaar via hun naam, en de returnwaarde als `ref T __result`.

Regels:

- **Filter eerst.** Een hook draait voor elk object van dat type, ook vanilla-objecten en objecten van andere mods. Controleer in de eerste regel dat het *jouw* item of object is, en laat al het andere ongemoeid.
- **Houd hooks op hete methodes klein.** Elke aanroep gaat van native code naar de jouwe. Geen allocaties, geen zoekacties.
- **Wordt een patch nooit uitgevoerd**, dan is de methode misschien in de aanroepers ge-inlined (`CallerCount(0)`). Bevestig het met een log en patch dan de aanroeper.
- Methodes met gegenereerde namen (expliciete interface-implementaties) patch je via hun naam als string, bijvoorbeeld `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Gebruik prefixes en postfixes. Transpilers bewerken de code van de wrapper, niet de native code, dus ze doen niet wat je verwacht.

Meer: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: de regels die je uren schelen

"Het compileert maar crasht" betekent bijna altijd dat een van deze regels is overtreden.

1. **Een wrapper is niet het object.** `GetComponent`, `transform.parent` en lijstindexers geven elke keer een *nieuwe* wrapper terug. `a == b` kan false zijn voor hetzelfde object, en `HashSet`, keys van een `Dictionary`, `Contains` en `Distinct` vergelijken wrappers. Vergelijk en gebruik als key `GetInstanceID()` of `.Pointer`.
2. **Null-checks gebruiken Unity's `==`.** Een vernietigd Unity-object is geen C#-null: schrijf `if (go == null)`, niet `go is null` of `go?.x`.
3. **Cast met `TryCast<T>()`.** C# `is` en `as` zien alleen het gedeclareerde type van de wrapper. Een `Component` die eigenlijk een `ItemRenderable` is, heeft `c.TryCast<ItemRenderable>()` nodig (null als hij dat niet is).
4. **Collecties van de game zijn Il2Cpp-collecties** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` werkt; kopieer ze voor LINQ eerst naar een gewone `List<T>`.
5. **Cast delegates expliciet**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Events van de game zijn beschikbaar als methodes `add_X` en `remove_X`.
6. **Maak Il2Cpp-structs aan met `new X()`**, nooit met `default`: `default` wrapt niets en gooit een exception als de game het leest.
7. **Coroutines** zijn gewone `IEnumerator`-methodes die je start met `.RunCoro()` (uit `RedLoader`). `yield return null` wacht één frame. Zo "wacht je een frame" nadat je iets hebt gespawnd.
8. **Bewerk kopieën terwijl ze inactief zijn.** `Object.Instantiate` van een actieve prefab voert meteen zijn `Awake` uit, met de waarden van het origineel. Instantieer onder een inactieve parent, wijzig de velden en activeer hem daarna.
9. **Vermijd eigen MonoBehaviour-klassen.** Geïnjecteerde klassen zijn onzichtbaar voor de garbage collector van de game: objecten waar alleen zij naar verwijzen, worden vrijgegeven en de game crasht minuten later native. Gebruik gewone C#-klassen die door de update-loop worden aangestuurd, bewaar gameobjecten in statische lijsten en gebruik hooks om te weten wanneer objecten verschijnen.
10. **Sommige Unity-methodes zijn uit de game gestript**, ook al compileren ze. Een aanroep gooit `NotSupportedException: Method unstripping failed`. Probeer het één keer en zorg voor een alternatief.
11. **Elke interop-aanroep kost ongeveer 1 µs.** Cache in loops wat je leest.

Meer: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Bouwstenen

Korte versies van wat de meeste mods nodig hebben. Elk onderdeel linkt naar het gecontroleerde recept in het [cookbook](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), en de [voorbeeldmods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) laten elk onderdeel zien in een gepubliceerde mod.

### De speler en de inventaris

`TheForest.Utils.LocalPlayer` is de lokale speler: `Transform`, `MainCamTr` (de camera), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Als de inventaris vol is, laat `DropFakeItem(id, n)` het overschot vallen als pickup. Itemgegevens komen uit `ItemDatabaseManager.ItemById(id)`. Veelgebruikte id's: stok 392, steen 393, touw 403, draad 418, ducttape 419, vis 436, kookpot 517. `ItemTools.Identifiers` in de SDK heeft een benoemde constante voor elk vanilla-item.

### Je eigen item

De mooiste items zijn **klonen van een vanilla-item** met een nieuwe id, naam en beschrijving:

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

- Registreer het in `OnSdkInitialized` **en** in `OnBeforeLoadSave`, beschermd met `ItemTools.IsItemRegistered(MyId)`. Registreer je het alleen in `OnGameStart`, dan verdwijnt het item uit de inventaris als een savegame direct na het opstarten wordt geladen.
- Kies id's ver van de vanilla-id's (allemaal onder 1000) en van de id's van andere mods. Verander ze na de release nooit meer.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` is de snelle manier: het kloont een veer en gebruikt je eigen icoon.
- Om *zichtbaar* te zijn, heeft een item ook modellen nodig: op de inventarismat, in de hand (lokale en externe spelers) en als pickup in de wereld. Voor elk daarvan staat een recept in de [itemsectie](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) van het cookbook.

### Een craftingrecept

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Bouw het één keer, en sla het over als de receptendatabase al een recept voor je resultaat heeft: recepten blijven bestaan als je teruggaat naar het titelscherm. Het resultaat heeft ook een model op de craftingmat nodig ([crafting](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Bouwbare structuren (blueprints)

`CustomBlueprintManager` van SonsSdk maakt van een model een blueprint die de speler uit het blueprintboek plaatst en stuk voor stuk bouwt, net als vanilla-structuren. Elk deel van het model met een `StructureCraftingNodeIngredient` is één ingrediënt dat de speler toevoegt.

Twee dingen zijn verplicht:

- de **SDK-crashfix**: SonsSdk 0.8.6 heeft een bug waardoor een interne lijst wordt vrijgegeven en de game crasht als een structuur wordt geplaatst. De oplossing is één regel die die lijst in een statisch veld bewaart;
- registratie **voordat structuren uit een savegame laden**, of in multiplayer voordat de server ze stuurt.

Beide staan in [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer en Garden Beds (de compostbakken) zijn volledige voorbeelden.

### Geluid

De game gebruikt FMOD en heeft ongeveer 5700 geluidsevents. Hergebruik die voordat je eigen audio meelevert:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Geluiden in een loop, toonhoogte, eventnamen vinden en je eigen geluidsbestanden (`SoundTools`) staan in [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Particles en effecten

`ImpactEffectManager.SpawnSurfaceImpactObject` spawnt de eigen inslageffecten van de game voor aarde, water, vonken en hout. Je kunt ook in code een `ParticleSystem` bouwen met een vanilla-materiaal ([particles](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Input

Lees de eigen acties van de game, zodat de toetsindeling van de speler wordt gerespecteerd:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` is de linkermuisknop, `SecondaryAction` de rechter, `Take` is E indrukken, `Open` is E ingedrukt houden, `Reload` is R ([input](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Interactie-iconen

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` toont het eigen toetsicoon van de game op een object, hetzelfde dat spelers zien bij vanilla-pickups en deuren. Geef `true` mee als laatste argument, anders verschijnt er niets. Id's en eigen iconen: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Instellingen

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

Roep `Config.Init()` aan in `OnInitializeMod`, en daarna `SettingsRegistry.CreateSettings(this, null, typeof(Config));` in `OnSdkInitialized`. Spelers krijgen een instellingenpagina onder **MODS**, opgeslagen in `UserData/MyMod.cfg`. Hernoem na de release nooit een configkey.

### Je gegevens opslaan

Implementeer `ICustomSaveable<T>` op je modklasse en registreer hem één keer met `SonsSaveTools.Register(this)`:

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

- De gegevens worden als JSON in de savegame bewaard. Gebruik eenvoudige types (getallen, strings, lijsten, kleine klassen), nooit Unity-objecten.
- Houd een veld `Version` bij, zodat je oude savegames later kunt migreren.
- `IncludeInPlayerSave => false` betekent wereldgegevens, opgeslagen door de host. `true` betekent gegevens per speler, zoals wat de speler bij zich draagt.
- Twee keer registreren gooit een exception, dus doe het in je idempotente `Setup()`.
- De check op `isClient` is belangrijk in multiplayer (zie [Multiplayer](#multiplayer)).

### Talen

De game is beschikbaar in 16 talen. Geef je items echte namen in elke taal die je ondersteunt, met Engels als fallback:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

De huidige taal is `LocalizationSettings.SelectedLocale?.Identifier.Code`. Paginatitels van het blueprintboek en namen van structuren worden ook in de tabel **Items** opgezocht. Zonder meervoudsvermelding plakt de game er gewoon een "s" achter ([localization](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Eigen UI

SonsSdk bevat **SUI**, een UI-toolkit voor panelen en instellingen, en je kunt ook zelf Unity UI bouwen (canvas, TextMeshPro). Lees de [UI-sectie](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) van het cookbook voor je eerste paneel: `RegisterNewPanel(id, true)` heeft een input-lock-bug waardoor alle toetsen geblokkeerd blijven nadat het paneel sluit, en de oplossing staat daar beschreven. Quick Inventory is een volledig voorbeeld van een 2D-UI.

# Multiplayer

Spelers verwachten co-op. Een mod die alleen in singleplayer werkt, clients een mindere versie geeft of spelers laat disconnecten, krijgt slechte reviews.

### Rollen

| Je bent | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Singleplayer | false | false | false |
| Host | true | true | false |
| Dedicated server | true | true | false (en er is geen lokale speler) |
| Client | true | false | true |

"Ben ik de baas?" is `!BoltNetwork.isClient`: true in singleplayer, op de host en op een dedicated server. Gebruik dat, niet `isServer`, anders werkt de functie niet in singleplayer.

### Het ontwerp dat werkt: de host is leidend

1. **De host is eigenaar van de state**: posities, inhoud, timers, opgeslagen gegevens.
2. **Clients sturen verzoeken** naar de host. De host controleert ze, past ze toe en broadcast het resultaat.
3. **Elke speler draait de visuals lokaal** op basis van de state die hij ontvangt: modellen, particles, geluiden.
4. **Stuur de hele state, geen wijzigingen.** "Deze bak bevat 7" overleeft een verloren of dubbel bericht; "+1" niet.
5. **Late joiners vragen erom.** Een client stuurt "hallo" in `OnGameStart` en de host antwoordt met de volledige state. De host broadcast ook telkens als er iets verandert. Broadcast nooit op een timer: een client die nog laadt, mist die berichten en Bolt geeft fouten.
6. **Elke speler heeft de mod nodig.** Zeg dat in de README en op de modpagina.

### Eigen berichten

Maak een subklasse van `Packets.NetEvent` en registreer die één keer met `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` is het aantal bytes dat je schrijft. Lees ze in dezelfde volgorde terug.
- Doelen: `OnlyServer` (naar de host), `Others`, `Everyone` of één verbinding.
- **De host ontvangt zijn eigen broadcasts niet**: pas de wijziging zelf lokaal toe. In singleplayer doet `Send` niets; daarom handelt `Request` dat geval direct af.
- `from` is de verbinding van de afzender op de host, en `null` als de host zelf de afzender is.

De volledige versie met hallo, state en verzoek is [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Voor effecten die uit veel delen bestaan (sprays, worpen, brokstukken) stuur je **één** klein bericht met de invoer en een random seed. Elke speler simuleert met die seed dezelfde visuals, en alleen de eigenaar past het gameplayresultaat toe.

### Netwerkobjecten

Vanilla-structuren, blueprints en pickups die via de eigen systemen van de game worden geplaatst, repliceren vanzelf. Een volledig nieuw netwerkobject heeft een prefab met een `BoltEntity` nodig, een unieke prefab-id, en `EntityManager.RegisterPrefab` **bij elke speler**.

Een client die joint, ontvangt objecten **terwijl hij nog laadt**. Is je prefab-id dan nog niet geregistreerd, dan wordt de client direct na het joinen gedisconnect. De oplossing is registreren vanuit een Harmony-prefix op `Bolt.PrefabDatabase.Find`, zodat de registratie gebeurt op het moment dat Bolt er voor het eerst om vraagt ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Deactiveer (`SetActive(false)`) nooit een object in de scène dat een Bolt-entity heeft. Het raakt dan voorgoed losgekoppeld en de sessie raakt uit sync. Verberg in plaats daarvan de renderers en colliders.

### Savegames in multiplayer

Een client heeft zijn eigen savegame en laadt bij het joinen **elke** geregistreerde saveable, ook wereldgegevens. Daarom stopt `Load` meteen als `BoltNetwork.isClient`: anders herstelt de client verouderde kopieën van de objecten van de host.

### De handen van andere spelers

Andere spelers zien je eigen vastgehouden item alleen als hun kopie van jouw avatar de prop kent. Voeg hem toe in een prefix op `CoopPlayerRemoteSetup.AddHeldItem` ([held item](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Dedicated servers

- Zet `"platform": "Universal"` in het manifest.
- Onthoud dat `OnSdkInitialized` daar niet draait (de idempotente `Setup()` uit [Anatomie van een mod](#anatomy) vangt dat op).
- Controleer `!LoaderEnvironment.IsDedicatedServer` voordat je `LocalPlayer` aanraakt, want een server heeft geen speler.
- RedLoader 0.8 draait niet op Linux-Docker-servers.

Meer: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Prestaties

De game zet veel pc's al aan hun grens. Een mod die 1 ms per frame kost, of eens per seconde 100 ms vastloopt, valt op en wordt verwijderd. Spelers beschrijven periodieke scans als "haperen als een klok".

| Bewerking | Kosten in een normale wereld |
| --- | --- |
| Geladen objecten | ongeveer 2,3 miljoen |
| `Object.FindObjectsOfType<T>()` | ongeveer 135 ms per aanroep |
| `Resources.FindObjectsOfTypeAll<T>()` | ongeveer 145 ms per aanroep |
| één interop-aanroep | ongeveer 1 µs |

De regels:

1. **Doorzoek de scène nooit per frame of op een timer.** Leer objecten in plaats daarvan kennen via hooks: een postfix op hun `Awake` of `Start` voegt ze toe aan je lijst. Doe tijdens het laden één zoekactie naar wat al bestaat.
2. **Begrens werk per frame met goedkope checks.** Controleer een paar keer per seconde de gekwadrateerde afstand tot de speler, en doe raycasts en zwaar werk alleen als de speler dichtbij is of je tool vasthoudt.
3. **Cache wat je afleidt** uit gamegegevens (itemgegevens, iconen, materialen, namen).
4. **Alloceer niets in hete paden**: geen LINQ, closures of stringopmaak per frame.
5. **Teken UI die niet is veranderd niet opnieuw**, en stuur netwerkberichten bij een wijziging, niet op een timer.
6. **Doe zware voorbereiding tijdens het laden**, nooit in de eerste seconden van het spelen of in de constructor.

Om te meten, time je de verdachte code met een `Stopwatch` over veel runs, en vergelijk je de frametijd met de mod aan en uit op dezelfde plek, in dezelfde kijkrichting. Een hapering elke seconde wijst op een timer met een scan, constante kosten op werk per frame, en een hapering bij het openen van een menu op het opbouwen van UI.

Meer: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Testen

Compileren bewijst niets. De meeste bugs in SotF-mods verschijnen pas in de draaiende game: verkeerde casts, modellen die een paar frames te laat laden, hooks die nooit worden uitgevoerd, timing in multiplayer.

### Eerst veiligheid

- Test op **kopieën** van savegames, in een apart slot. Nooit op een savegame waarmee je speelt.
- Verandert een test de taal van de game, een instelling of een bestand, zet het dan terug. De taalinstelling wordt gedeeld door elke kopie van de game op de pc.
- Haal testdll's en ontwikkelmods uit `Mods/` als je klaar bent.

### De cyclus

1. `dotnet build`, dat de mod naar de game kopieert.
2. Start de game met `--savegame <test slot>`. Hij is in ongeveer 80 s in de wereld.
3. Probeer de functie.
4. Lees `Latest.log`: je eigen regels en eventuele exceptions.
5. Bekijk het, of maak een screenshot als het iets visueels is. "De log zegt dat het werkte" en "het ziet er goed uit" zijn verschillende controles.
6. Sluit de game, pas de code aan, herhaal.

`<GameDir>/boot.txt` voert bij elke wereld die laadt consolecommando's uit, één per regel (bijvoorbeeld `godmode on`). In de console helpen vanilla-commando's zoals `godmode` en `settimeofday` je om een situatie klaar te zetten.

### Automatische controles

Voor logica die je steeds opnieuw test, schrijf je een kleine **testmod** die naar de dll van je mod verwijst, in een coroutine op de wereld wacht, het resultaat controleert, `[test] PASS` of `[test] FAIL` naar de log schrijft en de game afsluit. Houd hem buiten je release.

Voor snelle experimenten zonder de game te herstarten, bevat sotf-mods-skill een **live bridge** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): een ontwikkelmod die in ongeveer 5 seconden een nieuwe experiment-dll in de draaiende game laadt. Hij draait alleen experimenten; voor je mod zelf moet je de game nog steeds herstarten.

### Wat je test

- Een nieuwe wereld en een bestaande savegame.
- Opslaan, afsluiten naar het bureaublad en laden; daarna opslaan, naar het hoofdmenu gaan en laden. Dat gedraagt zich verschillend.
- Een volle inventaris, de dood, de nacht, een grot als je functie daar bruikbaar is.
- Een andere taal (en daarna terugzetten).
- Instellingen die tijdens het spelen worden gewijzigd.
- Een sessie van 10 tot 15 minuten zonder exceptions in de log. Sommige crashes komen pas laat.

### Multiplayertests

Je hebt een host en een client nodig: een vriend, een tweede pc of een tweede Steam-account. Controleer bij elke release:

- de client ziet alles wat de host ziet, en andersom;
- de client kan de functie **gebruiken**, niet alleen bekijken;
- een client die joint op een savegame waarin je objecten al staan, wordt niet gedisconnect;
- na opslaan en opnieuw laden als host is er niets dubbel of verdwenen;
- geen van beide logs toont fouten.

Meer: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Kwaliteit en afwerking

Spelers beslissen in de eerste minuut of een mod aanvoelt als onderdeel van de game. Sons of the Forest heeft bijna geen HUD en geen magie, dus sluit daarbij aan.

- **Laat het zien, vertel het niet.** Geen meldingen als "Item geplaatst!" of "Mod geladen". Toon de state in de wereld: een bak die vol raakt, een machine die zoemt, een lamp die aangaat.
- **Geen magische mechanieken.** Dingen gebeuren om een reden die de speler kan zien (een item in een slot, een draad, water, tijd die verstrijkt), niet omdat een menu dat zegt. "Bouw het en gebruik het" is beter dan "druk op K voor items".
- **Gebruik de eigen assets van de game**: vanilla-modellen, FMOD-geluiden, particles, interactie-iconen, de craftingmat, het blueprintboek. Ze passen vanzelf bij de stijl en de belichting.
- **Geef dingen namen zoals de game dat doet**: kort en concreet ("Compost Bin", niet "Advanced Organic Recycler 3000"), vertaald, met Engels als fallback.
- **Clients krijgen de volledige functie.** Wat één speler ziet, ziet elke speler.
- **Weinig instellingen, goede standaardwaarden.** Gebruik de instellingenpagina van de SDK en de eigen inputacties van de game.
- **Wees robuust.** Gooi nooit een exception vanuit een hook of een update-loop: vang de fout af, log hem één keer en ga door. Je mod verwijderen mag nooit een savegame beschadigen.
- **Kleine voetafdruk.** Geen framekosten als er niets gebeurt, geen afhankelijkheden waar spelers naar moeten zoeken.
- **Schrijf voor spelers.** De README zegt wat de mod doet, hoe je hem in de game gebruikt, welke instellingen en talen er zijn, of hij multiplayer ondersteunt en hoe je hem installeert ([template](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Screenshots tonen de functie in de wereld, met goed licht, zonder iemands Steam-naam.
- **Houd de code klein en duidelijk**: één functie per bestand, duidelijke namen, geen dode code of achtergebleven testcode.

Meer: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Een release inpakken

1. Verhoog `version` in `manifest.json`.
2. Bouw met `dotnet build -c Release`. De zip wordt geschreven naar `ReleaseBuild/MyMod.zip`.
3. Controleer de zip. Hij moet direct in de gamemap uitgepakt kunnen worden:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Geen `.pdb`, geen interop-dll's, geen `0Harmony.dll`, geen UnityExplorer, geen testmods.
- Je csproj moet `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` bevatten (de templates hebben dat al). Zonder die regel bevat de dll het volledige pad van je buildmap, inclusief je Windows-gebruikersnaam.
- Afbeeldingen en andere bestanden kun je in de dll insluiten (`<EmbeddedResource Include="Assets\icons.png" />`) en laden met `AssetLoaders.LoadTextureFromAssembly`.

Meer: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Publiceren op SOTF Mods

Op SOTF Mods vinden en downloaden spelers RedLoader-mods. Een mod heeft een **modpagina** (naam, beschrijving, afbeeldingen, tags) en **versies** (een zip en een changelog).

### Je eerste modpagina

[Maak een account aan](/register) en [upload daarna een nieuwe mod](/dashboard/new/mod). Zorg dat je dit klaar hebt:

- een naam en een samenvatting van een of twee zinnen die vermeldt of multiplayer wordt ondersteund;
- een beschrijving (je README werkt, zonder de titel en de afbeeldingen);
- screenshots (de eerste is de thumbnail);
- categorie, tags en licentie;
- de multiplayerrol: elke speler heeft hem nodig, of alleen client-side;
- de zip en de eerste changelog.

De site leest `manifest.json` uit je zip: de `id` wordt de id van de mod op de site en de `version` de eerste versie. Nieuwe modpagina's worden door een moderator gecontroleerd voordat ze openbaar worden.

### Updates

Upload de nieuwe zip als nieuwe versie van dezelfde mod, via [je mods](/dashboard/mods) in het dashboard. Houd dezelfde `id` en verhoog de `version`: uploaden als nieuwe mod mislukt, omdat de id al bezet is. Schrijf de changelog **voor spelers**, in korte punten over wat er voor hen is veranderd:

```text
- Compostbakken laten nu zien hoe vol ze zijn.
- Opgelost: clients konden de bak in multiplayer niet openen.
```

Geen klassenamen en geen "code gerefactord".

### Publiceren vanuit scripts (optioneel)

De site heeft een API voor makers: maak een API-key aan op de [API-pagina](/dashboard/api) van je dashboard en lees de [API-gids voor makers](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) uploadt een versie en [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) maakt een nieuwe modpagina aan als concept, toont de controles van de site en dient hem pas in als jij dat vraagt. Beide lezen je API-key uit de omgevingsvariabele `SOTF_API_KEY`. Plak de key nooit in een bestand, een opdrachtregel of een commit.

### Open source (aanbevolen)

Een openbare GitHub-repo met de broncode, README, LICENSE (MIT is gebruikelijk) en changelog helpt spelers de mod te vertrouwen en helpt andere modders te leren. Controleer voor elke push dat er niets privés in staat: API-keys, paden onder je Windows-gebruikersmap, e-mailadressen, Steam-namen, savegames, logs, `*.csproj.user`. Gebruik [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Meer: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Na de release: onderhoud

### Versies en compatibiliteit

- SemVer: patch (`1.0.1`) voor fixes, minor (`1.1.0`) voor nieuwe functies, major (`2.0.0`) als savegames of instellingen op een incompatibele manier veranderen.
- **Verander nooit** een item-id, recept-id, prefab-id, savenaam of configkey na de release. Savegames en de instellingen van spelers hangen ervan af. Voeg in plaats daarvan nieuwe toe.
- Verandert je saveformaat, verhoog dan de `Version` en zet oude gegevens bij het laden om in plaats van ze weg te gooien.

### Bugmeldingen

Vraag, in deze volgorde, om:

1. `<GameDir>/_Redloader/Latest.log` van de sessie waarin het gebeurde. Die wordt bij de volgende start overschreven, dus spelers moeten hem kopiëren voordat ze herstarten. Ze kunnen hem delen met een privélink via [Logs delen](/logs).
2. Hun modlijst en versies.
3. Singleplayer of multiplayer? Host, client of dedicated server?
4. Wat ze vlak daarvoor deden.

Logs kunnen de Steam-naam en paden van de speler bevatten: plak ze niet in openbare issues.

### Als de game of RedLoader wordt bijgewerkt

1. Laat RedLoader bij de volgende start de interop opnieuw genereren.
2. Bouw elke mod opnieuw. Compileerfouten tonen hernoemde of verwijderde members.
3. Test je hooks opnieuw. Een methode die vroeger werd aangeroepen, kan nu ge-inlined zijn.
4. Controleer de id's waarvan je afhankelijk bent.
5. Publiceer gerepareerde versies en vermeld in de changelog voor welke gameversie ze zijn.

Wordt RedLoader zelf bijgewerkt, lees dan eerst de release notes (0.8.0 was een volledige herschrijving) en verhoog `loaderVersion` alleen als je de nieuwe versie nodig hebt.

### Een mod stopzetten

Vermeld het op de modpagina en in de README, houd de laatste werkende versie downloadbaar en zorg dat de savegegevens leesbaar blijven.

Meer: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Problemen oplossen

| Symptoom | Waarschijnlijke oorzaak | Oplossing |
| --- | --- | --- |
| Geen knop MODS in het titelscherm | RedLoader laadt niet | Controleer of `version.dll` naast de exe van de game staat. Sommige Windows-updates breken het laden (RedLoader-issue #48). Controleer je virusscanner. |
| De eerste starts duren ongeveer 9 minuten | Defender scant de 235 gegenereerde dll's | Voeg in Defender een uitzondering toe voor `<GameDir>`. |
| Je mod staat niet in de lijst MODS | Manifest ontbreekt of staat in de verkeerde map, of `loaderVersion` is hoger dan de geïnstalleerde loader | `Mods/MyMod.dll` en `Mods/MyMod/manifest.json` met overeenkomende namen, `loaderVersion` `0.8.6`. |
| Wordt niet geladen op een dedicated server | `platform` is `Client` | Zet het op `Universal`. |
| Een consolecommando doet niets | De methode is niet `static`, of je zit in multiplayer zonder cheats | Maak hem `static`. In multiplayer heeft de console cheats nodig. |
| Je item verdwijnt na het laden uit de inventaris | Te laat geregistreerd | Registreer in `OnSdkInitialized` en `OnBeforeLoadSave`. |
| Een Harmony-patch wordt nooit uitgevoerd | De methode is ge-inlined (`CallerCount(0)`), of je hebt de verkeerde overload gepatcht | Bevestig het met een logregel en patch dan de aanroeper. |
| `NotSupportedException: Method unstripping failed` | Die Unity-methode is uit de game gestript | Gebruik een alternatief. |
| Twee objecten vergelijken met `==` mislukt, `Contains` vindt niets | Il2Cpp-wrappers | Vergelijk `GetInstanceID()` of `.Pointer`. |
| De game crasht minuten na het plaatsen van je structuur, of bij het openen van de inventaris | Een van de twee garbage-collectorbugs van SonsSdk 0.8.6 | Pas de fixes toe uit [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Alle toetsen blijven geblokkeerd nadat je paneel sluit | Input-lock-bug van SUI | Zie de [UI-sectie](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) van het cookbook. |
| Een client joint en wordt meteen gedisconnect | Een van je Bolt-prefab-id's is niet geregistreerd terwijl de client laadt | Registreer vanuit een prefix op `PrefabDatabase.Find` (zie [Multiplayer](#multiplayer)). |
| Een client ziet na het joinen dubbele versies van je objecten | Wereldgegevens geladen uit de eigen savegame van de client | Stop meteen in `Load` als `BoltNetwork.isClient`. |
| Clients zien de functie maar kunnen hem niet gebruiken | De actie draait alleen lokaal op de host | Stuur een verzoek naar de host (zie [Multiplayer](#multiplayer)). |
| De game hapert elke seconde | Een periodieke scan van de scène | Gebruik hooks en lijsten (zie [Prestaties](#performance)). |
| Het interactie-icoon verschijnt nooit | `refresh` was niet `true`, of de speler heeft de GUI uitgezet | `CreateLinkUi(..., true)`. Staat de GUI uit in de game-instellingen, dan kan geen enkele mod een icoon tonen. |
| Een itemnaam verschijnt als key, of het meervoud klopt niet | Ontbrekende vertaalvermeldingen | `ItemsTable.AddEntry` voor `I_<id>` en `I_<id>_PLURAL`. |
| Je Windows-gebruikersnaam staat in de dll | De Release-build sluit het pdb-pad in | `DebugType none` in Release. |
| De game opent na een test in een andere taal | Een test heeft de gedeelde taalinstelling gewijzigd | Zet hem terug en roep `PlayerPrefs.Save()` aan. |
| De game crasht zonder iets bruikbaars in `Latest.log` | Een native crash | Bekijk `ErrorLog.log`, `Player.log` en het Toepassingslogboek in Windows Logboeken (events 1000 en 1026). |

# Leer van echte mods

Deze vijf mods zijn open source (MIT) en volgen alles uit deze gids. Echte, werkende code lezen is de snelste manier om te leren.

| Mod | Wat hij laat zien |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Gekloonde tools met samengestelde modellen, een vanilla-structuur hergebruiken, eigen blueprints, de kookpot overnemen, groei en weer, netwerkcode waarin de host leidend is met terugbetalingen, 16 talen |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Een vis-minigame: items en props in de hand, water- en golfdetectie, een vislijn, FMOD-loops, een trofeehouder, sync van alleen cosmetica, ondersteuning voor dedicated servers |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | De AI van een NPC overnemen, lopen met root motion, poses, een tas om items te geven, opdrachten via de tactipad, een touw, snapshots en verzoeken in multiplayer |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Items met eigen iconen, een blueprintstructuur, elektriciteit en bedrading, een echt apparaat uit de game hergebruiken, Bolt-prefabs, wereldstate waarin de host leidend is |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Een volledige 2D-UI: canvas, TextMeshPro, scrollen, slepen en neerzetten, craften vanuit code, de inventaristoets overnemen, 16 talen |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) somt elke techniek op die deze mods gebruiken, met links naar het exacte bestand en de exacte methode.

Bronnen uit de community:

- [RedLoader-documentatie](https://tonimacaroni.github.io/RedLoader/)
- [Communitytutorials](https://imaxel0.github.io/sotf-mods-tutorials/) (hoofdstukken over SUI, AssetBundles en Harmony). Let op: `LocalPlayer` staat in `TheForest.Utils`, debugcommando's moeten `static` zijn, en de handmatige stappen om `Sons.dll` toe te voegen zijn niet nodig met de template.

Werk je met een AI-codeeragent, geef hem dan [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): dat is dezelfde kennis, geschreven voor agents.

# Woordenlijst

| Term | Betekenis |
| --- | --- |
| **IL2CPP** | De manier waarop Unity C# als native code uitlevert. De reden dat de code van de game niet te lezen is. |
| **Interop, wrappers** | Gegenereerde C#-klassen die de klassen van de game nabootsen en aanroepen doorgeven aan native code. |
| **RedLoader** | De modloader voor Sons of the Forest. |
| **SonsSdk** | De SDK van RedLoader voor deze game: `SonsMod`, events en hulpfuncties voor items, saves, UI en netwerk. |
| **Harmony, prefix, postfix** | De hookbibliotheek, code die vóór een methode van de game draait, en code die erna draait. |
| **Bolt** | De multiplayerbibliotheek van de game. |
| **Host, client, dedicated server** | De speler die host, een speler die joint, een server zonder lokale speler. |
| **Host-authoritative** | Alleen de host wijzigt de gedeelde state; clients vragen erom. |
| **`NetEvent`, packet** | Een eigen netwerkbericht van SonsSdk. |
| **Bolt-entity, prefab-id** | Een netwerkobject en het nummer dat het type ervan bij elke speler identificeert. |
| **`ItemData`** | De definitie van een item: id, namen, flags, modellen. |
| **Layout item group** | Het model van een item op de inventaris- of craftingmat. |
| **Blueprint, crafting node** | Een structuur uit het blueprintboek, en de spookversie ervan die de speler met ingrediënten vult. |
| **LinkUi** | Het interactie-icoon van de game (de toets die op objecten verschijnt). |
| **FMOD-event** | Een geluid van de game, met een naam als `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | De log van RedLoader voor de huidige sessie, in `<GameDir>/_Redloader/`. |
| **SemVer** | Versienummers in de vorm major.minor.patch. |

# Releasechecklist

Kopieer dit bij elke release.

- [ ] Werkt in singleplayer, als host en als client, en de client kan de functie gebruiken, niet alleen zien.
- [ ] Een client die joint op een savegame waarin je objecten al staan, wordt niet gedisconnect.
- [ ] Opslaan, afsluiten en laden, daarna opslaan, naar het menu en laden: niets dubbel of verdwenen.
- [ ] Geen exceptions in `Latest.log` na een sessie van 10 tot 15 minuten.
- [ ] Geen meetbare framekosten in rust, geen periodiek haperen.
- [ ] Geen HUD vol tekstmeldingen; state getoond in de wereld met vanilla-iconen, -geluiden en -modellen.
- [ ] Elke zichtbare tekst vertaald, met Engels als fallback.
- [ ] SDK-crashfixes toegepast als je eigen blueprints of `ItemBuilder.AddInventoryItem` gebruikt.
- [ ] `version` verhoogd, `loaderVersion` `0.8.6`, `platform` correct, `id` ongewijzigd.
- [ ] Zip-indeling correct: geen pdb, geen interop-dll's, geen lokale paden in de dll.
- [ ] README en changelog voor spelers geschreven.
- [ ] Testmods, ontwikkelmods en testsavegames verwijderd; de instellingen van de game hersteld.
- [ ] Repo gecontroleerd op keys, paden, e-mailadressen en Steam-namen voor het pushen.
