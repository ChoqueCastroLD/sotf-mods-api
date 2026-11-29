---
title: "Creare mod per Sons of the Forest: la guida completa"
description: "Crea una mod per Sons of the Forest con RedLoader e SonsSdk: setup, prima mod, Harmony, Il2Cpp, multigiocatore, test, pacchetto e pubblicazione su SOTF Mods."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Questa guida ti porta da un PC senza niente installato a una mod curata, pronta per il multigiocatore, che i giocatori scaricano da SOTF Mods, e poi ti mostra come mantenerla funzionante. La prima volta leggila in ordine; in seguito, vai direttamente alla parte che ti serve.

Devi saper leggere del C# di base. Non serve conoscere gli interni di Unity, il reverse engineering o il networking: la guida spiega ognuno di questi argomenti la prima volta che ti serve.

Tutto quello che trovi qui è stato verificato con **RedLoader 0.8.6** e con l’attuale build Steam del gioco. La versione più approfondita e tecnica di ogni parte si trova nel [repository sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), con un link alla fine di ogni sezione.

La versione breve, se vuoi prima vedere tutto il percorso:

1. Installa il gioco, [RedLoader](#setup) e il .NET SDK.
2. Crea un progetto dal template e [compila la tua prima mod](#first-mod). Servono circa dieci minuti.
3. Trova le classi del gioco che ti servono con dnSpyEx e UnityExplorer, e [agganciale con Harmony](#harmony).
4. [Falla funzionare in multigiocatore](#multiplayer) e [provala](#testing) in una sessione reale.
5. [Prepara lo zip](#packaging) e [pubblicalo su SOTF Mods](#publishing).

# Come funziona il modding di Sons of the Forest

Sons of the Forest è un gioco Unity compilato con **IL2CPP**: il codice C# degli sviluppatori è stato convertito in C++ e compilato in codice macchina nativo (`GameAssembly.dll`). Questo ha due conseguenze che sentirai di continuo:

- **Non c’è codice C# del gioco da leggere.** Puoi vedere i nomi di classi, campi e metodi, ma non cosa fanno i metodi.
- Il tuo codice C# non può parlare direttamente con il codice nativo. Passa dai **wrapper interop**: classi C# generate con gli stessi nomi delle classi del gioco, i cui metodi inoltrano ogni chiamata al gioco nativo.

Quattro componenti rendono possibile il modding:

| Componente | Che cos’è |
| --- | --- |
| **RedLoader** | Il caricatore di mod, un fork di MelonLoader. Viene iniettato nel gioco all’avvio, genera i wrapper interop per il codice del gioco e carica la tua mod. |
| **SonsSdk** | L’SDK di RedLoader per questo gioco. Ti dà una classe base per la mod (`SonsMod`), eventi del ciclo di vita e helper per oggetti, salvataggi, impostazioni, UI, suoni, blueprint e networking. |
| **HarmonyX** | Una libreria che aggancia i metodi del gioco, così il tuo codice viene eseguito prima o dopo di loro, oppure li sostituisce. È inclusa in RedLoader. |
| **Photon Bolt** | La libreria multigiocatore del gioco. Le mod multigiocatore la usano tramite gli helper per i pacchetti di SonsSdk. |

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

La piattaforma è stabile: l’ultima patch di contenuti del gioco è del 15 gennaio 2025, e RedLoader 0.8.6 (febbraio 2025) è l’ultima release. Quello che impari e crei oggi continua a funzionare, a meno che uno dei due non venga aggiornato (vedi [Dopo la release](#maintenance)).

# Prepara il PC

### Il gioco

Installa Sons of the Forest da Steam. La cartella predefinita è:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

In questa guida la chiamiamo `<GameDir>`. Se hai installato il gioco altrove, usa il tuo percorso ovunque trovi `<GameDir>`.

### RedLoader

1. Scarica `Redloader.zip` dalle [release di RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Estrailo in `<GameDir>`. Ora hai una cartella `_Redloader`, `version.dll` e `doorstop_config.ini` accanto all’exe del gioco.
3. Avvia il gioco. Il primo avvio genera i wrapper interop (235 dll) e richiede qualche minuto. Se ci mette molto di più (circa 9 minuti), Windows Defender sta analizzando ogni dll generata: aggiungi un’esclusione di Defender per `<GameDir>`.
4. Nella schermata del titolo ora dovresti vedere un pulsante **MODS**. Significa che RedLoader funziona.

L’installer RedManager, collegato dalla [documentazione di RedLoader](https://tonimacaroni.github.io/RedLoader/), fa la stessa cosa e può installare anche degli extra. I giocatori seguono gli stessi passaggi nella nostra [guida all’installazione](/install).

Per vedere una finestra di log mentre il gioco è in esecuzione, imposta `show_console = true` in `<GameDir>/UserData/_Redloader.cfg`.

### Strumenti di sviluppo

| Strumento | Perché ti serve |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 o successivo | Compila la tua mod. Le mod hanno come target `net6`, e gli SDK più recenti (fino al 10) le compilano senza problemi. |
| Un editor C# | Visual Studio, Rider o VS Code con l’estensione C#. Qualsiasi cosa che apra un `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Sfoglia in una finestra le classi, i campi e le firme dei metodi del gioco. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Decompila SonsSdk e RedLoader. Sono normale C#, quindi puoi leggere esattamente cosa fa ogni helper. |
| UnityExplorer_Sons 4.9.4 (opzionale) | Un inspector nel gioco: sfoglia gli oggetti attivi, leggi e modifica i campi, esegui C#. F7 lo apre e lo chiude. Solo per lo sviluppo; la tua mod non deve mai dipendere da lui. |
| Git e un account GitHub (opzionale) | Controllo di versione e un repository pubblico del codice. |
| Python 3 (opzionale) | Solo se vuoi pubblicare tramite script (vedi [Pubblicazione](#publishing)). |

### Dove si trovano le cose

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

I salvataggi, il log di Unity (`Player.log`) e le impostazioni del gioco si trovano in `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Gli slot di salvataggio in giocatore singolo sono le cartelle numerate in `Saves\<steamid>\SinglePlayer\`.

Approfondimento: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# La tua prima mod

### Crea il progetto

Ci sono due modi. Scegline uno.

**A. Il template ufficiale**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` è la cartella del gioco, `-c false` esclude i commenti del template. Poi:

- elimina `Config.cs`, `MyModUi.cs` e la cartella `run` se per ora non ti servono impostazioni o una UI;
- togli la riga `$schema` da `manifest.json` (quell’URL restituisce 404);
- tieni `MyMod.csproj.user` fuori da git, perché contiene il percorso locale del gioco.

**B. I template di sotf-mods-skill**

Copia i file da [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) in una nuova cartella e rinomina `MyMod` ovunque: nomi dei file, namespace, `id` del manifest e id di rete in `Net.cs`. Rinomina `gitignore.template` in `.gitignore`. Questo progetto compila senza warning e include già gli schemi per salvataggio, ciclo di aggiornamento e multigiocatore usati più avanti in questa guida.

### Scrivila

Sostituisci la classe della mod con questa:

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

Cosa fa ogni riga:

- `SonsMod` è la classe base che RedLoader cerca.
- `HarmonyPatchAll = true` applica automaticamente ogni patch Harmony del progetto (vedi [Harmony](#harmony)).
- `OnSdkInitialized` viene eseguito una volta, quando la schermata del titolo è pronta. `OnGameStart` viene eseguito ogni volta che un mondo finisce di caricarsi.
- `RLog.Msg` scrive in `_Redloader/Latest.log`. Inizia ogni riga con il nome della tua mod, così la trovi facilmente.
- `[DebugCommand]` aggiunge un comando della console. Il metodo **deve essere `static`**. 392 è l’id dell’oggetto bastone.

### Compila e avvia

```text
dotnet build
```

La build copia `MyMod.dll` in `<GameDir>/Mods/` e `manifest.json` in `<GameDir>/Mods/MyMod/`. Poi:

1. Avvia il gioco. La tua mod compare nel menu **MODS** della schermata del titolo.
2. Apri `<GameDir>/_Redloader/Latest.log` e cerca `[MyMod] SDK ready`.
3. Carica un mondo. Nel log compare `[MyMod] world loaded`.
4. Premi **F1** per aprire la console, scrivi `givesticks` e premi Invio. Nel tuo inventario compaiono cinque bastoni.

**Le mod non si ricaricano a caldo.** Dopo ogni modifica: chiudi il gioco, compila, riavvialo.

Per entrare prima in un mondo, aggiungi `--savegame <slot>` alle opzioni di avvio del gioco in Steam (clic destro sul gioco, poi Proprietà, poi Opzioni di avvio). `<slot>` è il nome della cartella di un salvataggio in giocatore singolo. Crea un salvataggio a parte per i test; non fare mai test su un salvataggio a cui tieni.

Varianti di build utili:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Approfondimento: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Anatomia di una mod

### I file

| File | Ruolo |
| --- | --- |
| `MyMod.csproj` | Il progetto. Fa riferimento a RedLoader, SonsSdk, Harmony e alle dll interop del gioco in `<GameDir>` con `Private=false`, così nessuna di queste viene copiata nella tua build. |
| `Directory.Build.targets` | Dopo ogni build copia la mod nel gioco. In Release crea anche lo zip che i giocatori installano. |
| `manifest.json` | Dice a RedLoader cos’è la tua mod. |
| `MyMod.cs` | La classe della mod. |
| altri file `.cs` | Una funzionalità per file man mano che la mod cresce. |

Non fare mai commit e non distribuire mai le dll interop di `_Redloader/Game`. Vengono generate sul PC di ogni giocatore.

### Il manifest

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

- RedLoader legge `Mods/<dll name>/manifest.json`, quindi il nome della cartella deve corrispondere al nome della dll.
- `id` è unico, senza spazi, e non cambia mai dopo la release. SOTF Mods lo usa per riconoscere la tua mod: una nuova versione deve mantenere lo stesso `id`, e una nuova mod non può riusare un `id` già preso.
- `version` segue SemVer (`1.2.3`).
- `loaderVersion` viene controllato: una mod che richiede un caricatore più recente di quello installato viene rifiutata. Usa `0.8.6`.
- `platform`: `Client` (il valore predefinito) non si carica su un server dedicato, `Server` non si carica nel gioco di un giocatore, e `Universal` si carica su entrambi.
- `dependencies` elenca gli id delle mod senza cui la tua non può funzionare. Omettilo se non ce ne sono.

### Il ciclo di vita

| Fase | Quando viene eseguita | A cosa serve |
| --- | --- | --- |
| costruttore | quando la mod viene caricata | flag come `HarmonyPatchAll = true`, nient’altro |
| `OnInitializeMod()` | presto, prima che esista qualsiasi oggetto del gioco | creare le voci delle impostazioni |
| `OnSdkInitialized()` | **una volta**, nella schermata del titolo | registrare oggetti, suoni, salvataggi, pacchetti di rete, UI delle impostazioni |
| `OnGameStart()` | **ogni** volta che viene caricato un mondo | preparazione per ogni mondo che ha bisogno del giocatore |
| `OnSonsSceneInitialized(scene)` | a ogni scena del gioco (`Title`, `Loading`, `Game`) | azzerare il tuo stato quando il giocatore torna alla schermata del titolo |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | subito prima che venga caricato un salvataggio | registrare tutto ciò che il salvataggio deve trovare (i tuoi oggetti) |

Tre fatti di tempistica che causano la maggior parte dei primi bug:

- **`LocalPlayer.IsInWorld` è false** mentre sono aperti l’inventario, il libro dei blueprint o un menu, durante le cutscene (l’intro dura circa 45 s) e dopo la morte. La logica che deve continuare a girare (timer, macchinari) non può dipendere da questo valore.
- **`OnSdkInitialized` non viene mai eseguito su un server dedicato**, perché un server non ha una schermata del titolo. Metti la tua registrazione in un metodo `Setup()` che la seconda volta non fa nulla, e chiamalo da `OnSdkInitialized`, `OnBeforeLoadSave` e `OnGameStart`.
- **I campi statici sopravvivono** al ritorno alla schermata del titolo e al caricamento di un altro mondo. Azzerali in `OnSonsSceneInitialized(ESonsScene.Title)`, altrimenti i dati di un mondo finiscono nel successivo.

Lo scheletro in [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) mostra tutti e tre i casi: un `Setup()` idempotente, un azzeramento nella schermata del titolo, un salvataggio e un ciclo di aggiornamento che gira quattro volte al secondo e non può mandare in crash il gioco.

Approfondimento: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Orientarsi nel codice del gioco

Qui passerai la maggior parte del tempo: a capire quale classe fa cosa. Le dll interop contengono **solo nomi e firme**. I corpi dei metodi sono stub che chiamano il codice nativo, quindi un decompilatore ti mostra cosa esiste, non come funziona.

La regola d’oro: **non chiamare mai un’API che non hai visto** in un dump o nel gioco in esecuzione. I nomi che sembrano giusti spesso sono sbagliati. Per esempio, il giocatore è `TheForest.Utils.LocalPlayer`, non qualcosa nel namespace `Sons`.

### Leggi le firme

- Apri le dll in `<GameDir>/_Redloader/Game` con **dnSpyEx**. La maggior parte del codice di gameplay è in `Sons.dll`; guarda anche in `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` e `bolt`.
- Oppure usa lo strumento TypeDump in [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) per ricerche veloci da riga di comando: membri di un tipo, tipi il cui nome contiene una parola, metodi con un certo nome.
- I campi privati delle classi del gioco compaiono come proprietà pubbliche con lo stesso nome (`_recipeDatabase`), quindi puoi leggerli e scriverli.
- Ogni metodo interop ha un attributo `[CallerCount(n)]`. **`CallerCount(0)` è un campanello d’allarme**: il codice nativo potrebbe non chiamare mai direttamente quel metodo (è stato reso inline nei chiamanti), quindi un hook su di esso potrebbe non scattare mai.

### Osserva il gioco in esecuzione

- **UnityExplorer** (F7) mostra la scena attiva, compresi gli oggetti che il gioco mantiene tra una scena e l’altra. Usalo per vedere com’è costruito un oggetto (quale figlio ha il collider, il modello, il componente di rete) e per leggere i valori dei campi mentre giochi.
- Anche i comandi SDK della console aiutano: `dump items` scrive ogni oggetto in un file di testo in `<GameDir>`.
- Per capire *quando* viene eseguito qualcosa o *quale* valore ha qualcosa durante un’azione, scrivi una **sonda**: una piccola patch Harmony che registra nel log la chiamata e i suoi argomenti. Compi l’azione nel gioco e leggi il log.

### Leggi l’SDK

SonsSdk e RedLoader sono normale C# gestito. Decompilali (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`) per vedere esattamente cosa fa un helper e quando scatta un evento.

### Prendi appunti

Tieni nel progetto un file di appunti con ogni fatto che hai verificato: il tipo, il campo, cosa fa e come l’hai controllato. È il modo più economico per non ripetere mai un’ora di ricerche.

Approfondimento: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Modificare il gioco con Harmony

Harmony fa eseguire il tuo codice quando il gioco chiama uno dei suoi metodi:

- un **postfix** viene eseguito dopo il metodo e può leggerne o cambiarne il risultato;
- un **prefix** viene eseguito prima e può saltare l’originale restituendo `false`.

Con `HarmonyPatchAll = true` nel costruttore, ogni classe marcata con `[HarmonyPatch]` viene applicata quando la mod si carica.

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

`__instance` è l’oggetto il cui metodo è stato eseguito. Gli argomenti sono disponibili per nome, e il valore restituito come `ref T __result`.

Regole:

- **Filtra subito.** Un hook viene eseguito per ogni oggetto di quel tipo, compresi quelli vanilla e quelli di altre mod. Nella prima riga controlla che si tratti del *tuo* oggetto, e lascia tutto il resto invariato.
- **Tieni minimi gli hook sui metodi chiamati spesso.** Ogni chiamata passa dal codice nativo al tuo. Niente allocazioni, niente ricerche.
- **Se una patch non scatta mai**, il metodo potrebbe essere stato reso inline nei chiamanti (`CallerCount(0)`). Conferma con un log, poi applica la patch al chiamante.
- I metodi con nomi generati (implementazioni esplicite di interfacce) si patchano con il loro nome come stringa, per esempio `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Usa prefix e postfix. I transpiler modificano il codice del wrapper, non il codice nativo, quindi non fanno quello che ti aspetti.

Approfondimento: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: le regole che ti fanno risparmiare ore

"Compila ma va in crash" significa quasi sempre che è stata violata una di queste regole.

1. **Un wrapper non è l’oggetto.** `GetComponent`, `transform.parent` e gli indicizzatori delle liste restituiscono ogni volta un *nuovo* wrapper. `a == b` può essere false per lo stesso oggetto, e `HashSet`, le chiavi di `Dictionary`, `Contains` e `Distinct` confrontano i wrapper. Confronta e usa come chiave `GetInstanceID()` o `.Pointer`.
2. **I controlli su null usano l’`==` di Unity.** Un oggetto Unity distrutto non è un null C#: scrivi `if (go == null)`, non `go is null` o `go?.x`.
3. **Fai i cast con `TryCast<T>()`.** `is` e `as` del C# vedono solo il tipo dichiarato del wrapper. Un `Component` che in realtà è un `ItemRenderable` richiede `c.TryCast<ItemRenderable>()` (null se non lo è).
4. **Le collezioni del gioco sono collezioni Il2Cpp** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` funziona; per LINQ, copiale prima in una normale `List<T>`.
5. **Fai il cast esplicito dei delegate**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Gli eventi del gioco sono esposti come metodi `add_X` e `remove_X`.
6. **Crea le struct Il2Cpp con `new X()`**, mai con `default`: `default` non avvolge nulla e lancia un’eccezione quando il gioco la legge.
7. **Le coroutine** sono semplici metodi `IEnumerator` avviati con `.RunCoro()` (da `RedLoader`). `yield return null` aspetta un frame. È così che "aspetti un frame" dopo aver generato qualcosa.
8. **Modifica le copie mentre sono inattive.** `Object.Instantiate` di un prefab attivo esegue subito il suo `Awake`, con i valori dell’originale. Istanzialo sotto un genitore inattivo, cambia i campi, poi attivalo.
9. **Evita le tue classi MonoBehaviour.** Le classi iniettate sono invisibili al garbage collector del gioco: gli oggetti a cui fanno riferimento solo loro vengono liberati e il gioco va in crash nativo qualche minuto dopo. Usa normali classi C# guidate dal ciclo di aggiornamento, tieni gli oggetti del gioco in liste statiche e usa gli hook per sapere quando compaiono gli oggetti.
10. **Alcuni metodi Unity sono stati rimossi** dal gioco anche se compilano. Chiamarne uno lancia `NotSupportedException: Method unstripping failed`. Provalo una volta e prevedi un’alternativa.
11. **Ogni chiamata interop costa circa 1 µs.** Nei cicli, metti in cache quello che leggi.

Approfondimento: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Elementi di base

Versioni brevi di ciò che serve alla maggior parte delle mod. Ognuna rimanda alla ricetta verificata nel [ricettario](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), e le [mod di esempio](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) mostrano ognuna all’interno di una mod pubblicata.

### Il giocatore e l’inventario

`TheForest.Utils.LocalPlayer` è il giocatore locale: `Transform`, `MainCamTr` (la telecamera), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Quando l’inventario è pieno, `DropFakeItem(id, n)` lascia cadere l’eccedenza come oggetto raccoglibile. I dati degli oggetti vengono da `ItemDatabaseManager.ItemById(id)`. Id comuni: bastone 392, sasso 393, corda 403, filo 418, nastro adesivo 419, pesce 436, pentola 517. `ItemTools.Identifiers` nell’SDK ha una costante con nome per ogni oggetto vanilla.

### Un oggetto tutto tuo

Gli oggetti dall’aspetto migliore sono **cloni di un oggetto vanilla** con nuovo id, nome e descrizione:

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

- Registralo in `OnSdkInitialized` **e** in `OnBeforeLoadSave`, protetto da `ItemTools.IsItemRegistered(MyId)`. Se lo registri solo in `OnGameStart`, l’oggetto sparisce dall’inventario quando un salvataggio viene caricato subito dopo l’avvio del gioco.
- Scegli id lontani da quelli vanilla (tutti sotto 1000) e da quelli di altre mod. Non cambiarli mai dopo la release.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` è la via rapida: clona una piuma e accetta una tua icona.
- Per essere *visto*, un oggetto ha bisogno anche di modelli: sul tappetino dell’inventario, in mano (giocatore locale e giocatori remoti) e come oggetto raccoglibile nel mondo. Ognuno è una ricetta nella [sezione oggetti](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) del ricettario.

### Una ricetta di crafting

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Creala una sola volta, e saltala quando il database delle ricette ha già una ricetta per il tuo risultato: le ricette sopravvivono al ritorno alla schermata del titolo. Il risultato ha bisogno anche di un modello sul tappetino di crafting ([crafting](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Strutture costruibili (blueprint)

`CustomBlueprintManager` di SonsSdk trasforma un modello in un blueprint che il giocatore piazza dal libro dei blueprint e costruisce pezzo per pezzo, come le strutture vanilla. Ogni pezzo del modello che porta uno `StructureCraftingNodeIngredient` è un ingrediente che il giocatore aggiunge.

Due cose sono obbligatorie:

- il **fix per il crash dell’SDK**: SonsSdk 0.8.6 ha un bug per cui una lista interna viene liberata e il gioco va in crash quando si piazza una struttura. La correzione è una riga che tiene quella lista in un campo statico;
- la registrazione **prima che le strutture vengano caricate** da un salvataggio, o in multigiocatore prima che il server le invii.

Entrambe sono in [strutture blueprint personalizzate](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer e Garden Beds (i suoi compostatori) sono esempi completi.

### Suoni

Il gioco usa FMOD e ha circa 5700 eventi sonori. Riusali prima di distribuire audio tuo:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Suoni in loop, pitch, come trovare i nomi degli eventi e i tuoi file audio (`SoundTools`) sono in [suoni](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Particelle ed effetti

`ImpactEffectManager.SpawnSurfaceImpactObject` genera gli impatti del gioco stesso su terra, acqua, scintille e legno. Puoi anche creare un `ParticleSystem` da codice con un materiale vanilla ([particelle](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Input

Leggi le azioni del gioco stesso, così vengono rispettati i tasti che il giocatore ha riassegnato:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` è il tasto sinistro del mouse, `SecondaryAction` quello destro, `Take` è premere E, `Open` è tenere premuto E, `Reload` è R ([input](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Indicatori di interazione

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` mostra su un oggetto l’icona del tasto del gioco stesso, la stessa che i giocatori vedono sugli oggetti raccoglibili e sulle porte vanilla. Passa `true` come ultimo argomento, altrimenti non compare nulla. Id e icone personalizzate: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Impostazioni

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

Chiama `Config.Init()` in `OnInitializeMod`, poi `SettingsRegistry.CreateSettings(this, null, typeof(Config));` in `OnSdkInitialized`. I giocatori trovano una pagina di impostazioni sotto **MODS**, salvata in `UserData/MyMod.cfg`. Non rinominare mai una chiave di configurazione dopo la release.

### Salvare i tuoi dati

Implementa `ICustomSaveable<T>` nella classe della mod e registrala una volta con `SonsSaveTools.Register(this)`:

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

- I dati vengono memorizzati come JSON dentro il salvataggio. Usa tipi semplici (numeri, stringhe, liste, piccole classi), mai oggetti Unity.
- Tieni un campo `Version` così in futuro potrai migrare i vecchi salvataggi.
- `IncludeInPlayerSave => false` indica dati del mondo, salvati dall’host. `true` indica dati del singolo giocatore, per esempio quello che porta con sé.
- Registrare due volte lancia un’eccezione, quindi fallo nel tuo `Setup()` idempotente.
- Il controllo su `isClient` è importante in multigiocatore (vedi [Multigiocatore](#multiplayer)).

### Lingue

Il gioco è disponibile in 16 lingue. Dai ai tuoi oggetti nomi veri in ogni lingua che supporti, con l’inglese come ripiego:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

La lingua attuale è `LocalizationSettings.SelectedLocale?.Identifier.Code`. Anche i titoli delle pagine del libro dei blueprint e i nomi delle strutture vengono risolti nella tabella **Items**. Senza una voce al plurale il gioco aggiunge semplicemente una "s" ([localizzazione](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### UI personalizzata

SonsSdk include **SUI**, un toolkit per pannelli e impostazioni, e puoi anche costruire da te una UI Unity (canvas, TextMeshPro). Leggi la [sezione UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) del ricettario prima del tuo primo pannello: `RegisterNewPanel(id, true)` ha un bug di blocco dell’input che lascia tutti i tasti bloccati dopo la chiusura del pannello, e lì è descritta la correzione. Quick Inventory è un esempio completo di UI 2D.

# Multigiocatore

I giocatori si aspettano il co-op. Una mod che funziona solo in giocatore singolo, che dà ai client una versione ridotta o che fa disconnettere i giocatori finisce con recensioni negative.

### Ruoli

| Sei | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Giocatore singolo | false | false | false |
| Host | true | true | false |
| Server dedicato | true | true | false (e non c’è un giocatore locale) |
| Client | true | false | true |

"Sono io a comandare?" si traduce in `!BoltNetwork.isClient`: true in giocatore singolo, sull’host e su un server dedicato. Usa questo, non `isServer`, altrimenti la funzionalità non va in giocatore singolo.

### Il design che funziona: autorità all’host

1. **L’host possiede lo stato**: posizioni, contenuti, timer, dati salvati.
2. **I client inviano richieste** all’host. L’host le controlla, le applica e trasmette a tutti il risultato.
3. **Ogni giocatore esegue in locale la parte visiva** a partire dallo stato che riceve: modelli, particelle, suoni.
4. **Invia lo stato completo, non le variazioni.** "Questo contenitore ne ha 7" sopravvive a un messaggio perso o ripetuto; "+1" no.
5. **Chi entra tardi chiede.** Un client invia "hello" in `OnGameStart` e l’host risponde con lo stato completo. L’host trasmette anche ogni volta che qualcosa cambia. Non trasmettere mai a intervalli regolari: un client ancora in caricamento perde quei messaggi e Bolt lancia errori.
6. **Ogni giocatore ha bisogno della mod.** Scrivilo nel README e nella scheda.

### Messaggi personalizzati

Crea una sottoclasse di `Packets.NetEvent` e registrala una volta con `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` è il numero di byte che scrivi. Rileggili nello stesso ordine.
- Destinatari: `OnlyServer` (all’host), `Others`, `Everyone`, oppure una singola connessione.
- **L’host non riceve le proprie trasmissioni**: applica tu la modifica in locale. In giocatore singolo `Send` non fa nulla, ed è per questo che `Request` gestisce direttamente quel caso.
- `from` è la connessione del mittente sull’host, e `null` quando il mittente è l’host stesso.

La versione completa con hello, stato e richiesta è [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Per effetti composti da molte parti (spruzzi, lanci, detriti), invia **un solo** piccolo messaggio con i dati di partenza e un seed casuale. Ogni giocatore simula la stessa parte visiva a partire da quel seed, e solo il proprietario applica il risultato di gameplay.

### Oggetti di rete

Le strutture vanilla, i blueprint e gli oggetti raccoglibili piazzati tramite i sistemi del gioco si replicano da soli. Un oggetto di rete completamente nuovo ha bisogno di un prefab con un `BoltEntity`, di un id di prefab unico e di `EntityManager.RegisterPrefab` **su ogni giocatore**.

Un client che entra riceve gli oggetti **mentre è ancora in caricamento**. Se a quel punto il tuo id di prefab non è registrato, il client viene disconnesso subito dopo essere entrato. La soluzione è registrarlo da un prefix Harmony su `Bolt.PrefabDatabase.Find`, così la registrazione avviene nel momento in cui Bolt lo chiede per la prima volta ([prefab Bolt personalizzati](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Non disattivare mai (`SetActive(false)`) un oggetto della scena che ha un’entità Bolt. Si stacca per sempre e desincronizza la sessione. Nascondi invece i suoi renderer e collider.

### Salvataggi in multigiocatore

Un client mantiene il proprio salvataggio e all’ingresso carica **ogni** elemento salvabile registrato, anche i dati del mondo. Per questo `Load` esce subito quando `BoltNetwork.isClient`: altrimenti il client ripristina copie vecchie degli oggetti dell’host.

### Le mani degli altri giocatori

Gli altri giocatori vedono il tuo oggetto personalizzato in mano solo se la loro copia del tuo avatar conosce il suo modello. Aggiungilo in un prefix su `CoopPlayerRemoteSetup.AddHeldItem` ([oggetto in mano](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Server dedicati

- Imposta `"platform": "Universal"` nel manifest.
- Ricorda che `OnSdkInitialized` lì non viene eseguito (il `Setup()` idempotente di [Anatomia di una mod](#anatomy) copre questo caso).
- Controlla `!LoaderEnvironment.IsDedicatedServer` prima di toccare `LocalPlayer`, perché un server non ha un giocatore.
- RedLoader 0.8 non funziona sui server Docker Linux.

Approfondimento: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Prestazioni

Il gioco porta già molti PC al limite. Una mod che costa 1 ms per frame, o che si blocca per 100 ms una volta al secondo, si nota e viene disinstallata. I giocatori descrivono le scansioni periodiche come "scatti regolari come un orologio".

| Operazione | Costo in un mondo normale |
| --- | --- |
| Oggetti caricati | circa 2,3 milioni |
| `Object.FindObjectsOfType<T>()` | circa 135 ms per chiamata |
| `Resources.FindObjectsOfTypeAll<T>()` | circa 145 ms per chiamata |
| una chiamata interop | circa 1 µs |

Le regole:

1. **Non cercare mai nella scena a ogni frame o a intervalli regolari.** Scopri gli oggetti tramite gli hook: un postfix sul loro `Awake` o `Start` li aggiunge alla tua lista. Fai una sola ricerca durante il caricamento per quelli che esistono già.
2. **Filtra il lavoro per frame con controlli economici.** Controlla la distanza al quadrato dal giocatore qualche volta al secondo, e fai raycast e lavoro pesante solo quando il giocatore è vicino o tiene in mano il tuo strumento.
3. **Metti in cache quello che ricavi** dai dati del gioco (dati degli oggetti, icone, materiali, nomi).
4. **Non allocare nulla nei percorsi critici**: niente LINQ, closure o formattazione di stringhe a ogni frame.
5. **Non ridisegnare la UI che non è cambiata**, e invia i messaggi di rete quando qualcosa cambia, non a intervalli regolari.
6. **Fai la preparazione pesante durante il caricamento**, mai nei primi secondi di gioco o nel costruttore.

Per misurare, cronometra il codice sospetto con uno `Stopwatch` su molte esecuzioni, e confronta il tempo di frame con la mod attiva e disattivata nello stesso punto, guardando nella stessa direzione. Uno scatto ogni secondo indica un timer con una scansione, un costo costante indica lavoro per frame, e uno scatto all’apertura di un menu indica la costruzione della UI.

Approfondimento: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Test

Che compili non dimostra nulla. La maggior parte dei bug delle mod di SotF si vede solo nel gioco in esecuzione: cast sbagliati, modelli che si caricano qualche frame dopo, hook che non scattano mai, tempistiche del multigiocatore.

### Prima la sicurezza

- Fai i test su **copie** dei salvataggi, in uno slot separato. Mai su un salvataggio con cui giochi.
- Se un test cambia la lingua del gioco, un’impostazione o un file, rimettilo com’era. L’impostazione della lingua è condivisa da tutte le copie del gioco sul PC.
- Quando hai finito, togli da `Mods/` le dll di test e le mod di sviluppo.

### Il ciclo

1. `dotnet build`, che copia la mod nel gioco.
2. Avvia il gioco con `--savegame <test slot>`. Arriva nel mondo in circa 80 s.
3. Prova la funzionalità.
4. Leggi `Latest.log`: le tue righe ed eventuali eccezioni.
5. Guardala, o fai uno screenshot se è qualcosa di visivo. "Il log dice che ha funzionato" e "sembra giusto" sono controlli diversi.
6. Chiudi il gioco, modifica il codice, ripeti.

`<GameDir>/boot.txt` esegue comandi della console a ogni caricamento del mondo, uno per riga (per esempio `godmode on`). Nella console, i comandi vanilla come `godmode` e `settimeofday` ti aiutano a preparare una scena.

### Controlli automatici

Per la logica che provi più e più volte, scrivi una piccola **mod di test** che fa riferimento alla dll della tua mod, aspetta il mondo in una coroutine, controlla il risultato, scrive `[test] PASS` o `[test] FAIL` nel log e chiude il gioco. Tienila fuori dalla release.

Per esperimenti veloci senza riavviare il gioco, sotf-mods-skill include un **live bridge** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): una mod di sviluppo che carica una dll di esperimento nuova nel gioco in esecuzione in circa 5 secondi. Esegue solo esperimenti; la tua mod richiede comunque un riavvio.

### Cosa provare

- Un mondo nuovo e un salvataggio esistente.
- Salva, esci sul desktop e carica; poi salva, torna al menu principale e carica. Si comportano in modo diverso.
- Un inventario pieno, la morte, la notte, una grotta se la tua funzionalità si può usare lì.
- Un’altra lingua (poi rimetti quella di prima).
- Impostazioni cambiate mentre giochi.
- Una sessione da 10 a 15 minuti senza eccezioni nel log. Alcuni crash si vedono solo dopo un po’.

### Test in multigiocatore

Ti servono un host e un client: un amico, un secondo PC o un secondo account Steam. A ogni release, controlla che:

- il client veda tutto quello che vede l’host, e viceversa;
- il client possa **usare** la funzionalità, non solo guardarla;
- un client che entra in un salvataggio che contiene già i tuoi oggetti non venga disconnesso;
- dopo aver salvato e ricaricato come host, nulla sia duplicato o perso;
- nessuno dei due log mostri errori.

Approfondimento: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Qualità e rifinitura

I giocatori decidono nel primo minuto se una mod sembra parte del gioco. Sons of the Forest non ha quasi HUD e niente magia, quindi adeguati.

- **Mostra, non dire.** Niente messaggi come "Oggetto piazzato!" o "Mod caricata". Mostra lo stato nel mondo: un contenitore che si riempie, un macchinario che ronza, una luce che si accende.
- **Niente meccaniche magiche.** Le cose succedono per un motivo che il giocatore può vedere (un oggetto in uno slot, un filo, l’acqua, il passare del tempo), non perché lo dice un menu. "Costruiscilo e usalo" è meglio di "premi K per ottenere oggetti".
- **Usa le risorse del gioco**: modelli vanilla, suoni FMOD, particelle, icone di interazione, il tappetino di crafting, il libro dei blueprint. Si adattano allo stile grafico e all’illuminazione senza fatica.
- **Dai i nomi come fa il gioco**: brevi e concreti ("Compost Bin", non "Advanced Organic Recycler 3000"), tradotti, con l’inglese come ripiego.
- **I client hanno la funzionalità completa.** Quello che vede un giocatore, lo vedono tutti.
- **Poche impostazioni, buoni valori predefiniti.** Usa la pagina di impostazioni dell’SDK e le azioni di input del gioco.
- **Sii robusto.** Non lanciare mai eccezioni da un hook o da un ciclo di aggiornamento: cattura l’errore, registralo una volta nel log, continua. Rimuovere la tua mod non deve mai corrompere un salvataggio.
- **Impatto ridotto.** Nessun costo per frame a riposo, nessuna dipendenza che i giocatori debbano andare a cercare.
- **Scrivi per i giocatori.** Il README dice cosa fa la mod, come usarla nel gioco, le sue impostazioni, le lingue, il supporto al multigiocatore e come installarla ([template](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Gli screenshot mostrano la funzionalità nel mondo, con buona luce, senza il nome Steam di nessuno.
- **Tieni il codice piccolo e chiaro**: una funzionalità per file, nomi chiari, niente codice morto o resti di codice di test.

Approfondimento: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Preparare il pacchetto di una release

1. Aumenta `version` in `manifest.json`.
2. Compila con `dotnet build -c Release`. Lo zip viene scritto in `ReleaseBuild/MyMod.zip`.
3. Controlla lo zip. Deve potersi estrarre direttamente nella cartella del gioco:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Niente `.pdb`, niente dll interop, niente `0Harmony.dll`, niente UnityExplorer, niente mod di test.
- Il tuo csproj deve avere `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (i template lo hanno già). Senza, la dll contiene il percorso completo della cartella di build, che include il tuo nome utente di Windows.
- Immagini e altri file possono essere incorporati nella dll (`<EmbeddedResource Include="Assets\icons.png" />`) e caricati con `AssetLoaders.LoadTextureFromAssembly`.

Approfondimento: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Pubblicare su SOTF Mods

SOTF Mods è il sito dove i giocatori trovano e scaricano le mod per RedLoader. Una mod ha una **scheda** (nome, descrizione, immagini, tag) e delle **versioni** (uno zip e un changelog).

### La tua prima scheda

[Crea un account](/register), poi [carica una nuova mod](/dashboard/new/mod). Tieni pronti:

- un nome e un riassunto di una o due frasi che menzioni il supporto al multigiocatore;
- una descrizione (va bene il tuo README, senza titolo e immagini);
- gli screenshot (il primo è la miniatura);
- categoria, tag e licenza;
- il ruolo in multigiocatore: serve a ogni giocatore, oppure solo lato client;
- lo zip e il primo changelog.

Il sito legge `manifest.json` dal tuo zip: l’`id` diventa l’id della mod sul sito e la `version` la sua prima versione. Le nuove schede vengono esaminate da un moderatore prima di diventare pubbliche.

### Aggiornamenti

Carica il nuovo zip come nuova versione della stessa mod, da [le tue mod](/dashboard/mods) nella dashboard. Mantieni lo stesso `id` e aumenta la `version`: caricarlo come nuova mod non funziona, perché l’id è già preso. Scrivi il changelog **per i giocatori**, con punti brevi su cosa è cambiato per loro:

```text
- I compostatori ora mostrano quanto sono pieni.
- Corretto: in multigiocatore i client non potevano aprire il compostatore.
```

Niente nomi di classi e niente "codice rifattorizzato".

### Pubblicare tramite script (opzionale)

Il sito ha un’API per i creatori: crea una chiave API nella [pagina API](/dashboard/api) della tua dashboard e leggi la [guida all’API per creatori](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) carica una versione e [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) crea una nuova scheda come bozza, mostra i controlli del sito e la invia solo quando lo chiedi. Entrambi leggono la tua chiave API dalla variabile d’ambiente `SOTF_API_KEY`. Non incollare mai la chiave in un file, in una riga di comando o in un commit.

### Open source (consigliato)

Un repository GitHub pubblico con il codice, il README, la LICENSE (MIT è comune) e il changelog aiuta i giocatori a fidarsi della mod e aiuta gli altri modder a imparare. Prima di ogni push, controlla che non contenga niente di privato: chiavi API, percorsi sotto la tua cartella utente di Windows, email, nomi Steam, salvataggi, log, `*.csproj.user`. Usa [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Approfondimento: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Dopo la release: manutenzione

### Versioni e compatibilità

- SemVer: patch (`1.0.1`) per le correzioni, minor (`1.1.0`) per le funzionalità, major (`2.0.0`) quando salvataggi o impostazioni cambiano in modo incompatibile.
- **Non cambiare mai** un id di oggetto, di ricetta o di prefab, il nome di un salvataggio o una chiave di configurazione dopo la release. I salvataggi e le impostazioni dei giocatori dipendono da questi valori. Aggiungine di nuovi.
- Quando il formato del tuo salvataggio cambia, aumenta il suo `Version` e converti i vecchi dati al caricamento invece di buttarli via.

### Segnalazioni di bug

Chiedi, in quest’ordine:

1. `<GameDir>/_Redloader/Latest.log` della sessione in cui è successo. Viene sovrascritto all’avvio successivo, quindi devono copiarlo prima di riavviare. I giocatori possono condividerlo con un link privato da [Condividi log](/logs).
2. La loro lista di mod e le versioni.
3. Giocatore singolo o multigiocatore? Host, client o server dedicato?
4. Cosa hanno fatto subito prima.

I log possono contenere il nome Steam del giocatore e dei percorsi: non incollarli in issue pubbliche.

### Quando il gioco o RedLoader si aggiornano

1. Lascia che RedLoader rigeneri l’interop all’avvio successivo.
2. Ricompila ogni mod. Gli errori di compilazione mostrano i membri rinominati o rimossi.
3. Riprova i tuoi hook. Un metodo che prima veniva chiamato ora potrebbe essere inline.
4. Controlla gli id da cui dipendi.
5. Pubblica le versioni corrette, indicando nel changelog per quale versione del gioco sono.

Se si aggiorna RedLoader stesso, leggi prima le sue note di rilascio (la 0.8.0 è stata una riscrittura completa) e aumenta `loaderVersion` solo se ti serve la nuova versione.

### Ritirare una mod

Dillo nella scheda e nel README, lascia scaricabile l’ultima versione funzionante e fai in modo che i suoi dati di salvataggio restino leggibili.

Approfondimento: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Risoluzione dei problemi

| Sintomo | Causa probabile | Soluzione |
| --- | --- | --- |
| Nessun pulsante MODS nella schermata del titolo | RedLoader non si carica | Controlla che `version.dll` sia accanto all’exe del gioco. Alcuni aggiornamenti di Windows impediscono il caricamento (issue #48 di RedLoader). Controlla l’antivirus. |
| I primi avvii durano circa 9 minuti | Defender analizza le 235 dll generate | Aggiungi un’esclusione di Defender per `<GameDir>`. |
| La tua mod non è nella lista MODS | Manifest mancante o nella cartella sbagliata, oppure `loaderVersion` più alto del caricatore installato | `Mods/MyMod.dll` e `Mods/MyMod/manifest.json` con nomi corrispondenti, `loaderVersion` `0.8.6`. |
| Non si carica su un server dedicato | `platform` è `Client` | Impostalo su `Universal`. |
| Un comando della console non fa nulla | Il metodo non è `static`, oppure sei in multigiocatore senza cheat | Rendilo `static`. In multigiocatore la console richiede i cheat. |
| Il tuo oggetto sparisce dall’inventario dopo il caricamento | Registrato troppo tardi | Registralo in `OnSdkInitialized` e `OnBeforeLoadSave`. |
| Una patch Harmony non scatta mai | Il metodo è inline (`CallerCount(0)`), oppure hai patchato l’overload sbagliato | Conferma con una riga di log, poi applica la patch al chiamante. |
| `NotSupportedException: Method unstripping failed` | Quel metodo Unity è stato rimosso dal gioco | Usa un’alternativa. |
| Il confronto tra due oggetti con `==` fallisce, `Contains` non li trova | Wrapper Il2Cpp | Confronta `GetInstanceID()` o `.Pointer`. |
| Il gioco va in crash qualche minuto dopo aver piazzato la tua struttura, o all’apertura dell’inventario | Uno dei due bug di garbage collector di SonsSdk 0.8.6 | Applica le correzioni in [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Tutti i tasti restano bloccati dopo la chiusura del tuo pannello | Bug di blocco dell’input di SUI | Vedi la [sezione UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) del ricettario. |
| Un client entra e viene disconnesso subito | Uno dei tuoi id di prefab Bolt non è registrato mentre il client carica | Registralo da un prefix su `PrefabDatabase.Find` (vedi [Multigiocatore](#multiplayer)). |
| Un client vede duplicati dei tuoi oggetti dopo essere entrato | Dati del mondo caricati dal salvataggio del client | Esci subito da `Load` quando `BoltNetwork.isClient`. |
| I client vedono la funzionalità ma non possono usarla | L’azione viene eseguita solo in locale sull’host | Invia una richiesta all’host (vedi [Multigiocatore](#multiplayer)). |
| Il gioco scatta ogni secondo | Una scansione periodica della scena | Usa hook e liste (vedi [Prestazioni](#performance)). |
| L’icona di interazione non compare mai | `refresh` non era `true`, oppure il giocatore ha disattivato la GUI | `CreateLinkUi(..., true)`. Se la GUI è disattivata nelle impostazioni del gioco, nessun indicatore delle mod può comparire. |
| Il nome di un oggetto compare come chiave, o il plurale è sbagliato | Mancano voci di localizzazione | `ItemsTable.AddEntry` per `I_<id>` e `I_<id>_PLURAL`. |
| Il tuo nome utente di Windows compare dentro la dll | La build Release incorpora il percorso del pdb | `DebugType none` in Release. |
| Dopo un test il gioco si apre in un’altra lingua | Un test ha cambiato l’impostazione della lingua condivisa | Rimettila com’era e chiama `PlayerPrefs.Save()`. |
| Il gioco si chiude senza niente di utile in `Latest.log` | Un crash nativo | Controlla `ErrorLog.log`, `Player.log` e il registro Applicazione del Visualizzatore eventi di Windows (eventi 1000 e 1026). |

# Impara dalle mod reali

Queste cinque mod sono open source (MIT) e seguono tutto quello che c’è in questa guida. Leggere codice reale e funzionante è il modo più veloce per imparare.

| Mod | Cosa mostra |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Attrezzi clonati con modelli composti, riuso di una struttura vanilla, blueprint personalizzati, controllo della pentola, crescita e meteo, networking con autorità all’host e rimborsi, 16 lingue |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Un minigioco di pesca: oggetti e modelli in mano, rilevamento di acqua e onde, una lenza, loop FMOD, un supporto per trofei, sincronizzazione solo estetica, supporto ai server dedicati |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Controllo dell’IA di un NPC, camminata con root motion, pose, una borsa per dare oggetti, ordini dal tactipad, una corda, snapshot e richieste in multigiocatore |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Oggetti con icone personalizzate, una struttura blueprint, elettricità e cablaggi, riuso di un vero dispositivo del gioco, prefab Bolt, stato del mondo con autorità all’host |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Una UI 2D completa: canvas, TextMeshPro, scorrimento, drag and drop, crafting da codice, controllo del tasto dell’inventario, 16 lingue |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) elenca ogni tecnica usata da queste mod, con link al file e al metodo esatti.

Risorse della community:

- [Documentazione di RedLoader](https://tonimacaroni.github.io/RedLoader/)
- [Tutorial della community](https://imaxel0.github.io/sotf-mods-tutorials/) (capitoli su SUI, AssetBundles e Harmony). Nota: `LocalPlayer` è in `TheForest.Utils`, i comandi di debug devono essere `static`, e con il template non servono i passaggi manuali per aggiungere `Sons.dll`.

Se lavori con un agente di programmazione IA, dagli [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): contiene le stesse conoscenze, scritte per gli agenti.

# Glossario

| Termine | Significato |
| --- | --- |
| **IL2CPP** | Il sistema di Unity per distribuire il C# come codice nativo. È il motivo per cui il codice del gioco non si può leggere. |
| **Interop, wrapper** | Classi C# generate che rispecchiano le classi del gioco e inoltrano le chiamate al codice nativo. |
| **RedLoader** | Il caricatore di mod per Sons of the Forest. |
| **SonsSdk** | L’SDK di RedLoader per questo gioco: `SonsMod`, eventi e helper per oggetti, salvataggi, UI e networking. |
| **Harmony, prefix, postfix** | La libreria per gli hook, il codice eseguito prima di un metodo del gioco e il codice eseguito dopo. |
| **Bolt** | La libreria multigiocatore del gioco. |
| **Host, client, server dedicato** | Il giocatore che ospita la partita, un giocatore che entra, un server senza giocatore locale. |
| **Autorità all’host** | Solo l’host modifica lo stato condiviso; i client chiedono. |
| **`NetEvent`, pacchetto** | Un messaggio di rete personalizzato di SonsSdk. |
| **Entità Bolt, id di prefab** | Un oggetto di rete e il numero che identifica il suo tipo su ogni giocatore. |
| **`ItemData`** | La definizione di un oggetto: id, nomi, flag, modelli. |
| **Layout item group** | Il modello di un oggetto sul tappetino dell’inventario o di crafting. |
| **Blueprint, crafting node** | Una struttura del libro dei blueprint, e la sua sagoma trasparente che il giocatore riempie di ingredienti. |
| **LinkUi** | L’icona di interazione del gioco (il tasto mostrato sugli oggetti). |
| **Evento FMOD** | Un suono del gioco, con un nome come `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | Il log di RedLoader della sessione corrente, in `<GameDir>/_Redloader/`. |
| **SemVer** | Numeri di versione nella forma major.minor.patch. |

# Checklist per la release

Copiala a ogni release.

- [ ] Funziona in giocatore singolo, come host e come client, e il client può usare la funzionalità, non solo vederla.
- [ ] Un client che entra in un salvataggio che contiene già i tuoi oggetti non viene disconnesso.
- [ ] Salva, esci e carica, poi salva, torna al menu e carica: nulla duplicato o perso.
- [ ] Nessuna eccezione in `Latest.log` dopo una sessione da 10 a 15 minuti.
- [ ] Nessun costo per frame misurabile a riposo, nessuno scatto periodico.
- [ ] Niente testo HUD ripetuto; lo stato si vede nel mondo con icone, suoni e modelli vanilla.
- [ ] Ogni stringa visibile tradotta, con l’inglese come ripiego.
- [ ] Correzioni dei crash dell’SDK applicate se usi blueprint personalizzati o `ItemBuilder.AddInventoryItem`.
- [ ] `version` aumentata, `loaderVersion` `0.8.6`, `platform` corretto, `id` invariato.
- [ ] Struttura dello zip corretta: niente pdb, niente dll interop, nessun percorso locale nella dll.
- [ ] README e changelog per i giocatori scritti.
- [ ] Mod di test, mod di sviluppo e salvataggi di test rimossi; impostazioni del gioco ripristinate.
- [ ] Repository controllato per chiavi, percorsi, email e nomi Steam prima del push.
