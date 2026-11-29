---
title: "Tworzenie modów do Sons of the Forest: kompletny poradnik"
description: "Zrób mod do Sons of the Forest z RedLoaderem i SonsSdk: konfiguracja, pierwszy mod, Harmony, Il2Cpp, tryb wieloosobowy, testy, pakowanie i publikacja na SOTF Mods."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Ten poradnik prowadzi cię od komputera bez żadnych narzędzi do dopracowanego moda gotowego na tryb wieloosobowy, który gracze pobierają z SOTF Mods, a potem pokazuje, jak utrzymać go w działaniu. Za pierwszym razem czytaj po kolei; później przechodź od razu do potrzebnej części.

Powinieneś umieć czytać podstawowy C#. Nie musisz znać wnętrza Unity, inżynierii wstecznej ani programowania sieciowego: poradnik wyjaśnia każdą z tych rzeczy wtedy, gdy po raz pierwszy jest potrzebna.

Wszystko tutaj zostało sprawdzone na **RedLoader 0.8.6** i obecnym buildzie gry ze Steama. Bardziej szczegółowa, techniczna wersja każdej części jest w [repozytorium sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), podlinkowanym na końcu każdej sekcji.

Wersja skrócona, jeśli najpierw chcesz zobaczyć całą drogę:

1. Zainstaluj grę, [RedLoader](#setup) i .NET SDK.
2. Utwórz projekt z szablonu i [zbuduj swój pierwszy mod](#first-mod). Zajmuje to około dziesięciu minut.
3. Znajdź potrzebne klasy gry za pomocą dnSpyEx i UnityExplorer i [podepnij się pod nie przez Harmony](#harmony).
4. [Spraw, żeby mod działał w trybie wieloosobowym](#multiplayer) i [przetestuj go](#testing) w prawdziwej sesji.
5. [Spakuj zip](#packaging) i [opublikuj go na SOTF Mods](#publishing).

# Jak działa modowanie Sons of the Forest

Sons of the Forest to gra na Unity zbudowana z użyciem **IL2CPP**: kod C# twórców został przekonwertowany na C++ i skompilowany do natywnego kodu maszynowego (`GameAssembly.dll`). Ma to dwie konsekwencje, które będziesz odczuwać cały czas:

- **Nie ma kodu C# gry do przeczytania**. Widzisz nazwy klas, pól i metod, ale nie to, co te metody robią.
- Twój kod C# nie może bezpośrednio rozmawiać z kodem natywnym. Przechodzi przez **wrappery interop**: wygenerowane klasy C# o tych samych nazwach co klasy gry, których metody przekazują każde wywołanie do natywnej gry.

Modowanie umożliwiają cztery elementy:

| Element | Czym jest |
| --- | --- |
| **RedLoader** | Loader modów, fork MelonLoadera. Jest wstrzykiwany do gry przy jej starcie, generuje wrappery interop dla kodu gry i wczytuje twój mod. |
| **SonsSdk** | SDK RedLoadera dla tej gry. Daje ci klasę bazową moda (`SonsMod`), zdarzenia cyklu życia i pomocnicze narzędzia do przedmiotów, zapisów, ustawień, UI, dźwięków, blueprintów i sieci. |
| **HarmonyX** | Biblioteka, która podpina się pod metody gry, żeby twój kod uruchamiał się przed nimi lub po nich albo je zastępował. Jest dołączona do RedLoadera. |
| **Photon Bolt** | Biblioteka gry do trybu wieloosobowego. Mody sieciowe korzystają z niej przez pomocnicze narzędzia do pakietów z SonsSdk. |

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

Platforma jest stabilna: ostatnia łatka z nową zawartością wyszła 15 stycznia 2025, a RedLoader 0.8.6 (luty 2025) to ostatnie wydanie. To, czego się dziś nauczysz i co zbudujesz, będzie działać, dopóki któreś z nich się nie zaktualizuje (zobacz [Po wydaniu](#maintenance)).

# Przygotuj komputer

### Gra

Zainstaluj Sons of the Forest ze Steama. Domyślny folder to:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

W tym poradniku nazywamy go `<GameDir>`. Jeśli zainstalowałeś grę gdzie indziej, wszędzie tam, gdzie widzisz `<GameDir>`, użyj swojej ścieżki.

### RedLoader

1. Pobierz `Redloader.zip` z [wydań RedLoadera](https://github.com/ToniMacaroni/RedLoader/releases).
2. Rozpakuj go do `<GameDir>`. Obok exe gry masz teraz folder `_Redloader`, `version.dll` i `doorstop_config.ini`.
3. Uruchom grę. Pierwsze uruchomienie generuje wrappery interop (235 plików dll) i trwa kilka minut. Jeśli trwa znacznie dłużej (około 9 minut), Windows Defender skanuje każdy wygenerowany dll: dodaj w Defenderze wyjątek dla `<GameDir>`.
4. Na ekranie tytułowym powinien pojawić się przycisk **MODS**. To znaczy, że RedLoader działa.

Instalator RedManager, podlinkowany w [dokumentacji RedLoadera](https://tonimacaroni.github.io/RedLoader/), robi to samo i może też zainstalować dodatki. Gracze wykonują te same kroki w naszym [poradniku instalacji](/install).

Żeby widzieć okno z logiem podczas gry, ustaw `show_console = true` w `<GameDir>/UserData/_Redloader.cfg`.

### Narzędzia programistyczne

| Narzędzie | Do czego jest potrzebne |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 lub nowszy | Buduje twój mod. Mody celują w `net6`, a nowsze SDK (do 10) bez problemu je budują. |
| Edytor C# | Visual Studio, Rider albo VS Code z rozszerzeniem C#. Cokolwiek, co otwiera `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Przeglądanie klas, pól i sygnatur metod gry w oknie. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Dekompilacja SonsSdk i RedLoadera. To zwykły C#, więc możesz dokładnie przeczytać, co robi każde narzędzie pomocnicze. |
| UnityExplorer_Sons 4.9.4 (opcjonalnie) | Inspektor w grze: przeglądanie żywych obiektów, odczyt i edycja pól, uruchamianie C#. Włączasz i wyłączasz go klawiszem F7. Tylko do pracy nad modem; twój mod nigdy nie może od niego zależeć. |
| Git i konto na GitHubie (opcjonalnie) | Kontrola wersji i publiczne repozytorium z kodem. |
| Python 3 (opcjonalnie) | Tylko jeśli chcesz publikować ze skryptów (zobacz [Publikacja](#publishing)). |

### Gdzie co jest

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

Zapisy gry, własny log Unity (`Player.log`) i ustawienia gry są w `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Sloty zapisów gry jednoosobowej to ponumerowane foldery w `Saves\<steamid>\SinglePlayer\`.

Więcej: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Twój pierwszy mod

### Utwórz projekt

Są dwa sposoby. Wybierz jeden.

**A. Oficjalny szablon**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` to folder gry, `-c false` pomija komentarze szablonu. Następnie:

- usuń `Config.cs`, `MyModUi.cs` i folder `run`, jeśli na razie nie potrzebujesz ustawień ani UI;
- usuń linię `$schema` z `manifest.json` (ten adres zwraca 404);
- nie dodawaj `MyMod.csproj.user` do gita, bo zapisuje lokalną ścieżkę do gry.

**B. Szablony z sotf-mods-skill**

Skopiuj pliki z [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) do nowego folderu i wszędzie zmień `MyMod` na swoją nazwę: w nazwach plików, w przestrzeni nazw, w `id` manifestu i w identyfikatorze sieciowym w `Net.cs`. Zmień nazwę `gitignore.template` na `.gitignore`. Ten projekt buduje się bez ostrzeżeń i od razu zawiera wzorce zapisu, pętli aktualizacji i trybu wieloosobowego używane dalej w tym poradniku.

### Napisz go

Zastąp klasę moda tym kodem:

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

Co robi każda linia:

- `SonsMod` to klasa bazowa, której szuka RedLoader.
- `HarmonyPatchAll = true` automatycznie nakłada każdy patch Harmony z twojego projektu (zobacz [Harmony](#harmony)).
- `OnSdkInitialized` uruchamia się raz, gdy ekran tytułowy jest gotowy. `OnGameStart` uruchamia się za każdym razem, gdy świat skończy się wczytywać.
- `RLog.Msg` zapisuje do `_Redloader/Latest.log`. Zaczynaj każdą linię od nazwy moda, żeby łatwo ją znaleźć.
- `[DebugCommand]` dodaje komendę konsoli. Metoda **musi być `static`**. 392 to id przedmiotu patyka.

### Zbuduj i uruchom

```text
dotnet build
```

Build kopiuje `MyMod.dll` do `<GameDir>/Mods/`, a `manifest.json` do `<GameDir>/Mods/MyMod/`. Następnie:

1. Uruchom grę. Twój mod jest na liście w menu **MODS** na ekranie tytułowym.
2. Otwórz `<GameDir>/_Redloader/Latest.log` i poszukaj `[MyMod] SDK ready`.
3. Wczytaj świat. W logu pojawi się `[MyMod] world loaded`.
4. Naciśnij **F1**, żeby otworzyć konsolę, wpisz `givesticks` i naciśnij Enter. W ekwipunku pojawi się pięć patyków.

**Mody nie przeładowują się w locie.** Po każdej zmianie: zamknij grę, zbuduj mod, uruchom grę ponownie.

Żeby szybciej trafić do świata, dodaj `--savegame <slot>` do opcji uruchamiania gry w Steamie (kliknij grę prawym przyciskiem, potem Właściwości, potem Opcje uruchamiania). `<slot>` to nazwa folderu zapisu gry jednoosobowej. Zrób osobny zapis do testów; nigdy nie testuj na zapisie, na którym ci zależy.

Przydatne warianty builda:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Więcej: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Budowa moda

### Pliki

| Plik | Rola |
| --- | --- |
| `MyMod.csproj` | Projekt. Odwołuje się do RedLoadera, SonsSdk, Harmony i dll interop gry z `<GameDir>` z `Private=false`, więc żaden z nich nie jest kopiowany do twojego builda. |
| `Directory.Build.targets` | Po każdym buildzie kopiuje mod do gry. W konfiguracji Release tworzy też zip, który instalują gracze. |
| `manifest.json` | Mówi RedLoaderowi, czym jest twój mod. |
| `MyMod.cs` | Klasa moda. |
| kolejne pliki `.cs` | Jedna funkcja na plik, w miarę jak mod rośnie. |

Nigdy nie commituj ani nie rozpowszechniaj dll interop z `_Redloader/Game`. Są generowane na komputerze każdego gracza.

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

- RedLoader czyta `Mods/<nazwa dll>/manifest.json`, więc nazwa folderu musi być taka sama jak nazwa dll.
- `id` jest unikalne, bez spacji i nigdy się nie zmienia po wydaniu. SOTF Mods rozpoznaje po nim twój mod: nowa wersja musi mieć to samo `id`, a nowy mod nie może użyć `id`, które jest już zajęte.
- `version` stosuje SemVer (`1.2.3`).
- `loaderVersion` jest sprawdzane: mod, który wymaga nowszego loadera niż zainstalowany, zostaje odrzucony. Użyj `0.8.6`.
- `platform`: `Client` (domyślnie) nie wczytuje się na serwerze dedykowanym, `Server` nie wczytuje się w grze gracza, a `Universal` wczytuje się w obu.
- `dependencies` zawiera id modów, bez których twój nie może działać. Pomiń je, jeśli takich nie ma.

### Cykl życia

| Etap | Kiedy się uruchamia | Do czego go używać |
| --- | --- | --- |
| konstruktor | przy wczytaniu moda | flagi takie jak `HarmonyPatchAll = true`, nic więcej |
| `OnInitializeMod()` | wcześnie, zanim powstanie jakikolwiek obiekt gry | tworzenie wpisów ustawień |
| `OnSdkInitialized()` | **raz**, na ekranie tytułowym | rejestracja przedmiotów, dźwięków, zapisów, pakietów sieciowych, UI ustawień |
| `OnGameStart()` | **za każdym razem**, gdy świat jest wczytywany | konfiguracja dla danego świata, która potrzebuje gracza |
| `OnSonsSceneInitialized(scene)` | przy każdej scenie gry (`Title`, `Loading`, `Game`) | resetowanie stanu, gdy gracz wraca na ekran tytułowy |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | tuż przed wczytaniem zapisu gry | rejestracja wszystkiego, co zapis musi znaleźć (twoich przedmiotów) |

Trzy fakty dotyczące kolejności, które powodują większość początkowych błędów:

- **`LocalPlayer.IsInWorld` ma wartość false**, gdy otwarty jest ekwipunek, książka z planami albo menu, podczas przerywników filmowych (intro trwa około 45 s) i po śmierci. Logika, która musi działać cały czas (liczniki czasu, maszyny), nie może od tego zależeć.
- **`OnSdkInitialized` nigdy nie uruchamia się na serwerze dedykowanym**, bo serwer nie ma ekranu tytułowego. Umieść rejestrację w metodzie `Setup()`, która za drugim razem nic nie robi, i wywołuj ją z `OnSdkInitialized`, `OnBeforeLoadSave` i `OnGameStart`.
- **Pola statyczne przetrwają** powrót na ekran tytułowy i wczytanie innego świata. Resetuj je w `OnSonsSceneInitialized(ESonsScene.Title)`, inaczej dane z jednego świata przeciekną do następnego.

Szkielet w [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) pokazuje wszystkie trzy: idempotentne `Setup()`, reset na ekranie tytułowym, zapis i pętlę aktualizacji, która działa cztery razy na sekundę i nie może wysypać gry.

Więcej: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Jak poruszać się po kodzie gry

Tu spędzisz najwięcej czasu: na szukaniu, która klasa co robi. Dll interop zawierają **tylko nazwy i sygnatury**. Ciała metod to zaślepki wywołujące kod natywny, więc dekompilator pokazuje, co istnieje, a nie jak to działa.

Złota zasada: **nigdy nie wywołuj API, którego nie widziałeś** w zrzucie albo w działającej grze. Nazwy, które brzmią dobrze, często są błędne. Na przykład gracz to `TheForest.Utils.LocalPlayer`, a nie coś w przestrzeni nazw `Sons`.

### Czytaj sygnatury

- Otwórz dll z `<GameDir>/_Redloader/Game` w **dnSpyEx**. Większość kodu rozgrywki jest w `Sons.dll`; zajrzyj też do `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` i `bolt`.
- Możesz też użyć narzędzia TypeDump z [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) do szybkiego wyszukiwania z wiersza poleceń: składowe typu, typy, których nazwa zawiera dane słowo, metody o danej nazwie.
- Prywatne pola klas gry są widoczne jako publiczne właściwości o tej samej nazwie (`_recipeDatabase`), więc możesz je odczytywać i zapisywać.
- Każda metoda interop ma atrybut `[CallerCount(n)]`. **`CallerCount(0)` to ostrzeżenie**: kod natywny może nigdy nie wywoływać tej metody bezpośrednio (została wkompilowana w metody, które ją wywołują), więc hook na niej może nigdy się nie uruchomić.

### Obserwuj działającą grę

- **UnityExplorer** (F7) pokazuje żywą scenę, łącznie z obiektami, które gra trzyma między scenami. Używaj go, żeby zobaczyć, jak zbudowany jest obiekt (które dziecko ma collider, model, komponent sieciowy), i żeby odczytywać wartości pól podczas gry.
- Pomagają też komendy SDK w konsoli: `dump items` zapisuje wszystkie przedmioty do pliku tekstowego w `<GameDir>`.
- Żeby sprawdzić, *kiedy* coś się uruchamia albo *jaka* jest wartość podczas jakiejś akcji, napisz **sondę**: mały patch Harmony, który loguje wywołanie i jego argumenty. Wykonaj akcję w grze i przeczytaj log.

### Czytaj SDK

SonsSdk i RedLoader to zwykły zarządzany C#. Zdekompiluj je (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`), żeby zobaczyć, co dokładnie robi dane narzędzie pomocnicze i kiedy wywoływane jest zdarzenie.

### Zapisuj to

Trzymaj w projekcie plik z notatkami z każdym sprawdzonym faktem: typ, pole, co robi i jak to sprawdziłeś. To najtańszy sposób, żeby nigdy nie powtarzać godziny szukania.

Więcej: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Zmienianie gry przez Harmony

Harmony pozwala uruchamiać twój kod, gdy gra wywołuje jedną ze swoich metod:

- **postfix** uruchamia się po metodzie i może odczytać lub zmienić jej wynik;
- **prefix** uruchamia się przed nią i może pominąć oryginał, zwracając `false`.

Z `HarmonyPatchAll = true` w konstruktorze każda klasa oznaczona `[HarmonyPatch]` jest nakładana przy wczytaniu moda.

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

`__instance` to obiekt, którego metoda się uruchomiła. Argumenty są dostępne po nazwie, a wartość zwracana jako `ref T __result`.

Zasady:

- **Najpierw filtruj.** Hook uruchamia się dla każdego obiektu tego typu, także dla obiektów z gry i obiektów innych modów. W pierwszej linii sprawdź, czy to *twój* przedmiot lub obiekt, a wszystko inne zostaw bez zmian.
- **Hooki na często wywoływanych metodach muszą być malutkie.** Każde wywołanie przechodzi z kodu natywnego do twojego. Żadnych alokacji, żadnego wyszukiwania.
- **Jeśli patch nigdy się nie uruchamia**, metoda mogła zostać wkompilowana w metody, które ją wywołują (`CallerCount(0)`). Potwierdź to logiem, a potem zrób patch na metodzie wywołującej.
- Metody z wygenerowanymi nazwami (jawne implementacje interfejsów) patchuje się po nazwie w postaci tekstu, na przykład `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Używaj prefixów i postfixów. Transpilery edytują kod wrappera, a nie kod natywny, więc nie robią tego, czego się spodziewasz.

Więcej: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: zasady, które oszczędzą ci godzin

„Kompiluje się, ale się wysypuje” prawie zawsze znaczy, że złamano jedną z tych zasad.

1. **Wrapper to nie obiekt.** `GetComponent`, `transform.parent` i indeksatory list za każdym razem zwracają *nowy* wrapper. `a == b` może dać false dla tego samego obiektu, a `HashSet`, klucze `Dictionary`, `Contains` i `Distinct` porównują wrappery. Porównuj i używaj jako kluczy `GetInstanceID()` albo `.Pointer`.
2. **Sprawdzanie null używa `==` z Unity.** Zniszczony obiekt Unity nie jest nullem w C#: pisz `if (go == null)`, a nie `go is null` czy `go?.x`.
3. **Rzutuj przez `TryCast<T>()`.** `is` i `as` z C# widzą tylko zadeklarowany typ wrappera. `Component`, który w rzeczywistości jest `ItemRenderable`, wymaga `c.TryCast<ItemRenderable>()` (null, jeśli nim nie jest).
4. **Kolekcje gry to kolekcje Il2Cpp** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` działa; do LINQ najpierw skopiuj je do zwykłej `List<T>`.
5. **Rzutuj delegaty jawnie**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Zdarzenia gry są dostępne jako metody `add_X` i `remove_X`.
6. **Twórz struktury Il2Cpp przez `new X()`**, nigdy przez `default`: `default` niczego nie opakowuje i rzuca wyjątek, gdy gra go odczyta.
7. **Korutyny** to zwykłe metody `IEnumerator` uruchamiane przez `.RunCoro()` (z `RedLoader`). `yield return null` czeka jedną klatkę. Tak „czekasz klatkę” po utworzeniu czegoś.
8. **Edytuj kopie, gdy są nieaktywne.** `Object.Instantiate` aktywnego prefabu od razu uruchamia jego `Awake` z wartościami oryginału. Utwórz kopię pod nieaktywnym rodzicem, zmień pola, a potem ją aktywuj.
9. **Unikaj własnych klas MonoBehaviour.** Wstrzyknięte klasy są niewidoczne dla garbage collectora gry: obiekty, do których odwołują się tylko one, zostają zwolnione, a gra wysypuje się natywnie kilka minut później. Używaj zwykłych klas C# sterowanych pętlą aktualizacji, trzymaj obiekty gry w statycznych listach i używaj hooków, żeby wiedzieć, kiedy obiekty się pojawiają.
10. **Niektóre metody Unity są wycięte** z gry, mimo że kod się kompiluje. Wywołanie takiej metody rzuca `NotSupportedException: Method unstripping failed`. Wypróbuj ją raz i miej rozwiązanie zastępcze.
11. **Każde wywołanie interop kosztuje około 1 µs.** W pętlach zapamiętuj to, co odczytujesz.

Więcej: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Klocki do budowy

Krótkie wersje tego, czego potrzebuje większość modów. Każda prowadzi do sprawdzonego przepisu w [książce kucharskiej](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), a [przykładowe mody](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) pokazują każdą z nich w opublikowanym modzie.

### Gracz i ekwipunek

`TheForest.Utils.LocalPlayer` to lokalny gracz: `Transform`, `MainCamTr` (kamera), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Gdy ekwipunek jest pełny, `DropFakeItem(id, n)` upuszcza nadmiar jako przedmiot do podniesienia. Dane przedmiotu pochodzą z `ItemDatabaseManager.ItemById(id)`. Częste id: patyk 392, kamień 393, lina 403, drut 418, taśma klejąca 419, ryba 436, garnek 517. `ItemTools.Identifiers` w SDK ma nazwaną stałą dla każdego przedmiotu z gry.

### Własny przedmiot

Najlepiej wyglądające przedmioty to **klony przedmiotu z gry** z nowym id, nazwą i opisem:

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

- Zarejestruj go w `OnSdkInitialized` **i** w `OnBeforeLoadSave`, zabezpieczając przez `ItemTools.IsItemRegistered(MyId)`. Jeśli zarejestrujesz go tylko w `OnGameStart`, przedmiot znika z ekwipunku, gdy zapis gry jest wczytywany zaraz po uruchomieniu gry.
- Wybieraj id daleko od tych z gry (wszystkie poniżej 1000) i od id innych modów. Nigdy nie zmieniaj ich po wydaniu.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` to szybki sposób: klonuje pióro i przyjmuje twoją ikonę.
- Żeby przedmiot było *widać*, potrzebuje też modeli: na macie ekwipunku, w ręce (lokalnych i zdalnych graczy) i jako przedmiot do podniesienia w świecie. Każdy z nich to przepis w [sekcji o przedmiotach](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) książki kucharskiej.

### Przepis craftingu

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Zbuduj go raz i pomiń, jeśli baza przepisów ma już przepis na twój wynik: przepisy przetrwają powrót na ekran tytułowy. Wynik potrzebuje też modelu na macie craftingu ([crafting](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Budowle do postawienia (blueprinty)

`CustomBlueprintManager` z SonsSdk zamienia model w blueprint, który gracz stawia z książki z planami i buduje kawałek po kawałku, jak budowle z gry. Każdy element modelu, który ma `StructureCraftingNodeIngredient`, to jeden składnik dokładany przez gracza.

Dwie rzeczy są obowiązkowe:

- **poprawka crasha SDK**: SonsSdk 0.8.6 ma błąd, przez który wewnętrzna lista zostaje zwolniona, a gra się wysypuje przy stawianiu budowli. Poprawka to jedna linia, która trzyma tę listę w polu statycznym;
- rejestracja **przed wczytaniem budowli** z zapisu gry, a w trybie wieloosobowym zanim serwer je wyśle.

Obie rzeczy są w [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer i Garden Beds (jego kompostowniki) to kompletne przykłady.

### Dźwięki

Gra używa FMOD i ma około 5700 zdarzeń dźwiękowych. Wykorzystaj je, zanim dołączysz własne audio:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Zapętlone dźwięki, wysokość tonu, szukanie nazw zdarzeń i własne pliki dźwiękowe (`SoundTools`) są w sekcji [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Cząsteczki i efekty

`ImpactEffectManager.SpawnSurfaceImpactObject` tworzy efekty uderzeń z gry: ziemię, wodę, iskry i drewno. Możesz też zbudować `ParticleSystem` w kodzie z materiałem z gry ([particles](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Sterowanie

Odczytuj akcje samej gry, żeby szanować zmienione przez gracza przypisania klawiszy:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` to lewy przycisk myszy, `SecondaryAction` prawy, `Take` to naciśnięcie E, `Open` to przytrzymanie E, `Reload` to R ([input](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Podpowiedzi interakcji

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` pokazuje na obiekcie ikonę klawisza z gry, tę samą, którą gracze widzą przy przedmiotach do podniesienia i drzwiach z gry. Jako ostatni argument przekaż `true`, inaczej nic się nie pokaże. Id i własne ikony: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Ustawienia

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

Wywołaj `Config.Init()` w `OnInitializeMod`, a potem `SettingsRegistry.CreateSettings(this, null, typeof(Config));` w `OnSdkInitialized`. Gracze dostają stronę ustawień w **MODS**, zapisywaną do `UserData/MyMod.cfg`. Nigdy nie zmieniaj nazwy klucza konfiguracji po wydaniu.

### Zapisywanie danych

Zaimplementuj `ICustomSaveable<T>` w klasie moda i zarejestruj ją raz przez `SonsSaveTools.Register(this)`:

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

- Dane są przechowywane jako JSON wewnątrz zapisu gry. Używaj prostych typów (liczb, tekstów, list, małych klas), nigdy obiektów Unity.
- Trzymaj pole `Version`, żeby później móc migrować stare zapisy.
- `IncludeInPlayerSave => false` to dane świata, zapisywane przez hosta. `true` to dane konkretnego gracza, na przykład to, co nosi.
- Podwójna rejestracja rzuca wyjątek, więc rób ją w idempotentnym `Setup()`.
- Sprawdzenie `isClient` ma znaczenie w trybie wieloosobowym (zobacz [Tryb wieloosobowy](#multiplayer)).

### Języki

Gra jest dostępna w 16 językach. Nadaj przedmiotom prawdziwe nazwy w każdym obsługiwanym języku, z angielskim jako rezerwowym:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

Bieżący język to `LocalizationSettings.SelectedLocale?.Identifier.Code`. Tytuły stron książki z planami i nazwy budowli też są pobierane z tabeli **Items**. Bez wpisu liczby mnogiej gra po prostu dodaje „s” ([localization](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Własne UI

SonsSdk zawiera **SUI**, zestaw narzędzi UI do paneli i ustawień, ale możesz też samodzielnie zbudować UI w Unity (canvas, TextMeshPro). Przed pierwszym panelem przeczytaj [sekcję UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) książki kucharskiej: `RegisterNewPanel(id, true)` ma błąd blokady sterowania, przez który po zamknięciu panelu wszystkie klawisze zostają zablokowane, a poprawka jest tam opisana. Quick Inventory to pełny przykład interfejsu 2D.

# Tryb wieloosobowy

Gracze oczekują co-opa. Mod, który działa tylko w grze jednoosobowej, daje klientom okrojoną wersję albo powoduje rozłączanie graczy, kończy ze złymi recenzjami.

### Role

| Jesteś | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Gra jednoosobowa | false | false | false |
| Host | true | true | false |
| Serwer dedykowany | true | true | false (i nie ma lokalnego gracza) |
| Klient | true | false | true |

„Czy to ja decyduję?” to `!BoltNetwork.isClient`: true w grze jednoosobowej, u hosta i na serwerze dedykowanym. Używaj tego, a nie `isServer`, inaczej funkcja nie zadziała w grze jednoosobowej.

### Projekt, który działa: host decyduje o stanie

1. **Host jest właścicielem stanu**: pozycji, zawartości, liczników czasu, zapisanych danych.
2. **Klienci wysyłają prośby** do hosta. Host je sprawdza, stosuje i rozsyła wynik.
3. **Każdy gracz uruchamia efekty wizualne lokalnie** na podstawie otrzymanego stanu: modele, cząsteczki, dźwięki.
4. **Wysyłaj cały stan, nie zmiany.** „Ten kompostownik ma 7” przetrwa zgubioną albo powtórzoną wiadomość; „+1” nie.
5. **Spóźnieni pytają.** Klient wysyła „hello” w `OnGameStart`, a host odpowiada pełnym stanem. Host rozsyła też stan przy każdej zmianie. Nigdy nie rozsyłaj go według zegara: klient, który jeszcze się wczytuje, gubi te wiadomości, a Bolt rzuca błędy.
6. **Każdy gracz potrzebuje moda.** Napisz to w README i na stronie moda.

### Własne wiadomości

Utwórz podklasę `Packets.NetEvent` i zarejestruj ją raz przez `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` to liczba bajtów, które zapisujesz. Odczytuj je w tej samej kolejności.
- Cele: `OnlyServer` (do hosta), `Others`, `Everyone` albo jedno połączenie.
- **Host nie odbiera własnych rozesłanych wiadomości**: zastosuj zmianę lokalnie sam. W grze jednoosobowej `Send` nic nie robi, dlatego `Request` obsługuje ten przypadek bezpośrednio.
- `from` to połączenie nadawcy u hosta i `null`, gdy nadawcą jest sam host.

Pełna wersja z hello, stanem i prośbą to [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Przy efektach złożonych z wielu części (rozpryski, rzuty, odłamki) wysyłaj **jedną** małą wiadomość z danymi wejściowymi i losowym ziarnem. Każdy gracz symuluje te same efekty wizualne z tego ziarna, a tylko właściciel stosuje wynik dla rozgrywki.

### Obiekty sieciowe

Budowle z gry, blueprinty i przedmioty do podniesienia postawione przez systemy samej gry replikują się same. Zupełnie nowy obiekt sieciowy potrzebuje prefabu z `BoltEntity`, unikalnego id prefabu i `EntityManager.RegisterPrefab` **u każdego gracza**.

Dołączający klient otrzymuje obiekty **jeszcze w trakcie wczytywania**. Jeśli do tego czasu id twojego prefabu nie jest zarejestrowane, klient zostaje rozłączony zaraz po dołączeniu. Rozwiązaniem jest rejestracja w prefixie Harmony na `Bolt.PrefabDatabase.Find`, dzięki czemu rejestracja następuje w chwili, gdy Bolt pierwszy raz o to pyta ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Nigdy nie dezaktywuj (`SetActive(false)`) obiektu, który ma encję Bolt w scenie. Odłącza się na dobre i rozsynchronizowuje sesję. Zamiast tego ukryj jego renderery i collidery.

### Zapisy gry w trybie wieloosobowym

Klient ma własny zapis gry i przy dołączaniu wczytuje **każdy** zarejestrowany zapisywalny obiekt, nawet dane świata. Dlatego `Load` kończy się od razu, gdy `BoltNetwork.isClient`: inaczej klient przywraca nieaktualne kopie obiektów hosta.

### Ręce innych graczy

Inni gracze widzą twój własny trzymany przedmiot tylko wtedy, gdy ich kopia twojego awatara zna jego model. Dodaj go w prefixie na `CoopPlayerRemoteSetup.AddHeldItem` ([held item](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Serwery dedykowane

- Ustaw `"platform": "Universal"` w manifeście.
- Pamiętaj, że `OnSdkInitialized` się tam nie uruchamia (idempotentne `Setup()` z sekcji [Budowa moda](#anatomy) to załatwia).
- Sprawdź `!LoaderEnvironment.IsDedicatedServer`, zanim dotkniesz `LocalPlayer`, bo serwer nie ma gracza.
- RedLoader 0.8 nie działa na serwerach Linux w Dockerze.

Więcej: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Wydajność

Gra i tak wyciska z wielu komputerów wszystko. Mod, który kosztuje 1 ms na klatkę albo zawiesza grę na 100 ms raz na sekundę, zostanie zauważony i odinstalowany. Gracze opisują okresowe skanowanie jako „przycięcia równe jak w zegarku”.

| Operacja | Koszt w zwykłym świecie |
| --- | --- |
| Wczytane obiekty | około 2,3 miliona |
| `Object.FindObjectsOfType<T>()` | około 135 ms na wywołanie |
| `Resources.FindObjectsOfTypeAll<T>()` | około 145 ms na wywołanie |
| jedno wywołanie interop | około 1 µs |

Zasady:

1. **Nigdy nie przeszukuj sceny co klatkę ani według zegara.** Dowiaduj się o obiektach przez hooki: postfix na ich `Awake` lub `Start` dodaje je do twojej listy. To, co już istnieje, znajdź jednym wyszukiwaniem podczas wczytywania.
2. **Tanio ograniczaj pracę wykonywaną co klatkę.** Kilka razy na sekundę sprawdzaj kwadrat odległości od gracza, a raycasty i ciężką pracę wykonuj tylko wtedy, gdy gracz jest blisko albo trzyma twoje narzędzie.
3. **Zapamiętuj to, co wyliczasz** z danych gry (dane przedmiotów, ikony, materiały, nazwy).
4. **Nie alokuj niczego w gorących ścieżkach**: żadnego LINQ, domknięć ani formatowania tekstu co klatkę.
5. **Nie przerysowuj UI, które się nie zmieniło**, a wiadomości sieciowe wysyłaj przy zmianie, nie według zegara.
6. **Ciężką konfigurację rób podczas wczytywania**, nigdy w pierwszych sekundach gry ani w konstruktorze.

Żeby mierzyć, licz czas podejrzanego kodu przez `Stopwatch` w wielu przebiegach i porównuj czas klatki z modem włączonym i wyłączonym w tym samym miejscu, patrząc w tym samym kierunku. Przycięcie co sekundę oznacza licznik czasu ze skanowaniem, stały koszt oznacza pracę co klatkę, a przycięcie przy otwieraniu menu oznacza budowanie UI.

Więcej: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Testowanie

Kompilacja niczego nie dowodzi. Większość błędów w modach do SotF wychodzi dopiero w działającej grze: złe rzutowania, modele wczytujące się kilka klatek za późno, hooki, które nigdy się nie uruchamiają, kolejność zdarzeń w trybie wieloosobowym.

### Najpierw bezpieczeństwo

- Testuj na **kopiach** zapisów gry, w osobnym slocie. Nigdy na zapisie, na którym grasz.
- Jeśli test zmienia język gry, ustawienie albo plik, przywróć je. Ustawienie języka jest wspólne dla każdej kopii gry na komputerze.
- Gdy skończysz, usuń z `Mods/` testowe dll i mody deweloperskie.

### Pętla

1. `dotnet build`, który kopiuje mod do gry.
2. Uruchom grę z `--savegame <slot testowy>`. Dochodzi do świata w około 80 s.
3. Wypróbuj funkcję.
4. Przeczytaj `Latest.log`: swoje linie i wszelkie wyjątki.
5. Popatrz na efekt albo zrób zrzut ekranu, jeśli to coś wizualnego. „Log mówi, że zadziałało” i „wygląda dobrze” to dwa różne sprawdzenia.
6. Zamknij grę, zmień kod, powtórz.

`<GameDir>/boot.txt` uruchamia komendy konsoli przy każdym wczytaniu świata, jedną na linię (na przykład `godmode on`). W konsoli komendy z gry, takie jak `godmode` i `settimeofday`, pomagają przygotować scenę.

### Automatyczne sprawdzenia

Dla logiki, którą testujesz w kółko, napisz mały **mod testowy**, który odwołuje się do dll twojego moda, czeka w korutynie na świat, sprawdza wynik, zapisuje do logu `[test] PASS` albo `[test] FAIL` i zamyka grę. Nie dołączaj go do wydania.

Do szybkich eksperymentów bez restartowania gry sotf-mods-skill zawiera **live bridge** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): mod deweloperski, który wczytuje świeży dll z eksperymentem do działającej gry w około 5 sekund. Uruchamia tylko eksperymenty; sam twój mod nadal wymaga restartu.

### Co testować

- Nowy świat i istniejący zapis gry.
- Zapisz, wyjdź do pulpitu i wczytaj; potem zapisz, wyjdź do menu głównego i wczytaj. Te dwie ścieżki zachowują się inaczej.
- Pełny ekwipunek, śmierć, noc, jaskinię, jeśli twojej funkcji można tam użyć.
- Inny język (a potem przełącz z powrotem).
- Ustawienia zmienione w trakcie gry.
- Sesję od 10 do 15 minut bez wyjątków w logu. Niektóre crashe pojawiają się dopiero po czasie.

### Testy trybu wieloosobowego

Potrzebujesz hosta i klienta: znajomego, drugiego komputera albo drugiego konta Steam. Przy każdym wydaniu sprawdź, czy:

- klient widzi wszystko, co widzi host, i odwrotnie;
- klient może **używać** funkcji, a nie tylko ją oglądać;
- klient dołączający do zapisu, w którym już są twoje obiekty, nie zostaje rozłączony;
- po zapisaniu i ponownym wczytaniu przez hosta nic się nie zdublowało ani nie zginęło;
- żaden z logów nie pokazuje błędów.

Więcej: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Jakość i dopracowanie

Gracze w pierwszej minucie decydują, czy mod wydaje się częścią gry. Sons of the Forest prawie nie ma HUD-u ani magii, więc trzymaj się tego.

- **Pokazuj, nie opisuj.** Żadnych komunikatów „Przedmiot postawiony!” ani „Mod wczytany”. Pokazuj stan w świecie: kompostownik, który się zapełnia, maszyna, która buczy, światło, które się zapala.
- **Żadnych magicznych mechanik.** Rzeczy dzieją się z powodu, który gracz widzi (przedmiot w slocie, przewód, woda, upływ czasu), a nie dlatego, że tak mówi menu. „Zbuduj i używaj” jest lepsze niż „naciśnij K, żeby dostać przedmioty”.
- **Używaj zasobów samej gry**: modeli z gry, dźwięków FMOD, cząsteczek, ikon interakcji, maty craftingu, książki z planami. Pasują do stylu graficznego i oświetlenia bez żadnego wysiłku.
- **Nazywaj rzeczy tak jak gra**: krótko i konkretnie („Kompostownik”, a nie „Zaawansowany Organiczny Recykler 3000”), z tłumaczeniem i angielskim jako rezerwowym.
- **Klienci dostają pełną funkcję.** To, co widzi jeden gracz, widzą wszyscy.
- **Mało ustawień, dobre wartości domyślne.** Używaj strony ustawień z SDK i akcji sterowania samej gry.
- **Bądź odporny na błędy.** Nigdy nie rzucaj wyjątku z hooka ani z pętli aktualizacji: złap błąd, zaloguj go raz, działaj dalej. Usunięcie twojego moda nigdy nie może uszkodzić zapisu gry.
- **Mały ślad.** Zero kosztu na klatkę w bezczynności, żadnych zależności, których gracze muszą szukać.
- **Pisz dla graczy.** README mówi, co robi mod, jak go używać w grze, jakie ma ustawienia, języki, czy obsługuje tryb wieloosobowy i jak go zainstalować ([szablon](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Zrzuty ekranu pokazują funkcję w świecie, w dobrym świetle, bez niczyjej nazwy ze Steama.
- **Trzymaj kod mały i czytelny**: jedna funkcja na plik, jasne nazwy, bez martwego kodu i pozostałości po testach.

Więcej: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Pakowanie wydania

1. Podbij `version` w `manifest.json`.
2. Zbuduj przez `dotnet build -c Release`. Zip trafia do `ReleaseBuild/MyMod.zip`.
3. Sprawdź zip. Musi się rozpakowywać prosto do folderu gry:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Bez `.pdb`, bez dll interop, bez `0Harmony.dll`, bez UnityExplorer, bez modów testowych.
- Twój csproj musi mieć `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (szablony już to mają). Bez tego dll zawiera pełną ścieżkę folderu builda, w której jest twoja nazwa użytkownika Windows.
- Obrazy i inne pliki można osadzić w dll (`<EmbeddedResource Include="Assets\icons.png" />`) i wczytać przez `AssetLoaders.LoadTextureFromAssembly`.

Więcej: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Publikacja na SOTF Mods

SOTF Mods to miejsce, gdzie gracze znajdują i pobierają mody do RedLoadera. Mod ma **stronę** (nazwę, opis, obrazy, tagi) i **wersje** (zip i listę zmian).

### Twoja pierwsza strona moda

[Załóż konto](/register), a potem [wgraj nowy mod](/dashboard/new/mod). Przygotuj:

- nazwę i podsumowanie w jednym lub dwóch zdaniach, które wspomina o obsłudze trybu wieloosobowego;
- opis (twoje README się nada, bez tytułu i obrazów);
- zrzuty ekranu (pierwszy jest miniaturą);
- kategorię, tagi i licencję;
- rolę w trybie wieloosobowym: potrzebny każdemu graczowi albo tylko po stronie klienta;
- zip i pierwszą listę zmian.

Strona odczytuje `manifest.json` z twojego zipa: `id` staje się id moda na stronie, a `version` jego pierwszą wersją. Nowe mody sprawdza moderator, zanim staną się publiczne.

### Aktualizacje

Wgraj nowy zip jako nową wersję tego samego moda, z sekcji [twoje mody](/dashboard/mods) w panelu. Zachowaj to samo `id` i podnieś `version`: wgranie go jako nowego moda się nie uda, bo id jest już zajęte. Pisz listę zmian **dla graczy**, w krótkich punktach o tym, co się dla nich zmieniło:

```text
- Kompostowniki pokazują teraz, jak bardzo są pełne.
- Poprawka: klienci nie mogli otworzyć kompostownika w trybie wieloosobowym.
```

Bez nazw klas i bez „refaktoryzacji kodu”.

### Publikacja ze skryptów (opcjonalnie)

Strona ma API dla twórców: utwórz klucz API na [stronie API](/dashboard/api) w panelu i przeczytaj [poradnik API dla twórców](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) wgrywa wersję, a [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) tworzy nową stronę moda jako szkic, pokazuje wyniki sprawdzeń strony i wysyła ją tylko wtedy, gdy o to poprosisz. Oba skrypty odczytują klucz API ze zmiennej środowiskowej `SOTF_API_KEY`. Nigdy nie wklejaj klucza do pliku, wiersza poleceń ani commita.

### Otwarty kod (zalecane)

Publiczne repozytorium na GitHubie z kodem, README, LICENSE (często MIT) i listą zmian pomaga graczom zaufać modowi i pomaga innym modderom się uczyć. Przed każdym pushem sprawdź, czy nie ma w nim nic prywatnego: kluczy API, ścieżek w twoim folderze użytkownika Windows, adresów e-mail, nazw ze Steama, zapisów gry, logów, `*.csproj.user`. Użyj [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Więcej: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Po wydaniu: utrzymanie

### Wersje i zgodność

- SemVer: patch (`1.0.1`) dla poprawek, minor (`1.1.0`) dla nowych funkcji, major (`2.0.0`), gdy zapisy gry albo ustawienia zmieniają się w niezgodny sposób.
- **Nigdy nie zmieniaj** id przedmiotu, id przepisu, id prefabu, nazwy zapisu ani klucza konfiguracji po wydaniu. Zależą od nich zapisy gry i ustawienia graczy. Zamiast tego dodawaj nowe.
- Gdy zmienia się format twojego zapisu, podnieś jego `Version` i przy wczytywaniu konwertuj stare dane, zamiast je wyrzucać.

### Zgłoszenia błędów

Proś o te rzeczy, w tej kolejności:

1. `<GameDir>/_Redloader/Latest.log` z sesji, w której wystąpił problem. Jest nadpisywany przy następnym uruchomieniu, więc trzeba go skopiować przed restartem. Gracze mogą udostępnić go prywatnym linkiem przez [Udostępnij logi](/logs).
2. Listę modów i ich wersje.
3. Gra jednoosobowa czy wieloosobowa? Host, klient czy serwer dedykowany?
4. Co robili tuż przed tym.

Logi mogą zawierać nazwę gracza ze Steama i ścieżki: nie wklejaj ich do publicznych zgłoszeń.

### Gdy aktualizuje się gra albo RedLoader

1. Pozwól RedLoaderowi wygenerować interop od nowa przy następnym uruchomieniu.
2. Zbuduj od nowa każdy mod. Błędy kompilacji pokażą składowe, których nazwy się zmieniły albo które usunięto.
3. Przetestuj ponownie swoje hooki. Metoda, która wcześniej była wywoływana, może teraz być wkompilowana w inne.
4. Sprawdź id, od których zależysz.
5. Opublikuj poprawione wersje i napisz w liście zmian, której wersji gry dotyczy poprawka.

Jeśli aktualizuje się sam RedLoader, najpierw przeczytaj informacje o wydaniu (0.8.0 było całkowitym przepisaniem) i podnieś `loaderVersion` tylko wtedy, gdy potrzebujesz nowej wersji.

### Wycofanie moda

Napisz o tym na stronie moda i w README, zostaw ostatnią działającą wersję do pobrania i zadbaj, żeby jego dane w zapisach dało się nadal odczytać.

Więcej: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Rozwiązywanie problemów

| Objaw | Prawdopodobna przyczyna | Rozwiązanie |
| --- | --- | --- |
| Brak przycisku MODS na ekranie tytułowym | RedLoader się nie wczytuje | Sprawdź, czy `version.dll` leży obok exe gry. Niektóre aktualizacje Windowsa psują wczytywanie (zgłoszenie RedLoadera #48). Sprawdź antywirusa. |
| Pierwsze uruchomienia trwają około 9 minut | Defender skanuje 235 wygenerowanych dll | Dodaj w Defenderze wyjątek dla `<GameDir>`. |
| Twojego moda nie ma na liście MODS | Brak manifestu albo jest w złym folderze, albo `loaderVersion` jest wyższe niż zainstalowany loader | `Mods/MyMod.dll` i `Mods/MyMod/manifest.json` z pasującymi nazwami, `loaderVersion` `0.8.6`. |
| Nie wczytuje się na serwerze dedykowanym | `platform` ma wartość `Client` | Ustaw `Universal`. |
| Komenda konsoli nic nie robi | Metoda nie jest `static` albo jesteś w trybie wieloosobowym bez cheatów | Zrób ją `static`. W trybie wieloosobowym konsola wymaga cheatów. |
| Twój przedmiot znika z ekwipunku po wczytaniu | Zarejestrowany za późno | Rejestruj w `OnSdkInitialized` i `OnBeforeLoadSave`. |
| Patch Harmony nigdy się nie uruchamia | Metoda jest wkompilowana w inne (`CallerCount(0)`) albo zrobiłeś patch na złym przeciążeniu | Potwierdź linią w logu, potem zrób patch na metodzie wywołującej. |
| `NotSupportedException: Method unstripping failed` | Ta metoda Unity została wycięta z gry | Użyj alternatywy. |
| Porównanie dwóch obiektów przez `==` zawodzi, `Contains` nie znajduje | Wrappery Il2Cpp | Porównuj `GetInstanceID()` albo `.Pointer`. |
| Gra wysypuje się kilka minut po postawieniu twojej budowli albo przy otwieraniu ekwipunku | Jeden z dwóch błędów garbage collectora w SonsSdk 0.8.6 | Zastosuj poprawki z [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Po zamknięciu panelu wszystkie klawisze zostają zablokowane | Błąd blokady sterowania w SUI | Zobacz [sekcję UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) książki kucharskiej. |
| Klient dołącza i od razu zostaje rozłączony | Któreś z id twoich prefabów Bolt nie jest zarejestrowane, gdy klient się wczytuje | Rejestruj w prefixie na `PrefabDatabase.Find` (zobacz [Tryb wieloosobowy](#multiplayer)). |
| Klient po dołączeniu widzi duplikaty twoich obiektów | Dane świata wczytane z własnego zapisu klienta | Wychodź od razu z `Load`, gdy `BoltNetwork.isClient`. |
| Klienci widzą funkcję, ale nie mogą jej używać | Akcja wykonuje się tylko lokalnie u hosta | Wyślij prośbę do hosta (zobacz [Tryb wieloosobowy](#multiplayer)). |
| Gra przycina się co sekundę | Okresowe skanowanie sceny | Używaj hooków i list (zobacz [Wydajność](#performance)). |
| Ikona interakcji nigdy się nie pokazuje | `refresh` nie miało wartości `true` albo gracz wyłączył GUI | `CreateLinkUi(..., true)`. Jeśli GUI jest wyłączone w ustawieniach gry, żadna podpowiedź moda się nie pokaże. |
| Nazwa przedmiotu wyświetla się jako klucz albo liczba mnoga jest zła | Brakujące wpisy lokalizacji | `ItemsTable.AddEntry` dla `I_<id>` i `I_<id>_PLURAL`. |
| Twoja nazwa użytkownika Windows jest w dll | Build Release osadza ścieżkę do pdb | `DebugType none` w Release. |
| Po teście gra otwiera się w innym języku | Test zmienił wspólne ustawienie języka | Przełącz je z powrotem i wywołaj `PlayerPrefs.Save()`. |
| Gra pada i w `Latest.log` nie ma nic przydatnego | Natywny crash | Sprawdź `ErrorLog.log`, `Player.log` i dziennik Aplikacja w Podglądzie zdarzeń Windows (zdarzenia 1000 i 1026). |

# Ucz się na prawdziwych modach

Tych pięć modów ma otwarty kod (MIT) i stosuje wszystko z tego poradnika. Czytanie prawdziwego, działającego kodu to najszybszy sposób nauki.

| Mod | Co pokazuje |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Sklonowane narzędzia ze złożonymi modelami, ponowne użycie budowli z gry, własne blueprinty, przejęcie garnka, wzrost roślin i pogoda, sieć z hostem decydującym o stanie i zwrotem materiałów, 16 języków |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Minigra wędkarska: przedmioty i modele w ręce, wykrywanie wody i fal, żyłka, pętle FMOD, stojak na trofeum, synchronizacja tylko wyglądu, obsługa serwera dedykowanego |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Przejęcie kontroli nad AI postaci NPC, chodzenie z root motion, pozy, torba do dawania przedmiotów, rozkazy z tactipada, lina, migawki stanu i prośby w trybie wieloosobowym |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Przedmioty z własnymi ikonami, budowla z blueprintu, prąd i okablowanie, ponowne użycie prawdziwego urządzenia z gry, prefaby Bolt, stan świata pod kontrolą hosta |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Pełny interfejs 2D: canvas, TextMeshPro, przewijanie, przeciąganie i upuszczanie, crafting z kodu, przejęcie klawisza ekwipunku, 16 języków |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) wymienia każdą technikę używaną w tych modach, z linkami do konkretnego pliku i metody.

Zasoby społeczności:

- [Dokumentacja RedLoadera](https://tonimacaroni.github.io/RedLoader/)
- [Poradniki społeczności](https://imaxel0.github.io/sotf-mods-tutorials/) (rozdziały o SUI, AssetBundles i Harmony). Uwaga: `LocalPlayer` jest w `TheForest.Utils`, komendy debugowania muszą być `static`, a ręczne kroki dodawania `Sons.dll` nie są potrzebne przy szablonie.

Jeśli pracujesz z agentem AI do programowania, daj mu [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): to ta sama wiedza, spisana dla agentów.

# Słowniczek

| Termin | Znaczenie |
| --- | --- |
| **IL2CPP** | Sposób, w jaki Unity dostarcza C# jako kod natywny. Powód, dla którego nie da się przeczytać kodu gry. |
| **Interop, wrappery** | Wygenerowane klasy C#, które odzwierciedlają klasy gry i przekazują wywołania do kodu natywnego. |
| **RedLoader** | Loader modów do Sons of the Forest. |
| **SonsSdk** | SDK RedLoadera dla tej gry: `SonsMod`, zdarzenia i narzędzia pomocnicze do przedmiotów, zapisów, UI i sieci. |
| **Harmony, prefix, postfix** | Biblioteka do hooków, kod uruchamiany przed metodą gry i kod uruchamiany po niej. |
| **Bolt** | Biblioteka gry do trybu wieloosobowego. |
| **Host, klient, serwer dedykowany** | Gracz, który hostuje, gracz, który dołącza, i serwer bez lokalnego gracza. |
| **Host decyduje o stanie** | Tylko host zmienia wspólny stan; klienci o to proszą. |
| **`NetEvent`, pakiet** | Własna wiadomość sieciowa z SonsSdk. |
| **Encja Bolt, id prefabu** | Obiekt sieciowy i numer, który identyfikuje jego typ u każdego gracza. |
| **`ItemData`** | Definicja przedmiotu: id, nazwy, flagi, modele. |
| **Layout item group** | Model przedmiotu na macie ekwipunku albo craftingu. |
| **Blueprint, crafting node** | Budowla z książki z planami i jej półprzezroczysty zarys, który gracz wypełnia składnikami. |
| **LinkUi** | Ikona interakcji z gry (klawisz pokazywany na obiektach). |
| **Zdarzenie FMOD** | Dźwięk z gry, o nazwie w stylu `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | Log RedLoadera z bieżącej sesji, w `<GameDir>/_Redloader/`. |
| **SemVer** | Numery wersji w postaci major.minor.patch. |

# Lista kontrolna wydania

Skopiuj ją do każdego wydania.

- [ ] Działa w grze jednoosobowej, jako host i jako klient, a klient może używać funkcji, a nie tylko ją widzieć.
- [ ] Klient dołączający do zapisu, w którym już są twoje obiekty, nie zostaje rozłączony.
- [ ] Zapisz, wyjdź i wczytaj, potem zapisz, wyjdź do menu i wczytaj: nic się nie zdublowało ani nie zginęło.
- [ ] Brak wyjątków w `Latest.log` po sesji od 10 do 15 minut.
- [ ] Brak mierzalnego kosztu klatki w bezczynności, brak okresowych przycięć.
- [ ] Brak zalewu tekstem na HUD-zie; stan pokazany w świecie ikonami, dźwiękami i modelami z gry.
- [ ] Każdy widoczny tekst przetłumaczony, z angielskim jako rezerwowym.
- [ ] Poprawki crashy SDK zastosowane, jeśli używasz własnych blueprintów albo `ItemBuilder.AddInventoryItem`.
- [ ] `version` podbite, `loaderVersion` `0.8.6`, `platform` poprawne, `id` bez zmian.
- [ ] Poprawny układ zipa: bez pdb, bez dll interop, bez lokalnych ścieżek w dll.
- [ ] README i lista zmian dla graczy napisane.
- [ ] Mody testowe, mody deweloperskie i zapisy testowe usunięte; ustawienia gry przywrócone.
- [ ] Repozytorium sprawdzone pod kątem kluczy, ścieżek, adresów e-mail i nazw ze Steama przed pushem.
