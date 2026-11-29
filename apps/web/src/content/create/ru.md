---
title: "Как делать моды для Sons of the Forest: полное руководство"
description: "Создайте мод для Sons of the Forest на RedLoader и SonsSdk: настройка, первый мод, Harmony, Il2Cpp, мультиплеер, тесты, сборка и публикация на SOTF Mods."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Это руководство проведёт вас от пустого компьютера до аккуратного мода с поддержкой мультиплеера, который игроки скачивают с SOTF Mods, а затем покажет, как поддерживать его в рабочем состоянии. В первый раз читайте по порядку, потом переходите сразу к нужной части.

Нужно уметь читать простой код на C#. Знать внутреннее устройство Unity, реверс-инжиниринг или сетевое программирование не обязательно: руководство объясняет каждую из этих тем, когда она впервые понадобится.

Всё здесь проверено на **RedLoader 0.8.6** и текущей сборке игры в Steam. Более подробная техническая версия каждой части лежит в [репозитории sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), ссылка на неё есть в конце каждого раздела.

Коротко, если хотите сначала увидеть весь путь:

1. Установите игру, [RedLoader](#setup) и .NET SDK.
2. Создайте проект из шаблона и [соберите первый мод](#first-mod). Это займёт около десяти минут.
3. Найдите нужные классы игры с помощью dnSpyEx и UnityExplorer и [поставьте на них хуки через Harmony](#harmony).
4. [Добейтесь работы в мультиплеере](#multiplayer) и [протестируйте мод](#testing) в настоящей сессии.
5. [Упакуйте zip](#packaging) и [опубликуйте его на SOTF Mods](#publishing).

# Как устроен моддинг Sons of the Forest

Sons of the Forest сделана на Unity с использованием **IL2CPP**: код разработчиков на C# был преобразован в C++ и скомпилирован в нативный машинный код (`GameAssembly.dll`). Из этого следуют два момента, с которыми вы будете сталкиваться постоянно:

- **Кода игры на C# для чтения нет.** Видны имена классов, полей и методов, но не то, что методы делают.
- Ваш код на C# не может напрямую обращаться к нативному коду. Он работает через **interop-обёртки**: сгенерированные классы C# с теми же именами, что и классы игры, методы которых передают каждый вызов в нативную игру.

Моддинг держится на четырёх компонентах:

| Компонент | Что это |
| --- | --- |
| **RedLoader** | Загрузчик модов, форк MelonLoader. Он внедряется в игру при запуске, генерирует interop-обёртки для кода игры и загружает ваш мод. |
| **SonsSdk** | SDK RedLoader для этой игры. Даёт базовый класс мода (`SonsMod`), события жизненного цикла и вспомогательные функции для предметов, сохранений, настроек, UI, звуков, чертежей и сети. |
| **HarmonyX** | Библиотека для хуков на методы игры: ваш код выполняется до или после них либо заменяет их. Поставляется вместе с RedLoader. |
| **Photon Bolt** | Сетевая библиотека игры для мультиплеера. Мультиплеерные моды работают с ней через вспомогательные функции SonsSdk для пакетов. |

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

Платформа стабильна: последний контентный патч игры вышел 15 января 2025 года, а RedLoader 0.8.6 (февраль 2025) остаётся последним релизом. То, что вы изучите и сделаете сегодня, будет работать, пока одно из них не обновится (см. [После релиза](#maintenance)).

# Настройте компьютер

### Игра

Установите Sons of the Forest из Steam. Папка по умолчанию:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

В этом руководстве она называется `<GameDir>`. Если игра установлена в другое место, подставляйте свой путь везде, где видите `<GameDir>`.

### RedLoader

1. Скачайте `Redloader.zip` из [релизов RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Распакуйте его в `<GameDir>`. Рядом с exe игры появятся папка `_Redloader`, `version.dll` и `doorstop_config.ini`.
3. Запустите игру. Первый запуск генерирует interop-обёртки (235 dll) и занимает несколько минут. Если он идёт намного дольше (около 9 минут), значит Защитник Windows проверяет каждую сгенерированную dll: добавьте `<GameDir>` в исключения Защитника.
4. На титульном экране должна появиться кнопка **MODS**. Это значит, что RedLoader работает.

Установщик RedManager, ссылка на который есть в [документации RedLoader](https://tonimacaroni.github.io/RedLoader/), делает то же самое и умеет ставить дополнительные компоненты. Игроки проходят те же шаги по нашему [руководству по установке](/install).

Чтобы во время игры видеть окно с логом, укажите `show_console = true` в `<GameDir>/UserData/_Redloader.cfg`.

### Инструменты разработки

| Инструмент | Зачем он нужен |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 или новее | Собирает ваш мод. Моды нацелены на `net6`, и более новые SDK (вплоть до 10) собирают их без проблем. |
| Редактор C# | Visual Studio, Rider или VS Code с расширением C#. Подойдёт всё, что открывает `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Просмотр классов, полей и сигнатур методов игры в отдельном окне. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Декомпиляция SonsSdk и RedLoader. Это обычный C#, поэтому можно точно прочитать, что делает каждая вспомогательная функция. |
| UnityExplorer_Sons 4.9.4 (необязательно) | Инспектор внутри игры: просмотр живых объектов, чтение и изменение полей, выполнение C#. Включается и выключается по F7. Только для разработки; мод никогда не должен от него зависеть. |
| Git и аккаунт GitHub (необязательно) | Контроль версий и публичный репозиторий с исходниками. |
| Python 3 (необязательно) | Только если хотите публиковать из скриптов (см. [Публикация](#publishing)). |

### Где что лежит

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

Сохранения, собственный лог Unity (`Player.log`) и настройки игры лежат в `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Слоты одиночных сохранений: пронумерованные папки в `Saves\<steamid>\SinglePlayer\`.

Подробнее: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Ваш первый мод

### Создайте проект

Есть два способа. Выберите один.

**А. Официальный шаблон**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` указывает папку игры, `-c false` убирает комментарии шаблона. Затем:

- удалите `Config.cs`, `MyModUi.cs` и папку `run`, если настройки и UI пока не нужны;
- уберите строку `$schema` из `manifest.json` (этот URL отдаёт 404);
- не добавляйте `MyMod.csproj.user` в git, потому что в нём хранится локальный путь к игре.

**Б. Шаблоны sotf-mods-skill**

Скопируйте файлы из [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) в новую папку и переименуйте `MyMod` везде: в именах файлов, пространстве имён, `id` в манифесте и сетевом id в `Net.cs`. Переименуйте `gitignore.template` в `.gitignore`. Этот проект собирается без предупреждений и уже содержит шаблоны сохранения, цикла обновления и мультиплеера, о которых пойдёт речь дальше.

### Напишите код

Замените класс мода на этот:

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

Что делает каждая строка:

- `SonsMod` это базовый класс, который ищет RedLoader.
- `HarmonyPatchAll = true` автоматически применяет все патчи Harmony в проекте (см. [Harmony](#harmony)).
- `OnSdkInitialized` выполняется один раз, когда готов титульный экран. `OnGameStart` выполняется каждый раз, когда мир заканчивает загружаться.
- `RLog.Msg` пишет в `_Redloader/Latest.log`. Начинайте каждую строку с имени мода, чтобы её было легко найти.
- `[DebugCommand]` добавляет консольную команду. Метод **обязательно должен быть `static`**. 392 это id предмета «палка».

### Соберите и запустите

```text
dotnet build
```

Сборка копирует `MyMod.dll` в `<GameDir>/Mods/`, а `manifest.json` в `<GameDir>/Mods/MyMod/`. Затем:

1. Запустите игру. Ваш мод появится в меню **MODS** на титульном экране.
2. Откройте `<GameDir>/_Redloader/Latest.log` и найдите `[MyMod] SDK ready`.
3. Загрузите мир. В логе появится `[MyMod] world loaded`.
4. Нажмите **F1**, чтобы открыть консоль, введите `givesticks` и нажмите Enter. В инвентаре появятся пять палок.

**Горячей перезагрузки модов нет.** После каждого изменения закройте игру, соберите мод и запустите игру снова.

Чтобы быстрее попадать в мир, добавьте `--savegame <slot>` в параметры запуска игры в Steam (правой кнопкой на игре, затем «Свойства», затем «Параметры запуска»). `<slot>` это имя папки одиночного сохранения. Сделайте отдельное сохранение для тестов; никогда не тестируйте на сохранении, которым дорожите.

Полезные варианты сборки:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Подробнее: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Устройство мода

### Файлы

| Файл | Назначение |
| --- | --- |
| `MyMod.csproj` | Проект. Ссылается на RedLoader, SonsSdk, Harmony и interop-dll игры из `<GameDir>` с `Private=false`, поэтому ни одна из них не копируется в вашу сборку. |
| `Directory.Build.targets` | После каждой сборки копирует мод в игру. В Release также создаёт zip, который устанавливают игроки. |
| `manifest.json` | Сообщает RedLoader, что это за мод. |
| `MyMod.cs` | Класс мода. |
| другие файлы `.cs` | По одной функции на файл, когда мод разрастается. |

Никогда не добавляйте в репозиторий и не распространяйте interop-dll из `_Redloader/Game`. Они генерируются на компьютере каждого игрока.

### Манифест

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

- RedLoader читает `Mods/<dll name>/manifest.json`, поэтому имя папки должно совпадать с именем dll.
- `id` уникален, без пробелов и никогда не меняется после релиза. По нему SOTF Mods узнаёт ваш мод: новая версия должна сохранить тот же `id`, а новый мод не может взять `id`, который уже занят.
- `version` следует SemVer (`1.2.3`).
- `loaderVersion` проверяется: мод, которому нужен загрузчик новее установленного, не загружается. Указывайте `0.8.6`.
- `platform`: `Client` (по умолчанию) не загружается на выделенном сервере, `Server` не загружается в игре игрока, а `Universal` загружается и там, и там.
- `dependencies` перечисляет id модов, без которых ваш не работает. Если таких нет, не указывайте это поле.

### Жизненный цикл

| Этап | Когда выполняется | Для чего использовать |
| --- | --- | --- |
| конструктор | при загрузке мода | флаги вроде `HarmonyPatchAll = true`, больше ничего |
| `OnInitializeMod()` | рано, до появления любых игровых объектов | создание записей настроек |
| `OnSdkInitialized()` | **один раз**, на титульном экране | регистрация предметов, звуков, сохранений, сетевых пакетов, UI настроек |
| `OnGameStart()` | **каждый** раз при загрузке мира | подготовка для конкретного мира, которой нужен игрок |
| `OnSonsSceneInitialized(scene)` | на каждой сцене игры (`Title`, `Loading`, `Game`) | сброс состояния, когда игрок возвращается на титульный экран |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | прямо перед загрузкой сохранения | регистрация всего, что должно найти сохранение (ваших предметов) |

Три особенности порядка вызовов, из-за которых возникает большинство ранних багов:

- **`LocalPlayer.IsInWorld` равно false**, пока открыт инвентарь, книга чертежей или меню, во время катсцен (вступление длится около 45 с) и после смерти. Логика, которая должна работать постоянно (таймеры, механизмы), не может от этого зависеть.
- **`OnSdkInitialized` никогда не выполняется на выделенном сервере**, потому что у сервера нет титульного экрана. Вынесите регистрацию в метод `Setup()`, который при повторном вызове ничего не делает, и вызывайте его из `OnSdkInitialized`, `OnBeforeLoadSave` и `OnGameStart`.
- **Статические поля сохраняются** при возврате на титульный экран и загрузке другого мира. Сбрасывайте их в `OnSonsSceneInitialized(ESonsScene.Title)`, иначе данные одного мира попадут в следующий.

Каркас в [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) показывает все три приёма: идемпотентный `Setup()`, сброс на титульном экране, сохранение и цикл обновления, который выполняется четыре раза в секунду и не может обрушить игру.

Подробнее: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Как ориентироваться в коде игры

Здесь уходит большая часть времени: нужно выяснить, какой класс за что отвечает. Interop-dll содержат **только имена и сигнатуры**. Тела методов это заглушки, которые вызывают нативный код, поэтому декомпилятор показывает, что существует, но не как это работает.

Золотое правило: **никогда не вызывайте API, которого вы не видели** в дампе или в запущенной игре. Имена, которые звучат правильно, часто оказываются неверными. Например, игрок это `TheForest.Utils.LocalPlayer`, а не что-то из пространства имён `Sons`.

### Читайте сигнатуры

- Откройте dll из `<GameDir>/_Redloader/Game` в **dnSpyEx**. Большая часть игровой логики находится в `Sons.dll`; также смотрите `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` и `bolt`.
- Или воспользуйтесь утилитой TypeDump из [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) для быстрого поиска из командной строки: члены типа, типы, в имени которых есть слово, методы с заданным именем.
- Приватные поля классов игры видны как публичные свойства с тем же именем (`_recipeDatabase`), поэтому их можно читать и изменять.
- У каждого interop-метода есть атрибут `[CallerCount(n)]`. **`CallerCount(0)` это предупреждение**: нативный код может вообще не вызывать этот метод напрямую (он был встроен в вызывающий код), поэтому хук на нём может никогда не сработать.

### Наблюдайте за запущенной игрой

- **UnityExplorer** (F7) показывает живую сцену, включая объекты, которые игра сохраняет между сценами. С его помощью видно, как устроен объект (у какого дочернего объекта коллайдер, модель, сетевой компонент), и можно читать значения полей прямо во время игры.
- Помогают и команды SDK в консоли: `dump items` записывает все предметы в текстовый файл в `<GameDir>`.
- Чтобы узнать, *когда* что-то выполняется или *какое* значение получается во время действия, напишите **пробник**: небольшой патч Harmony, который пишет в лог вызов и его аргументы. Выполните действие в игре и прочитайте лог.

### Читайте SDK

SonsSdk и RedLoader написаны на обычном управляемом C#. Декомпилируйте их (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`), чтобы точно видеть, что делает вспомогательная функция и когда срабатывает событие.

### Записывайте

Ведите в проекте файл заметок со всеми проверенными фактами: тип, поле, что оно делает и как вы это проверили. Это самый дешёвый способ никогда не повторять час поисков.

Подробнее: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Изменение игры через Harmony

Harmony позволяет выполнять ваш код, когда игра вызывает один из своих методов:

- **postfix** выполняется после метода и может прочитать или изменить результат;
- **prefix** выполняется до него и может пропустить оригинал, вернув `false`.

Если в конструкторе указано `HarmonyPatchAll = true`, каждый класс с атрибутом `[HarmonyPatch]` применяется при загрузке мода.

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

`__instance` это объект, чей метод выполнился. Аргументы доступны по имени, а возвращаемое значение как `ref T __result`.

Правила:

- **Сначала фильтруйте.** Хук срабатывает для каждого объекта этого типа, включая ванильные и объекты других модов. В первой строке проверьте, что это *ваш* предмет или объект, а всё остальное оставьте без изменений.
- **Делайте хуки на часто вызываемых методах минимальными.** Каждый вызов переходит из нативного кода в ваш. Никаких выделений памяти, никаких поисков.
- **Если патч не срабатывает**, метод может быть встроен в вызывающий код (`CallerCount(0)`). Убедитесь в этом через лог, затем патчьте вызывающий метод.
- Методы со сгенерированными именами (явные реализации интерфейсов) патчатся по строковому имени, например `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Используйте prefix и postfix. Транспайлеры меняют код обёртки, а не нативный код, поэтому делают не то, что вы ожидаете.

Подробнее: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: правила, которые сэкономят вам часы

«Компилируется, но падает» почти всегда означает, что нарушено одно из этих правил.

1. **Обёртка не равна объекту.** `GetComponent`, `transform.parent` и индексаторы списков каждый раз возвращают *новую* обёртку. `a == b` может быть false для одного и того же объекта, а `HashSet`, ключи `Dictionary`, `Contains` и `Distinct` сравнивают обёртки. Сравнивайте и используйте как ключ `GetInstanceID()` или `.Pointer`.
2. **Проверка на null через `==` из Unity.** Уничтоженный объект Unity не является null в C#: пишите `if (go == null)`, а не `go is null` или `go?.x`.
3. **Приводите типы через `TryCast<T>()`.** `is` и `as` в C# видят только объявленный тип обёртки. `Component`, который на самом деле `ItemRenderable`, нужно приводить через `c.TryCast<ItemRenderable>()` (вернёт null, если это не он).
4. **Коллекции игры это коллекции Il2Cpp** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` работает; для LINQ сначала скопируйте их в обычный `List<T>`.
5. **Приводите делегаты явно**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. События игры доступны как методы `add_X` и `remove_X`.
6. **Создавайте структуры Il2Cpp через `new X()`**, никогда через `default`: `default` ничего не оборачивает и выбрасывает исключение, когда игра его читает.
7. **Корутины** это обычные методы `IEnumerator`, которые запускаются через `.RunCoro()` (из `RedLoader`). `yield return null` ждёт один кадр. Так вы «ждёте кадр» после создания объекта.
8. **Меняйте копии, пока они неактивны.** `Object.Instantiate` активного префаба сразу вызывает его `Awake` со значениями оригинала. Создавайте копию под неактивным родителем, меняйте поля, затем активируйте её.
9. **Избегайте собственных классов MonoBehaviour.** Внедрённые классы невидимы для сборщика мусора игры: объекты, на которые ссылаются только они, освобождаются, и через несколько минут игра падает с нативной ошибкой. Используйте обычные классы C#, которыми управляет цикл обновления, храните игровые объекты в статических списках, а о появлении объектов узнавайте через хуки.
10. **Некоторые методы Unity вырезаны** из игры, хотя код с ними компилируется. Вызов такого метода выбрасывает `NotSupportedException: Method unstripping failed`. Попробуйте один раз и предусмотрите запасной вариант.
11. **Каждый interop-вызов стоит около 1 мкс.** В циклах кэшируйте то, что читаете.

Подробнее: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Базовые элементы

Краткие версии того, что нужно большинству модов. Каждая ссылается на проверенный рецепт в [сборнике рецептов](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), а [примеры модов](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) показывают каждый элемент внутри опубликованного мода.

### Игрок и инвентарь

`TheForest.Utils.LocalPlayer` это локальный игрок: `Transform`, `MainCamTr` (камера), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Когда инвентарь заполнен, `DropFakeItem(id, n)` выбрасывает лишнее на землю как подбираемый предмет. Данные предмета берутся из `ItemDatabaseManager.ItemById(id)`. Частые id: палка 392, камень 393, верёвка 403, провод 418, изолента 419, рыба 436, котелок 517. В `ItemTools.Identifiers` из SDK есть именованная константа для каждого ванильного предмета.

### Собственный предмет

Лучше всего выглядят предметы, которые являются **клонами ванильного предмета** с новым id, названием и описанием:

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

- Регистрируйте его в `OnSdkInitialized` **и** в `OnBeforeLoadSave`, с проверкой `ItemTools.IsItemRegistered(MyId)`. Если регистрировать его только в `OnGameStart`, предмет исчезнет из инвентаря при загрузке сохранения сразу после запуска игры.
- Выбирайте id подальше от ванильных (все они меньше 1000) и от id других модов. Никогда не меняйте их после релиза.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` это быстрый способ: он клонирует перо и берёт вашу иконку.
- Чтобы предмет было *видно*, ему также нужны модели: на коврике инвентаря, в руке (у локального и удалённых игроков) и как подбираемый предмет в мире. Для каждой есть рецепт в [разделе о предметах](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) сборника рецептов.

### Рецепт крафта

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Создавайте его один раз и пропускайте, если в базе рецептов уже есть рецепт для вашего результата: рецепты сохраняются при возврате на титульный экран. Результату также нужна модель на коврике крафта ([крафт](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Строения (чертежи)

`CustomBlueprintManager` из SonsSdk превращает модель в чертёж, который игрок ставит из книги чертежей и строит по частям, как ванильные строения. Каждая часть модели с компонентом `StructureCraftingNodeIngredient` это один ингредиент, который добавляет игрок.

Обязательны две вещи:

- **фикс падения SDK**: в SonsSdk 0.8.6 есть баг, из-за которого внутренний список освобождается и игра падает при установке строения. Исправление занимает одну строку, которая держит этот список в статическом поле;
- регистрация **до загрузки строений** из сохранения, а в мультиплеере до того, как сервер их отправит.

Обе описаны в разделе [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer и Garden Beds (его компостные ящики) служат полными примерами.

### Звуки

Игра использует FMOD, в ней около 5700 звуковых событий. Прежде чем добавлять собственное аудио, используйте их:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Зацикленные звуки, высота тона, поиск имён событий и собственные звуковые файлы (`SoundTools`) описаны в разделе [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Частицы и эффекты

`ImpactEffectManager.SpawnSurfaceImpactObject` создаёт собственные эффекты удара игры: грязь, вода, искры, дерево. Можно также собрать `ParticleSystem` в коде с ванильным материалом ([частицы](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Ввод

Читайте собственные действия игры, чтобы учитывались переназначенные игроком клавиши:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` это левая кнопка мыши, `SecondaryAction` правая, `Take` нажатие E, `Open` удержание E, `Reload` клавиша R ([ввод](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Подсказки взаимодействия

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` показывает на объекте собственную иконку клавиши из игры, ту же, что игроки видят на ванильных предметах и дверях. Последним аргументом передавайте `true`, иначе ничего не появится. Id и собственные иконки: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Настройки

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

Вызовите `Config.Init()` в `OnInitializeMod`, затем `SettingsRegistry.CreateSettings(this, null, typeof(Config));` в `OnSdkInitialized`. Игроки получат страницу настроек в разделе **MODS**, которая сохраняется в `UserData/MyMod.cfg`. Никогда не переименовывайте ключ настройки после релиза.

### Сохранение данных

Реализуйте `ICustomSaveable<T>` в классе мода и зарегистрируйте его один раз через `SonsSaveTools.Register(this)`:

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

- Данные хранятся в JSON внутри сохранения. Используйте простые типы (числа, строки, списки, небольшие классы), никогда не объекты Unity.
- Держите поле `Version`, чтобы потом можно было переносить старые сохранения на новый формат.
- `IncludeInPlayerSave => false` означает данные мира, которые сохраняет хост. `true` означает данные отдельного игрока, например то, что он несёт.
- Повторная регистрация выбрасывает исключение, поэтому делайте её в идемпотентном `Setup()`.
- Проверка `isClient` важна в мультиплеере (см. [Мультиплеер](#multiplayer)).

### Языки

Игра поставляется на 16 языках. Дайте предметам настоящие названия на каждом поддерживаемом языке, с английским как запасным:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

Текущий язык: `LocalizationSettings.SelectedLocale?.Identifier.Code`. Заголовки страниц книги чертежей и названия строений тоже берутся из таблицы **Items**. Без записи для множественного числа игра просто добавляет «s» ([локализация](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### Собственный UI

В SonsSdk входит **SUI**, набор инструментов для панелей и настроек, а можно и самому собрать Unity UI (canvas, TextMeshPro). Перед первой панелью прочитайте [раздел о UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) в сборнике рецептов: у `RegisterNewPanel(id, true)` есть баг с блокировкой ввода, из-за которого после закрытия панели все клавиши остаются заблокированными, и там описано исправление. Quick Inventory служит полным примером 2D-интерфейса.

# Мультиплеер

Игроки ждут кооператив. Мод, который работает только в одиночной игре, даёт клиентам урезанную версию или приводит к отключению игроков, получает плохие отзывы.

### Роли

| Кто вы | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Одиночная игра | false | false | false |
| Хост | true | true | false |
| Выделенный сервер | true | true | false (и локального игрока нет) |
| Клиент | true | false | true |

Вопрос «я тут главный?» проверяется через `!BoltNetwork.isClient`: true в одиночной игре, на хосте и на выделенном сервере. Используйте именно это, а не `isServer`, иначе функция не заработает в одиночной игре.

### Рабочая схема: хост управляет состоянием

1. **Состояние принадлежит хосту**: позиции, содержимое, таймеры, сохраняемые данные.
2. **Клиенты отправляют запросы** хосту. Хост проверяет их, применяет и рассылает результат.
3. **Каждый игрок отображает визуал локально** по полученному состоянию: модели, частицы, звуки.
4. **Отправляйте состояние целиком, а не изменения.** «В этом ящике 7» переживёт потерянное или повторённое сообщение, а «+1» нет.
5. **Опоздавшие спрашивают сами.** Клиент отправляет «hello» в `OnGameStart`, и хост отвечает полным состоянием. Кроме того, хост рассылает состояние при каждом изменении. Никогда не рассылайте по таймеру: клиент, который ещё загружается, теряет эти сообщения, а Bolt выбрасывает ошибки.
6. **Мод нужен каждому игроку.** Напишите об этом в README и на странице мода.

### Собственные сообщения

Унаследуйте класс от `Packets.NetEvent` и зарегистрируйте его один раз через `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` это количество записываемых байтов. Читайте их в том же порядке.
- Получатели: `OnlyServer` (хосту), `Others`, `Everyone` или одно соединение.
- **Хост не получает собственные рассылки**: применяйте изменение локально сами. В одиночной игре `Send` ничего не делает, поэтому `Request` обрабатывает этот случай напрямую.
- `from` это соединение отправителя на хосте и `null`, если отправитель сам хост.

Полная версия с hello, состоянием и запросом лежит в [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Для эффектов из множества частей (брызги, броски, обломки) отправляйте **одно** небольшое сообщение с входными данными и случайным seed. Каждый игрок по этому seed просчитывает одинаковый визуал, а игровой результат применяет только владелец.

### Сетевые объекты

Ванильные строения, чертежи и подбираемые предметы, размещённые через собственные системы игры, синхронизируются сами. Совершенно новому сетевому объекту нужен префаб с `BoltEntity`, уникальный id префаба и вызов `EntityManager.RegisterPrefab` **у каждого игрока**.

Подключающийся клиент получает объекты **ещё во время загрузки**. Если ваш id префаба к этому моменту не зарегистрирован, клиента отключает сразу после входа. Решение: регистрировать из prefix-хука Harmony на `Bolt.PrefabDatabase.Find`, тогда регистрация происходит в тот момент, когда Bolt впервые запрашивает префаб ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Никогда не деактивируйте (`SetActive(false)`) объект на сцене, у которого есть Bolt entity. Он отсоединяется навсегда, и сессия рассинхронизируется. Вместо этого скрывайте его рендереры и коллайдеры.

### Сохранения в мультиплеере

Клиент хранит собственное сохранение и при подключении загружает **все** зарегистрированные сохраняемые данные, даже данные мира. Поэтому `Load` сразу выходит, если `BoltNetwork.isClient`: иначе клиент восстановит устаревшие копии объектов хоста.

### Руки других игроков

Другие игроки видят ваш предмет в руке, только если их копия вашего персонажа знает его модель. Добавьте её в prefix-хуке на `CoopPlayerRemoteSetup.AddHeldItem` ([held item](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Выделенные серверы

- Укажите `"platform": "Universal"` в манифесте.
- Помните, что `OnSdkInitialized` там не выполняется (идемпотентный `Setup()` из раздела [Устройство мода](#anatomy) решает эту проблему).
- Проверяйте `!LoaderEnvironment.IsDedicatedServer`, прежде чем обращаться к `LocalPlayer`, потому что на сервере игрока нет.
- RedLoader 0.8 не работает на серверах Linux в Docker.

Подробнее: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Производительность

Игра и так выжимает из многих компьютеров всё. Мод, который стоит 1 мс на кадр или раз в секунду подвисает на 100 мс, замечают и удаляют. Игроки описывают периодические сканирования как «фризы по часам».

| Операция | Стоимость в обычном мире |
| --- | --- |
| Загружено объектов | около 2,3 миллиона |
| `Object.FindObjectsOfType<T>()` | около 135 мс на вызов |
| `Resources.FindObjectsOfTypeAll<T>()` | около 145 мс на вызов |
| один interop-вызов | около 1 мкс |

Правила:

1. **Никогда не ищите по сцене каждый кадр или по таймеру.** Узнавайте об объектах через хуки: postfix на их `Awake` или `Start` добавляет их в ваш список. Для того, что уже существует, выполните один поиск во время загрузки.
2. **Отсекайте покадровую работу дешёвой проверкой.** Несколько раз в секунду проверяйте квадрат расстояния до игрока, а рейкасты и тяжёлую работу выполняйте только когда игрок рядом или держит ваш инструмент.
3. **Кэшируйте то, что вычисляете** из данных игры (данные предметов, иконки, материалы, названия).
4. **Ничего не выделяйте в горячих участках кода**: никакого LINQ, замыканий или форматирования строк каждый кадр.
5. **Не перерисовывайте UI, который не изменился**, и отправляйте сетевые сообщения при изменении, а не по таймеру.
6. **Делайте тяжёлую подготовку во время загрузки**, никогда в первые секунды игры или в конструкторе.

Для замера засекайте подозрительный код через `Stopwatch` на множестве запусков и сравнивайте время кадра с модом и без него на одном месте, глядя в одном направлении. Подвисание каждую секунду означает таймер со сканированием, постоянная нагрузка означает покадровую работу, а подвисание при открытии меню означает построение UI.

Подробнее: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Тестирование

Успешная компиляция ничего не доказывает. Большинство багов в модах для SotF проявляется только в запущенной игре: неверные приведения типов, модели, которые загружаются на несколько кадров позже, хуки, которые не срабатывают, тайминги мультиплеера.

### Сначала безопасность

- Тестируйте на **копиях** сохранений, в отдельном слоте. Никогда на сохранении, в котором играете.
- Если тест меняет язык игры, настройку или файл, верните всё обратно. Настройка языка общая для всех копий игры на компьютере.
- Когда закончите, уберите тестовые dll и моды для разработки из `Mods/`.

### Цикл

1. `dotnet build`, который копирует мод в игру.
2. Запустите игру с `--savegame <test slot>`. Она доходит до мира примерно за 80 с.
3. Попробуйте функцию.
4. Прочитайте `Latest.log`: свои строки и любые исключения.
5. Посмотрите на результат или сделайте скриншот, если это что-то визуальное. «В логе написано, что сработало» и «выглядит правильно» это разные проверки.
6. Закройте игру, измените код, повторите.

`<GameDir>/boot.txt` выполняет консольные команды при каждой загрузке мира, по одной на строку (например, `godmode on`). В консоли ванильные команды вроде `godmode` и `settimeofday` помогают подготовить сцену.

### Автоматические проверки

Для логики, которую вы проверяете снова и снова, напишите небольшой **тестовый мод**, который ссылается на dll вашего мода, ждёт мир в корутине, проверяет результат, пишет в лог `[test] PASS` или `[test] FAIL` и закрывает игру. Не включайте его в релиз.

Для быстрых экспериментов без перезапуска игры в sotf-mods-skill есть **live bridge** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): мод для разработки, который загружает свежую dll с экспериментом в запущенную игру примерно за 5 секунд. Он запускает только эксперименты; сам ваш мод по-прежнему требует перезапуска.

### Что тестировать

- Новый мир и существующее сохранение.
- Сохранение, выход на рабочий стол и загрузку; затем сохранение, выход в главное меню и загрузку. Они ведут себя по-разному.
- Полный инвентарь, смерть, ночь, пещеру, если вашу функцию можно там использовать.
- Другой язык (потом переключите обратно).
- Изменение настроек во время игры.
- Сессию от 10 до 15 минут без исключений в логе. Некоторые падения проявляются только со временем.

### Тесты мультиплеера

Нужны хост и клиент: друг, второй компьютер или второй аккаунт Steam. В каждом релизе проверяйте:

- клиент видит всё, что видит хост, и наоборот;
- клиент может **пользоваться** функцией, а не только смотреть на неё;
- клиента не отключает при входе в сохранение, где уже есть ваши объекты;
- после сохранения и перезагрузки на стороне хоста ничего не дублируется и не теряется;
- ни в одном логе нет ошибок.

Подробнее: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Качество и доводка

За первую минуту игроки решают, ощущается ли мод частью игры. В Sons of the Forest почти нет HUD и нет магии, придерживайтесь этого.

- **Показывайте, а не сообщайте.** Никаких сообщений «Предмет размещён!» или «Мод загружен». Показывайте состояние в мире: ящик, который заполняется, механизм, который гудит, свет, который загорается.
- **Никаких магических механик.** Всё происходит по причине, которую видит игрок (предмет в слоте, провод, вода, прошедшее время), а не потому, что так сказало меню. «Построй и используй» лучше, чем «нажми K, чтобы получить предметы».
- **Используйте ресурсы самой игры**: ванильные модели, звуки FMOD, частицы, иконки взаимодействия, коврик крафта, книгу чертежей. Они бесплатно совпадают со стилем графики и освещением.
- **Называйте вещи так, как это делает игра**: коротко и конкретно («Compost Bin», а не «Advanced Organic Recycler 3000»), с переводом и английским запасным вариантом.
- **Клиенты получают функцию целиком.** Что видит один игрок, видят все.
- **Мало настроек, хорошие значения по умолчанию.** Используйте страницу настроек SDK и собственные действия ввода игры.
- **Будьте надёжны.** Никогда не выбрасывайте исключения из хука или цикла обновления: перехватите ошибку, запишите её в лог один раз и продолжайте работу. Удаление мода никогда не должно портить сохранение.
- **Минимальная нагрузка.** Никакой стоимости кадра в простое, никаких зависимостей, которые игрокам придётся искать.
- **Пишите для игроков.** В README сказано, что делает мод, как им пользоваться в игре, какие у него настройки, языки, поддержка мультиплеера и как его установить ([шаблон](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Скриншоты показывают функцию в мире, при хорошем освещении, без чьих-либо имён в Steam.
- **Держите код небольшим и понятным**: одна функция на файл, понятные имена, без мёртвого кода и остатков тестов.

Подробнее: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Подготовка релиза

1. Увеличьте `version` в `manifest.json`.
2. Соберите через `dotnet build -c Release`. Zip записывается в `ReleaseBuild/MyMod.zip`.
3. Проверьте zip. Он должен распаковываться прямо в папку игры:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Никаких `.pdb`, interop-dll, `0Harmony.dll`, UnityExplorer и тестовых модов.
- В csproj должно быть `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (в шаблонах это уже есть). Без этого dll содержит полный путь к папке сборки, в котором есть ваше имя пользователя Windows.
- Изображения и другие файлы можно встроить в dll (`<EmbeddedResource Include="Assets\icons.png" />`) и загружать через `AssetLoaders.LoadTextureFromAssembly`.

Подробнее: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Публикация на SOTF Mods

SOTF Mods это место, где игроки находят и скачивают моды для RedLoader. У мода есть **страница** (название, описание, изображения, теги) и **версии** (zip и список изменений).

### Первая страница мода

[Создайте аккаунт](/register), затем [загрузите новый мод](/dashboard/new/mod). Подготовьте:

- название и краткое описание в одно-два предложения, где упомянута поддержка мультиплеера;
- описание (подойдёт ваш README без заголовка и изображений);
- скриншоты (первый станет миниатюрой);
- категорию, теги и лицензию;
- роль в мультиплеере: нужен каждому игроку или только на стороне клиента;
- zip и первый список изменений.

Сайт читает `manifest.json` из вашего zip: `id` становится id мода на сайте, а `version` его первой версией. Новые страницы проверяет модератор, прежде чем они станут публичными.

### Обновления

Загрузите новый zip как новую версию того же мода из раздела [ваши моды](/dashboard/mods) в панели управления. Сохраните тот же `id` и увеличьте `version`: загрузка как нового мода не пройдёт, потому что id уже занят. Пишите список изменений **для игроков**, короткими пунктами о том, что изменилось для них:

```text
- Компостные ящики теперь показывают, насколько они заполнены.
- Исправлено: клиенты не могли открыть ящик в мультиплеере.
```

Никаких имён классов и никакого «отрефакторил код».

### Публикация из скриптов (необязательно)

У сайта есть API для авторов: создайте API-ключ на [странице API](/dashboard/api) в панели управления и прочитайте [руководство по API для авторов](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) загружает версию, а [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) создаёт новую страницу мода как черновик, показывает проверки сайта и отправляет её только по вашей команде. Оба скрипта берут API-ключ из переменной окружения `SOTF_API_KEY`. Никогда не вставляйте ключ в файл, командную строку или коммит.

### Открытый исходный код (рекомендуется)

Публичный репозиторий на GitHub с исходниками, README, LICENSE (часто MIT) и списком изменений помогает игрокам доверять моду, а другим моддерам учиться. Перед каждым push проверяйте, что там нет ничего личного: API-ключей, путей внутри папки пользователя Windows, email, имён в Steam, сохранений, логов, `*.csproj.user`. Используйте [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Подробнее: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# После релиза: поддержка

### Версии и совместимость

- SemVer: patch (`1.0.1`) для исправлений, minor (`1.1.0`) для новых функций, major (`2.0.0`), когда сохранения или настройки меняются несовместимо.
- **Никогда не меняйте** id предмета, id рецепта, id префаба, имя сохранения или ключ настройки после релиза. От них зависят сохранения и настройки игроков. Вместо этого добавляйте новые.
- Когда меняется формат сохранения, увеличьте его `Version` и при загрузке преобразуйте старые данные, а не выбрасывайте их.

### Сообщения об ошибках

Просите в таком порядке:

1. `<GameDir>/_Redloader/Latest.log` из той сессии, где возникла проблема. Он перезаписывается при следующем запуске, поэтому его нужно скопировать до перезапуска. Игроки могут поделиться им по приватной ссылке через [Поделиться логами](/logs).
2. Список модов и их версии.
3. Одиночная игра или мультиплеер? Хост, клиент или выделенный сервер?
4. Что они делали прямо перед этим.

В логах могут быть имя игрока в Steam и пути: не вставляйте их в публичные issues.

### Когда обновляется игра или RedLoader

1. Дайте RedLoader заново сгенерировать interop при следующем запуске.
2. Пересоберите все моды. Ошибки компиляции покажут переименованные или удалённые члены.
3. Заново проверьте хуки. Метод, который раньше вызывался, теперь может быть встроен.
4. Проверьте id, от которых вы зависите.
5. Опубликуйте исправленные версии и укажите в списке изменений, для какой версии игры они исправлены.

Если обновился сам RedLoader, сначала прочитайте его release notes (0.8.0 был полностью переписан) и повышайте `loaderVersion`, только если вам нужна новая версия.

### Завершение поддержки мода

Напишите об этом на странице мода и в README, оставьте последнюю рабочую версию доступной для скачивания и сохраните возможность читать её данные сохранений.

Подробнее: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Решение проблем

| Симптом | Вероятная причина | Решение |
| --- | --- | --- |
| На титульном экране нет кнопки MODS | RedLoader не загружается | Проверьте, что `version.dll` лежит рядом с exe игры. Некоторые обновления Windows ломают загрузку (issue #48 в RedLoader). Проверьте антивирус. |
| Первые запуски длятся около 9 минут | Защитник проверяет 235 сгенерированных dll | Добавьте `<GameDir>` в исключения Защитника. |
| Вашего мода нет в списке MODS | Манифест отсутствует или лежит не в той папке, либо `loaderVersion` выше установленного загрузчика | `Mods/MyMod.dll` и `Mods/MyMod/manifest.json` с совпадающими именами, `loaderVersion` `0.8.6`. |
| Не загружается на выделенном сервере | `platform` равно `Client` | Укажите `Universal`. |
| Консольная команда ничего не делает | Метод не `static` или вы в мультиплеере без читов | Сделайте его `static`. В мультиплеере консоли нужны читы. |
| Ваш предмет пропадает из инвентаря после загрузки | Зарегистрирован слишком поздно | Регистрируйте в `OnSdkInitialized` и `OnBeforeLoadSave`. |
| Патч Harmony не срабатывает | Метод встроен (`CallerCount(0)`) или вы пропатчили не ту перегрузку | Убедитесь через строку в логе, затем патчьте вызывающий метод. |
| `NotSupportedException: Method unstripping failed` | Этот метод Unity вырезан из игры | Используйте альтернативу. |
| Сравнение двух объектов через `==` не срабатывает, `Contains` не находит | Обёртки Il2Cpp | Сравнивайте `GetInstanceID()` или `.Pointer`. |
| Игра падает через несколько минут после установки вашего строения или при открытии инвентаря | Один из двух багов сборщика мусора в SonsSdk 0.8.6 | Примените исправления из [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| После закрытия вашей панели все клавиши остаются заблокированными | Баг SUI с блокировкой ввода | См. [раздел о UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) в сборнике рецептов. |
| Клиент подключается и сразу отключается | Один из ваших id префабов Bolt не зарегистрирован, пока клиент загружается | Регистрируйте из prefix-хука на `PrefabDatabase.Find` (см. [Мультиплеер](#multiplayer)). |
| После входа клиент видит дубликаты ваших объектов | Данные мира загружены из собственного сохранения клиента | Выходите из `Load` сразу, если `BoltNetwork.isClient`. |
| Клиенты видят функцию, но не могут ей пользоваться | Действие выполняется только локально на хосте | Отправляйте запрос хосту (см. [Мультиплеер](#multiplayer)). |
| Игра подтормаживает каждую секунду | Периодическое сканирование сцены | Используйте хуки и списки (см. [Производительность](#performance)). |
| Иконка взаимодействия не появляется | `refresh` не был `true` или игрок отключил GUI | `CreateLinkUi(..., true)`. Если GUI отключён в настройках игры, никакие подсказки модов не появятся. |
| Название предмета отображается как ключ или неверное множественное число | Не хватает записей локализации | `ItemsTable.AddEntry` для `I_<id>` и `I_<id>_PLURAL`. |
| Ваше имя пользователя Windows есть внутри dll | Сборка Release встраивает путь к pdb | `DebugType none` в Release. |
| После теста игра открывается на другом языке | Тест изменил общую настройку языка | Верните её и вызовите `PlayerPrefs.Save()`. |
| Игра падает, а в `Latest.log` ничего полезного | Нативное падение | Проверьте `ErrorLog.log`, `Player.log` и журнал «Приложение» в Просмотре событий Windows (события 1000 и 1026). |

# Учитесь на настоящих модах

У этих пяти модов открытый исходный код (MIT), и они следуют всему, что описано в руководстве. Чтение настоящего рабочего кода быстрее всего учит.

| Мод | Что он показывает |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Клонированные инструменты с составными моделями, повторное использование ванильного строения, собственные чертежи, перехват котелка, рост и погода, сетевая логика с управлением на хосте и возвратом ресурсов, 16 языков |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Мини-игра рыбалки: предметы и модели в руке, определение воды и волн, леска, зацикленные звуки FMOD, подставка для трофея, синхронизация только визуала, поддержка выделенных серверов |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Управление ИИ NPC, ходьба на root motion, позы, сумка для передачи предметов, приказы через тактипад, верёвка, снимки состояния и запросы в мультиплеере |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Предметы с собственными иконками, строение по чертежу, электричество и проводка, повторное использование настоящего игрового устройства, префабы Bolt, состояние мира под управлением хоста |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Полноценный 2D-интерфейс: canvas, TextMeshPro, прокрутка, перетаскивание, крафт из кода, перехват клавиши инвентаря, 16 языков |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) перечисляет все приёмы этих модов со ссылками на конкретный файл и метод.

Ресурсы сообщества:

- [Документация RedLoader](https://tonimacaroni.github.io/RedLoader/)
- [Уроки сообщества](https://imaxel0.github.io/sotf-mods-tutorials/) (главы о SUI, AssetBundles и Harmony). Учтите: `LocalPlayer` находится в `TheForest.Utils`, отладочные команды должны быть `static`, а ручное добавление `Sons.dll` с шаблоном не нужно.

Если вы работаете с ИИ-агентом для программирования, дайте ему [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): там те же знания, изложенные для агентов.

# Глоссарий

| Термин | Значение |
| --- | --- |
| **IL2CPP** | Способ Unity поставлять C# в виде нативного кода. Из-за него код игры нельзя прочитать. |
| **Interop, обёртки** | Сгенерированные классы C#, которые повторяют классы игры и передают вызовы в нативный код. |
| **RedLoader** | Загрузчик модов для Sons of the Forest. |
| **SonsSdk** | SDK RedLoader для этой игры: `SonsMod`, события и вспомогательные функции для предметов, сохранений, UI и сети. |
| **Harmony, prefix, postfix** | Библиотека для хуков, код, который выполняется до метода игры, и код, который выполняется после него. |
| **Bolt** | Сетевая библиотека игры для мультиплеера. |
| **Хост, клиент, выделенный сервер** | Игрок, который создаёт игру, игрок, который подключается, сервер без локального игрока. |
| **Управление на хосте** | Общее состояние меняет только хост; клиенты отправляют запросы. |
| **`NetEvent`, пакет** | Собственное сетевое сообщение из SonsSdk. |
| **Bolt entity, id префаба** | Сетевой объект и номер, который обозначает его тип у каждого игрока. |
| **`ItemData`** | Описание предмета: id, названия, флаги, модели. |
| **Layout item group** | Модель предмета на коврике инвентаря или крафта. |
| **Чертёж, crafting node** | Строение из книги чертежей и его призрачный макет, который игрок заполняет ингредиентами. |
| **LinkUi** | Иконка взаимодействия в игре (клавиша, показанная на объектах). |
| **Событие FMOD** | Звук игры с именем вроде `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | Лог RedLoader для текущей сессии, в `<GameDir>/_Redloader/`. |
| **SemVer** | Номера версий в формате major.minor.patch. |

# Чек-лист релиза

Копируйте его в каждый релиз.

- [ ] Работает в одиночной игре, на хосте и на клиенте, и клиент может пользоваться функцией, а не только видеть её.
- [ ] Клиента не отключает при входе в сохранение, где уже есть ваши объекты.
- [ ] Сохранение, выход и загрузка, затем сохранение, выход в меню и загрузка: ничего не дублируется и не теряется.
- [ ] Нет исключений в `Latest.log` после сессии от 10 до 15 минут.
- [ ] Нет заметной стоимости кадра в простое и периодических подтормаживаний.
- [ ] Нет спама текстом в HUD; состояние показано в мире ванильными иконками, звуками и моделями.
- [ ] Каждая видимая строка переведена, с английским запасным вариантом.
- [ ] Применены исправления падений SDK, если вы используете собственные чертежи или `ItemBuilder.AddInventoryItem`.
- [ ] `version` увеличена, `loaderVersion` `0.8.6`, `platform` указан правильно, `id` не изменился.
- [ ] Структура zip правильная: нет pdb, нет interop-dll, нет локальных путей в dll.
- [ ] Написаны README и список изменений для игроков.
- [ ] Удалены тестовые моды, моды для разработки и тестовые сохранения; настройки игры восстановлены.
- [ ] Перед push репозиторий проверен на ключи, пути, email и имена в Steam.
