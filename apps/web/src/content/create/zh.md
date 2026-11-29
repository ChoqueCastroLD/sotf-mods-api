---
title: "制作 Sons of the Forest 模组：完整指南"
description: "用 RedLoader 和 SonsSdk 制作 Sons of the Forest 模组，内容涵盖环境搭建、第一个模组、Harmony、Il2Cpp、多人游戏、测试、打包，以及在 SOTF Mods 上发布。"
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

本指南带你从零开始，做出一个完善、支持多人游戏、玩家可以从 SOTF Mods 下载的模组，然后告诉你如何让它持续可用。第一次请按顺序阅读，之后可以直接跳到需要的部分。

你需要能看懂基础的 C#。你不需要了解 Unity 内部机制、逆向工程或网络编程：每个概念第一次用到时，指南都会解释。

本文所有内容都已在 **RedLoader 0.8.6** 和当前 Steam 版游戏上核实过。每个部分更深入、更技术化的版本在 [sotf-mods-skill 仓库](https://github.com/ChoqueCastroLD/sotf-mods-skill) 中，链接放在每节末尾。

如果你想先看完整流程，简要版本如下：

1. 安装游戏、[RedLoader](#setup) 和 .NET SDK。
2. 用模板创建项目，[构建你的第一个模组](#first-mod)。大约需要十分钟。
3. 用 dnSpyEx 和 UnityExplorer 找到你需要的游戏类，并[用 Harmony 给它们加 Hook](#harmony)。
4. [让它支持多人游戏](#multiplayer)，并在真实联机中[测试](#testing)。
5. [打包 zip](#packaging)，然后[在 SOTF Mods 上发布](#publishing)。

# Sons of the Forest 模组的工作原理

Sons of the Forest 是用 **IL2CPP** 构建的 Unity 游戏：开发者的 C# 代码被转换成 C++，再编译成本机机器码（`GameAssembly.dll`）。这带来两个你会一直碰到的后果：

- **没有可读的游戏 C# 代码**。你能看到类、字段和方法的名字，但看不到方法具体做了什么。
- 你的 C# 代码不能直接和本机代码通信，而是要通过 **interop 包装类**：自动生成的 C# 类，名字和游戏中的类相同，它们的方法会把每次调用转发给本机游戏代码。

模组制作依靠以下四个组件：

| 组件 | 说明 |
| --- | --- |
| **RedLoader** | 模组加载器，是 MelonLoader 的分支。游戏启动时它被注入游戏，为游戏代码生成 interop 包装类，并加载你的模组。 |
| **SonsSdk** | RedLoader 为这款游戏提供的 SDK。它提供模组基类（`SonsMod`）、生命周期事件，以及物品、存档、设置、UI、声音、蓝图和网络方面的辅助功能。 |
| **HarmonyX** | 用于 Hook 游戏方法的库，让你的代码在方法之前或之后运行，或者替换方法。它随 RedLoader 一起提供。 |
| **Photon Bolt** | 游戏的多人游戏库。多人模组通过 SonsSdk 的数据包辅助功能使用它。 |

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

这个平台已经稳定：游戏最后一次内容更新是在 2025 年 1 月 15 日，RedLoader 0.8.6（2025 年 2 月）是最后一个版本。你今天学到和做出的东西会一直可用，除非其中一方再次更新（参见[发布之后](#maintenance)）。

# 配置你的电脑

### 游戏

从 Steam 安装 Sons of the Forest。默认文件夹是：

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

本指南把它称为 `<GameDir>`。如果你把游戏装在别处，凡是看到 `<GameDir>` 的地方都换成你的路径。

### RedLoader

1. 从 [RedLoader 发布页](https://github.com/ToniMacaroni/RedLoader/releases) 下载 `Redloader.zip`。
2. 把它解压到 `<GameDir>`。现在游戏 exe 旁边会有 `_Redloader` 文件夹、`version.dll` 和 `doorstop_config.ini`。
3. 启动游戏。第一次启动会生成 interop 包装类（235 个 dll），需要几分钟。如果耗时明显更长（大约 9 分钟），说明 Windows Defender 正在扫描每个生成的 dll：请在 Defender 中为 `<GameDir>` 添加排除项。
4. 现在标题画面上应该会出现 **MODS** 按钮，说明 RedLoader 已经正常工作。

[RedLoader 文档](https://tonimacaroni.github.io/RedLoader/) 中链接的 RedManager 安装器也能完成同样的操作，还可以安装额外组件。玩家按照我们[安装指南](/install)中的相同步骤操作。

如果想在游戏运行时看到日志窗口，在 `<GameDir>/UserData/_Redloader.cfg` 中设置 `show_console = true`。

### 开发工具

| 工具 | 用途 |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 或更新版本 | 构建你的模组。模组的目标框架是 `net6`，更新的 SDK（最高到 10）都能正常构建。 |
| C# 编辑器 | Visual Studio、Rider，或装了 C# 扩展的 VS Code。能打开 `.csproj` 的都可以。 |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | 在窗口中浏览游戏的类、字段和方法签名。 |
| `ilspycmd`（`dotnet tool install -g ilspycmd`） | 反编译 SonsSdk 和 RedLoader。它们是普通的 C#，所以你能准确看到每个辅助功能做了什么。 |
| UnityExplorer_Sons 4.9.4（可选） | 游戏内检查器：浏览运行中的对象，读取和修改字段，执行 C#。按 F7 开关。仅用于开发，绝不要让你的模组依赖它。 |
| Git 和 GitHub 账号（可选） | 版本管理和公开的源码仓库。 |
| Python 3（可选） | 只有想用脚本发布时才需要（参见[发布](#publishing)）。 |

### 文件位置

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

存档、Unity 自己的日志（`Player.log`）和游戏设置位于 `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`。单人游戏的存档栏位是 `Saves\<steamid>\SinglePlayer\` 中带编号的文件夹。

更多内容：[01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md)。

# 你的第一个模组

### 创建项目

有两种方式，任选其一。

**A. 官方模板**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` 是你的游戏文件夹，`-c false` 会去掉模板中的注释。然后：

- 如果暂时不需要设置或 UI，删除 `Config.cs`、`MyModUi.cs` 和 `run` 文件夹；
- 删除 `manifest.json` 中的 `$schema` 一行（那个 URL 会返回 404）；
- 不要把 `MyMod.csproj.user` 提交到 git，因为它保存了你本地的游戏路径。

**B. sotf-mods-skill 的模板**

把 [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) 中的文件复制到新文件夹，并把所有地方的 `MyMod` 改名：文件名、命名空间、清单中的 `id`，以及 `Net.cs` 中的网络 id。把 `gitignore.template` 改名为 `.gitignore`。这个项目构建时没有任何警告，并且已经包含本指南后面用到的存档、更新循环和多人游戏写法。

### 编写代码

把模组类替换成下面的代码：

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

每一行的作用：

- `SonsMod` 是 RedLoader 要找的基类。
- `HarmonyPatchAll = true` 会自动应用项目中的所有 Harmony 补丁（参见 [Harmony](#harmony)）。
- `OnSdkInitialized` 在标题画面准备好时运行一次。`OnGameStart` 在每次世界加载完成时运行。
- `RLog.Msg` 写入 `_Redloader/Latest.log`。每行都以你的模组名开头，方便查找。
- `[DebugCommand]` 添加一条控制台命令。这个方法**必须是 `static`**。392 是木棍的物品 id。

### 构建并运行

```text
dotnet build
```

构建会把 `MyMod.dll` 复制到 `<GameDir>/Mods/`，把 `manifest.json` 复制到 `<GameDir>/Mods/MyMod/`。然后：

1. 启动游戏。你的模组会出现在标题画面的 **MODS** 菜单中。
2. 打开 `<GameDir>/_Redloader/Latest.log`，查找 `[MyMod] SDK ready`。
3. 读取一个世界。日志中会出现 `[MyMod] world loaded`。
4. 按 **F1** 打开控制台，输入 `givesticks` 并按回车。物品栏里会多出五根木棍。

**模组不支持热重载。** 每次修改后：关闭游戏，构建，再重新启动。

想更快进入世界，可以在 Steam 中给游戏的启动选项加上 `--savegame <slot>`（右键点击游戏，选择属性，再找到启动选项）。`<slot>` 是单人存档的文件夹名。请单独建一个测试用的存档，绝不要在你在意的存档上测试。

常用的构建方式：

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

更多内容：[02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md)。

# 模组的结构

### 文件

| 文件 | 作用 |
| --- | --- |
| `MyMod.csproj` | 项目文件。以 `Private=false` 引用 `<GameDir>` 中的 RedLoader、SonsSdk、Harmony 和游戏 interop dll，因此它们都不会被复制到你的构建输出中。 |
| `Directory.Build.targets` | 每次构建后把模组复制到游戏中。在 Release 模式下还会生成玩家安装用的 zip。 |
| `manifest.json` | 告诉 RedLoader 你的模组是什么。 |
| `MyMod.cs` | 模组类。 |
| 其他 `.cs` 文件 | 模组变大后，每个功能一个文件。 |

绝不要提交或发布 `_Redloader/Game` 中的 interop dll。它们是在每位玩家的电脑上生成的。

### 清单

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

- RedLoader 读取 `Mods/<dll name>/manifest.json`，所以文件夹名必须和 dll 名一致。
- `id` 必须唯一，不含空格，发布后不能再改。SOTF Mods 用它识别你的模组：新版本必须保留同一个 `id`，新模组不能使用已被占用的 `id`。
- `version` 遵循 SemVer（`1.2.3`）。
- `loaderVersion` 会被检查：要求的加载器版本高于已安装版本的模组会被拒绝加载。请使用 `0.8.6`。
- `platform`：`Client`（默认值）不会在专用服务器上加载，`Server` 不会在玩家的游戏中加载，`Universal` 两边都会加载。
- `dependencies` 列出你的模组运行所必需的其他模组 id。没有依赖就省略这一项。

### 生命周期

| 阶段 | 运行时机 | 用途 |
| --- | --- | --- |
| 构造函数 | 模组被加载时 | 设置 `HarmonyPatchAll = true` 之类的标志，不做别的 |
| `OnInitializeMod()` | 很早，任何游戏对象存在之前 | 创建设置项 |
| `OnSdkInitialized()` | 在标题画面运行**一次** | 注册物品、声音、存档、网络数据包、设置界面 |
| `OnGameStart()` | **每次**读取世界时 | 需要玩家存在的、针对每个世界的初始化 |
| `OnSonsSceneInitialized(scene)` | 每个游戏场景（`Title`、`Loading`、`Game`） | 玩家回到标题画面时重置你的状态 |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | 存档即将读取之前 | 注册存档需要找到的所有内容（你的物品） |

以下三个时机问题造成了大部分新手 bug：

- 物品栏、蓝图书或菜单打开时，过场动画期间（开场动画约 45 秒）以及死亡后，**`LocalPlayer.IsInWorld` 都是 false**。必须持续运行的逻辑（计时器、机器）不能依赖它。
- **`OnSdkInitialized` 在专用服务器上永远不会运行**，因为服务器没有标题画面。把注册逻辑放进一个第二次调用时什么都不做的 `Setup()` 方法，并在 `OnSdkInitialized`、`OnBeforeLoadSave` 和 `OnGameStart` 中都调用它。
- **静态字段会保留下来**，回到标题画面再读取另一个世界时也不会清空。请在 `OnSonsSceneInitialized(ESonsScene.Title)` 中重置它们，否则一个世界的数据会混进下一个世界。

[`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) 中的骨架代码演示了这三点：一个可重复调用的 `Setup()`，在标题画面重置，一个存档，以及一个每秒运行四次、不会让游戏崩溃的更新循环。

更多内容：[03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md)。

# 摸清游戏代码

你的大部分时间会花在这里：找出哪个类负责什么。interop dll 中**只有名字和签名**。方法体只是调用本机代码的存根，所以反编译器能告诉你有哪些东西，却看不出它们怎么工作。

黄金法则：**绝不调用你没亲眼见过的 API**，无论是在转储中还是在运行中的游戏里。听起来合理的名字往往是错的。例如，玩家是 `TheForest.Utils.LocalPlayer`，而不是 `Sons` 命名空间里的某个类。

### 阅读签名

- 用 **dnSpyEx** 打开 `<GameDir>/_Redloader/Game` 中的 dll。大部分玩法代码在 `Sons.dll` 中；也可以看看 `Sons.Item`、`Sons.Construction`、`Sons.Gui`、`Sons.Electricity`、`Sons.Weapon`、`Sons.Ai.Vail`、`Sons.Multiplayer`、`Endnight` 和 `bolt`。
- 也可以用 [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) 中的 TypeDump 工具在命令行快速搜索：某个类型的成员、名字包含某个词的类型、具有特定名字的方法。
- 游戏类的私有字段会以同名公共属性的形式出现（`_recipeDatabase`），所以你可以读写它们。
- 每个 interop 方法都有 `[CallerCount(n)]` 特性。**`CallerCount(0)` 是一个警告**：本机代码可能从不直接调用这个方法（它被内联到了调用方中），所以对它的 Hook 可能永远不会触发。

### 观察运行中的游戏

- **UnityExplorer**（F7）显示实时场景，包括游戏在场景之间保留的对象。用它查看一个对象是怎么组成的（哪个子对象带碰撞体、模型、网络组件），并在游玩时读取字段值。
- 控制台的 SDK 命令也有帮助：`dump items` 会把所有物品写入 `<GameDir>` 中的一个文本文件。
- 想知道某段代码*何时*运行，或者某个操作期间某个值*是什么*，就写一个**探针**：一个记录调用及其参数的小型 Harmony 补丁。在游戏中执行该操作，然后阅读日志。

### 阅读 SDK

SonsSdk 和 RedLoader 是普通的托管 C#。反编译它们（`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`），就能准确看到某个辅助功能做了什么、某个事件何时触发。

### 记下来

在项目里放一个笔记文件，记录你核实过的每个事实：类型、字段、它的作用，以及你是怎么验证的。这是避免重复花一小时搜索的最省事的办法。

更多内容：[06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md)。

# 用 Harmony 修改游戏

Harmony 让你的代码在游戏调用某个方法时运行：

- **postfix** 在方法之后运行，可以读取或修改返回结果；
- **prefix** 在方法之前运行，返回 `false` 可以跳过原方法。

在构造函数中设置 `HarmonyPatchAll = true` 后，所有标记了 `[HarmonyPatch]` 的类都会在模组加载时应用。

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

`__instance` 是运行该方法的对象。参数可以按名字获取，返回值则通过 `ref T __result` 获取。

规则：

- **先过滤。** Hook 会对该类型的每个对象运行，包括原版对象和其他模组的对象。在第一行就检查这是不是*你的*物品或对象，其他一律不动。
- **高频方法上的 Hook 要尽量精简。** 每次调用都要从本机代码跨到你的代码。不要分配内存，不要做搜索。
- **如果补丁从不触发**，该方法可能被内联到了调用方中（`CallerCount(0)`）。先用日志确认，再改为给调用方打补丁。
- 名字是自动生成的方法（显式接口实现）要用字符串名打补丁，例如 `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`。
- 使用 prefix 和 postfix。Transpiler 修改的是包装类的代码，而不是本机代码，所以效果不会符合你的预期。

更多内容：[05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony)。

# Il2Cpp：能帮你省下好几个小时的规则

“能编译但会崩溃”几乎总是意味着违反了下面的某条规则。

1. **包装类不是对象本身。** `GetComponent`、`transform.parent` 和列表索引器每次都会返回一个*新的*包装类实例。对同一个对象，`a == b` 也可能是 false，而 `HashSet`、`Dictionary` 的键、`Contains` 和 `Distinct` 比较的都是包装类。请用 `GetInstanceID()` 或 `.Pointer` 来比较和作为键。
2. **空值检查用 Unity 的 `==`。** 已销毁的 Unity 对象不是 C# 的 null：要写 `if (go == null)`，不要写 `go is null` 或 `go?.x`。
3. **用 `TryCast<T>()` 做类型转换。** C# 的 `is` 和 `as` 只认包装类声明的类型。一个实际上是 `ItemRenderable` 的 `Component` 需要用 `c.TryCast<ItemRenderable>()`（不是该类型时返回 null）。
4. **游戏的集合是 Il2Cpp 集合**（`Il2CppSystem.Collections.Generic.List<T>`）。`foreach` 可以用；要用 LINQ，先把它们复制到普通的 `List<T>` 中。
5. **委托要显式转换**：`button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`。游戏的事件以 `add_X` 和 `remove_X` 方法的形式提供。
6. **用 `new X()` 创建 Il2Cpp 结构体**，绝不要用 `default`：`default` 什么也没包装，游戏读取时会抛出异常。
7. **协程**就是普通的 `IEnumerator` 方法，用 `.RunCoro()`（来自 `RedLoader`）启动。`yield return null` 等待一帧。生成某个东西后需要“等一帧”时，就这样做。
8. **在副本未激活时修改它。** 对激活状态的预制体调用 `Object.Instantiate` 会立即运行它的 `Awake`，用的还是原始值。先在未激活的父对象下实例化，修改字段，再激活。
9. **避免自己写 MonoBehaviour 类。** 注入的类对游戏的垃圾回收器不可见：只被它们引用的对象会被释放，几分钟后游戏会发生本机崩溃。请使用由更新循环驱动的普通 C# 类，把游戏对象放在静态列表中，并用 Hook 来得知对象何时出现。
10. **有些 Unity 方法已从游戏中剥离**，即使代码能编译。调用它们会抛出 `NotSupportedException: Method unstripping failed`。先试一次，并准备好备用方案。
11. **每次 interop 调用约耗时 1 µs。** 在循环中要缓存读取到的值。

更多内容：[05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md)。

# 常用功能

大多数模组都会用到的功能的简要版本。每一项都链接到[实用手册](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md)中经过验证的做法，[示例模组](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md)则展示了每一项在已发布模组中的实际用法。

### 玩家与物品栏

`TheForest.Utils.LocalPlayer` 是本地玩家：`Transform`、`MainCamTr`（摄像机）、`Inventory`、`Vitals`、`IsInWorld`。

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

物品栏满了时，`DropFakeItem(id, n)` 会把多出来的物品作为可拾取物掉在地上。物品数据来自 `ItemDatabaseManager.ItemById(id)`。常用 id：木棍 392，石头 393，绳子 403，电线 418，胶带 419，鱼 436，烹饪锅 517。SDK 中的 `ItemTools.Identifiers` 为每个原版物品都提供了命名常量。

### 你自己的物品

外观最好的物品是**原版物品的克隆**，再换上新的 id、名称和描述：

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

- 在 `OnSdkInitialized` **和** `OnBeforeLoadSave` 中都注册它，并用 `ItemTools.IsItemRegistered(MyId)` 做判断。如果只在 `OnGameStart` 中注册，从冷启动读取存档时，物品会从物品栏中消失。
- 选择远离原版 id（全部小于 1000）和其他模组 id 的数字。发布后绝不要再改。
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` 是快捷做法：它会克隆一根羽毛，并使用你自己的图标。
- 物品要能被*看见*，还需要模型：物品栏垫上的、手中的（本地玩家和远程玩家）以及世界中作为可拾取物的。每种在实用手册的[物品章节](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items)中都有对应做法。

### 制作配方

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

只构建一次，如果配方数据库中已经有产出你物品的配方就跳过：回到标题画面后配方依然存在。产物在制作垫上也需要一个模型（[制作](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)）。

### 可建造结构（蓝图）

SonsSdk 的 `CustomBlueprintManager` 能把一个模型变成蓝图，玩家可以从蓝图书中放置它，并像原版结构一样逐块建造。模型中每个带有 `StructureCraftingNodeIngredient` 的部件就是玩家要添加的一份材料。

有两件事是必须的：

- **SDK 崩溃修复**：SonsSdk 0.8.6 有一个 bug，某个内部列表会被释放，放置结构时游戏会崩溃。修复只需一行代码，把那个列表保存在静态字段中；
- 注册必须**在结构从存档加载之前**完成，多人游戏中则要在服务器发送结构之前完成。

这两点都在[自定义蓝图结构](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures)中。Bring the Printer 和 Garden Beds（其中的堆肥箱）是完整的示例。

### 声音

游戏使用 FMOD，约有 5700 个声音事件。在加入自己的音频之前，先复用这些：

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

循环音效、音高、查找事件名称以及使用你自己的声音文件（`SoundTools`）都在[声音](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound)中。

### 粒子与特效

`ImpactEffectManager.SpawnSurfaceImpactObject` 会生成游戏自带的泥土、水花、火花和木屑撞击效果。你也可以在代码中用原版材质构建 `ParticleSystem`（[粒子](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)）。

### 输入

读取游戏自己的操作，这样玩家修改过的按键绑定也会生效：

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` 是鼠标左键，`SecondaryAction` 是右键，`Take` 是按下 E，`Open` 是按住 E，`Reload` 是 R（[输入](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)）。

### 交互提示

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` 会在对象上显示游戏自带的按键图标，和玩家在原版可拾取物和门上看到的一样。最后一个参数要传 `true`，否则什么也不会显示。id 和自定义图标：[LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui)。

### 设置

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

在 `OnInitializeMod` 中调用 `Config.Init()`，然后在 `OnSdkInitialized` 中调用 `SettingsRegistry.CreateSettings(this, null, typeof(Config));`。玩家会在 **MODS** 下看到一个设置页面，设置保存在 `UserData/MyMod.cfg`。发布后绝不要重命名配置键。

### 保存你的数据

在模组类上实现 `ICustomSaveable<T>`，并用 `SonsSaveTools.Register(this)` 注册一次：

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

- 数据以 JSON 形式保存在存档中。请使用简单类型（数字、字符串、列表、小型类），绝不要用 Unity 对象。
- 保留一个 `Version` 字段，以便以后迁移旧存档。
- `IncludeInPlayerSave => false` 表示世界数据，由主机保存。`true` 表示每位玩家各自的数据，例如玩家携带的东西。
- 重复注册会抛出异常，所以要放在可重复调用的 `Setup()` 中。
- `isClient` 检查在多人游戏中很重要（参见[多人游戏](#multiplayer)）。

### 多语言

游戏提供 16 种语言。为你支持的每种语言给物品起正式的名字，并以英语作为回退：

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

当前语言是 `LocalizationSettings.SelectedLocale?.Identifier.Code`。蓝图书的页面标题和结构名称也是在 **Items** 表中查找的。没有复数条目时，游戏只会在名字后面加一个“s”（[本地化](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)）。

### 自定义 UI

SonsSdk 自带 **SUI**，一个用于面板和设置的 UI 工具包，你也可以自己构建 Unity UI（canvas、TextMeshPro）。做第一个面板之前，先读实用手册的 [UI 章节](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui)：`RegisterNewPanel(id, true)` 有一个输入锁定 bug，面板关闭后所有按键仍处于锁定状态，修复方法就写在那里。Quick Inventory 是一个完整的 2D UI 示例。

# 多人游戏

玩家期望能联机合作。只能单人使用、给客户端阉割版功能，或者会让玩家掉线的模组，最后都会收到差评。

### 角色

| 你的身份 | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| 单人游戏 | false | false | false |
| 主机 | true | true | false |
| 专用服务器 | true | true | false（且没有本地玩家） |
| 客户端 | true | false | true |

“由我负责吗？”的判断是 `!BoltNetwork.isClient`：在单人游戏、主机和专用服务器上都为 true。请用它，而不是 `isServer`，否则功能在单人游戏中无法使用。

### 可行的设计：以主机为准

1. **主机掌管状态**：位置、内容、计时器、存档数据。
2. **客户端向主机发送请求。** 主机检查请求，执行后把结果广播出去。
3. **每位玩家根据收到的状态在本地运行视觉效果**：模型、粒子、声音。
4. **发送完整状态，而不是变化量。** “这个箱子里有 7 个”在消息丢失或重复时依然正确；“+1”则不行。
5. **后加入的玩家主动询问。** 客户端在 `OnGameStart` 中发送“hello”，主机回复完整状态。主机也会在任何东西变化时广播。绝不要按计时器广播：仍在加载的客户端会丢失这些消息，Bolt 也会报错。
6. **每位玩家都需要安装这个模组。** 在 README 和模组页面中写明这一点。

### 自定义消息

继承 `Packets.NetEvent`，并用 `Packets.Register(Net.Event)` 注册一次：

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

- `NewPacket(size, target)`：`size` 是你写入的字节数。按相同的顺序读回来。
- 目标：`OnlyServer`（发给主机）、`Others`、`Everyone`，或某一个连接。
- **主机收不到自己的广播**：需要你自己在本地应用变化。单人游戏中 `Send` 什么也不做，所以 `Request` 会直接处理这种情况。
- `from` 在主机上是发送者的连接，主机自己发送时为 `null`。

包含 hello、状态和请求的完整版本见 [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs)。

对于由许多部分组成的效果（喷洒、投掷、碎片），只发送**一条**包含输入和随机种子的小消息。每位玩家根据这个种子模拟出相同的视觉效果，只有所有者应用玩法上的结果。

### 网络对象

原版结构、蓝图以及通过游戏自身系统放置的可拾取物会自动同步。全新的网络对象需要一个带 `BoltEntity` 的预制体、一个唯一的预制体 id，并且**在每位玩家那里**都调用 `EntityManager.RegisterPrefab`。

加入的客户端**在仍在加载时**就会接收对象。如果那时你的预制体 id 还没注册，客户端会在加入后立刻掉线。解决方法是在 `Bolt.PrefabDatabase.Find` 上用 Harmony prefix 来注册，这样 Bolt 第一次查找时就会完成注册（[自定义 Bolt 预制体](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)）。

绝不要停用（`SetActive(false)`）场景中带有 Bolt 实体的对象。它会永久脱离同步，导致整局游戏不同步。请改为隐藏它的渲染器和碰撞体。

### 多人游戏中的存档

客户端有自己的存档，加入时会读取**所有**已注册的可保存对象，连世界数据也不例外。这就是 `Load` 在 `BoltNetwork.isClient` 时提前返回的原因：否则客户端会恢复主机对象的过时副本。

### 其他玩家手中的物品

只有当其他玩家那边你的角色副本认识这个道具时，他们才能看到你手持的自定义物品。在 `CoopPlayerRemoteSetup.AddHeldItem` 的 prefix 中添加它（[手持物品](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)）。

### 专用服务器

- 在清单中设置 `"platform": "Universal"`。
- 记住 `OnSdkInitialized` 在那里不会运行（[模组的结构](#anatomy)中可重复调用的 `Setup()` 解决了这个问题）。
- 访问 `LocalPlayer` 之前先检查 `!LoaderEnvironment.IsDedicatedServer`，因为服务器上没有玩家。
- RedLoader 0.8 无法在 Linux Docker 服务器上运行。

更多内容：[07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md)。

# 性能

这款游戏本来就让很多电脑满负荷运行。每帧多花 1 ms，或者每秒卡顿 100 ms 的模组，都会被玩家察觉然后卸载。玩家会把周期性扫描形容为“像时钟一样准时地卡顿”。

| 操作 | 在普通世界中的开销 |
| --- | --- |
| 已加载对象数 | 约 230 万 |
| `Object.FindObjectsOfType<T>()` | 每次调用约 135 ms |
| `Resources.FindObjectsOfTypeAll<T>()` | 每次调用约 145 ms |
| 一次 interop 调用 | 约 1 µs |

规则：

1. **绝不要每帧或按计时器搜索场景。** 改为通过 Hook 得知对象的存在：在它们的 `Awake` 或 `Start` 上加 postfix，把它们加入你的列表。已经存在的对象，在加载期间搜索一次即可。
2. **用低开销的判断限制每帧工作。** 每秒检查几次与玩家距离的平方，只有在玩家靠近或手持你的工具时才做射线检测和繁重的工作。
3. **缓存**从游戏数据推导出来的东西（物品数据、图标、材质、名称）。
4. **热路径上不分配任何内存**：每帧不用 LINQ、闭包或字符串格式化。
5. **没有变化的 UI 不要重绘**，网络消息在变化时发送，而不是按计时器发送。
6. **繁重的初始化放在加载期间**，绝不要放在游戏开始后的头几秒或构造函数中。

测量时，用 `Stopwatch` 对可疑代码多次运行计时，并在同一位置、朝同一方向，对比开启和关闭模组时的帧时间。每秒一次卡顿说明有带扫描的计时器，持续的开销说明有每帧工作，打开菜单时卡顿说明是在构建 UI。

更多内容：[08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md)。

# 测试

能编译什么也证明不了。SotF 模组的大多数 bug 只在运行中的游戏里出现：错误的类型转换、晚几帧才加载的模型、从不触发的 Hook、多人游戏中的时序问题。

### 安全第一

- 在存档的**副本**上测试，放在单独的栏位里。绝不要用你正在玩的存档。
- 如果测试改动了游戏语言、某个设置或某个文件，记得改回来。语言设置由电脑上所有游戏副本共用。
- 完成后把测试用的 dll 和开发用模组从 `Mods/` 中移除。

### 测试循环

1. `dotnet build`，它会把模组复制到游戏中。
2. 用 `--savegame <test slot>` 启动游戏。约 80 秒进入世界。
3. 试用功能。
4. 阅读 `Latest.log`：你的日志行和任何异常。
5. 如果是视觉效果，亲眼看一看或截图。“日志说成功了”和“看起来没问题”是两种不同的检查。
6. 关闭游戏，修改代码，重复。

`<GameDir>/boot.txt` 会在每次读取世界时运行控制台命令，每行一条（例如 `godmode on`）。在控制台中，`godmode`、`settimeofday` 等原版命令可以帮你布置测试场景。

### 自动检查

对于需要反复测试的逻辑，写一个小型**测试模组**：引用你模组的 dll，在协程中等待世界加载，检查结果，向日志写入 `[test] PASS` 或 `[test] FAIL`，然后退出游戏。不要把它放进发布版本。

如果想不重启游戏就快速试验，sotf-mods-skill 提供了一个**实时桥接**（[`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)）：一个开发用模组，能在约 5 秒内把新的实验 dll 加载到运行中的游戏。它只运行实验代码；你的模组本身仍然需要重启游戏。

### 测试内容

- 新世界和已有存档。
- 保存，退出到桌面再读取；然后保存，回到主菜单再读取。两者的行为不同。
- 物品栏已满、死亡、夜晚，如果功能能在洞穴中使用，也要测洞穴。
- 其他语言（测完再切回来）。
- 游玩过程中修改设置。
- 连续玩 10 到 15 分钟，日志中没有异常。有些崩溃要过一段时间才出现。

### 多人游戏测试

你需要一个主机和一个客户端：一位朋友、第二台电脑或第二个 Steam 账号。每次发布都要检查：

- 客户端能看到主机看到的一切，反之亦然；
- 客户端能**使用**这个功能，而不只是看着；
- 客户端加入一个已经包含你的对象的存档时不会掉线；
- 以主机身份保存并重新读取后，没有东西重复或丢失；
- 双方的日志都没有错误。

更多内容：[09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md)。

# 质量与打磨

玩家在第一分钟内就会判断一个模组是否像游戏的一部分。Sons of the Forest 几乎没有 HUD，也没有魔法，所以要与之保持一致。

- **展示，而不是告知。** 不要显示“物品已放置！”或“模组已加载”之类的消息。在世界中展示状态：逐渐装满的箱子、嗡嗡运转的机器、亮起的灯。
- **不要魔法机制。** 事情的发生要有玩家能看到的原因（槽位里的物品、电线、水、时间流逝），而不是因为某个菜单这么说。“造出来再使用”胜过“按 K 获得物品”。
- **使用游戏自己的素材**：原版模型、FMOD 声音、粒子、交互图标、制作垫、蓝图书。它们天然契合游戏的美术风格和光照。
- **按游戏的方式命名**：简短、具体（“Compost Bin”，而不是“Advanced Organic Recycler 3000”），要翻译，并以英语作为回退。
- **客户端获得完整功能。** 一位玩家看到的，每位玩家都应该看到。
- **设置少而精，默认值合理。** 使用 SDK 的设置页面和游戏自己的输入操作。
- **保持健壮。** 绝不要在 Hook 或更新循环中抛出异常：捕获错误，记录一次日志，继续运行。移除你的模组绝不能损坏存档。
- **占用要小。** 空闲时没有帧开销，没有需要玩家四处寻找的依赖。
- **为玩家而写。** README 要说明模组做什么、在游戏中怎么用、有哪些设置、支持哪些语言、是否支持多人游戏以及如何安装（[模板](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)）。截图要展示功能在世界中的样子，光线充足，不出现任何人的 Steam 名称。
- **代码保持精简清晰**：每个功能一个文件，命名清楚，没有无用代码或残留的测试代码。

更多内容：[10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md)。

# 打包发布版本

1. 提升 `manifest.json` 中的 `version`。
2. 用 `dotnet build -c Release` 构建。zip 会写入 `ReleaseBuild/MyMod.zip`。
3. 检查 zip。它必须能直接解压到游戏文件夹中：

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- 不要包含 `.pdb`、interop dll、`0Harmony.dll`、UnityExplorer 或测试模组。
- 你的 csproj 必须包含 `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>`（模板中已经有了）。否则 dll 中会包含你构建文件夹的完整路径，其中含有你的 Windows 用户名。
- 图片和其他文件可以嵌入 dll（`<EmbeddedResource Include="Assets\icons.png" />`），并用 `AssetLoaders.LoadTextureFromAssembly` 加载。

更多内容：[02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging)。

# 在 SOTF Mods 上发布

SOTF Mods 是玩家查找和下载 RedLoader 模组的地方。一个模组包括**模组页面**（名称、描述、图片、标签）和**版本**（一个 zip 和一份更新日志）。

### 你的第一个模组页面

[创建账号](/register)，然后[上传新模组](/dashboard/new/mod)。请提前准备好：

- 名称，以及一两句提到多人游戏支持情况的简介；
- 描述（可以用你的 README，去掉标题和图片）；
- 截图（第一张作为缩略图）；
- 分类、标签和许可证；
- 多人游戏角色：每位玩家都需要安装，还是仅客户端；
- zip 和第一份更新日志。

网站会读取你 zip 中的 `manifest.json`：`id` 会成为模组在网站上的 id，`version` 会成为它的第一个版本。新的模组页面在公开之前会由版主审核。

### 更新

在控制台的[我的模组](/dashboard/mods)中，把新的 zip 作为同一个模组的新版本上传。保持 `id` 不变并提升 `version`：作为新模组上传会失败，因为这个 id 已被占用。更新日志要**写给玩家看**，用简短的条目说明对他们来说有什么变化：

```text
- 堆肥箱现在会显示装了多满。
- 修复：多人游戏中客户端无法打开箱子。
```

不要写类名，也不要写“重构了代码”。

### 用脚本发布（可选）

网站为创作者提供了 API：在控制台的 [API 页面](/dashboard/api)创建 API 密钥，并阅读[创作者 API 指南](/developers/api.md)。[`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) 用于上传版本，[`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) 会以草稿形式创建新的模组页面，显示网站的检查结果，只在你要求时才提交。两者都从 `SOTF_API_KEY` 环境变量读取 API 密钥。绝不要把密钥粘贴到文件、命令行或提交中。

### 开源（推荐）

一个包含源码、README、LICENSE（常用 MIT）和更新日志的公开 GitHub 仓库，能让玩家更信任这个模组，也能帮助其他模组作者学习。每次推送前，检查其中没有任何私人信息：API 密钥、Windows 用户文件夹下的路径、邮箱、Steam 名称、存档、日志、`*.csproj.user`。请使用 [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template)。

更多内容：[11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md)。

# 发布之后：维护

### 版本与兼容性

- SemVer：修复用修订号（`1.0.1`），新功能用次版本号（`1.1.0`），存档或设置发生不兼容变化时用主版本号（`2.0.0`）。
- 发布后**绝不要更改**物品 id、配方 id、预制体 id、存档名称或配置键。存档和玩家的设置都依赖它们。需要时请新增。
- 存档格式变化时，提升它的 `Version`，并在读取时转换旧数据，而不是直接丢弃。

### Bug 报告

按以下顺序向玩家索取：

1. 出问题那次游戏的 `<GameDir>/_Redloader/Latest.log`。下次启动时它会被覆盖，所以必须在重启前复制出来。玩家可以通过[分享日志](/logs)生成私密链接来分享它。
2. 他们的模组列表和版本。
3. 单人还是多人？主机、客户端还是专用服务器？
4. 出问题之前他们刚做了什么。

日志可能包含玩家的 Steam 名称和路径：不要把它们贴到公开的 issue 中。

### 游戏或 RedLoader 更新时

1. 让 RedLoader 在下次启动时重新生成 interop。
2. 重新构建每个模组。编译错误会暴露被重命名或删除的成员。
3. 重新测试你的 Hook。以前会被调用的方法现在可能被内联了。
4. 检查你依赖的 id。
5. 发布修复后的版本，并在更新日志中写明修复的是哪个游戏版本。

如果是 RedLoader 本身更新，先阅读它的发布说明（0.8.0 是一次彻底重写），只有在你需要新版本时才提升 `loaderVersion`。

### 停止维护模组

在模组页面和 README 中说明，保留最后一个可用版本供下载，并确保它的存档数据仍然可以读取。

更多内容：[12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md)。

# 故障排除

| 症状 | 可能原因 | 解决办法 |
| --- | --- | --- |
| 标题画面没有 MODS 按钮 | RedLoader 没有加载 | 确认 `version.dll` 在游戏 exe 旁边。某些 Windows 更新会导致无法加载（RedLoader issue #48）。检查你的杀毒软件。 |
| 前几次启动要花约 9 分钟 | Defender 在扫描 235 个生成的 dll | 在 Defender 中为 `<GameDir>` 添加排除项。 |
| 你的模组不在 MODS 列表中 | 缺少清单或清单放错了文件夹，或者 `loaderVersion` 高于已安装的加载器 | `Mods/MyMod.dll` 和 `Mods/MyMod/manifest.json` 名称一致，`loaderVersion` 为 `0.8.6`。 |
| 专用服务器上没有加载 | `platform` 是 `Client` | 改为 `Universal`。 |
| 控制台命令没有反应 | 方法不是 `static`，或者你在未开启作弊的多人游戏中 | 改为 `static`。多人游戏中控制台需要开启作弊。 |
| 读取后你的物品从物品栏中消失 | 注册太晚 | 在 `OnSdkInitialized` 和 `OnBeforeLoadSave` 中注册。 |
| Harmony 补丁从不触发 | 方法被内联了（`CallerCount(0)`），或者你给错误的重载打了补丁 | 用一行日志确认，然后给调用方打补丁。 |
| `NotSupportedException: Method unstripping failed` | 该 Unity 方法已从游戏中剥离 | 换用替代方法。 |
| 用 `==` 比较两个对象失败，`Contains` 找不到 | Il2Cpp 包装类 | 比较 `GetInstanceID()` 或 `.Pointer`。 |
| 放置你的结构几分钟后，或打开物品栏时游戏崩溃 | SonsSdk 0.8.6 两个垃圾回收 bug 之一 | 应用 [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector) 中的修复。 |
| 面板关闭后所有按键仍被锁定 | SUI 输入锁定 bug | 参见实用手册的 [UI 章节](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui)。 |
| 客户端加入后立刻掉线 | 客户端加载时，你的某个 Bolt 预制体 id 还没注册 | 从 `PrefabDatabase.Find` 的 prefix 中注册（参见[多人游戏](#multiplayer)）。 |
| 客户端加入后看到你的对象出现重复 | 从客户端自己的存档中读取了世界数据 | 在 `Load` 中当 `BoltNetwork.isClient` 时提前返回。 |
| 客户端能看到功能但无法使用 | 操作只在主机本地运行 | 向主机发送请求（参见[多人游戏](#multiplayer)）。 |
| 游戏每秒卡顿一次 | 周期性扫描场景 | 使用 Hook 和列表（参见[性能](#performance)）。 |
| 交互图标从不显示 | `refresh` 不是 `true`，或者玩家关闭了 GUI | `CreateLinkUi(..., true)`。如果在游戏设置中关闭了 GUI，任何模组的提示都无法显示。 |
| 物品名称显示为键名，或复数形式不对 | 缺少本地化条目 | 用 `ItemsTable.AddEntry` 添加 `I_<id>` 和 `I_<id>_PLURAL`。 |
| dll 中出现了你的 Windows 用户名 | Release 构建嵌入了 pdb 路径 | 在 Release 中设置 `DebugType none`。 |
| 测试后游戏以其他语言启动 | 测试改动了共用的语言设置 | 改回来并调用 `PlayerPrefs.Save()`。 |
| 游戏崩溃，`Latest.log` 中没有有用信息 | 本机崩溃 | 查看 `ErrorLog.log`、`Player.log`，以及 Windows 事件查看器中的应用程序日志（事件 1000 和 1026）。 |

# 从真实模组中学习

以下五个模组都是开源的（MIT），并遵循了本指南中的所有内容。阅读真实可用的代码是最快的学习方式。

| 模组 | 展示内容 |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | 组合模型的克隆工具、复用原版结构、自定义蓝图、接管烹饪锅、生长与天气、以主机为准、带退还机制的网络同步、16 种语言 |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | 钓鱼小游戏：物品与手持道具、水面与波浪检测、鱼线、FMOD 循环音效、战利品展示架、仅外观同步、支持专用服务器 |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | 接管 NPC 的 AI、根运动行走、姿势、给予物品的背包、tactipad 指令、绳索、多人游戏中的快照与请求 |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | 带自定义图标的物品、蓝图结构、电力与布线、复用游戏中真实的设备、Bolt 预制体、以主机为准的世界状态 |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | 完整的 2D UI：canvas、TextMeshPro、滚动、拖放、通过代码制作、接管物品栏按键、16 种语言 |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) 列出了这些模组用到的每种技术，并链接到具体的文件和方法。

社区资源：

- [RedLoader 文档](https://tonimacaroni.github.io/RedLoader/)
- [社区教程](https://imaxel0.github.io/sotf-mods-tutorials/)（SUI、AssetBundles 和 Harmony 章节）。注意：`LocalPlayer` 位于 `TheForest.Utils`，调试命令必须是 `static`，使用模板时不需要手动添加 `Sons.dll` 的那些步骤。

如果你使用 AI 编程助手，可以把 [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md) 交给它：内容相同，只是为 AI 助手编写。

# 术语表

| 术语 | 含义 |
| --- | --- |
| **IL2CPP** | Unity 把 C# 以本机代码形式发布的方式。这就是游戏代码无法阅读的原因。 |
| **Interop，包装类** | 自动生成的 C# 类，对应游戏中的类，并把调用转发给本机代码。 |
| **RedLoader** | Sons of the Forest 的模组加载器。 |
| **SonsSdk** | RedLoader 为这款游戏提供的 SDK：`SonsMod`、事件，以及物品、存档、UI 和网络方面的辅助功能。 |
| **Harmony，prefix，postfix** | Hook 库、在游戏方法之前运行的代码、在游戏方法之后运行的代码。 |
| **Bolt** | 游戏的多人游戏库。 |
| **主机，客户端，专用服务器** | 开房的玩家、加入的玩家、没有本地玩家的服务器。 |
| **以主机为准（host-authoritative）** | 只有主机修改共享状态；客户端发出请求。 |
| **`NetEvent`，数据包** | SonsSdk 提供的自定义网络消息。 |
| **Bolt 实体，预制体 id** | 一个网络对象，以及在每位玩家那里标识其类型的编号。 |
| **`ItemData`** | 物品的定义：id、名称、标志、模型。 |
| **Layout item group** | 物品在物品栏垫或制作垫上的模型。 |
| **蓝图，制作节点** | 蓝图书中的结构，以及玩家往里添加材料的虚影。 |
| **LinkUi** | 游戏的交互图标（显示在对象上的按键）。 |
| **FMOD 事件** | 游戏中的一个声音，名称形如 `event:/physics/water/water_impact_small`。 |
| **`Latest.log`** | RedLoader 记录当前游戏会话的日志，位于 `<GameDir>/_Redloader/`。 |
| **SemVer** | 主版本号.次版本号.修订号 形式的版本号。 |

# 发布检查清单

每次发布时复制这份清单。

- [ ] 在单人游戏、作为主机和作为客户端时都能正常工作，并且客户端能使用该功能，而不只是看到。
- [ ] 客户端加入已经包含你的对象的存档时不会掉线。
- [ ] 保存、退出再读取，然后保存、回到菜单再读取：没有东西重复或丢失。
- [ ] 连续玩 10 到 15 分钟后，`Latest.log` 中没有异常。
- [ ] 空闲时没有可测量的帧开销，没有周期性卡顿。
- [ ] 没有刷屏的 HUD 文字；用原版图标、声音和模型在世界中展示状态。
- [ ] 所有可见文字都已翻译，并以英语作为回退。
- [ ] 如果使用了自定义蓝图或 `ItemBuilder.AddInventoryItem`，已应用 SDK 崩溃修复。
- [ ] 已提升 `version`，`loaderVersion` 为 `0.8.6`，`platform` 正确，`id` 未改动。
- [ ] zip 结构正确：没有 pdb，没有 interop dll，dll 中没有本地路径。
- [ ] 已写好 README 和面向玩家的更新日志。
- [ ] 已移除测试模组、开发用模组和测试存档；已恢复游戏设置。
- [ ] 推送前已检查仓库中没有密钥、路径、邮箱和 Steam 名称。
