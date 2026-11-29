---
title: "Cómo crear mods de Sons of the Forest: la guía completa"
description: "Crea un mod de Sons of the Forest con RedLoader y SonsSdk: entorno, tu primer mod, Harmony, Il2Cpp, multijugador, pruebas, empaquetado y publicación en SOTF Mods."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Esta guía te lleva desde no tener nada instalado hasta un mod pulido, listo para multijugador, que los jugadores descargan desde SOTF Mods, y luego te muestra cómo mantenerlo funcionando. La primera vez, léela en orden; después, salta a la parte que necesites.

Necesitas saber leer C# básico. No hace falta conocer las entrañas de Unity, ingeniería inversa ni redes: la guía explica cada tema la primera vez que lo necesitas.

Todo lo que aparece aquí se comprobó con **RedLoader 0.8.6** y la build actual del juego en Steam. La versión más profunda y técnica de cada parte está en el [repositorio sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), enlazado al final de cada sección.

La versión corta, si quieres ver primero el camino completo:

1. Instala el juego, [RedLoader](#setup) y el SDK de .NET.
2. Crea un proyecto desde la plantilla y [compila tu primer mod](#first-mod). Lleva unos diez minutos.
3. Encuentra las clases del juego que necesitas con dnSpyEx y UnityExplorer, y [engánchalas con Harmony](#harmony).
4. [Haz que funcione en multijugador](#multiplayer) y [pruébalo](#testing) en una sesión real.
5. [Empaqueta el zip](#packaging) y [publícalo en SOTF Mods](#publishing).

# Cómo funciona el modding de Sons of the Forest

Sons of the Forest es un juego de Unity compilado con **IL2CPP**: el código C# de los desarrolladores se convirtió a C++ y se compiló a código máquina nativo (`GameAssembly.dll`). Eso tiene dos consecuencias que vas a notar todo el tiempo:

- **No hay código C# del juego que leer.** Puedes ver los nombres de las clases, campos y métodos, pero no lo que hacen los métodos.
- Tu código C# no puede hablar directamente con el código nativo. Pasa por **wrappers de interop**: clases C# generadas con los mismos nombres que las clases del juego, cuyos métodos reenvían cada llamada al juego nativo.

Cuatro piezas hacen posible el modding:

| Pieza | Qué es |
| --- | --- |
| **RedLoader** | El cargador de mods, un fork de MelonLoader. Se inyecta en el juego al arrancar, genera los wrappers de interop para el código del juego y carga tu mod. |
| **SonsSdk** | El SDK de RedLoader para este juego. Te da una clase base para el mod (`SonsMod`), eventos del ciclo de vida y utilidades para objetos, partidas guardadas, ajustes, UI, sonidos, planos y red. |
| **HarmonyX** | Una librería que engancha métodos del juego para que tu código se ejecute antes o después de ellos, o los reemplace. Viene con RedLoader. |
| **Photon Bolt** | La librería de multijugador del juego. Los mods multijugador la usan a través de las utilidades de paquetes de SonsSdk. |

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

La plataforma es estable: el último parche de contenido del juego salió el 15 de enero de 2025, y RedLoader 0.8.6 (febrero de 2025) es la última versión. Lo que aprendas y construyas hoy seguirá funcionando salvo que alguno de los dos se actualice (consulta [Después de publicar](#maintenance)).

# Prepara tu PC

### El juego

Instala Sons of the Forest desde Steam. La carpeta por defecto es:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Esta guía la llama `<GameDir>`. Si instalaste el juego en otro sitio, usa tu ruta donde veas `<GameDir>`.

### RedLoader

1. Descarga `Redloader.zip` desde las [versiones de RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Extráelo en `<GameDir>`. Ahora tienes una carpeta `_Redloader`, `version.dll` y `doorstop_config.ini` junto al exe del juego.
3. Abre el juego. El primer arranque genera los wrappers de interop (235 dlls) y tarda unos minutos. Si tarda mucho más (unos 9 minutos), Windows Defender está analizando cada dll generada: añade una exclusión de Defender para `<GameDir>`.
4. En la pantalla de título ahora deberías ver un botón **MODS**. Eso significa que RedLoader funciona.

El instalador RedManager, enlazado desde la [documentación de RedLoader](https://tonimacaroni.github.io/RedLoader/), hace lo mismo y además puede instalar extras. Los jugadores siguen los mismos pasos en nuestra [guía de instalación](/install).

Para ver una ventana de log mientras el juego se ejecuta, pon `show_console = true` en `<GameDir>/UserData/_Redloader.cfg`.

### Herramientas de desarrollo

| Herramienta | Para qué la necesitas |
| --- | --- |
| [SDK de .NET](https://dotnet.microsoft.com/download) 6 o posterior | Compila tu mod. Los mods apuntan a `net6`, y los SDK más nuevos (hasta el 10) los compilan sin problema. |
| Un editor de C# | Visual Studio, Rider o VS Code con la extensión de C#. Cualquiera que abra un `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Explora en una ventana las clases, campos y firmas de métodos del juego. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Descompila SonsSdk y RedLoader. Son C# normal, así que puedes leer exactamente qué hace cada utilidad. |
| UnityExplorer_Sons 4.9.4 (opcional) | Un inspector dentro del juego: explora objetos en vivo, lee y edita campos, ejecuta C#. F7 lo abre y lo cierra. Solo para desarrollo; nunca hagas que tu mod dependa de él. |
| Git y una cuenta de GitHub (opcional) | Control de versiones y un repositorio público con el código. |
| Python 3 (opcional) | Solo si quieres publicar desde scripts (consulta [Publicar](#publishing)). |

### Dónde está cada cosa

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

Las partidas guardadas, el log propio de Unity (`Player.log`) y los ajustes del juego están en `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Las ranuras de partida de un jugador son las carpetas numeradas de `Saves\<steamid>\SinglePlayer\`.

Más: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Tu primer mod

### Crea el proyecto

Hay dos formas. Elige una.

**A. La plantilla oficial**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` es la carpeta del juego y `-c false` deja fuera los comentarios de la plantilla. Después:

- borra `Config.cs`, `MyModUi.cs` y la carpeta `run` si todavía no necesitas ajustes ni UI;
- quita la línea `$schema` de `manifest.json` (esa URL devuelve 404);
- deja `MyMod.csproj.user` fuera de git, porque guarda la ruta local de tu juego.

**B. Las plantillas de sotf-mods-skill**

Copia los archivos de [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) en una carpeta nueva y renombra `MyMod` en todas partes: nombres de archivo, el namespace, el `id` del manifest y el id de red en `Net.cs`. Renombra `gitignore.template` a `.gitignore`. Este proyecto compila sin advertencias e incluye ya los patrones de partida guardada, bucle de actualización y multijugador que se usan más adelante en esta guía.

### Escríbelo

Reemplaza la clase del mod por esta:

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

Qué hace cada línea:

- `SonsMod` es la clase base que busca RedLoader.
- `HarmonyPatchAll = true` aplica automáticamente cada parche de Harmony de tu proyecto (consulta [Harmony](#harmony)).
- `OnSdkInitialized` se ejecuta una vez, cuando la pantalla de título está lista. `OnGameStart` se ejecuta cada vez que termina de cargar un mundo.
- `RLog.Msg` escribe en `_Redloader/Latest.log`. Empieza cada línea con el nombre de tu mod para poder encontrarla.
- `[DebugCommand]` añade un comando de consola. El método **debe ser `static`**. 392 es el id del objeto palo.

### Compila y ejecuta

```text
dotnet build
```

La build copia `MyMod.dll` a `<GameDir>/Mods/` y `manifest.json` a `<GameDir>/Mods/MyMod/`. Después:

1. Abre el juego. Tu mod aparece en el menú **MODS** de la pantalla de título.
2. Abre `<GameDir>/_Redloader/Latest.log` y busca `[MyMod] SDK ready`.
3. Carga un mundo. `[MyMod] world loaded` aparece en el log.
4. Pulsa **F1** para abrir la consola, escribe `givesticks` y pulsa Enter. Aparecen cinco palos en tu inventario.

**Los mods no se recargan en caliente.** Después de cada cambio: cierra el juego, compila y vuelve a abrirlo.

Para entrar más rápido a un mundo, añade `--savegame <slot>` a las opciones de lanzamiento del juego en Steam (clic derecho en el juego, luego Propiedades, luego Opciones de lanzamiento). `<slot>` es el nombre de la carpeta de una partida de un jugador. Crea una partida aparte para pruebas; nunca pruebes en una partida que te importe.

Variantes de compilación útiles:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Más: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Anatomía de un mod

### Los archivos

| Archivo | Función |
| --- | --- |
| `MyMod.csproj` | El proyecto. Referencia RedLoader, SonsSdk, Harmony y las dlls de interop del juego desde `<GameDir>` con `Private=false`, así que ninguna se copia en tu build. |
| `Directory.Build.targets` | Tras cada compilación, copia el mod al juego. En Release también crea el zip que instalan los jugadores. |
| `manifest.json` | Le dice a RedLoader qué es tu mod. |
| `MyMod.cs` | La clase del mod. |
| más archivos `.cs` | Una funcionalidad por archivo a medida que el mod crece. |

Nunca subas al repositorio ni distribuyas las dlls de interop de `_Redloader/Game`. Se generan en el PC de cada jugador.

### El manifest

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

- RedLoader lee `Mods/<dll name>/manifest.json`, así que el nombre de la carpeta debe coincidir con el de la dll.
- `id` es único, sin espacios, y nunca cambia después de publicar. SOTF Mods lo usa para reconocer tu mod: una versión nueva debe mantener el mismo `id`, y un mod nuevo no puede reutilizar un `id` que ya esté ocupado.
- `version` sigue SemVer (`1.2.3`).
- `loaderVersion` se comprueba: un mod que pide un cargador más nuevo que el instalado se rechaza. Usa `0.8.6`.
- `platform`: `Client` (el valor por defecto) no se carga en un servidor dedicado, `Server` no se carga en el juego de un jugador y `Universal` se carga en ambos.
- `dependencies` lista los ids de los mods sin los que el tuyo no puede funcionar. Omítelo si no hay ninguno.

### El ciclo de vida

| Paso | Cuándo se ejecuta | Para qué usarlo |
| --- | --- | --- |
| constructor | cuando se carga el mod | flags como `HarmonyPatchAll = true`, nada más |
| `OnInitializeMod()` | pronto, antes de que exista ningún objeto del juego | crear entradas de ajustes |
| `OnSdkInitialized()` | **una vez**, en la pantalla de título | registrar objetos, sonidos, partidas guardadas, paquetes de red, UI de ajustes |
| `OnGameStart()` | **cada** vez que se carga un mundo | preparación por mundo que necesita al jugador |
| `OnSonsSceneInitialized(scene)` | en cada escena del juego (`Title`, `Loading`, `Game`) | reiniciar tu estado cuando el jugador vuelve a la pantalla de título |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | justo antes de cargar una partida | registrar todo lo que la partida necesita encontrar (tus objetos) |

Tres detalles de tiempos que causan la mayoría de los primeros bugs:

- **`LocalPlayer.IsInWorld` es false** mientras el inventario, el libro de planos o un menú están abiertos, durante las cinemáticas (la intro dura unos 45 s) y después de morir. La lógica que debe seguir ejecutándose (temporizadores, máquinas) no puede depender de él.
- **`OnSdkInitialized` nunca se ejecuta en un servidor dedicado**, porque un servidor no tiene pantalla de título. Pon tu registro en un método `Setup()` que no haga nada la segunda vez, y llámalo desde `OnSdkInitialized`, `OnBeforeLoadSave` y `OnGameStart`.
- **Los campos estáticos sobreviven** al volver a la pantalla de título y cargar otro mundo. Reinícialos en `OnSonsSceneInitialized(ESonsScene.Title)`, o los datos de un mundo se filtran al siguiente.

El esqueleto de [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) muestra los tres: un `Setup()` idempotente, un reinicio en la pantalla de título, una partida guardada y un bucle de actualización que se ejecuta cuatro veces por segundo y no puede hacer que el juego se cierre.

Más: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Cómo orientarte en el código del juego

Aquí se te va la mayor parte del tiempo: averiguar qué clase hace qué. Las dlls de interop contienen **solo nombres y firmas**. Los cuerpos de los métodos son stubs que llaman al código nativo, así que un descompilador te muestra lo que existe, no cómo funciona.

La regla de oro: **nunca llames a una API que no hayas visto** en un volcado o en el juego en ejecución. Los nombres que suenan bien a menudo están mal. Por ejemplo, el jugador es `TheForest.Utils.LocalPlayer`, no algo del namespace `Sons`.

### Lee las firmas

- Abre las dlls de `<GameDir>/_Redloader/Game` con **dnSpyEx**. La mayor parte del código de gameplay está en `Sons.dll`; busca también en `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` y `bolt`.
- O usa la herramienta TypeDump de [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) para búsquedas rápidas desde la línea de comandos: miembros de un tipo, tipos cuyo nombre contiene una palabra, métodos con un nombre dado.
- Los campos privados de las clases del juego aparecen como propiedades públicas con el mismo nombre (`_recipeDatabase`), así que puedes leerlos y escribirlos.
- Cada método de interop tiene un atributo `[CallerCount(n)]`. **`CallerCount(0)` es una advertencia**: puede que el código nativo nunca llame a ese método directamente (se integró inline en quienes lo llaman), así que un hook sobre él puede no ejecutarse nunca.

### Observa el juego en ejecución

- **UnityExplorer** (F7) muestra la escena en vivo, incluidos los objetos que el juego mantiene entre escenas. Úsalo para ver cómo está construido un objeto (qué hijo tiene el collider, el modelo, el componente de red) y para leer valores de campos mientras juegas.
- Los comandos del SDK en la consola también ayudan: `dump items` escribe todos los objetos en un archivo de texto en `<GameDir>`.
- Para saber *cuándo* se ejecuta algo o *qué* valor tiene algo durante una acción, escribe una **sonda**: un pequeño parche de Harmony que registra en el log la llamada y sus argumentos. Haz la acción en el juego y lee el log.

### Lee el SDK

SonsSdk y RedLoader son C# gestionado normal. Descompílalos (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`) para ver exactamente qué hace una utilidad y cuándo se dispara un evento.

### Apúntalo

Mantén en tu proyecto un archivo de notas con cada dato que verificaste: el tipo, el campo, qué hace y cómo lo comprobaste. Es la forma más barata de no repetir nunca una hora de búsqueda.

Más: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Modificar el juego con Harmony

Harmony permite que tu código se ejecute cuando el juego llama a uno de sus métodos:

- un **postfix** se ejecuta después del método y puede leer o cambiar el resultado;
- un **prefix** se ejecuta antes y puede saltarse el original devolviendo `false`.

Con `HarmonyPatchAll = true` en tu constructor, cada clase marcada con `[HarmonyPatch]` se aplica al cargar el mod.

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

`__instance` es el objeto cuyo método se ejecutó. Los argumentos están disponibles por nombre, y el valor de retorno como `ref T __result`.

Reglas:

- **Filtra primero.** Un hook se ejecuta para cada objeto de ese tipo, incluidos los del juego base y los de otros mods. Comprueba en la primera línea que es *tu* objeto, y deja todo lo demás sin cambios.
- **Haz mínimos los hooks sobre métodos que se llaman mucho.** Cada llamada pasa del código nativo al tuyo. Nada de asignaciones de memoria ni búsquedas.
- **Si un parche nunca se dispara**, puede que el método esté integrado inline en quienes lo llaman (`CallerCount(0)`). Confírmalo con el log y parchea al que lo llama.
- Los métodos con nombres generados (implementaciones explícitas de interfaces) se parchean por su nombre como string, por ejemplo `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Usa prefixes y postfixes. Los transpilers editan el código del wrapper, no el código nativo, así que no hacen lo que esperas.

Más: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: las reglas que te ahorran horas

"Compila pero se cierra" casi siempre significa que se rompió una de estas reglas.

1. **Un wrapper no es el objeto.** `GetComponent`, `transform.parent` y los indexadores de listas devuelven un wrapper *nuevo* cada vez. `a == b` puede ser false para el mismo objeto, y `HashSet`, las claves de `Dictionary`, `Contains` y `Distinct` comparan wrappers. Compara y usa como clave `GetInstanceID()` o `.Pointer`.
2. **Las comprobaciones de null usan el `==` de Unity.** Un objeto de Unity destruido no es un null de C#: escribe `if (go == null)`, no `go is null` ni `go?.x`.
3. **Convierte tipos con `TryCast<T>()`.** `is` y `as` de C# solo ven el tipo declarado del wrapper. Un `Component` que en realidad es un `ItemRenderable` necesita `c.TryCast<ItemRenderable>()` (null si no lo es).
4. **Las colecciones del juego son colecciones de Il2Cpp** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` funciona; para LINQ, cópialas antes a una `List<T>` normal.
5. **Convierte los delegates explícitamente**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Los eventos del juego se exponen como métodos `add_X` y `remove_X`.
6. **Crea los structs de Il2Cpp con `new X()`**, nunca con `default`: `default` no envuelve nada y lanza una excepción cuando el juego lo lee.
7. **Las corrutinas** son métodos `IEnumerator` normales que se inician con `.RunCoro()` (de `RedLoader`). `yield return null` espera un frame. Así es como "esperas un frame" después de crear algo.
8. **Edita las copias mientras están inactivas.** `Object.Instantiate` de un prefab activo ejecuta su `Awake` de inmediato, con los valores del original. Instancia bajo un padre inactivo, cambia los campos y luego actívalo.
9. **Evita tus propias clases MonoBehaviour.** Las clases inyectadas son invisibles para el recolector de basura del juego: los objetos que solo ellas referencian se liberan y el juego se cierra con un error nativo minutos después. Usa clases C# normales controladas por el bucle de actualización, guarda los objetos del juego en listas estáticas y usa hooks para saber cuándo aparecen los objetos.
10. **Algunos métodos de Unity están eliminados** del juego aunque compilen. Llamar a uno lanza `NotSupportedException: Method unstripping failed`. Pruébalo una vez y ten una alternativa.
11. **Cada llamada de interop cuesta alrededor de 1 µs.** En los bucles, guarda en caché lo que lees.

Más: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Piezas básicas

Versiones cortas de lo que necesitan la mayoría de los mods. Cada una enlaza a la receta verificada del [recetario](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), y los [mods de ejemplo](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) muestran cada una dentro de un mod publicado.

### El jugador y el inventario

`TheForest.Utils.LocalPlayer` es el jugador local: `Transform`, `MainCamTr` (la cámara), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Cuando el inventario está lleno, `DropFakeItem(id, n)` suelta lo que sobra como objeto recogible. Los datos de un objeto vienen de `ItemDatabaseManager.ItemById(id)`. Ids habituales: palo 392, piedra 393, cuerda 403, alambre 418, cinta adhesiva 419, pescado 436, olla 517. `ItemTools.Identifiers` en el SDK tiene una constante con nombre para cada objeto del juego base.

### Tu propio objeto

Los objetos que mejor se ven son **clones de un objeto del juego base** con un id, nombre y descripción nuevos:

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

- Regístralo en `OnSdkInitialized` **y** en `OnBeforeLoadSave`, protegido con `ItemTools.IsItemRegistered(MyId)`. Si solo lo registras en `OnGameStart`, el objeto desaparece del inventario cuando se carga una partida justo después de abrir el juego.
- Elige ids lejos de los del juego base (todos por debajo de 1000) y de los de otros mods. Nunca los cambies después de publicar.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` es la vía rápida: clona una pluma y usa tu propio icono.
- Para que se *vea*, un objeto también necesita modelos: en el tapete del inventario, en la mano (jugadores local y remotos) y como objeto recogible en el mundo. Cada uno es una receta de la [sección de objetos](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) del recetario.

### Una receta de fabricación

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Créala una sola vez, y sáltatela cuando la base de datos de recetas ya tenga una receta para tu resultado: las recetas sobreviven al volver a la pantalla de título. El resultado también necesita un modelo en el tapete de fabricación ([fabricación](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Estructuras construibles (planos)

`CustomBlueprintManager` de SonsSdk convierte un modelo en un plano que el jugador coloca desde el libro de planos y construye pieza a pieza, como las estructuras del juego base. Cada pieza del modelo que lleva un `StructureCraftingNodeIngredient` es un ingrediente que añade el jugador.

Dos cosas son obligatorias:

- la **corrección del cierre del SDK**: SonsSdk 0.8.6 tiene un bug por el que una lista interna se libera y el juego se cierra al colocar una estructura. La corrección es una línea que guarda esa lista en un campo estático;
- el registro **antes de que se carguen las estructuras** de una partida, o en multijugador antes de que el servidor las envíe.

Las dos están en [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer y Garden Beds (sus composteras) son ejemplos completos.

### Sonidos

El juego usa FMOD y tiene unos 5700 eventos de sonido. Reutilízalos antes de incluir tu propio audio:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Los sonidos en bucle, el tono, cómo encontrar nombres de eventos y tus propios archivos de sonido (`SoundTools`) están en [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Partículas y efectos

`ImpactEffectManager.SpawnSurfaceImpactObject` crea los impactos propios del juego de tierra, agua, chispas y madera. También puedes construir un `ParticleSystem` en código con un material del juego base ([partículas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Entrada

Lee las acciones propias del juego, para respetar las teclas que el jugador haya reasignado:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` es el botón izquierdo del mouse, `SecondaryAction` el derecho, `Take` es pulsar E, `Open` es mantener E, `Reload` es R ([entrada](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Indicadores de interacción

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` muestra el icono de tecla propio del juego sobre un objeto, el mismo que ven los jugadores en los objetos recogibles y las puertas del juego base. Pasa `true` como último argumento, o no se muestra nada. Ids e iconos personalizados: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Ajustes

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

Llama a `Config.Init()` en `OnInitializeMod` y luego a `SettingsRegistry.CreateSettings(this, null, typeof(Config));` en `OnSdkInitialized`. Los jugadores tienen una página de ajustes en **MODS**, que se guarda en `UserData/MyMod.cfg`. Nunca renombres una clave de configuración después de publicar.

### Guardar tus datos

Implementa `ICustomSaveable<T>` en la clase de tu mod y regístrala una vez con `SonsSaveTools.Register(this)`:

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

- Los datos se guardan como JSON dentro de la partida. Usa tipos simples (números, strings, listas, clases pequeñas), nunca objetos de Unity.
- Mantén un campo `Version` para poder migrar partidas antiguas más adelante.
- `IncludeInPlayerSave => false` son datos del mundo, que guarda el host. `true` son datos por jugador, como lo que lleva encima.
- Registrar dos veces lanza una excepción, así que hazlo en tu `Setup()` idempotente.
- La comprobación de `isClient` importa en multijugador (consulta [Multijugador](#multiplayer)).

### Idiomas

El juego viene en 16 idiomas. Da a tus objetos nombres reales en cada idioma que admitas, con el inglés como respaldo:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

El idioma actual es `LocalizationSettings.SelectedLocale?.Identifier.Code`. Los títulos de las páginas del libro de planos y los nombres de las estructuras también se resuelven en la tabla **Items**. Sin una entrada de plural, el juego simplemente añade una "s" ([localización](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### UI personalizada

SonsSdk incluye **SUI**, un kit de UI para paneles y ajustes, y también puedes construir tú mismo UI de Unity (canvas, TextMeshPro). Lee la [sección de UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) del recetario antes de tu primer panel: `RegisterNewPanel(id, true)` tiene un bug de bloqueo de entrada que deja todas las teclas bloqueadas después de cerrar el panel, y la corrección se describe ahí. Quick Inventory es un ejemplo completo de UI 2D.

# Multijugador

Los jugadores esperan cooperativo. Un mod que solo funciona en un jugador, que da a los clientes una versión recortada o que hace que los jugadores se desconecten acaba con malas reseñas.

### Roles

| Eres | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Un jugador | false | false | false |
| Host | true | true | false |
| Servidor dedicado | true | true | false (y no hay jugador local) |
| Cliente | true | false | true |

"¿Estoy al mando?" es `!BoltNetwork.isClient`: true en un jugador, en el host y en un servidor dedicado. Usa eso, no `isServer`, o la funcionalidad no funcionará en un jugador.

### El diseño que funciona: el host tiene la autoridad

1. **El host es dueño del estado**: posiciones, contenidos, temporizadores, datos guardados.
2. **Los clientes envían peticiones** al host. El host las comprueba, las aplica y difunde el resultado.
3. **Cada jugador ejecuta los efectos visuales localmente** a partir del estado que recibe: modelos, partículas, sonidos.
4. **Envía el estado completo, no los cambios.** "Esta compostera tiene 7" sobrevive a un mensaje perdido o repetido; "+1" no.
5. **Los que se unen tarde preguntan.** Un cliente envía "hola" en `OnGameStart` y el host responde con el estado completo. El host también difunde el estado cada vez que algo cambia. Nunca difundas con un temporizador: un cliente que todavía está cargando pierde esos mensajes y Bolt lanza errores.
6. **Todos los jugadores necesitan el mod.** Dilo en el README y en la ficha del mod.

### Mensajes personalizados

Hereda de `Packets.NetEvent` y regístralo una vez con `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` es el número de bytes que escribes. Léelos en el mismo orden.
- Destinos: `OnlyServer` (al host), `Others`, `Everyone` o una conexión concreta.
- **El host no recibe sus propias difusiones**: aplica tú mismo el cambio localmente. En un jugador `Send` no hace nada, y por eso `Request` maneja ese caso directamente.
- `from` es la conexión del remitente en el host, y `null` cuando el remitente es el propio host.

La versión completa con hola, estado y petición es [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Para efectos formados por muchas partes (rociados, lanzamientos, escombros), envía **un** mensaje pequeño con los datos de entrada y una semilla aleatoria. Cada jugador simula los mismos efectos visuales a partir de esa semilla, y solo el dueño aplica el resultado en el gameplay.

### Objetos en red

Las estructuras, planos y objetos recogibles del juego base que se colocan con los sistemas propios del juego se replican solos. Un objeto en red totalmente nuevo necesita un prefab con un `BoltEntity`, un id de prefab único y `EntityManager.RegisterPrefab` **en cada jugador**.

Un cliente que se une recibe los objetos **mientras todavía está cargando**. Si tu id de prefab no está registrado para entonces, el cliente se desconecta justo después de unirse. La solución es registrarlo desde un prefix de Harmony sobre `Bolt.PrefabDatabase.Find`, para que el registro ocurra en el momento en que Bolt lo pide por primera vez ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Nunca desactives (`SetActive(false)`) un objeto de la escena que tenga una entidad de Bolt. Se desconecta para siempre y desincroniza la sesión. En su lugar, oculta sus renderers y colliders.

### Partidas guardadas en multijugador

Un cliente mantiene su propia partida guardada y carga **todos** los datos guardables registrados al unirse, incluso los del mundo. Por eso `Load` sale antes de tiempo cuando `BoltNetwork.isClient`: si no, el cliente restaura copias desactualizadas de los objetos del host.

### Las manos de otros jugadores

Los demás jugadores ven tu objeto personalizado en la mano solo si su copia de tu avatar conoce su modelo. Añádelo en un prefix sobre `CoopPlayerRemoteSetup.AddHeldItem` ([objeto en la mano](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Servidores dedicados

- Pon `"platform": "Universal"` en el manifest.
- Recuerda que `OnSdkInitialized` no se ejecuta ahí (el `Setup()` idempotente de [Anatomía de un mod](#anatomy) lo cubre).
- Comprueba `!LoaderEnvironment.IsDedicatedServer` antes de tocar `LocalPlayer`, porque un servidor no tiene jugador.
- RedLoader 0.8 no funciona en servidores Docker de Linux.

Más: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Rendimiento

El juego ya lleva muchos PC al límite. Un mod que cuesta 1 ms por frame, o que se congela 100 ms una vez por segundo, se nota y se desinstala. Los jugadores describen los escaneos periódicos como "tirones como un reloj".

| Operación | Coste en un mundo normal |
| --- | --- |
| Objetos cargados | unos 2,3 millones |
| `Object.FindObjectsOfType<T>()` | unos 135 ms por llamada |
| `Resources.FindObjectsOfTypeAll<T>()` | unos 145 ms por llamada |
| una llamada de interop | alrededor de 1 µs |

Las reglas:

1. **Nunca busques en la escena en cada frame ni con un temporizador.** Entérate de los objetos mediante hooks: un postfix en su `Awake` o `Start` los añade a tu lista. Haz una sola búsqueda durante la carga para lo que ya existe.
2. **Filtra el trabajo por frame de forma barata.** Comprueba la distancia al cuadrado hasta el jugador unas pocas veces por segundo, y haz raycasts y trabajo pesado solo cuando el jugador está cerca o tiene tu herramienta en la mano.
3. **Guarda en caché lo que derivas** de los datos del juego (datos de objetos, iconos, materiales, nombres).
4. **No asignes memoria en las rutas críticas**: nada de LINQ, closures ni formateo de strings en cada frame.
5. **No redibujes UI que no cambió**, y envía mensajes de red cuando algo cambia, no con un temporizador.
6. **Haz la preparación pesada durante la carga**, nunca en los primeros segundos de juego ni en el constructor.

Para medir, cronometra el código sospechoso con un `Stopwatch` a lo largo de muchas ejecuciones, y compara el tiempo de frame con el mod activado y desactivado en el mismo sitio, mirando en la misma dirección. Un tirón cada segundo indica un temporizador con un escaneo, un coste constante indica trabajo por frame, y un tirón al abrir un menú indica construcción de UI.

Más: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Pruebas

Que compile no demuestra nada. La mayoría de los bugs de los mods de SotF solo aparecen con el juego en ejecución: conversiones de tipo incorrectas, modelos que cargan unos frames tarde, hooks que nunca se disparan, tiempos en multijugador.

### Primero, la seguridad

- Prueba en **copias** de tus partidas guardadas, en una ranura aparte. Nunca en una partida que juegues.
- Si una prueba cambia el idioma del juego, un ajuste o un archivo, vuelve a dejarlo como estaba. El ajuste de idioma lo comparten todas las copias del juego en el PC.
- Quita de `Mods/` las dlls de prueba y los mods de desarrollo cuando termines.

### El ciclo

1. `dotnet build`, que copia el mod al juego.
2. Abre el juego con `--savegame <test slot>`. Llega al mundo en unos 80 s.
3. Prueba la funcionalidad.
4. Lee `Latest.log`: tus líneas y cualquier excepción.
5. Míralo, o haz una captura de pantalla si es algo visual. "El log dice que funcionó" y "se ve bien" son comprobaciones distintas.
6. Cierra el juego, cambia el código y repite.

`<GameDir>/boot.txt` ejecuta comandos de consola cada vez que carga un mundo, uno por línea (por ejemplo `godmode on`). En la consola, comandos del juego base como `godmode` y `settimeofday` te ayudan a preparar una escena.

### Comprobaciones automáticas

Para la lógica que pruebas una y otra vez, escribe un pequeño **mod de prueba** que referencie la dll de tu mod, espere al mundo en una corrutina, compruebe el resultado, escriba `[test] PASS` o `[test] FAIL` en el log y cierre el juego. Déjalo fuera de tu versión publicada.

Para experimentos rápidos sin reiniciar el juego, sotf-mods-skill incluye un **puente en vivo** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): un mod de desarrollo que carga una dll de experimento nueva en el juego en ejecución en unos 5 segundos. Solo ejecuta experimentos; tu mod en sí sigue necesitando un reinicio.

### Qué probar

- Un mundo nuevo y una partida existente.
- Guardar, salir al escritorio y cargar; luego guardar, ir al menú principal y cargar. Se comportan de forma diferente.
- Un inventario lleno, la muerte, la noche, una cueva si tu funcionalidad se puede usar ahí.
- Otro idioma (y luego volver al tuyo).
- Ajustes cambiados mientras juegas.
- Una sesión de 10 a 15 minutos sin excepciones en el log. Algunos cierres solo aparecen tarde.

### Pruebas en multijugador

Necesitas un host y un cliente: un amigo, un segundo PC o una segunda cuenta de Steam. En cada versión, comprueba que:

- el cliente ve todo lo que ve el host, y al revés;
- el cliente puede **usar** la funcionalidad, no solo verla;
- un cliente que se une a una partida que ya contiene tus objetos no se desconecta;
- después de guardar y recargar como host, no hay nada duplicado ni perdido;
- ninguno de los dos logs muestra errores.

Más: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Calidad y acabado

Los jugadores deciden en el primer minuto si un mod se siente parte del juego. Sons of the Forest casi no tiene HUD ni magia, así que respeta eso.

- **Muestra, no cuentes.** Nada de mensajes como "¡Objeto colocado!" o "Mod cargado". Muestra el estado en el mundo: una compostera que se llena, una máquina que zumba, una luz que se enciende.
- **Nada de mecánicas mágicas.** Las cosas pasan por una razón que el jugador puede ver (un objeto en una ranura, un cable, agua, el paso del tiempo), no porque lo diga un menú. "Constrúyelo y úsalo" es mejor que "pulsa K para obtener objetos".
- **Usa los recursos propios del juego**: modelos del juego base, sonidos de FMOD, partículas, iconos de interacción, el tapete de fabricación, el libro de planos. Encajan con el estilo artístico y la iluminación sin esfuerzo.
- **Nombra las cosas como lo hace el juego**: corto y concreto ("Compostera", no "Reciclador Orgánico Avanzado 3000"), traducido y con respaldo en inglés.
- **Los clientes tienen la funcionalidad completa.** Lo que ve un jugador, lo ven todos.
- **Pocos ajustes y buenos valores por defecto.** Usa la página de ajustes del SDK y las acciones de entrada propias del juego.
- **Sé robusto.** Nunca lances excepciones desde un hook o un bucle de actualización: captura el error, regístralo una vez en el log y sigue funcionando. Quitar tu mod nunca debe corromper una partida guardada.
- **Huella pequeña.** Sin coste por frame en reposo, sin dependencias que los jugadores tengan que buscar.
- **Escribe para los jugadores.** El README dice qué hace el mod, cómo usarlo en el juego, sus ajustes, idiomas, soporte multijugador y cómo instalarlo ([plantilla](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Las capturas muestran la funcionalidad en el mundo, con buena luz, sin el nombre de Steam de nadie.
- **Mantén el código pequeño y claro**: una funcionalidad por archivo, nombres claros, sin código muerto ni restos de pruebas.

Más: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Empaquetar una versión

1. Sube la `version` en `manifest.json`.
2. Compila con `dotnet build -c Release`. El zip se escribe en `ReleaseBuild/MyMod.zip`.
3. Revisa el zip. Debe extraerse directamente en la carpeta del juego:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Ni `.pdb`, ni dlls de interop, ni `0Harmony.dll`, ni UnityExplorer, ni mods de prueba.
- Tu csproj debe tener `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (las plantillas ya lo tienen). Sin eso, la dll contiene la ruta completa de tu carpeta de compilación, que incluye tu nombre de usuario de Windows.
- Las imágenes y otros archivos se pueden incrustar en la dll (`<EmbeddedResource Include="Assets\icons.png" />`) y cargar con `AssetLoaders.LoadTextureFromAssembly`.

Más: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Publicar en SOTF Mods

SOTF Mods es donde los jugadores encuentran y descargan mods de RedLoader. Un mod tiene una **ficha** (nombre, descripción, imágenes, etiquetas) y **versiones** (un zip y un registro de cambios).

### Tu primera ficha

[Crea una cuenta](/register) y luego [sube un mod nuevo](/dashboard/new/mod). Ten esto preparado:

- un nombre y un resumen de una o dos frases que mencione el soporte multijugador;
- una descripción (tu README sirve, sin el título ni las imágenes);
- capturas de pantalla (la primera es la miniatura);
- categoría, etiquetas y licencia;
- el rol en multijugador: lo necesitan todos los jugadores, o solo en el cliente;
- el zip y el primer registro de cambios.

El sitio lee `manifest.json` de tu zip: el `id` pasa a ser el id del mod en el sitio y la `version` su primera versión. Un moderador revisa las fichas nuevas antes de que sean públicas.

### Actualizaciones

Sube el zip nuevo como una versión nueva del mismo mod, desde [tus mods](/dashboard/mods) en el panel. Mantén el mismo `id` y sube la `version`: subirlo como mod nuevo falla, porque el id ya está ocupado. Escribe el registro de cambios **para los jugadores**, en viñetas cortas sobre lo que cambió para ellos:

```text
- Las composteras ahora muestran cuánto están llenas.
- Corregido: los clientes no podían abrir la compostera en multijugador.
```

Nada de nombres de clases ni de "código refactorizado".

### Publicar desde scripts (opcional)

El sitio tiene una API para creadores: crea una clave de API en la [página de API](/dashboard/api) de tu panel y lee la [guía de la API para creadores](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) sube una versión y [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) crea una ficha nueva como borrador, muestra las comprobaciones del sitio y solo la envía cuando tú lo pides. Los dos leen tu clave de API de la variable de entorno `SOTF_API_KEY`. Nunca pegues la clave en un archivo, en una línea de comandos ni en un commit.

### Código abierto (recomendado)

Un repositorio público en GitHub con el código, el README, la LICENSE (MIT es habitual) y el registro de cambios ayuda a que los jugadores confíen en el mod y a que otros modders aprendan. Antes de cada push, comprueba que no haya nada privado: claves de API, rutas dentro de tu carpeta de usuario de Windows, correos, nombres de Steam, partidas guardadas, logs, `*.csproj.user`. Usa [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Más: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Después de publicar: mantenimiento

### Versiones y compatibilidad

- SemVer: patch (`1.0.1`) para correcciones, minor (`1.1.0`) para funcionalidades, major (`2.0.0`) cuando las partidas guardadas o los ajustes cambian de forma incompatible.
- **Nunca cambies** un id de objeto, id de receta, id de prefab, nombre de partida guardada o clave de configuración después de publicar. Las partidas y los ajustes de los jugadores dependen de ellos. Añade nuevos en su lugar.
- Cuando cambie el formato de tus datos guardados, sube su `Version` y convierte los datos antiguos al cargar en vez de descartarlos.

### Reportes de bugs

Pide, en este orden:

1. `<GameDir>/_Redloader/Latest.log` de la sesión en la que pasó. Se sobrescribe en el siguiente arranque, así que deben copiarlo antes de reiniciar. Los jugadores pueden compartirlo con un enlace privado desde [Compartir logs](/logs).
2. Su lista de mods y versiones.
3. ¿Un jugador o multijugador? ¿Host, cliente o servidor dedicado?
4. Qué hicieron justo antes.

Los logs pueden contener el nombre de Steam del jugador y rutas: no los pegues en issues públicos.

### Cuando el juego o RedLoader se actualizan

1. Deja que RedLoader regenere el interop en el siguiente arranque.
2. Vuelve a compilar todos los mods. Los errores de compilación muestran miembros renombrados o eliminados.
3. Vuelve a probar tus hooks. Un método que antes se llamaba ahora puede estar integrado inline.
4. Revisa los ids de los que dependes.
5. Publica versiones corregidas, indicando en el registro de cambios qué versión del juego corrigen.

Si se actualiza el propio RedLoader, lee primero sus notas de versión (la 0.8.0 fue una reescritura completa) y sube `loaderVersion` solo si necesitas la versión nueva.

### Retirar un mod

Indícalo en la ficha y en el README, mantén descargable la última versión que funciona y haz que sus datos guardados se puedan seguir leyendo.

Más: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Solución de problemas

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| No hay botón MODS en la pantalla de título | RedLoader no se está cargando | Comprueba que `version.dll` está junto al exe del juego. Algunas actualizaciones de Windows rompen la carga (issue #48 de RedLoader). Revisa tu antivirus. |
| Los primeros arranques tardan unos 9 minutos | Defender analiza las 235 dlls generadas | Añade una exclusión de Defender para `<GameDir>`. |
| Tu mod no está en la lista de MODS | Falta el manifest o está en la carpeta equivocada, o `loaderVersion` es mayor que el cargador instalado | `Mods/MyMod.dll` y `Mods/MyMod/manifest.json` con nombres que coincidan, `loaderVersion` `0.8.6`. |
| No se carga en un servidor dedicado | `platform` es `Client` | Cámbialo a `Universal`. |
| Un comando de consola no hace nada | El método no es `static`, o estás en multijugador sin trucos | Hazlo `static`. En multijugador la consola necesita los trucos activados. |
| Tu objeto desaparece del inventario después de cargar | Se registró demasiado tarde | Regístralo en `OnSdkInitialized` y `OnBeforeLoadSave`. |
| Un parche de Harmony nunca se dispara | El método está integrado inline (`CallerCount(0)`), o parcheaste la sobrecarga equivocada | Confírmalo con una línea de log y parchea al que lo llama. |
| `NotSupportedException: Method unstripping failed` | Ese método de Unity se eliminó del juego | Usa una alternativa. |
| Comparar dos objetos con `==` falla, `Contains` no los encuentra | Wrappers de Il2Cpp | Compara `GetInstanceID()` o `.Pointer`. |
| El juego se cierra minutos después de colocar tu estructura, o al abrir el inventario | Uno de los dos bugs del recolector de basura de SonsSdk 0.8.6 | Aplica las correcciones de [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Todas las teclas quedan bloqueadas después de cerrar tu panel | Bug de bloqueo de entrada de SUI | Consulta la [sección de UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) del recetario. |
| Un cliente se une y se desconecta enseguida | Uno de tus ids de prefab de Bolt no está registrado mientras el cliente carga | Regístralo desde un prefix sobre `PrefabDatabase.Find` (consulta [Multijugador](#multiplayer)). |
| Un cliente ve duplicados de tus objetos después de unirse | Datos del mundo cargados desde la partida guardada del propio cliente | Sal antes de tiempo de `Load` cuando `BoltNetwork.isClient`. |
| Los clientes ven la funcionalidad pero no pueden usarla | La acción solo se ejecuta localmente en el host | Envía una petición al host (consulta [Multijugador](#multiplayer)). |
| El juego da tirones cada segundo | Un escaneo periódico de la escena | Usa hooks y listas (consulta [Rendimiento](#performance)). |
| El icono de interacción nunca aparece | `refresh` no era `true`, o el jugador desactivó la interfaz | `CreateLinkUi(..., true)`. Si la interfaz está desactivada en los ajustes del juego, ningún indicador de un mod puede mostrarse. |
| El nombre de un objeto aparece como una clave, o el plural está mal | Faltan entradas de localización | `ItemsTable.AddEntry` para `I_<id>` y `I_<id>_PLURAL`. |
| Tu nombre de usuario de Windows aparece dentro de la dll | La build de Release incrusta la ruta del pdb | `DebugType none` en Release. |
| El juego se abre en otro idioma después de una prueba | Una prueba cambió el ajuste de idioma compartido | Vuelve a cambiarlo y llama a `PlayerPrefs.Save()`. |
| El juego se cierra sin nada útil en `Latest.log` | Un cierre nativo | Revisa `ErrorLog.log`, `Player.log` y el registro de Aplicación del Visor de eventos de Windows (eventos 1000 y 1026). |

# Aprende de mods reales

Estos cinco mods son de código abierto (MIT) y siguen todo lo que dice esta guía. Leer código real que funciona es la forma más rápida de aprender.

| Mod | Qué muestra |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Herramientas clonadas con modelos compuestos, reutilización de una estructura del juego base, planos personalizados, control de la olla, crecimiento y clima, red con autoridad del host y reembolsos, 16 idiomas |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Un minijuego de pesca: objetos y modelos en la mano, detección de agua y olas, un sedal, bucles de FMOD, un soporte para trofeos, sincronización solo cosmética, soporte para servidores dedicados |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Tomar el control de la IA de un NPC, caminar con root motion, poses, una bolsa para dar objetos, órdenes desde el tactipad, una cuerda, snapshots y peticiones en multijugador |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Objetos con iconos personalizados, una estructura con plano, electricidad y cableado, reutilización de un dispositivo real del juego, prefabs de Bolt, estado del mundo con autoridad del host |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Una UI 2D completa: canvas, TextMeshPro, desplazamiento, arrastrar y soltar, fabricación desde código, control de la tecla del inventario, 16 idiomas |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) lista cada técnica que usan estos mods, con enlaces al archivo y método exactos.

Recursos de la comunidad:

- [Documentación de RedLoader](https://tonimacaroni.github.io/RedLoader/)
- [Tutoriales de la comunidad](https://imaxel0.github.io/sotf-mods-tutorials/) (capítulos de SUI, AssetBundles y Harmony). Nota: `LocalPlayer` está en `TheForest.Utils`, los comandos de depuración deben ser `static`, y los pasos manuales para añadir `Sons.dll` no hacen falta con la plantilla.

Si trabajas con un agente de programación con IA, dale [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): es el mismo conocimiento, escrito para agentes.

# Glosario

| Término | Significado |
| --- | --- |
| **IL2CPP** | La forma en que Unity distribuye C# como código nativo. El motivo por el que no se puede leer el código del juego. |
| **Interop, wrappers** | Clases C# generadas que reflejan las clases del juego y reenvían las llamadas al código nativo. |
| **RedLoader** | El cargador de mods de Sons of the Forest. |
| **SonsSdk** | El SDK de RedLoader para este juego: `SonsMod`, eventos y utilidades para objetos, partidas guardadas, UI y red. |
| **Harmony, prefix, postfix** | La librería de hooks, el código que se ejecuta antes de un método del juego y el código que se ejecuta después. |
| **Bolt** | La librería de multijugador del juego. |
| **Host, cliente, servidor dedicado** | El jugador que aloja la partida, un jugador que se une, un servidor sin jugador local. |
| **Autoridad del host** | Solo el host cambia el estado compartido; los clientes lo piden. |
| **`NetEvent`, paquete** | Un mensaje de red personalizado de SonsSdk. |
| **Entidad de Bolt, id de prefab** | Un objeto en red y el número que identifica su tipo en cada jugador. |
| **`ItemData`** | La definición de un objeto: id, nombres, flags, modelos. |
| **Layout item group** | El modelo de un objeto en el tapete del inventario o de fabricación. |
| **Plano, nodo de construcción** | Una estructura del libro de planos, y su versión fantasma que el jugador llena con ingredientes. |
| **LinkUi** | El icono de interacción del juego (la tecla que se muestra sobre los objetos). |
| **Evento de FMOD** | Un sonido del juego, con un nombre como `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | El log de RedLoader de la sesión actual, en `<GameDir>/_Redloader/`. |
| **SemVer** | Números de versión con el formato major.minor.patch. |

# Lista de comprobación de la versión

Copia esto en cada versión.

- [ ] Funciona en un jugador, como host y como cliente, y el cliente puede usar la funcionalidad, no solo verla.
- [ ] Un cliente que se une a una partida que ya tiene tus objetos no se desconecta.
- [ ] Guardar, salir y cargar, y luego guardar, ir al menú y cargar: nada duplicado ni perdido.
- [ ] Sin excepciones en `Latest.log` después de una sesión de 10 a 15 minutos.
- [ ] Sin coste de frame medible en reposo, sin tirones periódicos.
- [ ] Sin spam de texto en el HUD; el estado se muestra en el mundo con iconos, sonidos y modelos del juego base.
- [ ] Cada texto visible traducido, con respaldo en inglés.
- [ ] Correcciones de cierres del SDK aplicadas si usas planos personalizados o `ItemBuilder.AddInventoryItem`.
- [ ] `version` subida, `loaderVersion` `0.8.6`, `platform` correcto, `id` sin cambios.
- [ ] Estructura del zip correcta: sin pdb, sin dlls de interop, sin rutas locales en la dll.
- [ ] README y registro de cambios para jugadores escritos.
- [ ] Mods de prueba, mods de desarrollo y partidas de prueba eliminados; ajustes del juego restaurados.
- [ ] Repositorio revisado en busca de claves, rutas, correos y nombres de Steam antes de hacer push.
