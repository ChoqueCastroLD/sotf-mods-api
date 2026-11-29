---
title: "Créer des mods pour Sons of the Forest : le guide complet"
description: "Créez un mod Sons of the Forest avec RedLoader et SonsSdk : installation, premier mod, Harmony, Il2Cpp, multijoueur, tests, empaquetage et publication."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Ce guide vous mène d’une machine où rien n’est installé jusqu’à un mod soigné, prêt pour le multijoueur, que les joueurs téléchargent sur SOTF Mods, puis vous montre comment le maintenir en état de marche. La première fois, lisez-le dans l’ordre ; ensuite, allez directement à la partie dont vous avez besoin.

Vous devez savoir lire du C# de base. Inutile de connaître le fonctionnement interne de Unity, la rétro-ingénierie ou le réseau : le guide explique chacun de ces sujets au moment où vous en avez besoin.

Tout ce qui figure ici a été vérifié avec **RedLoader 0.8.6** et le build Steam actuel du jeu. La version plus approfondie et plus technique de chaque partie se trouve dans le [dépôt sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), lié à la fin de chaque section.

La version courte, si vous voulez d’abord voir tout le parcours :

1. Installez le jeu, [RedLoader](#setup) et le SDK .NET.
2. Créez un projet à partir du modèle et [compilez votre premier mod](#first-mod). Cela prend une dizaine de minutes.
3. Trouvez les classes du jeu dont vous avez besoin avec dnSpyEx et UnityExplorer, et [accrochez-vous à elles avec Harmony](#harmony).
4. [Faites-le fonctionner en multijoueur](#multiplayer) et [testez-le](#testing) dans une vraie session.
5. [Préparez le zip](#packaging) et [publiez-le sur SOTF Mods](#publishing).

# Comment fonctionne le modding de Sons of the Forest

Sons of the Forest est un jeu Unity compilé avec **IL2CPP** : le code C# des développeurs a été converti en C++ puis compilé en code machine natif (`GameAssembly.dll`). Cela a deux conséquences que vous ressentirez en permanence :

- Il n’y a **aucun code C# du jeu à lire**. Vous voyez les noms des classes, des champs et des méthodes, mais pas ce que font les méthodes.
- Votre code C# ne peut pas parler directement au code natif. Il passe par des **wrappers d’interop** : des classes C# générées, portant les mêmes noms que les classes du jeu, dont les méthodes transmettent chaque appel au jeu natif.

Quatre briques rendent le modding possible :

| Brique | Ce que c’est |
| --- | --- |
| **RedLoader** | Le chargeur de mods, un fork de MelonLoader. Il est injecté dans le jeu au démarrage, génère les wrappers d’interop pour le code du jeu et charge votre mod. |
| **SonsSdk** | Le SDK de RedLoader pour ce jeu. Il fournit une classe de base pour les mods (`SonsMod`), des événements de cycle de vie et des outils pour les objets, les sauvegardes, les réglages, l’interface, les sons, les plans de construction et le réseau. |
| **HarmonyX** | Une bibliothèque qui pose des hooks sur les méthodes du jeu, pour que votre code s’exécute avant ou après elles, ou les remplace. Elle est fournie avec RedLoader. |
| **Photon Bolt** | La bibliothèque multijoueur du jeu. Les mods multijoueur l’utilisent via les outils de paquets de SonsSdk. |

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

La plateforme est stable : le dernier patch de contenu du jeu date du 15 janvier 2025, et RedLoader 0.8.6 (février 2025) est la dernière version. Ce que vous apprenez et créez aujourd’hui continuera de fonctionner, sauf si l’un des deux est mis à jour (voir [Après la sortie](#maintenance)).

# Préparer votre PC

### Le jeu

Installez Sons of the Forest depuis Steam. Le dossier par défaut est :

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Ce guide l’appelle `<GameDir>`. Si vous avez installé le jeu ailleurs, remplacez `<GameDir>` par votre chemin partout où il apparaît.

### RedLoader

1. Téléchargez `Redloader.zip` depuis les [versions de RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Extrayez-le dans `<GameDir>`. Vous avez maintenant un dossier `_Redloader`, `version.dll` et `doorstop_config.ini` à côté de l’exe du jeu.
3. Lancez le jeu. Le premier démarrage génère les wrappers d’interop (235 dll) et prend quelques minutes. Si c’est beaucoup plus long (environ 9 minutes), Windows Defender analyse chaque dll générée : ajoutez une exclusion Defender pour `<GameDir>`.
4. Sur l’écran titre, un bouton **MODS** doit maintenant apparaître. Cela signifie que RedLoader fonctionne.

L’installateur RedManager, lié depuis la [documentation de RedLoader](https://tonimacaroni.github.io/RedLoader/), fait la même chose et peut aussi installer des extras. Les joueurs suivent les mêmes étapes dans notre [guide d’installation](/install).

Pour afficher une fenêtre de journal pendant que le jeu tourne, mettez `show_console = true` dans `<GameDir>/UserData/_Redloader.cfg`.

### Outils de développement

| Outil | Pourquoi vous en avez besoin |
| --- | --- |
| [SDK .NET](https://dotnet.microsoft.com/download) 6 ou plus récent | Compile votre mod. Les mods ciblent `net6`, et les SDK plus récents (jusqu’à 10) les compilent sans problème. |
| Un éditeur C# | Visual Studio, Rider ou VS Code avec l’extension C#. N’importe quel outil qui ouvre un `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Parcourir les classes, les champs et les signatures de méthodes du jeu dans une fenêtre. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Décompiler SonsSdk et RedLoader. Ce sont des assemblies C# ordinaires : vous pouvez lire exactement ce que fait chaque outil. |
| UnityExplorer_Sons 4.9.4 (facultatif) | Un inspecteur en jeu : parcourir les objets en direct, lire et modifier des champs, exécuter du C#. F7 l’affiche ou le masque. Pour le développement uniquement ; ne rendez jamais votre mod dépendant de lui. |
| Git et un compte GitHub (facultatif) | Gestion de versions et dépôt public pour le code source. |
| Python 3 (facultatif) | Seulement si vous voulez publier par script (voir [Publier](#publishing)). |

### Où se trouvent les fichiers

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

Les sauvegardes, le journal propre à Unity (`Player.log`) et les réglages du jeu se trouvent dans `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Les emplacements de sauvegarde solo sont les dossiers numérotés de `Saves\<steamid>\SinglePlayer\`.

Pour aller plus loin : [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Votre premier mod

### Créer le projet

Il y a deux façons de faire. Choisissez-en une.

**A. Le modèle officiel**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` est le dossier de votre jeu, `-c false` retire les commentaires du modèle. Ensuite :

- supprimez `Config.cs`, `MyModUi.cs` et le dossier `run` si vous n’avez pas encore besoin de réglages ni d’interface ;
- retirez la ligne `$schema` de `manifest.json` (cette URL renvoie une erreur 404) ;
- ne mettez pas `MyMod.csproj.user` dans git, car il contient le chemin local de votre jeu.

**B. Les modèles de sotf-mods-skill**

Copiez les fichiers de [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) dans un nouveau dossier et renommez `MyMod` partout : noms de fichiers, namespace, `id` du manifest et identifiant réseau dans `Net.cs`. Renommez `gitignore.template` en `.gitignore`. Ce projet compile sans aucun avertissement et inclut déjà les patterns de sauvegarde, de boucle de mise à jour et de multijoueur utilisés plus loin dans ce guide.

### L’écrire

Remplacez la classe du mod par ceci :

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

Le rôle de chaque ligne :

- `SonsMod` est la classe de base que RedLoader recherche.
- `HarmonyPatchAll = true` applique automatiquement chaque patch Harmony de votre projet (voir [Harmony](#harmony)).
- `OnSdkInitialized` s’exécute une seule fois, quand l’écran titre est prêt. `OnGameStart` s’exécute chaque fois qu’un monde finit de charger.
- `RLog.Msg` écrit dans `_Redloader/Latest.log`. Commencez chaque ligne par le nom de votre mod pour la retrouver facilement.
- `[DebugCommand]` ajoute une commande de console. La méthode **doit être `static`**. 392 est l’id d’objet du bâton.

### Compiler et lancer

```text
dotnet build
```

Le build copie `MyMod.dll` dans `<GameDir>/Mods/` et `manifest.json` dans `<GameDir>/Mods/MyMod/`. Ensuite :

1. Lancez le jeu. Votre mod figure dans le menu **MODS** de l’écran titre.
2. Ouvrez `<GameDir>/_Redloader/Latest.log` et cherchez `[MyMod] SDK ready`.
3. Chargez un monde. `[MyMod] world loaded` apparaît dans le journal.
4. Appuyez sur **F1** pour ouvrir la console, tapez `givesticks` et appuyez sur Entrée. Cinq bâtons apparaissent dans votre inventaire.

**Les mods ne se rechargent pas à chaud.** Après chaque modification : fermez le jeu, compilez, relancez-le.

Pour arriver plus vite dans un monde, ajoutez `--savegame <slot>` aux options de lancement du jeu dans Steam (clic droit sur le jeu, puis Propriétés, puis Options de lancement). `<slot>` est le nom du dossier d’une sauvegarde solo. Créez une sauvegarde dédiée aux tests ; ne testez jamais sur une sauvegarde à laquelle vous tenez.

Variantes de build utiles :

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Pour aller plus loin : [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Anatomie d’un mod

### Les fichiers

| Fichier | Rôle |
| --- | --- |
| `MyMod.csproj` | Le projet. Il référence RedLoader, SonsSdk, Harmony et les dll d’interop du jeu depuis `<GameDir>` avec `Private=false`, pour qu’aucune ne soit copiée dans votre build. |
| `Directory.Build.targets` | Après chaque build, copie le mod dans le jeu. En Release, il crée aussi le zip que les joueurs installent. |
| `manifest.json` | Indique à RedLoader ce qu’est votre mod. |
| `MyMod.cs` | La classe du mod. |
| autres fichiers `.cs` | Une fonctionnalité par fichier à mesure que le mod grandit. |

Ne commitez et ne distribuez jamais les dll d’interop de `_Redloader/Game`. Elles sont générées sur le PC de chaque joueur.

### Le manifest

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

- RedLoader lit `Mods/<dll name>/manifest.json` : le nom du dossier doit donc correspondre au nom de la dll.
- `id` est unique, sans espaces, et ne change plus jamais après la sortie. SOTF Mods s’en sert pour reconnaître votre mod : une nouvelle version doit garder le même `id`, et un nouveau mod ne peut pas réutiliser un `id` déjà pris.
- `version` suit SemVer (`1.2.3`).
- `loaderVersion` est vérifié : un mod qui demande un chargeur plus récent que celui installé est refusé. Utilisez `0.8.6`.
- `platform` : `Client` (la valeur par défaut) ne se charge pas sur un serveur dédié, `Server` ne se charge pas dans le jeu d’un joueur, et `Universal` se charge des deux côtés.
- `dependencies` liste les id des mods sans lesquels le vôtre ne peut pas fonctionner. Omettez-le s’il n’y en a aucun.

### Le cycle de vie

| Étape | Quand elle s’exécute | À utiliser pour |
| --- | --- | --- |
| constructeur | au chargement du mod | des options comme `HarmonyPatchAll = true`, rien d’autre |
| `OnInitializeMod()` | tôt, avant qu’aucun objet du jeu n’existe | créer les entrées de réglages |
| `OnSdkInitialized()` | **une seule fois**, sur l’écran titre | enregistrer les objets, sons, sauvegardes, paquets réseau, l’interface des réglages |
| `OnGameStart()` | **chaque** fois qu’un monde est chargé | la préparation propre à chaque monde qui a besoin du joueur |
| `OnSonsSceneInitialized(scene)` | à chaque scène du jeu (`Title`, `Loading`, `Game`) | réinitialiser votre état quand le joueur revient à l’écran titre |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | juste avant le chargement d’une sauvegarde | enregistrer tout ce que la sauvegarde doit retrouver (vos objets) |

Trois points de timing à l’origine de la plupart des premiers bugs :

- **`LocalPlayer.IsInWorld` vaut false** quand l’inventaire, le livre de plans ou un menu est ouvert, pendant les cinématiques (l’intro dure environ 45 s) et après la mort. Une logique qui doit continuer à tourner (minuteurs, machines) ne peut pas en dépendre.
- **`OnSdkInitialized` ne s’exécute jamais sur un serveur dédié**, car un serveur n’a pas d’écran titre. Placez vos enregistrements dans une méthode `Setup()` qui ne fait rien la deuxième fois, et appelez-la depuis `OnSdkInitialized`, `OnBeforeLoadSave` et `OnGameStart`.
- **Les champs statiques survivent** au retour à l’écran titre et au chargement d’un autre monde. Réinitialisez-les dans `OnSonsSceneInitialized(ESonsScene.Title)`, sinon les données d’un monde débordent sur le suivant.

Le squelette de [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) montre les trois : un `Setup()` idempotent, une réinitialisation sur l’écran titre, une sauvegarde et une boucle de mise à jour qui tourne quatre fois par seconde sans pouvoir faire planter le jeu.

Pour aller plus loin : [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# S’orienter dans le code du jeu

C’est ici que passe l’essentiel de votre temps : trouver quelle classe fait quoi. Les dll d’interop ne contiennent **que des noms et des signatures**. Le corps des méthodes se résume à des appels au code natif : un décompilateur vous montre donc ce qui existe, pas comment cela fonctionne.

La règle d’or : **n’appelez jamais une API que vous n’avez pas vue** dans un dump ou dans le jeu en cours d’exécution. Les noms qui semblent justes sont souvent faux. Par exemple, le joueur est `TheForest.Utils.LocalPlayer`, et non une classe du namespace `Sons`.

### Lire les signatures

- Ouvrez les dll de `<GameDir>/_Redloader/Game` avec **dnSpyEx**. L’essentiel du code de gameplay se trouve dans `Sons.dll` ; regardez aussi `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` et `bolt`.
- Ou utilisez l’outil TypeDump de [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) pour des recherches rapides en ligne de commande : membres d’un type, types dont le nom contient un mot, méthodes portant un nom donné.
- Les champs privés des classes du jeu apparaissent comme des propriétés publiques du même nom (`_recipeDatabase`) : vous pouvez donc les lire et les modifier.
- Chaque méthode d’interop porte un attribut `[CallerCount(n)]`. **`CallerCount(0)` est un signal d’alerte** : le code natif n’appelle peut-être jamais cette méthode directement (elle a été inlinée dans ses appelants), et un hook posé dessus risque de ne jamais s’exécuter.

### Observer le jeu en cours d’exécution

- **UnityExplorer** (F7) affiche la scène en direct, y compris les objets que le jeu conserve d’une scène à l’autre. Servez-vous-en pour voir comment un objet est construit (quel enfant porte le collider, le modèle, le composant réseau) et pour lire les valeurs des champs pendant que vous jouez.
- Les commandes SDK de la console aident aussi : `dump items` écrit tous les objets dans un fichier texte dans `<GameDir>`.
- Pour savoir *quand* quelque chose s’exécute ou *quelle* valeur prend une donnée pendant une action, écrivez une **sonde** : un petit patch Harmony qui journalise l’appel et ses arguments. Faites l’action en jeu et lisez le journal.

### Lire le SDK

SonsSdk et RedLoader sont du C# managé ordinaire. Décompilez-les (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`) pour voir exactement ce que fait un outil et quand un événement se déclenche.

### Tout noter

Gardez dans votre projet un fichier de notes avec chaque fait vérifié : le type, le champ, ce qu’il fait et comment vous l’avez vérifié. C’est le moyen le plus économique de ne jamais refaire une heure de recherche.

Pour aller plus loin : [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Modifier le jeu avec Harmony

Harmony permet à votre code de s’exécuter quand le jeu appelle l’une de ses méthodes :

- un **postfix** s’exécute après la méthode et peut lire ou modifier le résultat ;
- un **prefix** s’exécute avant elle et peut empêcher l’original de s’exécuter en renvoyant `false`.

Avec `HarmonyPatchAll = true` dans votre constructeur, chaque classe marquée `[HarmonyPatch]` est appliquée au chargement du mod.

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

`__instance` est l’objet dont la méthode s’est exécutée. Les arguments sont accessibles par leur nom, et la valeur de retour via `ref T __result`.

Règles :

- **Filtrez d’abord.** Un hook s’exécute pour chaque objet de ce type, y compris ceux du jeu de base et ceux des autres mods. Vérifiez dès la première ligne qu’il s’agit bien de *votre* objet, et laissez tout le reste intact.
- **Gardez les hooks minuscules sur les méthodes très sollicitées.** Chaque appel passe du code natif au vôtre. Aucune allocation, aucune recherche.
- **Si un patch ne se déclenche jamais**, la méthode est peut-être inlinée dans ses appelants (`CallerCount(0)`). Confirmez avec un log, puis patchez l’appelant à la place.
- Les méthodes aux noms générés (implémentations explicites d’interface) se patchent par leur nom sous forme de chaîne, par exemple `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Utilisez des prefix et des postfix. Les transpilers modifient le code du wrapper, pas le code natif : ils ne font donc pas ce que vous attendez.

Pour aller plus loin : [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp : les règles qui vous font gagner des heures

« Ça compile mais ça plante » signifie presque toujours que l’une de ces règles n’a pas été respectée.

1. **Un wrapper n’est pas l’objet.** `GetComponent`, `transform.parent` et les indexeurs de listes renvoient un *nouveau* wrapper à chaque fois. `a == b` peut être faux pour un même objet, et `HashSet`, les clés de `Dictionary`, `Contains` et `Distinct` comparent des wrappers. Comparez et indexez avec `GetInstanceID()` ou `.Pointer`.
2. **Les tests de null utilisent le `==` de Unity.** Un objet Unity détruit n’est pas un null C# : écrivez `if (go == null)`, et non `go is null` ou `go?.x`.
3. **Castez avec `TryCast<T>()`.** Les `is` et `as` de C# ne voient que le type déclaré du wrapper. Un `Component` qui est en réalité un `ItemRenderable` nécessite `c.TryCast<ItemRenderable>()` (null s’il n’en est pas un).
4. **Les collections du jeu sont des collections Il2Cpp** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` fonctionne ; pour LINQ, copiez-les d’abord dans une `List<T>` normale.
5. **Castez les délégués explicitement** : `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Les événements du jeu sont exposés sous forme de méthodes `add_X` et `remove_X`.
6. **Créez les structs Il2Cpp avec `new X()`**, jamais avec `default` : `default` n’enveloppe rien et lève une exception quand le jeu le lit.
7. **Les coroutines** sont de simples méthodes `IEnumerator` lancées avec `.RunCoro()` (de `RedLoader`). `yield return null` attend une frame. C’est ainsi qu’on « attend une frame » après avoir fait apparaître quelque chose.
8. **Modifiez les copies pendant qu’elles sont inactives.** `Object.Instantiate` sur un prefab actif exécute son `Awake` immédiatement, avec les valeurs de l’original. Instanciez sous un parent inactif, modifiez les champs, puis activez.
9. **Évitez vos propres classes MonoBehaviour.** Les classes injectées sont invisibles pour le ramasse-miettes du jeu : les objets qu’elles sont seules à référencer sont libérés, et le jeu plante en natif quelques minutes plus tard. Utilisez de simples classes C# pilotées par la boucle de mise à jour, gardez les objets du jeu dans des listes statiques et servez-vous des hooks pour savoir quand des objets apparaissent.
10. **Certaines méthodes Unity ont été retirées** du jeu, même si elles compilent. En appeler une lève `NotSupportedException: Method unstripping failed`. Essayez une fois et prévoyez une solution de repli.
11. **Chaque appel d’interop coûte environ 1 µs.** Dans les boucles, mettez en cache ce que vous lisez.

Pour aller plus loin : [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Briques de base

Des versions courtes de ce dont la plupart des mods ont besoin. Chacune renvoie à la recette vérifiée du [cookbook](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), et les [mods d’exemple](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) montrent chacune d’elles dans un mod publié.

### Le joueur et l’inventaire

`TheForest.Utils.LocalPlayer` est le joueur local : `Transform`, `MainCamTr` (la caméra), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Quand l’inventaire est plein, `DropFakeItem(id, n)` fait tomber le surplus au sol, à ramasser. Les données d’un objet viennent de `ItemDatabaseManager.ItemById(id)`. Id courants : bâton 392, pierre 393, corde 403, fil 418, ruban adhésif 419, poisson 436, marmite 517. `ItemTools.Identifiers` dans le SDK contient une constante nommée pour chaque objet du jeu de base.

### Votre propre objet

Les objets les plus réussis sont des **clones d’un objet du jeu de base** avec un nouvel id, un nouveau nom et une nouvelle description :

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

- Enregistrez-le dans `OnSdkInitialized` **et** dans `OnBeforeLoadSave`, protégé par `ItemTools.IsItemRegistered(MyId)`. Si vous ne l’enregistrez que dans `OnGameStart`, l’objet disparaît de l’inventaire quand une sauvegarde est chargée juste après le lancement du jeu.
- Choisissez des id éloignés de ceux du jeu de base (tous inférieurs à 1000) et de ceux des autres mods. Ne les changez jamais après la sortie.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` est la méthode rapide : elle clone une plume et prend votre propre icône.
- Pour être *visible*, un objet a aussi besoin de modèles : sur le tapis d’inventaire, en main (joueur local et joueurs distants) et au sol dans le monde. Chacun fait l’objet d’une recette dans la [section objets](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) du cookbook.

### Une recette d’artisanat

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Construisez-la une seule fois, et sautez cette étape si la base de recettes contient déjà une recette pour votre résultat : les recettes survivent au retour à l’écran titre. Le résultat a aussi besoin d’un modèle sur le tapis d’artisanat ([artisanat](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Structures à construire (plans)

Le `CustomBlueprintManager` de SonsSdk transforme un modèle en plan que le joueur place depuis le livre de plans et construit pièce par pièce, comme les structures du jeu de base. Chaque pièce du modèle qui porte un `StructureCraftingNodeIngredient` est un ingrédient que le joueur ajoute.

Deux choses sont obligatoires :

- le **correctif du plantage du SDK** : SonsSdk 0.8.6 a un bug qui libère une liste interne, et le jeu plante quand une structure est placée. La correction tient en une ligne qui conserve cette liste dans un champ statique ;
- l’enregistrement **avant le chargement des structures** depuis une sauvegarde, ou en multijoueur avant que le serveur ne les envoie.

Les deux sont décrits dans [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer et Garden Beds (ses bacs à compost) en sont des exemples complets.

### Sons

Le jeu utilise FMOD et compte environ 5700 événements sonores. Réutilisez-les avant de fournir votre propre audio :

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Les sons en boucle, la hauteur, la recherche des noms d’événements et vos propres fichiers audio (`SoundTools`) sont traités dans [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Particules et effets

`ImpactEffectManager.SpawnSurfaceImpactObject` fait apparaître les impacts du jeu lui-même : terre, eau, étincelles et bois. Vous pouvez aussi construire un `ParticleSystem` en code avec un matériau du jeu de base ([particules](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Entrées

Lisez les actions du jeu lui-même, pour respecter les touches que le joueur a réassignées :

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` est le bouton gauche de la souris, `SecondaryAction` le droit, `Take` correspond à un appui sur E, `Open` à un appui long sur E, `Reload` à R ([entrées](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Invites d’interaction

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` affiche sur un objet l’icône de touche du jeu, la même que les joueurs voient sur les objets à ramasser et les portes du jeu de base. Passez `true` en dernier argument, sinon rien ne s’affiche. Id et icônes personnalisées : [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Réglages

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

Appelez `Config.Init()` dans `OnInitializeMod`, puis `SettingsRegistry.CreateSettings(this, null, typeof(Config));` dans `OnSdkInitialized`. Les joueurs obtiennent une page de réglages sous **MODS**, enregistrée dans `UserData/MyMod.cfg`. Ne renommez jamais une clé de configuration après la sortie.

### Sauvegarder vos données

Implémentez `ICustomSaveable<T>` sur votre classe de mod et enregistrez-la une seule fois avec `SonsSaveTools.Register(this)` :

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

- Les données sont stockées en JSON dans la sauvegarde. Utilisez des types simples (nombres, chaînes, listes, petites classes), jamais des objets Unity.
- Gardez un champ `Version` pour pouvoir migrer les anciennes sauvegardes plus tard.
- `IncludeInPlayerSave => false` correspond aux données du monde, sauvegardées par l’hôte. `true` correspond aux données propres à chaque joueur, comme ce qu’il transporte.
- Enregistrer deux fois lève une exception : faites-le dans votre `Setup()` idempotent.
- Le test `isClient` compte en multijoueur (voir [Multijoueur](#multiplayer)).

### Langues

Le jeu est disponible en 16 langues. Donnez à vos objets de vrais noms dans chaque langue que vous prenez en charge, avec l’anglais comme langue de repli :

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

La langue actuelle est `LocalizationSettings.SelectedLocale?.Identifier.Code`. Les titres des pages du livre de plans et les noms des structures sont aussi résolus dans la table **Items**. Sans entrée au pluriel, le jeu se contente d’ajouter un « s » ([localisation](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Interface personnalisée

SonsSdk inclut **SUI**, une boîte à outils d’interface pour les panneaux et les réglages, et vous pouvez aussi construire vous-même une interface Unity (canvas, TextMeshPro). Lisez la [section UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) du cookbook avant votre premier panneau : `RegisterNewPanel(id, true)` a un bug de verrouillage des entrées qui laisse toutes les touches bloquées après la fermeture du panneau, et la correction y est décrite. Quick Inventory est un exemple complet d’interface 2D.

# Multijoueur

Les joueurs s’attendent à pouvoir jouer en coop. Un mod qui ne fonctionne qu’en solo, qui donne aux clients une version au rabais ou qui fait déconnecter des joueurs finit avec de mauvais avis.

### Rôles

| Vous êtes | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Solo | false | false | false |
| Hôte | true | true | false |
| Serveur dédié | true | true | false (et il n’y a pas de joueur local) |
| Client | true | false | true |

« Est-ce moi qui décide ? » s’écrit `!BoltNetwork.isClient` : vrai en solo, sur l’hôte et sur un serveur dédié. Utilisez cela, et non `isServer`, sinon la fonctionnalité ne marchera pas en solo.

### La conception qui fonctionne : l’hôte fait autorité

1. **L’hôte possède l’état** : positions, contenus, minuteurs, données sauvegardées.
2. **Les clients envoient des requêtes** à l’hôte. L’hôte les vérifie, les applique et diffuse le résultat.
3. **Chaque joueur exécute les effets visuels en local** à partir de l’état qu’il reçoit : modèles, particules, sons.
4. **Envoyez l’état complet, pas les changements.** « Ce bac contient 7 » résiste à un message perdu ou répété ; « +1 », non.
5. **Les joueurs qui arrivent en cours de partie demandent.** Un client envoie « hello » dans `OnGameStart` et l’hôte répond avec l’état complet. L’hôte diffuse aussi à chaque changement. Ne diffusez jamais sur un minuteur : un client encore en train de charger perd ces messages et Bolt lève des erreurs.
6. **Chaque joueur a besoin du mod.** Indiquez-le dans le README et sur la fiche du mod.

### Messages personnalisés

Héritez de `Packets.NetEvent` et enregistrez la classe une seule fois avec `Packets.Register(Net.Event)` :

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

- `NewPacket(size, target)` : `size` est le nombre d’octets que vous écrivez. Relisez-les dans le même ordre.
- Cibles : `OnlyServer` (vers l’hôte), `Others`, `Everyone`, ou une connexion précise.
- **L’hôte ne reçoit pas ses propres diffusions** : appliquez vous-même le changement en local. En solo, `Send` ne fait rien, c’est pourquoi `Request` traite ce cas directement.
- `from` est la connexion de l’expéditeur sur l’hôte, et vaut `null` quand l’expéditeur est l’hôte lui-même.

La version complète avec hello, état et requête se trouve dans [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Pour les effets composés de nombreuses parties (jets, lancers, débris), envoyez **un seul** petit message avec les entrées et une graine aléatoire. Chaque joueur simule les mêmes effets visuels à partir de cette graine, et seul le propriétaire applique le résultat sur le gameplay.

### Objets en réseau

Les structures, plans et objets à ramasser du jeu de base, placés via les systèmes du jeu, se répliquent d’eux-mêmes. Un tout nouvel objet en réseau a besoin d’un prefab avec un `BoltEntity`, d’un id de prefab unique et de `EntityManager.RegisterPrefab` **chez chaque joueur**.

Un client qui rejoint reçoit les objets **pendant qu’il est encore en train de charger**. Si votre id de prefab n’est pas encore enregistré à ce moment, le client est déconnecté juste après avoir rejoint. La solution consiste à enregistrer depuis un prefix Harmony sur `Bolt.PrefabDatabase.Find`, pour que l’enregistrement ait lieu dès que Bolt le demande pour la première fois ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Ne désactivez jamais (`SetActive(false)`) un objet de la scène qui a une entité Bolt. Il se détache définitivement et désynchronise la session. Masquez plutôt ses renderers et ses colliders.

### Sauvegardes en multijoueur

Un client conserve sa propre sauvegarde et charge **tous** les éléments sauvegardables enregistrés quand il rejoint, même les données du monde. C’est pourquoi `Load` s’arrête tout de suite quand `BoltNetwork.isClient` est vrai : sinon, le client restaure des copies périmées des objets de l’hôte.

### Les mains des autres joueurs

Les autres joueurs ne voient votre objet tenu en main que si leur copie de votre avatar connaît son modèle. Ajoutez-le dans un prefix sur `CoopPlayerRemoteSetup.AddHeldItem` ([objet en main](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Serveurs dédiés

- Mettez `"platform": "Universal"` dans le manifest.
- Rappelez-vous que `OnSdkInitialized` ne s’y exécute pas (le `Setup()` idempotent d’[Anatomie d’un mod](#anatomy) règle ce cas).
- Vérifiez `!LoaderEnvironment.IsDedicatedServer` avant de toucher à `LocalPlayer`, car un serveur n’a pas de joueur.
- RedLoader 0.8 ne fonctionne pas sur les serveurs Docker Linux.

Pour aller plus loin : [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Performances

Le jeu pousse déjà beaucoup de PC à leurs limites. Un mod qui coûte 1 ms par frame, ou qui fige le jeu 100 ms une fois par seconde, se remarque et se fait désinstaller. Les joueurs décrivent les analyses périodiques comme « des saccades réglées comme une horloge ».

| Opération | Coût dans un monde normal |
| --- | --- |
| Objets chargés | environ 2,3 millions |
| `Object.FindObjectsOfType<T>()` | environ 135 ms par appel |
| `Resources.FindObjectsOfTypeAll<T>()` | environ 145 ms par appel |
| un appel d’interop | environ 1 µs |

Les règles :

1. **Ne parcourez jamais la scène à chaque frame ni sur un minuteur.** Apprenez l’existence des objets par des hooks : un postfix sur leur `Awake` ou leur `Start` les ajoute à votre liste. Faites une seule recherche pendant le chargement pour ce qui existe déjà.
2. **Filtrez le travail par frame à moindre coût.** Vérifiez la distance au carré par rapport au joueur quelques fois par seconde, et ne lancez les raycasts et les traitements lourds que lorsque le joueur est proche ou tient votre outil.
3. **Mettez en cache ce que vous dérivez** des données du jeu (données d’objets, icônes, matériaux, noms).
4. **N’allouez rien dans les chemins critiques** : pas de LINQ, de closures ni de formatage de chaînes à chaque frame.
5. **Ne redessinez pas une interface qui n’a pas changé**, et envoyez les messages réseau quand quelque chose change, pas sur un minuteur.
6. **Faites la préparation lourde pendant le chargement**, jamais dans les premières secondes de jeu ni dans le constructeur.

Pour mesurer, chronométrez le code suspect avec un `Stopwatch` sur de nombreuses exécutions, et comparez le temps de frame avec et sans le mod au même endroit, en regardant dans la même direction. Une saccade chaque seconde indique un minuteur avec une analyse, un coût constant indique du travail à chaque frame, et une saccade à l’ouverture d’un menu indique la construction d’une interface.

Pour aller plus loin : [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Tests

Compiler ne prouve rien. La plupart des bugs des mods SotF n’apparaissent que dans le jeu en cours d’exécution : mauvais casts, modèles qui chargent quelques frames trop tard, hooks qui ne se déclenchent jamais, problèmes de timing en multijoueur.

### La sécurité d’abord

- Testez sur des **copies** de sauvegardes, dans un emplacement séparé. Jamais sur une sauvegarde que vous jouez.
- Si un test modifie la langue du jeu, un réglage ou un fichier, remettez-le comme avant. Le réglage de langue est partagé par toutes les copies du jeu sur le PC.
- Retirez de `Mods/` les dll de test et les mods de développement quand vous avez terminé.

### La boucle

1. `dotnet build`, qui copie le mod dans le jeu.
2. Lancez le jeu avec `--savegame <test slot>`. Il arrive dans le monde en environ 80 s.
3. Essayez la fonctionnalité.
4. Lisez `Latest.log` : vos lignes et toute exception éventuelle.
5. Regardez le résultat, ou faites une capture d’écran s’il est visuel. « Le journal dit que ça a marché » et « ça a l’air correct » sont deux vérifications différentes.
6. Fermez le jeu, modifiez le code, recommencez.

`<GameDir>/boot.txt` exécute des commandes de console à chaque chargement de monde, une par ligne (par exemple `godmode on`). Dans la console, des commandes du jeu de base comme `godmode` et `settimeofday` vous aident à préparer une scène.

### Vérifications automatisées

Pour une logique que vous testez encore et encore, écrivez un petit **mod de test** qui référence la dll de votre mod, attend le monde dans une coroutine, vérifie le résultat, écrit `[test] PASS` ou `[test] FAIL` dans le journal et quitte le jeu. Gardez-le hors de votre version publiée.

Pour des expériences rapides sans redémarrer le jeu, sotf-mods-skill inclut un **pont en direct** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)) : un mod de développement qui charge une nouvelle dll d’expérience dans le jeu en cours d’exécution en environ 5 secondes. Il ne fait tourner que des expériences ; votre mod lui-même nécessite toujours un redémarrage.

### Que tester

- Un nouveau monde et une sauvegarde existante.
- Sauvegarder, quitter vers le bureau et charger ; puis sauvegarder, revenir au menu principal et charger. Les deux se comportent différemment.
- Un inventaire plein, la mort, la nuit, une grotte si votre fonctionnalité peut y être utilisée.
- Une autre langue (puis revenez à la vôtre).
- Des réglages modifiés en cours de partie.
- Une session de 10 à 15 minutes sans aucune exception dans le journal. Certains plantages n’apparaissent que tardivement.

### Tests multijoueur

Il vous faut un hôte et un client : un ami, un second PC ou un second compte Steam. À chaque version, vérifiez que :

- le client voit tout ce que voit l’hôte, et inversement ;
- le client peut **utiliser** la fonctionnalité, pas seulement la regarder ;
- un client qui rejoint une sauvegarde contenant déjà vos objets n’est pas déconnecté ;
- après une sauvegarde et un rechargement côté hôte, rien n’est dupliqué ni perdu ;
- aucun des deux journaux n’affiche d’erreur.

Pour aller plus loin : [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Qualité et finition

Les joueurs décident dès la première minute si un mod semble faire partie du jeu. Sons of the Forest n’a presque pas de HUD et pas de magie : alignez-vous sur ce style.

- **Montrez, ne dites pas.** Pas de messages « Objet placé ! » ou « Mod chargé ». Montrez l’état dans le monde : un bac qui se remplit, une machine qui bourdonne, une lumière qui s’allume.
- **Pas de mécaniques magiques.** Les choses arrivent pour une raison que le joueur peut voir (un objet dans un emplacement, un câble, de l’eau, le temps qui passe), pas parce qu’un menu le dit. « Construisez-le et utilisez-le » vaut mieux que « appuyez sur K pour obtenir des objets ».
- **Utilisez les ressources du jeu lui-même** : modèles du jeu de base, sons FMOD, particules, icônes d’interaction, tapis d’artisanat, livre de plans. Ils s’accordent d’office avec le style graphique et l’éclairage.
- **Nommez les choses comme le fait le jeu** : court et concret (« Compost Bin », et non « Advanced Organic Recycler 3000 »), traduit, avec l’anglais comme langue de repli.
- **Les clients ont la fonctionnalité complète.** Ce qu’un joueur voit, tous les joueurs le voient.
- **Peu de réglages, de bonnes valeurs par défaut.** Utilisez la page de réglages du SDK et les actions d’entrée du jeu.
- **Soyez robuste.** Ne levez jamais d’exception depuis un hook ou une boucle de mise à jour : interceptez l’erreur, journalisez-la une fois, continuez. Retirer votre mod ne doit jamais corrompre une sauvegarde.
- **Faible empreinte.** Aucun coût par frame au repos, aucune dépendance que les joueurs doivent aller chercher.
- **Écrivez pour les joueurs.** Le README dit ce que fait le mod, comment l’utiliser en jeu, ses réglages, ses langues, sa prise en charge du multijoueur et comment l’installer ([modèle](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Les captures d’écran montrent la fonctionnalité dans le monde, sous une bonne lumière, sans le nom Steam de personne.
- **Gardez un code court et clair** : une fonctionnalité par fichier, des noms clairs, pas de code mort ni de reste de code de test.

Pour aller plus loin : [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Préparer une version

1. Augmentez `version` dans `manifest.json`.
2. Compilez avec `dotnet build -c Release`. Le zip est écrit dans `ReleaseBuild/MyMod.zip`.
3. Vérifiez le zip. Il doit s’extraire directement dans le dossier du jeu :

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Pas de `.pdb`, pas de dll d’interop, pas de `0Harmony.dll`, pas d’UnityExplorer, pas de mods de test.
- Votre csproj doit contenir `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (c’est déjà le cas dans les modèles). Sans cela, la dll contient le chemin complet de votre dossier de build, qui inclut votre nom d’utilisateur Windows.
- Les images et autres fichiers peuvent être intégrés à la dll (`<EmbeddedResource Include="Assets\icons.png" />`) et chargés avec `AssetLoaders.LoadTextureFromAssembly`.

Pour aller plus loin : [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Publier sur SOTF Mods

SOTF Mods est l’endroit où les joueurs trouvent et téléchargent des mods RedLoader. Un mod a une **fiche** (nom, description, images, tags) et des **versions** (un zip et un journal des modifications).

### Votre première fiche

[Créez un compte](/register), puis [mettez en ligne un nouveau mod](/dashboard/new/mod). Préparez :

- un nom et un résumé d’une ou deux phrases qui mentionne la prise en charge du multijoueur ;
- une description (votre README convient, sans le titre ni les images) ;
- des captures d’écran (la première sert de miniature) ;
- une catégorie, des tags et une licence ;
- le rôle en multijoueur : requis chez tous les joueurs, ou côté client uniquement ;
- le zip et le premier journal des modifications.

Le site lit `manifest.json` dans votre zip : l’`id` devient l’id du mod sur le site et la `version` sa première version. Les nouvelles fiches sont examinées par un modérateur avant d’être publiques.

### Mises à jour

Mettez en ligne le nouveau zip comme nouvelle version du même mod, depuis [vos mods](/dashboard/mods) dans le tableau de bord. Gardez le même `id` et augmentez la `version` : le mettre en ligne comme nouveau mod échoue, car l’id est déjà pris. Rédigez le journal des modifications **pour les joueurs**, en puces courtes sur ce qui a changé pour eux :

```text
- Les bacs à compost indiquent maintenant leur niveau de remplissage.
- Corrigé : les clients ne pouvaient pas ouvrir le bac en multijoueur.
```

Pas de noms de classes ni de « refactorisation du code ».

### Publier par script (facultatif)

Le site propose une API pour les créateurs : créez une clé d’API sur la [page API](/dashboard/api) de votre tableau de bord et lisez le [guide de l’API créateurs](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) met en ligne une version et [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) crée une nouvelle fiche en brouillon, affiche les vérifications du site et ne la soumet que lorsque vous le demandez. Les deux lisent votre clé d’API dans la variable d’environnement `SOTF_API_KEY`. Ne collez jamais la clé dans un fichier, une ligne de commande ou un commit.

### Open source (recommandé)

Un dépôt GitHub public avec le code source, le README, la LICENSE (MIT est courante) et le journal des modifications aide les joueurs à faire confiance au mod et aide les autres moddeurs à apprendre. Avant chaque push, vérifiez qu’il ne contient rien de privé : clés d’API, chemins sous votre dossier utilisateur Windows, adresses e-mail, noms Steam, sauvegardes, journaux, `*.csproj.user`. Utilisez [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Pour aller plus loin : [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Après la sortie : maintenance

### Versions et compatibilité

- SemVer : patch (`1.0.1`) pour les corrections, mineure (`1.1.0`) pour les fonctionnalités, majeure (`2.0.0`) quand les sauvegardes ou les réglages changent de façon incompatible.
- **Ne changez jamais** un id d’objet, un id de recette, un id de prefab, un nom de sauvegarde ou une clé de configuration après la sortie. Les sauvegardes et les réglages des joueurs en dépendent. Ajoutez-en de nouveaux à la place.
- Quand le format de votre sauvegarde change, augmentez son `Version` et convertissez les anciennes données au chargement au lieu de les jeter.

### Rapports de bugs

Demandez, dans cet ordre :

1. Le `<GameDir>/_Redloader/Latest.log` de la session où le problème est survenu. Il est écrasé au démarrage suivant : le joueur doit donc le copier avant de relancer. Les joueurs peuvent le partager avec un lien privé depuis [Partager des journaux](/logs).
2. Leur liste de mods et leurs versions.
3. Solo ou multijoueur ? Hôte, client ou serveur dédié ?
4. Ce qu’ils ont fait juste avant.

Les journaux peuvent contenir le nom Steam du joueur et des chemins : ne les collez pas dans des issues publiques.

### Quand le jeu ou RedLoader est mis à jour

1. Laissez RedLoader régénérer l’interop au démarrage suivant.
2. Recompilez chaque mod. Les erreurs de compilation révèlent les membres renommés ou supprimés.
3. Retestez vos hooks. Une méthode qui était appelée peut désormais être inlinée.
4. Vérifiez les id dont vous dépendez.
5. Publiez des versions corrigées, en précisant dans le journal des modifications quelle version du jeu elles corrigent.

Si c’est RedLoader lui-même qui est mis à jour, lisez d’abord ses notes de version (la 0.8.0 était une réécriture complète) et n’augmentez `loaderVersion` que si vous avez besoin de la nouvelle version.

### Abandonner un mod

Indiquez-le sur la fiche et dans le README, laissez la dernière version fonctionnelle téléchargeable et gardez ses données de sauvegarde lisibles.

Pour aller plus loin : [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| Pas de bouton MODS sur l’écran titre | RedLoader ne se charge pas | Vérifiez que `version.dll` est à côté de l’exe du jeu. Certaines mises à jour de Windows cassent le chargement (issue RedLoader #48). Vérifiez votre antivirus. |
| Les premiers démarrages prennent environ 9 minutes | Defender analyse les 235 dll générées | Ajoutez une exclusion Defender pour `<GameDir>`. |
| Votre mod n’est pas dans la liste MODS | Manifest absent ou dans le mauvais dossier, ou `loaderVersion` supérieur au chargeur installé | `Mods/MyMod.dll` et `Mods/MyMod/manifest.json` avec des noms correspondants, `loaderVersion` `0.8.6`. |
| Pas chargé sur un serveur dédié | `platform` vaut `Client` | Mettez-le à `Universal`. |
| Une commande de console ne fait rien | La méthode n’est pas `static`, ou vous êtes en multijoueur sans triche | Rendez-la `static`. En multijoueur, la console nécessite les triches. |
| Votre objet disparaît de l’inventaire après le chargement | Enregistré trop tard | Enregistrez-le dans `OnSdkInitialized` et `OnBeforeLoadSave`. |
| Un patch Harmony ne se déclenche jamais | La méthode est inlinée (`CallerCount(0)`), ou vous avez patché la mauvaise surcharge | Confirmez avec une ligne de log, puis patchez l’appelant. |
| `NotSupportedException: Method unstripping failed` | Cette méthode Unity a été retirée du jeu | Utilisez une alternative. |
| Comparer deux objets avec `==` échoue, `Contains` ne les trouve pas | Wrappers Il2Cpp | Comparez `GetInstanceID()` ou `.Pointer`. |
| Le jeu plante quelques minutes après le placement de votre structure, ou à l’ouverture de l’inventaire | L’un des deux bugs de ramasse-miettes de SonsSdk 0.8.6 | Appliquez les correctifs de [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Toutes les touches restent bloquées après la fermeture de votre panneau | Bug de verrouillage des entrées de SUI | Voir la [section UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) du cookbook. |
| Un client rejoint et est déconnecté aussitôt | L’un de vos id de prefab Bolt n’est pas enregistré pendant le chargement du client | Enregistrez-le depuis un prefix sur `PrefabDatabase.Find` (voir [Multijoueur](#multiplayer)). |
| Un client voit des doublons de vos objets après avoir rejoint | Données du monde chargées depuis la sauvegarde du client | Sortez tout de suite de `Load` quand `BoltNetwork.isClient` est vrai. |
| Les clients voient la fonctionnalité mais ne peuvent pas l’utiliser | L’action ne s’exécute qu’en local sur l’hôte | Envoyez une requête à l’hôte (voir [Multijoueur](#multiplayer)). |
| Le jeu saccade toutes les secondes | Une analyse périodique de la scène | Utilisez des hooks et des listes (voir [Performances](#performance)). |
| L’icône d’interaction ne s’affiche jamais | `refresh` ne valait pas `true`, ou le joueur a désactivé l’interface | `CreateLinkUi(..., true)`. Si l’interface est désactivée dans les réglages du jeu, aucune invite de mod ne peut s’afficher. |
| Le nom d’un objet s’affiche sous forme de clé, ou le pluriel est faux | Entrées de localisation manquantes | `ItemsTable.AddEntry` pour `I_<id>` et `I_<id>_PLURAL`. |
| Votre nom d’utilisateur Windows apparaît dans la dll | Le build Release intègre le chemin du pdb | `DebugType none` en Release. |
| Le jeu s’ouvre dans une autre langue après un test | Un test a modifié le réglage de langue partagé | Remettez-le et appelez `PlayerPrefs.Save()`. |
| Le jeu s’arrête sans rien d’utile dans `Latest.log` | Un plantage natif | Consultez `ErrorLog.log`, `Player.log` et le journal Application de l’Observateur d’événements de Windows (événements 1000 et 1026). |

# Apprendre avec de vrais mods

Ces cinq mods sont open source (MIT) et suivent tout ce que décrit ce guide. Lire du vrai code qui fonctionne est le moyen le plus rapide d’apprendre.

| Mod | Ce qu’il montre |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Outils clonés avec des modèles composés, réutilisation d’une structure du jeu de base, plans personnalisés, prise de contrôle de la marmite, croissance et météo, réseau où l’hôte fait autorité avec remboursements, 16 langues |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Un mini-jeu de pêche : objets et modèles en main, détection de l’eau et des vagues, une ligne de pêche, boucles FMOD, un support à trophée, synchronisation purement cosmétique, prise en charge des serveurs dédiés |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Prise de contrôle de l’IA d’un PNJ, marche en root motion, poses, un sac pour donner des objets, ordres via le tactipad, une corde, snapshots et requêtes en multijoueur |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Objets avec icônes personnalisées, une structure à plan, électricité et câblage, réutilisation d’un vrai appareil du jeu, prefabs Bolt, état du monde où l’hôte fait autorité |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Une interface 2D complète : canvas, TextMeshPro, défilement, glisser-déposer, artisanat depuis le code, prise de contrôle de la touche d’inventaire, 16 langues |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) liste toutes les techniques utilisées par ces mods, avec des liens vers le fichier et la méthode exacts.

Ressources de la communauté :

- [Documentation de RedLoader](https://tonimacaroni.github.io/RedLoader/)
- [Tutoriels de la communauté](https://imaxel0.github.io/sotf-mods-tutorials/) (chapitres SUI, AssetBundles et Harmony). À noter : `LocalPlayer` se trouve dans `TheForest.Utils`, les commandes de debug doivent être `static`, et les étapes manuelles pour ajouter `Sons.dll` sont inutiles avec le modèle.

Si vous travaillez avec un agent de code IA, donnez-lui [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md) : ce sont les mêmes connaissances, rédigées pour les agents.

# Glossaire

| Terme | Signification |
| --- | --- |
| **IL2CPP** | La façon dont Unity distribue du C# sous forme de code natif. C’est pourquoi le code du jeu ne peut pas être lu. |
| **Interop, wrappers** | Des classes C# générées qui reflètent les classes du jeu et transmettent les appels au code natif. |
| **RedLoader** | Le chargeur de mods de Sons of the Forest. |
| **SonsSdk** | Le SDK de RedLoader pour ce jeu : `SonsMod`, des événements et des outils pour les objets, les sauvegardes, l’interface et le réseau. |
| **Harmony, prefix, postfix** | La bibliothèque de hooks, le code qui s’exécute avant une méthode du jeu, et celui qui s’exécute après. |
| **Bolt** | La bibliothèque multijoueur du jeu. |
| **Hôte, client, serveur dédié** | Le joueur qui héberge, un joueur qui rejoint, un serveur sans joueur local. |
| **L’hôte fait autorité** | Seul l’hôte modifie l’état partagé ; les clients demandent. |
| **`NetEvent`, paquet** | Un message réseau personnalisé de SonsSdk. |
| **Entité Bolt, id de prefab** | Un objet en réseau et le numéro qui identifie son type chez chaque joueur. |
| **`ItemData`** | La définition d’un objet : id, noms, options, modèles. |
| **Layout item group** | Le modèle d’un objet sur le tapis d’inventaire ou d’artisanat. |
| **Plan, nœud de construction** | Une structure du livre de plans, et sa silhouette fantôme que le joueur remplit d’ingrédients. |
| **LinkUi** | L’icône d’interaction du jeu (la touche affichée sur les objets). |
| **Événement FMOD** | Un son du jeu, nommé par exemple `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | Le journal de RedLoader pour la session en cours, dans `<GameDir>/_Redloader/`. |
| **SemVer** | Des numéros de version au format majeure.mineure.patch. |

# Liste de vérification avant publication

Copiez-la pour chaque version.

- [ ] Fonctionne en solo, en tant qu’hôte et en tant que client, et le client peut utiliser la fonctionnalité, pas seulement la voir.
- [ ] Un client qui rejoint une sauvegarde contenant déjà vos objets n’est pas déconnecté.
- [ ] Sauvegarder, quitter et charger, puis sauvegarder, revenir au menu et charger : rien n’est dupliqué ni perdu.
- [ ] Aucune exception dans `Latest.log` après une session de 10 à 15 minutes.
- [ ] Aucun coût mesurable par frame au repos, aucune saccade périodique.
- [ ] Pas de texte HUD envahissant ; l’état est montré dans le monde avec les icônes, sons et modèles du jeu de base.
- [ ] Chaque texte visible est traduit, avec l’anglais comme langue de repli.
- [ ] Correctifs des plantages du SDK appliqués si vous utilisez des plans personnalisés ou `ItemBuilder.AddInventoryItem`.
- [ ] `version` augmentée, `loaderVersion` `0.8.6`, `platform` correct, `id` inchangé.
- [ ] Structure du zip correcte : pas de pdb, pas de dll d’interop, pas de chemins locaux dans la dll.
- [ ] README et journal des modifications destiné aux joueurs rédigés.
- [ ] Mods de test, mods de développement et sauvegardes de test retirés ; réglages du jeu restaurés.
- [ ] Dépôt vérifié avant chaque push : aucune clé, aucun chemin, aucune adresse e-mail, aucun nom Steam.
