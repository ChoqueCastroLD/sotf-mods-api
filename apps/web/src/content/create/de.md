---
title: "Mods für Sons of the Forest erstellen: die vollständige Anleitung"
description: "Erstelle einen Mod für Sons of the Forest mit RedLoader und SonsSdk: Einrichtung, erster Mod, Harmony, Il2Cpp, Mehrspieler, Tests und Veröffentlichung."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Diese Anleitung führt dich von einem leeren PC bis zu einem ausgereiften, mehrspielertauglichen Mod, den Spieler von SOTF Mods herunterladen, und zeigt dir danach, wie du ihn am Laufen hältst. Lies sie beim ersten Mal der Reihe nach; später springst du direkt zum Teil, den du brauchst.

Du solltest einfaches C# lesen können. Unity-Interna, Reverse Engineering oder Netzwerkprogrammierung musst du nicht kennen: Die Anleitung erklärt jedes Thema an der Stelle, an der du es zum ersten Mal brauchst.

Alles hier wurde mit **RedLoader 0.8.6** und dem aktuellen Steam-Build des Spiels geprüft. Die ausführlichere, technischere Fassung jedes Teils findest du im [Repository sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), verlinkt am Ende jedes Abschnitts.

Die Kurzfassung, wenn du zuerst den ganzen Weg sehen willst:

1. Installiere das Spiel, [RedLoader](#setup) und das .NET SDK.
2. Leg ein Projekt aus der Vorlage an und [baue deinen ersten Mod](#first-mod). Das dauert etwa zehn Minuten.
3. Finde die Spielklassen, die du brauchst, mit dnSpyEx und UnityExplorer und [hänge dich mit Harmony ein](#harmony).
4. [Bring ihn im Mehrspielermodus zum Laufen](#multiplayer) und [teste ihn](#testing) in einer echten Sitzung.
5. [Pack die Zip](#packaging) und [veröffentliche sie auf SOTF Mods](#publishing).

# So funktioniert das Modden von Sons of the Forest

Sons of the Forest ist ein Unity-Spiel, das mit **IL2CPP** gebaut wurde: Der C#-Code der Entwickler wurde nach C++ übersetzt und zu nativem Maschinencode kompiliert (`GameAssembly.dll`). Das hat zwei Folgen, die du ständig merken wirst:

- Es gibt **keinen C#-Code des Spiels zum Lesen**. Du siehst die Namen von Klassen, Feldern und Methoden, aber nicht, was die Methoden tun.
- Dein C#-Code kann nicht direkt mit nativem Code sprechen. Er geht über **Interop-Wrapper**: generierte C#-Klassen mit denselben Namen wie die Klassen des Spiels, deren Methoden jeden Aufruf an das native Spiel weiterreichen.

Vier Bausteine machen Modding möglich:

| Baustein | Was es ist |
| --- | --- |
| **RedLoader** | Der Mod-Loader, ein Fork von MelonLoader. Er wird beim Start ins Spiel eingeschleust, generiert die Interop-Wrapper für den Code des Spiels und lädt deinen Mod. |
| **SonsSdk** | Das SDK von RedLoader für dieses Spiel. Es liefert eine Basisklasse für Mods (`SonsMod`), Lebenszyklus-Events und Hilfsfunktionen für Gegenstände, Spielstände, Einstellungen, UI, Sounds, Blueprints und Netzwerk. |
| **HarmonyX** | Eine Bibliothek, die sich in Methoden des Spiels einhängt, sodass dein Code vor oder nach ihnen läuft oder sie ersetzt. Sie ist bei RedLoader dabei. |
| **Photon Bolt** | Die Mehrspieler-Bibliothek des Spiels. Mehrspieler-Mods nutzen sie über die Paket-Hilfsfunktionen von SonsSdk. |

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

Die Plattform ist stabil: Der letzte Inhaltspatch des Spiels kam am 15. Januar 2025, und RedLoader 0.8.6 (Februar 2025) ist das letzte Release. Was du heute lernst und baust, funktioniert weiter, solange keins von beiden aktualisiert wird (siehe [Nach dem Release](#maintenance)).

# Deinen PC einrichten

### Das Spiel

Installiere Sons of the Forest über Steam. Der Standardordner ist:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Diese Anleitung nennt ihn `<GameDir>`. Hast du das Spiel woanders installiert, setz überall, wo `<GameDir>` steht, deinen Pfad ein.

### RedLoader

1. Lade `Redloader.zip` von den [RedLoader-Releases](https://github.com/ToniMacaroni/RedLoader/releases) herunter.
2. Entpacke sie nach `<GameDir>`. Neben der exe des Spiels liegen jetzt ein Ordner `_Redloader`, `version.dll` und `doorstop_config.ini`.
3. Starte das Spiel. Der erste Start generiert die Interop-Wrapper (235 dlls) und dauert ein paar Minuten. Dauert er deutlich länger (etwa 9 Minuten), scannt Windows Defender jede generierte dll: Leg in Defender eine Ausnahme für `<GameDir>` an.
4. Im Titelbildschirm siehst du jetzt einen Button **MODS**. Dann funktioniert RedLoader.

Der Installer RedManager, verlinkt in der [RedLoader-Dokumentation](https://tonimacaroni.github.io/RedLoader/), macht dasselbe und kann auch Extras installieren. Spieler folgen denselben Schritten in unserer [Installationsanleitung](/install).

Um während des Spiels ein Log-Fenster zu sehen, setz `show_console = true` in `<GameDir>/UserData/_Redloader.cfg`.

### Entwicklungswerkzeuge

| Werkzeug | Wofür du es brauchst |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 oder neuer | Baut deinen Mod. Mods zielen auf `net6`, und neuere SDKs (bis 10) bauen sie problemlos. |
| Ein C#-Editor | Visual Studio, Rider oder VS Code mit der C#-Erweiterung. Alles, was eine `.csproj` öffnet. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Klassen, Felder und Methodensignaturen des Spiels in einem Fenster durchsehen. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | SonsSdk und RedLoader dekompilieren. Beide sind normales C#, du kannst also genau lesen, was jede Hilfsfunktion tut. |
| UnityExplorer_Sons 4.9.4 (optional) | Ein Inspektor im Spiel: lebende Objekte durchsehen, Felder lesen und ändern, C# ausführen. F7 blendet ihn ein und aus. Nur für die Entwicklung; mach deinen Mod nie davon abhängig. |
| Git und ein GitHub-Konto (optional) | Versionsverwaltung und ein öffentliches Quellcode-Repo. |
| Python 3 (optional) | Nur wenn du per Skript veröffentlichen willst (siehe [Veröffentlichen](#publishing)). |

### Wo was liegt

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

Spielstände, Unitys eigenes Log (`Player.log`) und die Spieleinstellungen liegen in `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Einzelspieler-Speicherplätze sind die nummerierten Ordner in `Saves\<steamid>\SinglePlayer\`.

Mehr: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Dein erster Mod

### Das Projekt anlegen

Es gibt zwei Wege. Such dir einen aus.

**A. Die offizielle Vorlage**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` ist dein Spielordner, `-c false` lässt die Kommentare der Vorlage weg. Danach:

- lösch `Config.cs`, `MyModUi.cs` und den Ordner `run`, wenn du noch keine Einstellungen oder UI brauchst;
- entferne die Zeile `$schema` aus `manifest.json` (diese URL liefert 404);
- halte `MyMod.csproj.user` aus git heraus, weil darin dein lokaler Spielpfad steht.

**B. Die Vorlagen von sotf-mods-skill**

Kopier die Dateien aus [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) in einen neuen Ordner und benenne `MyMod` überall um: Dateinamen, den Namespace, die `id` im Manifest und die Netzwerk-ID in `Net.cs`. Benenne `gitignore.template` in `.gitignore` um. Dieses Projekt baut ohne Warnungen und enthält schon die Muster für Spielstand, Update-Schleife und Mehrspieler, die später in dieser Anleitung vorkommen.

### Den Code schreiben

Ersetze die Mod-Klasse durch diese:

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

Was jede Zeile macht:

- `SonsMod` ist die Basisklasse, nach der RedLoader sucht.
- `HarmonyPatchAll = true` wendet jeden Harmony-Patch in deinem Projekt automatisch an (siehe [Harmony](#harmony)).
- `OnSdkInitialized` läuft einmal, sobald der Titelbildschirm bereit ist. `OnGameStart` läuft jedes Mal, wenn eine Welt fertig geladen ist.
- `RLog.Msg` schreibt in `_Redloader/Latest.log`. Beginne jede Zeile mit dem Namen deines Mods, damit du sie wiederfindest.
- `[DebugCommand]` fügt einen Konsolenbefehl hinzu. Die Methode **muss `static` sein**. 392 ist die Item-ID eines Stocks.

### Bauen und starten

```text
dotnet build
```

Der Build kopiert `MyMod.dll` nach `<GameDir>/Mods/` und `manifest.json` nach `<GameDir>/Mods/MyMod/`. Dann:

1. Starte das Spiel. Dein Mod steht im Menü **MODS** des Titelbildschirms.
2. Öffne `<GameDir>/_Redloader/Latest.log` und such nach `[MyMod] SDK ready`.
3. Lade eine Welt. Im Log erscheint `[MyMod] world loaded`.
4. Drück **F1**, um die Konsole zu öffnen, tipp `givesticks` ein und drück Enter. Fünf Stöcke landen in deinem Inventar.

**Mods werden nicht im laufenden Spiel neu geladen.** Nach jeder Änderung: Spiel schließen, bauen, neu starten.

Um schneller in eine Welt zu kommen, füg in Steam `--savegame <slot>` zu den Startoptionen des Spiels hinzu (Rechtsklick auf das Spiel, dann Eigenschaften, dann Startoptionen). `<slot>` ist der Ordnername eines Einzelspieler-Spielstands. Leg einen eigenen Spielstand zum Testen an; teste nie mit einem Spielstand, der dir wichtig ist.

Nützliche Build-Varianten:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Mehr: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Aufbau eines Mods

### Die Dateien

| Datei | Aufgabe |
| --- | --- |
| `MyMod.csproj` | Das Projekt. Referenziert RedLoader, SonsSdk, Harmony und die Interop-dlls des Spiels aus `<GameDir>` mit `Private=false`, sodass keine davon in deinen Build kopiert wird. |
| `Directory.Build.targets` | Kopiert den Mod nach jedem Build ins Spiel. Im Release-Build erstellt es außerdem die Zip, die Spieler installieren. |
| `manifest.json` | Sagt RedLoader, was dein Mod ist. |
| `MyMod.cs` | Die Mod-Klasse. |
| weitere `.cs`-Dateien | Eine Funktion pro Datei, wenn der Mod wächst. |

Committe oder verteile nie die Interop-dlls aus `_Redloader/Game`. Sie werden auf dem PC jedes Spielers generiert.

### Das Manifest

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

- RedLoader liest `Mods/<dll name>/manifest.json`, der Ordnername muss also zum Namen der dll passen.
- `id` ist eindeutig, ohne Leerzeichen, und ändert sich nach dem Release nie. SOTF Mods erkennt deinen Mod daran: Eine neue Version muss dieselbe `id` behalten, und ein neuer Mod kann keine `id` verwenden, die schon vergeben ist.
- `version` folgt SemVer (`1.2.3`).
- `loaderVersion` wird geprüft: Ein Mod, der einen neueren Loader verlangt als den installierten, wird abgelehnt. Nimm `0.8.6`.
- `platform`: `Client` (der Standard) lädt nicht auf einem dedizierten Server, `Server` lädt nicht im Spiel eines Spielers, und `Universal` lädt auf beiden.
- `dependencies` listet die IDs der Mods, ohne die deiner nicht läuft. Lass es weg, wenn es keine gibt.

### Der Lebenszyklus

| Schritt | Wann er läuft | Wofür |
| --- | --- | --- |
| Konstruktor | wenn der Mod geladen wird | Flags wie `HarmonyPatchAll = true`, sonst nichts |
| `OnInitializeMod()` | früh, bevor ein Spielobjekt existiert | Einstellungseinträge anlegen |
| `OnSdkInitialized()` | **einmal**, im Titelbildschirm | Gegenstände, Sounds, Spielstände, Netzwerkpakete und Einstellungs-UI registrieren |
| `OnGameStart()` | **jedes Mal**, wenn eine Welt geladen wird | Einrichtung pro Welt, die den Spieler braucht |
| `OnSonsSceneInitialized(scene)` | bei jeder Spielszene (`Title`, `Loading`, `Game`) | deinen Zustand zurücksetzen, wenn der Spieler zum Titelbildschirm zurückgeht |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | direkt bevor ein Spielstand geladen wird | alles registrieren, was der Spielstand finden muss (deine Gegenstände) |

Drei Fakten zum Timing, die die meisten frühen Bugs verursachen:

- **`LocalPlayer.IsInWorld` ist false**, solange das Inventar, das Blueprint-Buch oder ein Menü offen ist, während Zwischensequenzen (das Intro dauert etwa 45 s) und nach dem Tod. Logik, die weiterlaufen muss (Timer, Maschinen), darf nicht davon abhängen.
- **`OnSdkInitialized` läuft auf einem dedizierten Server nie**, weil ein Server keinen Titelbildschirm hat. Pack deine Registrierung in eine Methode `Setup()`, die beim zweiten Aufruf nichts tut, und ruf sie aus `OnSdkInitialized`, `OnBeforeLoadSave` und `OnGameStart` auf.
- **Statische Felder bleiben erhalten**, wenn der Spieler zum Titelbildschirm zurückgeht und eine andere Welt lädt. Setz sie in `OnSonsSceneInitialized(ESonsScene.Title)` zurück, sonst wandern Daten aus einer Welt in die nächste.

Das Grundgerüst in [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) zeigt alle drei: ein idempotentes `Setup()`, ein Zurücksetzen im Titelbildschirm, einen Spielstand und eine Update-Schleife, die viermal pro Sekunde läuft und das Spiel nicht abstürzen lassen kann.

Mehr: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Sich im Code des Spiels zurechtfinden

Hier verbringst du die meiste Zeit: herausfinden, welche Klasse was macht. Die Interop-dlls enthalten **nur Namen und Signaturen**. Die Methodenrümpfe sind Stubs, die nativen Code aufrufen, ein Decompiler zeigt dir also, was existiert, aber nicht, wie es funktioniert.

Die wichtigste Regel: **Ruf nie eine API auf, die du nicht gesehen hast**, in einem Dump oder im laufenden Spiel. Namen, die richtig klingen, sind oft falsch. Der Spieler ist zum Beispiel `TheForest.Utils.LocalPlayer`, nicht etwas im Namespace `Sons`.

### Die Signaturen lesen

- Öffne die dlls in `<GameDir>/_Redloader/Game` mit **dnSpyEx**. Der meiste Gameplay-Code steckt in `Sons.dll`; schau auch in `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` und `bolt`.
- Oder nutze das Werkzeug TypeDump in [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) für schnelle Suchen auf der Kommandozeile: Member eines Typs, Typen, deren Name ein Wort enthält, Methoden mit einem bestimmten Namen.
- Private Felder von Spielklassen erscheinen als öffentliche Properties mit demselben Namen (`_recipeDatabase`), du kannst sie also lesen und schreiben.
- Jede Interop-Methode hat ein Attribut `[CallerCount(n)]`. **`CallerCount(0)` ist ein Warnzeichen**: Der native Code ruft diese Methode womöglich nie direkt auf (sie wurde in ihre Aufrufer geinlined), also läuft ein Hook darauf vielleicht nie.

### Das laufende Spiel beobachten

- **UnityExplorer** (F7) zeigt die lebende Szene, auch Objekte, die das Spiel zwischen Szenen behält. Damit siehst du, wie ein Objekt aufgebaut ist (welches Kind den Collider, das Modell, die Netzwerkkomponente hat), und kannst Feldwerte beim Spielen lesen.
- Auch die SDK-Befehle der Konsole helfen: `dump items` schreibt jeden Gegenstand in eine Textdatei in `<GameDir>`.
- Um herauszufinden, *wann* etwas läuft oder *welchen* Wert etwas während einer Aktion hat, schreib eine **Sonde**: einen kleinen Harmony-Patch, der den Aufruf und seine Argumente loggt. Führ die Aktion im Spiel aus und lies das Log.

### Das SDK lesen

SonsSdk und RedLoader sind normales verwaltetes C#. Dekompiliere sie (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`), um genau zu sehen, was eine Hilfsfunktion tut und wann ein Event ausgelöst wird.

### Aufschreiben

Führ in deinem Projekt eine Notizdatei mit jedem Fakt, den du geprüft hast: der Typ, das Feld, was es tut und wie du es geprüft hast. So musst du nie wieder eine Stunde lang dasselbe suchen.

Mehr: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Das Spiel mit Harmony verändern

Mit Harmony läuft dein Code, wenn das Spiel eine seiner Methoden aufruft:

- ein **Postfix** läuft nach der Methode und kann das Ergebnis lesen oder ändern;
- ein **Prefix** läuft davor und kann das Original überspringen, indem er `false` zurückgibt.

Mit `HarmonyPatchAll = true` in deinem Konstruktor wird jede Klasse mit `[HarmonyPatch]` angewendet, sobald der Mod lädt.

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

`__instance` ist das Objekt, dessen Methode gelaufen ist. Argumente bekommst du über ihren Namen, den Rückgabewert als `ref T __result`.

Regeln:

- **Zuerst filtern.** Ein Hook läuft für jedes Objekt dieses Typs, auch für Vanilla-Objekte und die anderer Mods. Prüf in der ersten Zeile, ob es *dein* Gegenstand oder Objekt ist, und lass alles andere unverändert.
- **Hooks auf häufig aufgerufenen Methoden klein halten.** Jeder Aufruf wechselt von nativem Code in deinen. Keine Allokationen, keine Suchen.
- **Wenn ein Patch nie auslöst**, ist die Methode womöglich in ihre Aufrufer geinlined (`CallerCount(0)`). Bestätige das mit einem Log und patch stattdessen den Aufrufer.
- Methoden mit generierten Namen (explizite Interface-Implementierungen) patchst du über ihren Namen als String, zum Beispiel `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Nutze Prefixe und Postfixe. Transpiler bearbeiten den Code des Wrappers, nicht den nativen Code, und tun deshalb nicht, was du erwartest.

Mehr: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: die Regeln, die dir Stunden sparen

„Es kompiliert, stürzt aber ab“ heißt fast immer, dass eine dieser Regeln verletzt wurde.

1. **Ein Wrapper ist nicht das Objekt.** `GetComponent`, `transform.parent` und Listenindexer liefern jedes Mal einen *neuen* Wrapper. `a == b` kann für dasselbe Objekt false sein, und `HashSet`, `Dictionary`-Schlüssel, `Contains` und `Distinct` vergleichen Wrapper. Vergleiche und indiziere über `GetInstanceID()` oder `.Pointer`.
2. **Null-Prüfungen nutzen Unitys `==`.** Ein zerstörtes Unity-Objekt ist kein C#-null: Schreib `if (go == null)`, nicht `go is null` oder `go?.x`.
3. **Mit `TryCast<T>()` casten.** C#-`is` und `as` sehen nur den deklarierten Typ des Wrappers. Eine `Component`, die eigentlich ein `ItemRenderable` ist, braucht `c.TryCast<ItemRenderable>()` (null, wenn sie keins ist).
4. **Sammlungen des Spiels sind Il2Cpp-Sammlungen** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` funktioniert; für LINQ kopier sie zuerst in eine normale `List<T>`.
5. **Delegates explizit casten**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Events des Spiels stehen als Methoden `add_X` und `remove_X` bereit.
6. **Il2Cpp-Structs mit `new X()` erzeugen**, nie mit `default`: `default` umhüllt nichts und wirft eine Exception, sobald das Spiel es liest.
7. **Coroutinen** sind einfache `IEnumerator`-Methoden, die mit `.RunCoro()` (aus `RedLoader`) gestartet werden. `yield return null` wartet einen Frame. So „wartest du einen Frame“, nachdem du etwas gespawnt hast.
8. **Kopien bearbeiten, solange sie inaktiv sind.** `Object.Instantiate` auf einem aktiven Prefab führt sofort dessen `Awake` aus, mit den Werten des Originals. Instanziiere unter einem inaktiven Parent, ändere die Felder und aktivier es dann.
9. **Vermeide eigene MonoBehaviour-Klassen.** Eingeschleuste Klassen sind für den Garbage Collector des Spiels unsichtbar: Objekte, die nur sie referenzieren, werden freigegeben, und das Spiel stürzt Minuten später nativ ab. Nutze einfache C#-Klassen, die von der Update-Schleife angetrieben werden, halte Spielobjekte in statischen Listen und nutze Hooks, um zu erfahren, wann Objekte auftauchen.
10. **Manche Unity-Methoden wurden aus dem Spiel entfernt**, obwohl sie kompilieren. Ein Aufruf wirft `NotSupportedException: Method unstripping failed`. Probier es einmal aus und halte eine Alternative bereit.
11. **Jeder Interop-Aufruf kostet etwa 1 µs.** Speichere in Schleifen zwischen, was du liest.

Mehr: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Bausteine

Kurzfassungen dessen, was die meisten Mods brauchen. Jede verlinkt auf das geprüfte Rezept im [Kochbuch](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), und die [Beispiel-Mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) zeigen jede davon in einem veröffentlichten Mod.

### Der Spieler und das Inventar

`TheForest.Utils.LocalPlayer` ist der lokale Spieler: `Transform`, `MainCamTr` (die Kamera), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Ist das Inventar voll, lässt `DropFakeItem(id, n)` den Überschuss als aufhebbaren Gegenstand fallen. Die Daten eines Gegenstands kommen aus `ItemDatabaseManager.ItemById(id)`. Häufige IDs: Stock 392, Stein 393, Seil 403, Draht 418, Klebeband 419, Fisch 436, Kochtopf 517. `ItemTools.Identifiers` im SDK hat eine benannte Konstante für jeden Vanilla-Gegenstand.

### Dein eigener Gegenstand

Am besten sehen Gegenstände aus, die **Klone eines Vanilla-Gegenstands** mit neuer ID, neuem Namen und neuer Beschreibung sind:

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

- Registriere ihn in `OnSdkInitialized` **und** in `OnBeforeLoadSave`, abgesichert mit `ItemTools.IsItemRegistered(MyId)`. Registrierst du ihn nur in `OnGameStart`, verschwindet der Gegenstand aus dem Inventar, wenn ein Spielstand direkt nach dem Spielstart geladen wird.
- Wähle IDs weit weg von den Vanilla-IDs (alle unter 1000) und von den IDs anderer Mods. Ändere sie nach dem Release nie.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` ist der schnelle Weg: Es klont eine Feder und übernimmt dein eigenes Icon.
- Damit man einen Gegenstand *sieht*, braucht er außerdem Modelle: auf der Inventarmatte, in der Hand (lokale und entfernte Spieler) und als aufhebbaren Gegenstand in der Welt. Für jedes gibt es ein Rezept im [Abschnitt Items](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) des Kochbuchs.

### Ein Crafting-Rezept

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Bau es einmal und überspring es, wenn die Rezeptdatenbank schon ein Rezept für dein Ergebnis hat: Rezepte bleiben erhalten, wenn der Spieler zum Titelbildschirm zurückgeht. Das Ergebnis braucht außerdem ein Modell auf der Crafting-Matte ([Crafting](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Baubare Strukturen (Blueprints)

`CustomBlueprintManager` aus SonsSdk macht aus einem Modell einen Blueprint, den der Spieler aus dem Blueprint-Buch platziert und Stück für Stück baut, wie Vanilla-Strukturen. Jedes Teil des Modells mit einer `StructureCraftingNodeIngredient` ist eine Zutat, die der Spieler hinzufügt.

Zwei Dinge sind Pflicht:

- der **SDK-Absturz-Fix**: SonsSdk 0.8.6 hat einen Bug, bei dem eine interne Liste freigegeben wird und das Spiel abstürzt, wenn eine Struktur platziert wird. Der Fix ist eine Zeile, die diese Liste in einem statischen Feld festhält;
- die Registrierung, **bevor Strukturen** aus einem Spielstand **geladen werden**, oder im Mehrspielermodus, bevor der Server sie schickt.

Beides steht in [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer und Garden Beds (dessen Komposttonnen) sind vollständige Beispiele.

### Sounds

Das Spiel nutzt FMOD und hat etwa 5700 Sound-Events. Nutze sie, bevor du eigenes Audio mitlieferst:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Sounds in Schleife, Tonhöhe, das Finden von Event-Namen und eigene Sounddateien (`SoundTools`) stehen unter [Sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Partikel und Effekte

`ImpactEffectManager.SpawnSurfaceImpactObject` spawnt die spieleigenen Einschläge in Erde, Wasser, Funken und Holz. Du kannst auch im Code ein `ParticleSystem` mit einem Vanilla-Material bauen ([Partikel](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Eingabe

Lies die Aktionen des Spiels selbst, damit die Tastenbelegung des Spielers respektiert wird:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` ist die linke Maustaste, `SecondaryAction` die rechte, `Take` ist Drücken von E, `Open` ist Halten von E, `Reload` ist R ([Eingabe](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Interaktionshinweise

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` zeigt das spieleigene Tastensymbol an einem Objekt, dasselbe, das Spieler an Vanilla-Gegenständen und Türen sehen. Übergib `true` als letztes Argument, sonst wird nichts angezeigt. IDs und eigene Icons: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Einstellungen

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

Ruf `Config.Init()` in `OnInitializeMod` auf, dann `SettingsRegistry.CreateSettings(this, null, typeof(Config));` in `OnSdkInitialized`. Spieler bekommen eine Einstellungsseite unter **MODS**, gespeichert in `UserData/MyMod.cfg`. Benenne einen Konfigurationsschlüssel nach dem Release nie um.

### Deine Daten speichern

Implementiere `ICustomSaveable<T>` in deiner Mod-Klasse und registriere sie einmal mit `SonsSaveTools.Register(this)`:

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

- Die Daten werden als JSON im Spielstand gespeichert. Nutze einfache Typen (Zahlen, Strings, Listen, kleine Klassen), nie Unity-Objekte.
- Behalte ein Feld `Version`, damit du alte Spielstände später migrieren kannst.
- `IncludeInPlayerSave => false` sind Weltdaten, die der Host speichert. `true` sind Daten pro Spieler, etwa was der Spieler bei sich trägt.
- Doppeltes Registrieren wirft eine Exception, mach es also in deinem idempotenten `Setup()`.
- Die Prüfung auf `isClient` ist im Mehrspielermodus wichtig (siehe [Mehrspieler](#multiplayer)).

### Sprachen

Das Spiel gibt es in 16 Sprachen. Gib deinen Gegenständen in jeder unterstützten Sprache echte Namen, mit Englisch als Fallback:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

Die aktuelle Sprache ist `LocalizationSettings.SelectedLocale?.Identifier.Code`. Seitentitel im Blueprint-Buch und Strukturnamen werden ebenfalls in der Tabelle **Items** aufgelöst. Ohne Plural-Eintrag hängt das Spiel einfach ein „s“ an ([Lokalisierung](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Eigene UI

SonsSdk enthält **SUI**, ein UI-Toolkit für Panels und Einstellungen, und du kannst Unity-UI (Canvas, TextMeshPro) auch selbst bauen. Lies vor deinem ersten Panel den [Abschnitt UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) des Kochbuchs: `RegisterNewPanel(id, true)` hat einen Bug bei der Eingabesperre, durch den nach dem Schließen des Panels jede Taste gesperrt bleibt, und der Fix ist dort beschrieben. Quick Inventory ist ein vollständiges Beispiel für eine 2D-UI.

# Mehrspieler

Spieler erwarten Koop. Ein Mod, der nur im Einzelspielermodus funktioniert, Clients eine schwächere Fassung gibt oder Spieler rauswirft, bekommt schlechte Bewertungen.

### Rollen

| Du bist | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Einzelspieler | false | false | false |
| Host | true | true | false |
| Dedizierter Server | true | true | false (und es gibt keinen lokalen Spieler) |
| Client | true | false | true |

„Bin ich zuständig?“ ist `!BoltNetwork.isClient`: true im Einzelspielermodus, auf dem Host und auf einem dedizierten Server. Nutze das, nicht `isServer`, sonst funktioniert die Funktion im Einzelspielermodus nicht.

### Das Design, das funktioniert: der Host entscheidet

1. **Der Host besitzt den Zustand**: Positionen, Inhalte, Timer, gespeicherte Daten.
2. **Clients schicken Anfragen** an den Host. Der Host prüft sie, wendet sie an und sendet das Ergebnis an alle.
3. **Jeder Spieler berechnet die Darstellung lokal** aus dem Zustand, den er bekommt: Modelle, Partikel, Sounds.
4. **Schick den ganzen Zustand, keine Änderungen.** „Diese Tonne hat 7“ übersteht eine verlorene oder doppelte Nachricht; „+1“ nicht.
5. **Wer später beitritt, fragt nach.** Ein Client schickt in `OnGameStart` ein „Hallo“, und der Host antwortet mit dem vollständigen Zustand. Der Host sendet außerdem jedes Mal an alle, wenn sich etwas ändert. Sende nie per Timer: Ein Client, der noch lädt, verliert diese Nachrichten, und Bolt wirft Fehler.
6. **Jeder Spieler braucht den Mod.** Schreib das in die README und in den Eintrag.

### Eigene Nachrichten

Leite von `Packets.NetEvent` ab und registriere die Klasse einmal mit `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` ist die Anzahl der Bytes, die du schreibst. Lies sie in derselben Reihenfolge wieder aus.
- Ziele: `OnlyServer` (an den Host), `Others`, `Everyone` oder eine einzelne Verbindung.
- **Der Host empfängt seine eigenen Broadcasts nicht**: Wende die Änderung lokal selbst an. Im Einzelspielermodus tut `Send` nichts, deshalb behandelt `Request` diesen Fall direkt.
- `from` ist auf dem Host die Verbindung des Absenders und `null`, wenn der Host selbst der Absender ist.

Die vollständige Fassung mit Hallo, Zustand und Anfrage ist [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Für Effekte aus vielen Teilen (Sprühen, Würfe, Trümmer) schick **eine** kleine Nachricht mit den Eingaben und einem Zufalls-Seed. Jeder Spieler simuliert aus diesem Seed dieselbe Darstellung, und nur der Besitzer wendet das Gameplay-Ergebnis an.

### Vernetzte Objekte

Vanilla-Strukturen, Blueprints und aufhebbare Gegenstände, die über die Systeme des Spiels platziert werden, synchronisieren sich von selbst. Ein ganz neues vernetztes Objekt braucht ein Prefab mit einer `BoltEntity`, eine eindeutige Prefab-ID und `EntityManager.RegisterPrefab` **bei jedem Spieler**.

Ein beitretender Client bekommt Objekte, **während er noch lädt**. Ist deine Prefab-ID bis dahin nicht registriert, wird der Client direkt nach dem Beitritt getrennt. Die Lösung ist, aus einem Harmony-Prefix auf `Bolt.PrefabDatabase.Find` zu registrieren, sodass die Registrierung genau dann passiert, wenn Bolt zum ersten Mal fragt ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Deaktiviere (`SetActive(false)`) nie ein Objekt in der Szene, das eine Bolt-Entity hat. Es löst sich dauerhaft und bringt die Sitzung aus dem Takt. Blende stattdessen seine Renderer und Collider aus.

### Spielstände im Mehrspielermodus

Ein Client hat seinen eigenen Spielstand und lädt beim Beitritt **jedes** registrierte Saveable, auch Weltdaten. Deshalb kehrt `Load` früh zurück, wenn `BoltNetwork.isClient` gilt: Sonst stellt der Client veraltete Kopien der Objekte des Hosts wieder her.

### Die Hände anderer Spieler

Andere Spieler sehen deinen eigenen gehaltenen Gegenstand nur, wenn ihre Kopie deines Avatars dessen Prop kennt. Füg es in einem Prefix auf `CoopPlayerRemoteSetup.AddHeldItem` hinzu ([held item](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Dedizierte Server

- Setz `"platform": "Universal"` im Manifest.
- Denk daran, dass `OnSdkInitialized` dort nicht läuft (das idempotente `Setup()` aus [Aufbau eines Mods](#anatomy) deckt das ab).
- Prüf `!LoaderEnvironment.IsDedicatedServer`, bevor du `LocalPlayer` anfasst, weil ein Server keinen Spieler hat.
- RedLoader 0.8 läuft nicht auf Linux-Docker-Servern.

Mehr: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Performance

Das Spiel bringt viele PCs schon an ihre Grenzen. Ein Mod, der 1 ms pro Frame kostet oder einmal pro Sekunde 100 ms hängt, fällt auf und wird deinstalliert. Spieler beschreiben periodische Scans als „Ruckeln wie ein Uhrwerk“.

| Operation | Kosten in einer normalen Welt |
| --- | --- |
| Geladene Objekte | etwa 2,3 Millionen |
| `Object.FindObjectsOfType<T>()` | etwa 135 ms pro Aufruf |
| `Resources.FindObjectsOfTypeAll<T>()` | etwa 145 ms pro Aufruf |
| ein Interop-Aufruf | etwa 1 µs |

Die Regeln:

1. **Durchsuch die Szene nie pro Frame oder per Timer.** Erfahre stattdessen über Hooks von Objekten: Ein Postfix auf ihrem `Awake` oder `Start` fügt sie deiner Liste hinzu. Mach beim Laden eine einzige Suche nach dem, was schon existiert.
2. **Arbeit pro Frame billig absichern.** Prüf ein paarmal pro Sekunde die quadrierte Entfernung zum Spieler und mach Raycasts und schwere Arbeit nur, wenn der Spieler in der Nähe ist oder dein Werkzeug hält.
3. **Zwischenspeichern, was du ableitest**, aus Spieldaten (Gegenstandsdaten, Icons, Materialien, Namen).
4. **Auf heißen Pfaden nichts allokieren**: kein LINQ, keine Closures und keine String-Formatierung pro Frame.
5. **UI, die sich nicht geändert hat, nicht neu zeichnen**, und Netzwerknachrichten bei Änderungen senden, nicht per Timer.
6. **Schwere Einrichtung beim Laden erledigen**, nie in den ersten Sekunden des Spiels oder im Konstruktor.

Zum Messen stoppst du den verdächtigen Code mit einer `Stopwatch` über viele Durchläufe und vergleichst die Frame-Zeit mit und ohne Mod an derselben Stelle, mit Blick in dieselbe Richtung. Ein Hänger jede Sekunde heißt Timer mit Scan, konstante Kosten heißen Arbeit pro Frame, und ein Hänger beim Öffnen eines Menüs heißt UI-Aufbau.

Mehr: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Testen

Dass es kompiliert, beweist nichts. Die meisten Bugs in SotF-Mods zeigen sich erst im laufenden Spiel: falsche Casts, Modelle, die ein paar Frames zu spät laden, Hooks, die nie auslösen, Timing im Mehrspielermodus.

### Sicherheit zuerst

- Teste mit **Kopien** von Spielständen, in einem eigenen Speicherplatz. Nie mit einem Spielstand, den du spielst.
- Ändert ein Test die Spielsprache, eine Einstellung oder eine Datei, stell sie zurück. Die Spracheinstellung teilen sich alle Kopien des Spiels auf dem PC.
- Entferne Test-dlls und Entwicklungs-Mods aus `Mods/`, wenn du fertig bist.

### Der Ablauf

1. `dotnet build`, das den Mod ins Spiel kopiert.
2. Starte das Spiel mit `--savegame <test slot>`. Nach etwa 80 s bist du in der Welt.
3. Probier die Funktion aus.
4. Lies `Latest.log`: deine Zeilen und jede Exception.
5. Schau es dir an oder mach einen Screenshot, wenn es etwas Sichtbares ist. „Laut Log hat es funktioniert“ und „es sieht richtig aus“ sind verschiedene Prüfungen.
6. Schließ das Spiel, ändere den Code, wiederhole.

`<GameDir>/boot.txt` führt bei jedem Laden einer Welt Konsolenbefehle aus, einen pro Zeile (zum Beispiel `godmode on`). In der Konsole helfen dir Vanilla-Befehle wie `godmode` und `settimeofday`, eine Szene vorzubereiten.

### Automatische Prüfungen

Für Logik, die du immer wieder testest, schreib einen kleinen **Test-Mod**, der die dll deines Mods referenziert, in einer Coroutine auf die Welt wartet, das Ergebnis prüft, `[test] PASS` oder `[test] FAIL` ins Log schreibt und das Spiel beendet. Halte ihn aus deinem Release heraus.

Für schnelle Experimente ohne Neustart des Spiels enthält sotf-mods-skill eine **Live-Bridge** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): einen Entwicklungs-Mod, der eine frische Experiment-dll in etwa 5 Sekunden ins laufende Spiel lädt. Er führt nur Experimente aus; dein Mod selbst braucht weiterhin einen Neustart.

### Was du testen solltest

- Eine neue Welt und einen bestehenden Spielstand.
- Speichern, zum Desktop beenden und laden; dann speichern, ins Hauptmenü gehen und laden. Beides verhält sich unterschiedlich.
- Ein volles Inventar, Tod, Nacht, eine Höhle, wenn deine Funktion dort nutzbar ist.
- Eine andere Sprache (danach zurückstellen).
- Einstellungen, die während des Spielens geändert werden.
- Eine Sitzung von 10 bis 15 Minuten ohne Exceptions im Log. Manche Abstürze zeigen sich erst spät.

### Mehrspieler-Tests

Du brauchst einen Host und einen Client: einen Freund, einen zweiten PC oder ein zweites Steam-Konto. Prüf bei jedem Release:

- der Client sieht alles, was der Host sieht, und umgekehrt;
- der Client kann die Funktion **nutzen**, nicht nur zusehen;
- ein Client, der einem Spielstand beitritt, in dem schon deine Objekte sind, wird nicht getrennt;
- nach Speichern und Neuladen als Host ist nichts doppelt oder verloren;
- in keinem der beiden Logs stehen Fehler.

Mehr: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Qualität und Feinschliff

Spieler entscheiden in der ersten Minute, ob sich ein Mod wie ein Teil des Spiels anfühlt. Sons of the Forest hat fast kein HUD und keine Magie, also halte dich daran.

- **Zeigen statt sagen.** Keine Meldungen wie „Gegenstand platziert!“ oder „Mod geladen“. Zeig den Zustand in der Welt: eine Tonne, die sich füllt, eine Maschine, die brummt, ein Licht, das angeht.
- **Keine magischen Mechaniken.** Dinge passieren aus einem Grund, den der Spieler sieht (ein Gegenstand in einem Slot, ein Kabel, Wasser, vergehende Zeit), nicht weil ein Menü es sagt. „Bau es und benutz es“ ist besser als „drück K, um Gegenstände zu bekommen“.
- **Nutze die Assets des Spiels**: Vanilla-Modelle, FMOD-Sounds, Partikel, Interaktionssymbole, die Crafting-Matte, das Blueprint-Buch. Sie passen ohne Aufwand zu Grafikstil und Beleuchtung.
- **Benenne Dinge so wie das Spiel**: kurz und konkret („Komposttonne“, nicht „Fortschrittlicher organischer Recycler 3000“), übersetzt, mit englischem Fallback.
- **Clients bekommen die volle Funktion.** Was ein Spieler sieht, sehen alle.
- **Wenige Einstellungen, gute Standardwerte.** Nutze die Einstellungsseite des SDK und die Eingabeaktionen des Spiels.
- **Sei robust.** Wirf nie eine Exception aus einem Hook oder einer Update-Schleife: Fang den Fehler ab, logg ihn einmal, lauf weiter. Das Entfernen deines Mods darf nie einen Spielstand beschädigen.
- **Kleiner Fußabdruck.** Keine Kosten pro Frame im Leerlauf, keine Abhängigkeiten, die Spieler suchen müssen.
- **Schreib für Spieler.** Die README sagt, was der Mod macht, wie man ihn im Spiel benutzt, welche Einstellungen und Sprachen er hat, ob er im Mehrspielermodus funktioniert und wie man ihn installiert ([Vorlage](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Screenshots zeigen die Funktion in der Welt, bei gutem Licht, ohne Steam-Namen.
- **Halte den Code klein und klar**: eine Funktion pro Datei, klare Namen, kein toter Code und keine Testreste.

Mehr: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Ein Release packen

1. Erhöhe `version` in `manifest.json`.
2. Bau mit `dotnet build -c Release`. Die Zip landet in `ReleaseBuild/MyMod.zip`.
3. Prüf die Zip. Sie muss sich direkt in den Spielordner entpacken lassen:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Keine `.pdb`, keine Interop-dlls, keine `0Harmony.dll`, kein UnityExplorer, keine Test-Mods.
- Deine csproj muss `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` enthalten (die Vorlagen haben das schon). Ohne das enthält die dll den vollständigen Pfad deines Build-Ordners, und darin steht dein Windows-Benutzername.
- Bilder und andere Dateien kannst du in die dll einbetten (`<EmbeddedResource Include="Assets\icons.png" />`) und mit `AssetLoaders.LoadTextureFromAssembly` laden.

Mehr: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Auf SOTF Mods veröffentlichen

Auf SOTF Mods finden Spieler RedLoader-Mods und laden sie herunter. Ein Mod hat einen **Eintrag** (Name, Beschreibung, Bilder, Tags) und **Versionen** (eine Zip und ein Änderungsprotokoll).

### Dein erster Eintrag

[Erstell ein Konto](/register) und [lade dann einen neuen Mod hoch](/dashboard/new/mod). Halte Folgendes bereit:

- einen Namen und eine Zusammenfassung in ein oder zwei Sätzen, die die Mehrspieler-Unterstützung erwähnt;
- eine Beschreibung (deine README passt, ohne Titel und Bilder);
- Screenshots (der erste ist das Vorschaubild);
- Kategorie, Tags und Lizenz;
- die Mehrspieler-Rolle: Jeder Spieler braucht ihn, oder nur clientseitig;
- die Zip und das erste Änderungsprotokoll.

Die Seite liest `manifest.json` aus deiner Zip: Die `id` wird zur ID des Mods auf der Seite und die `version` zu seiner ersten Version. Neue Einträge prüft ein Moderator, bevor sie öffentlich sind.

### Updates

Lade die neue Zip als neue Version desselben Mods hoch, über [deine Mods](/dashboard/mods) im Dashboard. Behalte dieselbe `id` und erhöhe die `version`: Als neuer Mod hochgeladen schlägt es fehl, weil die ID schon vergeben ist. Schreib das Änderungsprotokoll **für Spieler**, in kurzen Stichpunkten dazu, was sich für sie geändert hat:

```text
- Komposttonnen zeigen jetzt, wie voll sie sind.
- Behoben: Clients konnten die Tonne im Mehrspielermodus nicht öffnen.
```

Keine Klassennamen und kein „Code refaktoriert“.

### Per Skript veröffentlichen (optional)

Die Seite hat eine API für Ersteller: Leg auf der [API-Seite](/dashboard/api) deines Dashboards einen API-Schlüssel an und lies die [Anleitung zur Creator-API](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) lädt eine Version hoch, und [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) legt einen neuen Eintrag als Entwurf an, zeigt die Prüfungen der Seite und reicht ihn erst ein, wenn du es willst. Beide lesen deinen API-Schlüssel aus der Umgebungsvariable `SOTF_API_KEY`. Füg den Schlüssel nie in eine Datei, eine Kommandozeile oder einen Commit ein.

### Open Source (empfohlen)

Ein öffentliches GitHub-Repo mit Quellcode, README, LICENSE (MIT ist üblich) und Änderungsprotokoll hilft Spielern, dem Mod zu vertrauen, und hilft anderen Moddern beim Lernen. Prüf vor jedem Push, dass nichts Privates drin ist: API-Schlüssel, Pfade unter deinem Windows-Benutzerordner, E-Mail-Adressen, Steam-Namen, Spielstände, Logs, `*.csproj.user`. Nutze [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Mehr: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Nach dem Release: Pflege

### Versionen und Kompatibilität

- SemVer: Patch (`1.0.1`) für Fehlerbehebungen, Minor (`1.1.0`) für neue Funktionen, Major (`2.0.0`), wenn sich Spielstände oder Einstellungen inkompatibel ändern.
- **Ändere nach dem Release nie** eine Item-ID, Rezept-ID, Prefab-ID, einen Spielstandnamen oder Konfigurationsschlüssel. Spielstände und die Einstellungen der Spieler hängen davon ab. Füg stattdessen neue hinzu.
- Wenn sich dein Spielstandformat ändert, erhöhe seine `Version` und wandle alte Daten beim Laden um, statt sie wegzuwerfen.

### Fehlerberichte

Frag in dieser Reihenfolge nach:

1. `<GameDir>/_Redloader/Latest.log` aus der Sitzung, in der es passiert ist. Es wird beim nächsten Start überschrieben, die Spieler müssen es also vor dem Neustart kopieren. Spieler können es über einen privaten Link mit [Logs teilen](/logs) weitergeben.
2. Ihre Mod-Liste und Versionen.
3. Einzelspieler oder Mehrspieler? Host, Client oder dedizierter Server?
4. Was sie direkt davor gemacht haben.

Logs können den Steam-Namen und Pfade des Spielers enthalten: Füg sie nicht in öffentliche Issues ein.

### Wenn das Spiel oder RedLoader aktualisiert wird

1. Lass RedLoader die Interop-dlls beim nächsten Start neu generieren.
2. Bau jeden Mod neu. Kompilierfehler zeigen umbenannte oder entfernte Member.
3. Teste deine Hooks erneut. Eine Methode, die früher aufgerufen wurde, ist jetzt vielleicht geinlined.
4. Prüf die IDs, von denen du abhängst.
5. Veröffentliche korrigierte Versionen und schreib ins Änderungsprotokoll, für welche Spielversion sie gedacht sind.

Wird RedLoader selbst aktualisiert, lies zuerst seine Release-Notes (0.8.0 war eine komplette Neuentwicklung) und erhöhe `loaderVersion` nur, wenn du die neue Version brauchst.

### Einen Mod einstellen

Schreib es in den Eintrag und in die README, lass die letzte funktionierende Version herunterladbar und halte ihre Spielstanddaten lesbar.

Mehr: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Fehlerbehebung

| Symptom | Wahrscheinliche Ursache | Lösung |
| --- | --- | --- |
| Kein Button MODS im Titelbildschirm | RedLoader lädt nicht | Prüf, ob `version.dll` neben der exe des Spiels liegt. Manche Windows-Updates verhindern das Laden (RedLoader-Issue #48). Prüf deinen Virenscanner. |
| Die ersten Starts dauern etwa 9 Minuten | Defender scannt die 235 generierten dlls | Leg in Defender eine Ausnahme für `<GameDir>` an. |
| Dein Mod fehlt in der Liste MODS | Manifest fehlt oder liegt im falschen Ordner, oder `loaderVersion` ist höher als der installierte Loader | `Mods/MyMod.dll` und `Mods/MyMod/manifest.json` mit passenden Namen, `loaderVersion` `0.8.6`. |
| Lädt nicht auf einem dedizierten Server | `platform` ist `Client` | Setz es auf `Universal`. |
| Ein Konsolenbefehl tut nichts | Die Methode ist nicht `static`, oder du bist im Mehrspielermodus ohne Cheats | Mach sie `static`. Im Mehrspielermodus braucht die Konsole Cheats. |
| Dein Gegenstand verschwindet nach dem Laden aus dem Inventar | Zu spät registriert | In `OnSdkInitialized` und `OnBeforeLoadSave` registrieren. |
| Ein Harmony-Patch löst nie aus | Die Methode ist geinlined (`CallerCount(0)`), oder du hast die falsche Überladung gepatcht | Mit einer Log-Zeile bestätigen, dann den Aufrufer patchen. |
| `NotSupportedException: Method unstripping failed` | Diese Unity-Methode wurde aus dem Spiel entfernt | Nutze eine Alternative. |
| Der Vergleich zweier Objekte mit `==` schlägt fehl, `Contains` findet nichts | Il2Cpp-Wrapper | `GetInstanceID()` oder `.Pointer` vergleichen. |
| Das Spiel stürzt Minuten nach dem Platzieren deiner Struktur oder beim Öffnen des Inventars ab | Einer der zwei Garbage-Collector-Bugs von SonsSdk 0.8.6 | Wende die Fixes aus [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector) an. |
| Nach dem Schließen deines Panels bleibt jede Taste gesperrt | Bug bei der Eingabesperre von SUI | Siehe den [Abschnitt UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) des Kochbuchs. |
| Ein Client tritt bei und wird sofort getrennt | Eine deiner Bolt-Prefab-IDs ist nicht registriert, während der Client lädt | Aus einem Prefix auf `PrefabDatabase.Find` registrieren (siehe [Mehrspieler](#multiplayer)). |
| Ein Client sieht nach dem Beitritt deine Objekte doppelt | Weltdaten aus dem eigenen Spielstand des Clients geladen | In `Load` früh zurückkehren, wenn `BoltNetwork.isClient`. |
| Clients sehen die Funktion, können sie aber nicht nutzen | Die Aktion läuft nur lokal auf dem Host | Schick eine Anfrage an den Host (siehe [Mehrspieler](#multiplayer)). |
| Das Spiel ruckelt jede Sekunde | Ein periodischer Scan der Szene | Hooks und Listen nutzen (siehe [Performance](#performance)). |
| Das Interaktionssymbol erscheint nie | `refresh` war nicht `true`, oder der Spieler hat die GUI ausgeschaltet | `CreateLinkUi(..., true)`. Ist die GUI in den Spieleinstellungen aus, kann kein Mod-Hinweis erscheinen. |
| Ein Gegenstandsname erscheint als Schlüssel, oder der Plural ist falsch | Fehlende Lokalisierungseinträge | `ItemsTable.AddEntry` für `I_<id>` und `I_<id>_PLURAL`. |
| Dein Windows-Benutzername steht in der dll | Der Release-Build bettet den pdb-Pfad ein | `DebugType none` im Release-Build. |
| Das Spiel startet nach einem Test in einer anderen Sprache | Ein Test hat die gemeinsame Spracheinstellung geändert | Stell sie zurück und ruf `PlayerPrefs.Save()` auf. |
| Das Spiel stirbt ohne brauchbare Infos in `Latest.log` | Ein nativer Absturz | Prüf `ErrorLog.log`, `Player.log` und das Anwendungsprotokoll der Windows-Ereignisanzeige (Ereignisse 1000 und 1026). |

# Von echten Mods lernen

Diese fünf Mods sind Open Source (MIT) und halten sich an alles in dieser Anleitung. Echten, funktionierenden Code zu lesen ist der schnellste Weg zu lernen.

| Mod | Was er zeigt |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Geklonte Werkzeuge mit zusammengesetzten Modellen, Wiederverwendung einer Vanilla-Struktur, eigene Blueprints, Übernahme des Kochtopfs, Wachstum und Wetter, Host-autoritatives Netzwerk mit Rückerstattung, 16 Sprachen |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Ein Angel-Minispiel: Gegenstände und Hand-Props, Erkennung von Wasser und Wellen, eine Angelschnur, FMOD-Schleifen, eine Trophäenhalterung, rein kosmetische Synchronisierung, Unterstützung für dedizierte Server |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Übernahme der KI eines NPCs, Laufen mit Root Motion, Posen, ein Beutel zum Übergeben von Gegenständen, Befehle per Tactipad, ein Seil, Snapshots und Anfragen im Mehrspielermodus |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Gegenstände mit eigenen Icons, eine Blueprint-Struktur, Strom und Verkabelung, Wiederverwendung eines echten Geräts aus dem Spiel, Bolt-Prefabs, Host-autoritativer Weltzustand |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Eine vollständige 2D-UI: Canvas, TextMeshPro, Scrollen, Drag and Drop, Crafting aus dem Code, Übernahme der Inventartaste, 16 Sprachen |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) listet jede Technik auf, die diese Mods nutzen, mit Links auf die genaue Datei und Methode.

Ressourcen aus der Community:

- [RedLoader-Dokumentation](https://tonimacaroni.github.io/RedLoader/)
- [Community-Tutorials](https://imaxel0.github.io/sotf-mods-tutorials/) (Kapitel zu SUI, AssetBundles und Harmony). Hinweis: `LocalPlayer` liegt in `TheForest.Utils`, Debug-Befehle müssen `static` sein, und die manuellen Schritte zum Hinzufügen von `Sons.dll` sind mit der Vorlage nicht nötig.

Wenn du mit einem KI-Coding-Agenten arbeitest, gib ihm [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): Das ist dasselbe Wissen, für Agenten aufgeschrieben.

# Glossar

| Begriff | Bedeutung |
| --- | --- |
| **IL2CPP** | Unitys Weg, C# als nativen Code auszuliefern. Der Grund, warum man den Code des Spiels nicht lesen kann. |
| **Interop, Wrapper** | Generierte C#-Klassen, die die Klassen des Spiels abbilden und Aufrufe an den nativen Code weiterreichen. |
| **RedLoader** | Der Mod-Loader für Sons of the Forest. |
| **SonsSdk** | Das SDK von RedLoader für dieses Spiel: `SonsMod`, Events und Hilfsfunktionen für Gegenstände, Spielstände, UI und Netzwerk. |
| **Harmony, Prefix, Postfix** | Die Hook-Bibliothek, Code, der vor einer Methode des Spiels läuft, und Code, der danach läuft. |
| **Bolt** | Die Mehrspieler-Bibliothek des Spiels. |
| **Host, Client, dedizierter Server** | Der Spieler, der hostet, ein Spieler, der beitritt, ein Server ohne lokalen Spieler. |
| **Host-autoritativ** | Nur der Host ändert den gemeinsamen Zustand; Clients fragen an. |
| **`NetEvent`, Paket** | Eine eigene Netzwerknachricht aus SonsSdk. |
| **Bolt-Entity, Prefab-ID** | Ein vernetztes Objekt und die Nummer, die seinen Typ bei jedem Spieler kennzeichnet. |
| **`ItemData`** | Die Definition eines Gegenstands: ID, Namen, Flags, Modelle. |
| **Layout item group** | Das Modell eines Gegenstands auf der Inventar- oder Crafting-Matte. |
| **Blueprint, Crafting-Node** | Eine Struktur aus dem Blueprint-Buch und ihr Geisterbild, das der Spieler mit Zutaten füllt. |
| **LinkUi** | Das Interaktionssymbol des Spiels (die Taste, die an Objekten angezeigt wird). |
| **FMOD-Event** | Ein Sound des Spiels, benannt wie `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | Das Log von RedLoader für die aktuelle Sitzung, in `<GameDir>/_Redloader/`. |
| **SemVer** | Versionsnummern im Format Major.Minor.Patch. |

# Release-Checkliste

Kopier das in jedes Release.

- [ ] Funktioniert im Einzelspielermodus, als Host und als Client, und der Client kann die Funktion nutzen, nicht nur sehen.
- [ ] Ein Client, der einem Spielstand mit deinen Objekten beitritt, wird nicht getrennt.
- [ ] Speichern, beenden und laden, dann speichern, ins Menü gehen und laden: nichts doppelt oder verloren.
- [ ] Keine Exceptions in `Latest.log` nach einer Sitzung von 10 bis 15 Minuten.
- [ ] Keine messbaren Frame-Kosten im Leerlauf, kein periodisches Ruckeln.
- [ ] Kein HUD-Text-Spam; Zustand in der Welt gezeigt, mit Vanilla-Icons, Sounds und Modellen.
- [ ] Jeder sichtbare Text übersetzt, mit englischem Fallback.
- [ ] SDK-Absturz-Fixes angewendet, wenn du eigene Blueprints oder `ItemBuilder.AddInventoryItem` nutzt.
- [ ] `version` erhöht, `loaderVersion` `0.8.6`, `platform` korrekt, `id` unverändert.
- [ ] Aufbau der Zip korrekt: keine pdb, keine Interop-dlls, keine lokalen Pfade in der dll.
- [ ] README und Änderungsprotokoll für Spieler geschrieben.
- [ ] Test-Mods, Entwicklungs-Mods und Test-Spielstände entfernt; die Einstellungen des Spiels wiederhergestellt.
- [ ] Repo vor dem Push auf Schlüssel, Pfade, E-Mail-Adressen und Steam-Namen geprüft.
