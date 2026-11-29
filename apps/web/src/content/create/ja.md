---
title: "Sons of the Forest の Mod の作り方：完全ガイド"
description: "RedLoader と SonsSdk で Sons of the Forest の Mod を作る手順を解説します。環境構築、最初の Mod、Harmony、Il2Cpp、マルチプレイ、テスト、パッケージ化から SOTF Mods での公開まで扱います。"
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

このガイドでは、何もインストールしていない状態から、プレイヤーが SOTF Mods でダウンロードできる、マルチプレイにも対応した完成度の高い Mod を作るところまでを説明し、その後も動き続けるように保守する方法を紹介します。最初は順番に読み、2 回目以降は必要な部分だけを読んでください。

C# の基本が読めることを前提にしています。Unity の内部構造、リバースエンジニアリング、ネットワークの知識は不要です。必要になった時点でそれぞれ説明します。

内容はすべて **RedLoader 0.8.6** と Steam 版ゲームの現行ビルドで確認しています。各パートのより詳しい技術的な解説は [sotf-mods-skill リポジトリ](https://github.com/ChoqueCastroLD/sotf-mods-skill) にあり、各セクションの最後にリンクしています。

まず全体の流れを把握したい場合の要約です：

1. ゲーム、[RedLoader](#setup)、.NET SDK をインストールします。
2. テンプレートからプロジェクトを作成し、[最初の Mod をビルド](#first-mod)します。所要時間は約 10 分です。
3. dnSpyEx と UnityExplorer で必要なゲームのクラスを探し、[Harmony でフック](#harmony)します。
4. [マルチプレイに対応させ](#multiplayer)、実際のセッションで[テスト](#testing)します。
5. [zip をパッケージ化](#packaging)し、[SOTF Mods で公開](#publishing)します。

# Sons of the Forest の Mod の仕組み

Sons of the Forest は **IL2CPP** でビルドされた Unity ゲームです。開発者の C# コードは C++ に変換され、ネイティブのマシンコード（`GameAssembly.dll`）にコンパイルされています。このため、常に次の 2 点を意識することになります：

- **読めるゲームの C# コードはありません**。クラス、フィールド、メソッドの名前は見えますが、メソッドが何をしているかは見えません。
- 自分の C# コードからネイティブコードを直接呼ぶことはできません。**interop ラッパー**を経由します。これはゲームのクラスと同じ名前を持つ自動生成の C# クラスで、そのメソッドは各呼び出しをネイティブのゲームに転送します。

Mod 制作は次の 4 つの要素で成り立っています：

| 要素 | 内容 |
| --- | --- |
| **RedLoader** | Mod ローダーで、MelonLoader のフォークです。起動時にゲームへ注入され、ゲームのコードに対する interop ラッパーを生成し、Mod を読み込みます。 |
| **SonsSdk** | このゲーム用の RedLoader の SDK です。Mod の基底クラス（`SonsMod`）、ライフサイクルイベント、アイテム、セーブデータ、設定、UI、サウンド、設計図、ネットワーク用のヘルパーを提供します。 |
| **HarmonyX** | ゲームのメソッドをフックするライブラリで、メソッドの前後に自分のコードを実行したり、メソッドを置き換えたりできます。RedLoader に同梱されています。 |
| **Photon Bolt** | ゲームのマルチプレイ用ライブラリです。マルチプレイ対応の Mod は SonsSdk のパケット用ヘルパーを通じて使います。 |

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

プラットフォームは安定しています。ゲームの最後のコンテンツパッチは 2025 年 1 月 15 日で、RedLoader 0.8.6（2025 年 2 月）が最新リリースです。どちらかが更新されない限り、今日学んで作ったものはそのまま動き続けます（[リリース後](#maintenance)を参照）。

# PC の準備

### ゲーム

Steam で Sons of the Forest をインストールします。既定のフォルダーは次のとおりです：

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

このガイドではこのフォルダーを `<GameDir>` と呼びます。別の場所にインストールした場合は、`<GameDir>` を自分のパスに読み替えてください。

### RedLoader

1. [RedLoader のリリース](https://github.com/ToniMacaroni/RedLoader/releases) から `Redloader.zip` をダウンロードします。
2. `<GameDir>` に展開します。ゲームの exe の横に `_Redloader` フォルダー、`version.dll`、`doorstop_config.ini` ができます。
3. ゲームを起動します。初回起動では interop ラッパー（235 個の dll）が生成されるため、数分かかります。それよりずっと長くかかる（約 9 分）場合は、Windows Defender が生成された dll を 1 つずつスキャンしています。`<GameDir>` を Defender の除外に追加してください。
4. タイトル画面に **MODS** ボタンが表示されれば、RedLoader は正しく動いています。

[RedLoader のドキュメント](https://tonimacaroni.github.io/RedLoader/) からリンクされている RedManager インストーラーでも同じことができ、追加のものも導入できます。プレイヤー向けの同じ手順は[導入ガイド](/install)にあります。

ゲームの実行中にログウィンドウを表示するには、`<GameDir>/UserData/_Redloader.cfg` で `show_console = true` を設定します。

### 開発ツール

| ツール | 必要な理由 |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 以降 | Mod をビルドします。Mod のターゲットは `net6` で、より新しい SDK（10 まで）でも問題なくビルドできます。 |
| C# エディター | Visual Studio、Rider、または C# 拡張機能を入れた VS Code。`.csproj` を開けるものなら何でもかまいません。 |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | ゲームのクラス、フィールド、メソッドのシグネチャをウィンドウで閲覧します。 |
| `ilspycmd`（`dotnet tool install -g ilspycmd`） | SonsSdk と RedLoader を逆コンパイルします。これらは通常の C# なので、各ヘルパーが何をしているかを正確に読めます。 |
| UnityExplorer_Sons 4.9.4（任意） | ゲーム内インスペクターです。動作中のオブジェクトを閲覧し、フィールドを読み書きし、C# を実行できます。F7 で切り替えます。開発専用で、Mod をこれに依存させてはいけません。 |
| Git と GitHub アカウント（任意） | バージョン管理と公開ソースリポジトリ用です。 |
| Python 3（任意） | スクリプトから公開したい場合のみ必要です（[公開](#publishing)を参照）。 |

### ファイルの場所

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

セーブデータ、Unity 自体のログ（`Player.log`）、ゲームの設定は `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest` にあります。シングルプレイのセーブスロットは `Saves\<steamid>\SinglePlayer\` 内の番号付きフォルダーです。

詳しくは：[01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md)

# 最初の Mod

### プロジェクトの作成

方法は 2 つあります。どちらかを選んでください。

**A. 公式テンプレート**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` はゲームフォルダー、`-c false` はテンプレートのコメントを省くオプションです。続いて：

- まだ設定や UI が不要なら、`Config.cs`、`MyModUi.cs`、`run` フォルダーを削除します。
- `manifest.json` から `$schema` の行を削除します（その URL は 404 を返します）。
- `MyMod.csproj.user` はローカルのゲームパスを保存しているので、git に含めないでください。

**B. sotf-mods-skill のテンプレート**

[`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) のファイルを新しいフォルダーにコピーし、ファイル名、名前空間、マニフェストの `id`、`Net.cs` のネットワーク ID など、すべての `MyMod` を書き換えます。`gitignore.template` は `.gitignore` にリネームします。このプロジェクトは警告なしでビルドでき、このガイドの後半で使うセーブデータ、更新ループ、マルチプレイのパターンがすでに含まれています。

### コードを書く

Mod のクラスを次のコードに置き換えます：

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

各行の役割：

- `SonsMod` は RedLoader が探す基底クラスです。
- `HarmonyPatchAll = true` はプロジェクト内のすべての Harmony パッチを自動で適用します（[Harmony](#harmony) を参照）。
- `OnSdkInitialized` はタイトル画面の準備ができたときに 1 回だけ実行されます。`OnGameStart` はワールドの読み込みが終わるたびに実行されます。
- `RLog.Msg` は `_Redloader/Latest.log` に書き込みます。あとで見つけやすいよう、各行の先頭に Mod の名前を付けてください。
- `[DebugCommand]` はコンソールコマンドを追加します。メソッドは**必ず `static`** にしてください。392 は木の枝のアイテム ID です。

### ビルドと実行

```text
dotnet build
```

ビルドすると `MyMod.dll` が `<GameDir>/Mods/` に、`manifest.json` が `<GameDir>/Mods/MyMod/` にコピーされます。続いて：

1. ゲームを起動します。タイトル画面の **MODS** メニューに Mod が表示されます。
2. `<GameDir>/_Redloader/Latest.log` を開き、`[MyMod] SDK ready` を探します。
3. ワールドを読み込みます。ログに `[MyMod] world loaded` が出ます。
4. **F1** でコンソールを開き、`givesticks` と入力して Enter を押します。インベントリに木の枝が 5 本入ります。

**Mod はホットリロードされません。** 変更するたびに、ゲームを閉じてビルドし、再び起動します。

ワールドに早く入るには、Steam でゲームの起動オプションに `--savegame <slot>` を追加します（ゲームを右クリックし、プロパティ、起動オプションの順に開きます）。`<slot>` はシングルプレイのセーブのフォルダー名です。テスト用のセーブを別に作り、大事なセーブでは決してテストしないでください。

便利なビルドのバリエーション：

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

詳しくは：[02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md)

# Mod の構成

### ファイル

| ファイル | 役割 |
| --- | --- |
| `MyMod.csproj` | プロジェクトです。RedLoader、SonsSdk、Harmony、ゲームの interop dll を `<GameDir>` から `Private=false` で参照するので、どれもビルド出力にはコピーされません。 |
| `Directory.Build.targets` | ビルドのたびに Mod をゲームにコピーします。Release ではプレイヤーが導入する zip も作成します。 |
| `manifest.json` | Mod の情報を RedLoader に伝えます。 |
| `MyMod.cs` | Mod のクラスです。 |
| そのほかの `.cs` ファイル | Mod が大きくなったら、1 ファイルに 1 機能ずつ分けます。 |

`_Redloader/Game` の interop dll は決してコミットも配布もしないでください。各プレイヤーの PC で生成されるものです。

### マニフェスト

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

- RedLoader は `Mods/<dll name>/manifest.json` を読むので、フォルダー名は dll の名前と一致させる必要があります。
- `id` は一意で、スペースを含まず、リリース後は決して変えません。SOTF Mods はこれで Mod を識別します。新しいバージョンは同じ `id` を保つ必要があり、新しい Mod にすでに使われている `id` は使えません。
- `version` は SemVer（`1.2.3`）に従います。
- `loaderVersion` はチェックされます。インストールされているローダーより新しいものを要求する Mod は読み込まれません。`0.8.6` を指定してください。
- `platform`：`Client`（既定）は専用サーバーでは読み込まれず、`Server` はプレイヤーのゲームでは読み込まれず、`Universal` は両方で読み込まれます。
- `dependencies` には、その Mod がないと動かない Mod の id を列挙します。なければ省略します。

### ライフサイクル

| ステップ | 実行されるタイミング | 用途 |
| --- | --- | --- |
| コンストラクター | Mod が読み込まれたとき | `HarmonyPatchAll = true` などのフラグのみ |
| `OnInitializeMod()` | 早い段階、ゲームオブジェクトが存在する前 | 設定項目の作成 |
| `OnSdkInitialized()` | タイトル画面で **1 回だけ** | アイテム、サウンド、セーブデータ、ネットワークパケット、設定 UI の登録 |
| `OnGameStart()` | ワールドを読み込む**たびに** | プレイヤーが必要なワールドごとの初期化 |
| `OnSonsSceneInitialized(scene)` | ゲームの各シーン（`Title`、`Loading`、`Game`）で | タイトル画面に戻ったときの状態リセット |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | セーブデータを読み込む直前 | セーブデータが参照するもの（自作アイテム）の登録 |

初期のバグの大半は、次の 3 つのタイミングに関する事実が原因です：

- インベントリ、設計図の本、メニューを開いている間、カットシーン中（イントロは約 45 秒）、死亡後は **`LocalPlayer.IsInWorld` が false** になります。動き続ける必要のある処理（タイマーや機械）はこれに依存させられません。
- サーバーにはタイトル画面がないため、**専用サーバーでは `OnSdkInitialized` が実行されません**。登録処理は 2 回目以降は何もしない `Setup()` メソッドにまとめ、`OnSdkInitialized`、`OnBeforeLoadSave`、`OnGameStart` から呼び出してください。
- タイトル画面に戻って別のワールドを読み込んでも、**static フィールドは残ります**。`OnSonsSceneInitialized(ESonsScene.Title)` でリセットしないと、あるワールドのデータが次のワールドに漏れます。

[`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) の雛形には 3 つすべてが含まれています。冪等な `Setup()`、タイトル画面でのリセット、セーブデータ、そして 1 秒に 4 回実行されゲームをクラッシュさせない更新ループです。

詳しくは：[03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md)

# ゲームのコードを調べる

作業時間の大半はここに費やされます。どのクラスが何をしているかを探す作業です。interop dll に含まれているのは**名前とシグネチャだけ**です。メソッドの中身はネイティブコードを呼ぶスタブなので、逆コンパイラーでわかるのは何が存在するかであって、どう動くかではありません。

鉄則：ダンプや実行中のゲームで**確認していない API は決して呼ばない**こと。それらしく聞こえる名前はたいてい間違っています。たとえばプレイヤーは `TheForest.Utils.LocalPlayer` であり、`Sons` 名前空間にあるわけではありません。

### シグネチャを読む

- `<GameDir>/_Redloader/Game` の dll を **dnSpyEx** で開きます。ゲームプレイのコードの大半は `Sons.dll` にあります。`Sons.Item`、`Sons.Construction`、`Sons.Gui`、`Sons.Electricity`、`Sons.Weapon`、`Sons.Ai.Vail`、`Sons.Multiplayer`、`Endnight`、`bolt` も確認してください。
- または [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) の TypeDump ツールを使うと、コマンドラインで素早く検索できます。型のメンバー、名前に特定の単語を含む型、特定の名前のメソッドなどを調べられます。
- ゲームのクラスの private フィールドは同じ名前の public プロパティ（`_recipeDatabase`）として現れるので、読み書きできます。
- すべての interop メソッドには `[CallerCount(n)]` 属性があります。**`CallerCount(0)` は要注意のサインです**。ネイティブコードがそのメソッドを直接呼ばない（呼び出し元にインライン化された）可能性があり、その場合フックしても実行されません。

### 実行中のゲームを観察する

- **UnityExplorer**（F7）は、シーンをまたいで保持されるオブジェクトも含めて、動作中のシーンを表示します。オブジェクトの構成（どの子にコライダー、モデル、ネットワークコンポーネントがあるか）を確認したり、プレイ中にフィールドの値を読んだりするのに使います。
- コンソールの SDK コマンドも役立ちます。`dump items` はすべてのアイテムを `<GameDir>` のテキストファイルに書き出します。
- ある操作の最中に何が*いつ*実行されるか、ある値が*何*なのかを知るには、**プローブ**を書きます。呼び出しと引数をログに出す小さな Harmony パッチです。ゲーム内でその操作を行い、ログを読みます。

### SDK を読む

SonsSdk と RedLoader は通常のマネージド C# です。逆コンパイル（`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`）すれば、ヘルパーが何をしているか、イベントがいつ発火するかを正確に確認できます。

### 記録を残す

確認した事実をすべてメモファイルにまとめてプロジェクトに置いておきましょう。型、フィールド、その役割、確認方法を書きます。1 時間かけた調査を繰り返さずに済む、いちばん手軽な方法です。

詳しくは：[06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md)

# Harmony でゲームを変更する

Harmony を使うと、ゲームが自身のメソッドを呼んだときに自分のコードを実行できます：

- **postfix** はメソッドの後に実行され、戻り値を読んだり変更したりできます。
- **prefix** はメソッドの前に実行され、`false` を返すと元のメソッドをスキップできます。

コンストラクターで `HarmonyPatchAll = true` を設定すると、`[HarmonyPatch]` を付けたすべてのクラスが Mod の読み込み時に適用されます。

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

`__instance` はメソッドが実行されたオブジェクトです。引数は名前で受け取れ、戻り値は `ref T __result` として受け取れます。

ルール：

- **最初に絞り込む。** フックはその型のすべてのオブジェクトに対して実行されます。バニラのものもほかの Mod のものも含まれます。最初の行で*自分の*アイテムやオブジェクトかを確認し、それ以外には手を加えないでください。
- **頻繁に呼ばれるメソッドのフックはごく小さくする。** 呼び出しのたびにネイティブコードから自分のコードへの切り替えが発生します。メモリ確保も検索もしないでください。
- **パッチが一度も発火しない場合**、そのメソッドは呼び出し元にインライン化されている可能性があります（`CallerCount(0)`）。ログで確認し、代わりに呼び出し元をパッチしてください。
- 自動生成された名前を持つメソッド（明示的なインターフェイス実装）は、`"Sons_Save_ISaveGameSerializer_..._OnDeserialize"` のように文字列の名前でパッチします。
- prefix と postfix を使ってください。transpiler が編集するのはラッパーのコードでネイティブコードではないため、期待どおりには動きません。

詳しくは：[05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony)

# Il2Cpp：時間を無駄にしないためのルール

「コンパイルは通るのにクラッシュする」場合、ほぼ確実に次のルールのどれかを破っています。

1. **ラッパーはオブジェクトそのものではありません。** `GetComponent`、`transform.parent`、リストのインデクサーは毎回*新しい*ラッパーを返します。同じオブジェクトでも `a == b` が false になることがあり、`HashSet`、`Dictionary` のキー、`Contains`、`Distinct` はラッパー同士を比較します。比較やキーには `GetInstanceID()` か `.Pointer` を使ってください。
2. **null チェックには Unity の `==` を使います。** 破棄された Unity オブジェクトは C# の null ではありません。`go is null` や `go?.x` ではなく `if (go == null)` と書いてください。
3. **キャストには `TryCast<T>()` を使います。** C# の `is` と `as` はラッパーの宣言型しか見ません。実体が `ItemRenderable` である `Component` には `c.TryCast<ItemRenderable>()` が必要です（違う場合は null）。
4. **ゲームのコレクションは Il2Cpp のコレクション**（`Il2CppSystem.Collections.Generic.List<T>`）です。`foreach` は使えますが、LINQ を使うには先に通常の `List<T>` にコピーしてください。
5. **デリゲートは明示的にキャストします**：`button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`。ゲームのイベントは `add_X` と `remove_X` メソッドとして公開されています。
6. **Il2Cpp の構造体は `new X()` で作成し**、`default` は決して使わないでください。`default` は何もラップしておらず、ゲームが読み取ったときに例外が発生します。
7. **コルーチン**は通常の `IEnumerator` メソッドで、`.RunCoro()`（`RedLoader` のもの）で開始します。`yield return null` で 1 フレーム待ちます。何かをスポーンした後に「1 フレーム待つ」方法です。
8. **コピーは非アクティブのうちに編集します。** アクティブなプレハブを `Object.Instantiate` すると、元の値のまま即座に `Awake` が実行されます。非アクティブな親の下にインスタンス化し、フィールドを変更してからアクティブにしてください。
9. **独自の MonoBehaviour クラスは避けます。** 注入されたクラスはゲームのガベージコレクターから見えません。そのクラスだけが参照しているオブジェクトは解放され、数分後にゲームがネイティブクラッシュします。更新ループで動かす通常の C# クラスを使い、ゲームオブジェクトは static リストに保持し、オブジェクトの出現はフックで検知してください。
10. **一部の Unity メソッドは**、コンパイルは通ってもゲームから**取り除かれています**。呼ぶと `NotSupportedException: Method unstripping failed` が発生します。一度試して、代替手段を用意しておいてください。
11. **interop の呼び出しは 1 回あたり約 1 µs かかります。** ループの中では、読み取った値をキャッシュしてください。

詳しくは：[05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md)

# 基本パーツ

多くの Mod に必要なものの要約です。それぞれ[クックブック](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md)の検証済みレシピにリンクしており、[サンプル Mod](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) では公開済みの Mod の中での使用例を確認できます。

### プレイヤーとインベントリ

`TheForest.Utils.LocalPlayer` はローカルプレイヤーです：`Transform`、`MainCamTr`（カメラ）、`Inventory`、`Vitals`、`IsInWorld`。

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

インベントリが満杯のときは、`DropFakeItem(id, n)` で余りを拾えるアイテムとして落とします。アイテムのデータは `ItemDatabaseManager.ItemById(id)` から取得します。よく使う ID：木の枝 392、石 393、ロープ 403、ワイヤー 418、ダクトテープ 419、魚 436、調理鍋 517。SDK の `ItemTools.Identifiers` には、すべてのバニラアイテムの名前付き定数があります。

### 独自のアイテム

見た目がいちばん良いのは、新しい ID、名前、説明を付けた**バニラアイテムのクローン**です：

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

- `OnSdkInitialized` **と** `OnBeforeLoadSave` の両方で、`ItemTools.IsItemRegistered(MyId)` で重複を防ぎながら登録します。`OnGameStart` だけで登録すると、ゲームを起動して直接セーブデータを読み込んだときにアイテムがインベントリから消えます。
- ID はバニラの ID（すべて 1000 未満）やほかの Mod の ID から離れた値を選び、リリース後は決して変更しないでください。
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` は手早い方法です。羽根をクローンし、独自のアイコンを使います。
- アイテムを*表示する*には、モデルも必要です。インベントリのマット上、手に持ったとき（ローカルとリモートのプレイヤー）、ワールドに置かれた拾えるアイテムとしてのモデルです。それぞれクックブックの[アイテムのセクション](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items)にレシピがあります。

### クラフトレシピ

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

レシピは 1 回だけ作成し、レシピデータベースに同じ結果のレシピがすでにある場合はスキップしてください。レシピはタイトル画面に戻っても残ります。結果のアイテムにはクラフトマット上のモデルも必要です（[クラフト](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)）。

### 建築物（設計図）

SonsSdk の `CustomBlueprintManager` を使うと、モデルを設計図にできます。プレイヤーは設計図の本から配置し、バニラの建築物と同じように 1 パーツずつ建てます。`StructureCraftingNodeIngredient` を持つモデルの各パーツが、プレイヤーが追加する材料 1 つに対応します。

必須のことが 2 つあります：

- **SDK のクラッシュ対策**：SonsSdk 0.8.6 には、内部のリストが解放されて建築物の配置時にゲームがクラッシュするバグがあります。修正はそのリストを static フィールドに保持する 1 行です。
- 登録は、セーブデータから**建築物が読み込まれる前**、マルチプレイではサーバーが建築物を送ってくる前に行うこと。

どちらも[独自の設計図建築物](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures)で説明しています。Bring the Printer と Garden Beds（そのコンポスト容器）が完全なサンプルです。

### サウンド

ゲームは FMOD を使っており、約 5700 個のサウンドイベントがあります。独自の音声を用意する前に、まずこれらを再利用してください：

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

ループするサウンド、ピッチ、イベント名の探し方、独自のサウンドファイル（`SoundTools`）については[サウンド](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound)を参照してください。

### パーティクルとエフェクト

`ImpactEffectManager.SpawnSurfaceImpactObject` は、ゲーム自身の土、水、火花、木の衝撃エフェクトをスポーンします。バニラのマテリアルを使って `ParticleSystem` をコードで作ることもできます（[パーティクル](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)）。

### 入力

プレイヤーのキー割り当てが反映されるよう、ゲーム自身のアクションを読み取ります：

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` はマウスの左ボタン、`SecondaryAction` は右ボタン、`Take` は E を押す操作、`Open` は E の長押し、`Reload` は R です（[入力](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)）。

### インタラクション表示

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` は、プレイヤーがバニラの拾えるアイテムやドアで見るのと同じ、ゲーム自身のキーアイコンをオブジェクト上に表示します。最後の引数に `true` を渡さないと何も表示されません。ID と独自アイコンについては [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui) を参照してください。

### 設定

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

`OnInitializeMod` で `Config.Init()` を呼び、`OnSdkInitialized` で `SettingsRegistry.CreateSettings(this, null, typeof(Config));` を呼びます。プレイヤーは **MODS** の下に設定ページを使えるようになり、設定は `UserData/MyMod.cfg` に保存されます。リリース後に設定キーの名前を変えてはいけません。

### データの保存

Mod のクラスに `ICustomSaveable<T>` を実装し、`SonsSaveTools.Register(this)` で 1 回だけ登録します：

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

- データはセーブデータ内に JSON として保存されます。単純な型（数値、文字列、リスト、小さなクラス）を使い、Unity のオブジェクトは決して使わないでください。
- あとで古いセーブデータを移行できるよう、`Version` フィールドを残しておきます。
- `IncludeInPlayerSave => false` はホストが保存するワールドのデータです。`true` はプレイヤーごとのデータで、プレイヤーの所持品などがこれにあたります。
- 2 回登録すると例外が発生するので、冪等な `Setup()` の中で登録してください。
- マルチプレイでは `isClient` のチェックが重要です（[マルチプレイ](#multiplayer)を参照）。

### 言語

ゲームは 16 言語に対応しています。対応する各言語でアイテムにきちんとした名前を付け、英語をフォールバックにします：

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

現在の言語は `LocalizationSettings.SelectedLocale?.Identifier.Code` で取得できます。設計図の本のページタイトルと建築物の名前も **Items** テーブルで解決されます。複数形のエントリがないと、ゲームは単に「s」を付けます（[ローカライズ](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)）。

### 独自の UI

SonsSdk にはパネルや設定用の UI ツールキット **SUI** が含まれており、Unity UI（キャンバス、TextMeshPro）を自分で組むこともできます。最初のパネルを作る前に、クックブックの [UI のセクション](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui)を読んでください。`RegisterNewPanel(id, true)` には、パネルを閉じた後もすべてのキーがロックされたままになる入力ロックのバグがあり、その修正方法がそこに書かれています。Quick Inventory は 2D UI の完全なサンプルです。

# マルチプレイ

プレイヤーは協力プレイを期待しています。シングルプレイでしか動かない、クライアントには機能が制限された版しか提供しない、プレイヤーが切断される、といった Mod には低い評価が付きます。

### 役割

| 立場 | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| シングルプレイ | false | false | false |
| ホスト | true | true | false |
| 専用サーバー | true | true | false（ローカルプレイヤーは存在しない） |
| クライアント | true | false | true |

「自分が管理役か？」は `!BoltNetwork.isClient` で判定します。シングルプレイ、ホスト、専用サーバーで true になります。`isServer` ではなくこちらを使ってください。そうしないとシングルプレイで機能が動きません。

### うまくいく設計：ホスト権限方式

1. **状態はホストが持ちます**：位置、中身、タイマー、保存データ。
2. **クライアントはホストにリクエストを送ります。** ホストはそれを確認し、適用し、結果をブロードキャストします。
3. **見た目は各プレイヤーがローカルで実行します。** 受け取った状態からモデル、パーティクル、サウンドを再現します。
4. **差分ではなく状態全体を送ります。** 「この容器には 7 個ある」はメッセージが失われたり重複したりしても問題ありませんが、「+1」はそうはいきません。
5. **途中参加者は自分から尋ねます。** クライアントは `OnGameStart` で「hello」を送り、ホストは状態全体を返します。ホストは何かが変わるたびにもブロードキャストします。タイマーでブロードキャストしてはいけません。読み込み中のクライアントはそのメッセージを受け取れず、Bolt がエラーを出します。
6. **全プレイヤーに Mod が必要です。** README と Mod のページにそのことを書いてください。

### 独自メッセージ

`Packets.NetEvent` を継承し、`Packets.Register(Net.Event)` で 1 回だけ登録します：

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

- `NewPacket(size, target)`：`size` は書き込むバイト数です。同じ順番で読み戻してください。
- 送信先：`OnlyServer`（ホストへ）、`Others`、`Everyone`、または特定の接続。
- **ホストは自分のブロードキャストを受け取りません**。変更はホスト自身がローカルで適用してください。シングルプレイでは `Send` は何もしないので、`Request` はその場合を直接処理しています。
- `from` はホスト側での送信者の接続で、ホスト自身が送信者の場合は `null` です。

hello、状態、リクエストを含む完全版は [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs) にあります。

多くのパーツからなるエフェクト（噴射、投てき、破片）では、入力値とランダムシードを含む小さなメッセージを **1 つ**だけ送ります。各プレイヤーはそのシードから同じ見た目をシミュレートし、ゲームプレイ上の結果はオーナーだけが適用します。

### ネットワーク対応オブジェクト

バニラの建築物、設計図、ゲーム自身の仕組みで配置された拾えるアイテムは、自動で同期されます。まったく新しいネットワーク対応オブジェクトには、`BoltEntity` を持つプレハブ、一意のプレハブ ID、そして**全プレイヤーでの** `EntityManager.RegisterPrefab` が必要です。

参加するクライアントは**まだ読み込み中に**オブジェクトを受け取ります。その時点でプレハブ ID が登録されていないと、クライアントは参加直後に切断されます。対策は `Bolt.PrefabDatabase.Find` の Harmony prefix から登録することで、Bolt が最初に問い合わせた瞬間に登録されます（[独自の Bolt プレハブ](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)）。

シーン内で Bolt エンティティを持つオブジェクトを非アクティブ化（`SetActive(false)`）してはいけません。完全に切り離され、セッションの同期がずれます。代わりにレンダラーとコライダーを非表示にしてください。

### マルチプレイでのセーブデータ

クライアントは自分のセーブデータを持っており、参加時に登録済みの saveable を**すべて**読み込みます。ワールドのデータも含みます。`BoltNetwork.isClient` のときに `Load` がすぐに return するのはこのためです。そうしないと、クライアントがホストのオブジェクトの古いコピーを復元してしまいます。

### ほかのプレイヤーの手

ほかのプレイヤーに自作の手持ちアイテムが見えるのは、そのプレイヤー側にある自分のアバターのコピーがそのプロップを知っている場合だけです。`CoopPlayerRemoteSetup.AddHeldItem` の prefix で追加してください（[手持ちアイテム](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)）。

### 専用サーバー

- マニフェストで `"platform": "Universal"` を設定します。
- そこでは `OnSdkInitialized` が実行されないことを忘れないでください（[Mod の構成](#anatomy)の冪等な `Setup()` で対応できます）。
- サーバーにはプレイヤーがいないので、`LocalPlayer` に触れる前に `!LoaderEnvironment.IsDedicatedServer` を確認してください。
- RedLoader 0.8 は Linux の Docker サーバーでは動作しません。

詳しくは：[07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md)

# パフォーマンス

ゲームはすでに多くの PC を限界まで使っています。1 フレームあたり 1 ms かかる Mod や、1 秒に 1 回 100 ms 固まる Mod はすぐに気付かれ、アンインストールされます。定期的なスキャンによる引っかかりを、プレイヤーは「時計のように規則的なカクつき」と表現します。

| 処理 | 通常のワールドでのコスト |
| --- | --- |
| 読み込まれているオブジェクト | 約 230 万 |
| `Object.FindObjectsOfType<T>()` | 1 回あたり約 135 ms |
| `Resources.FindObjectsOfTypeAll<T>()` | 1 回あたり約 145 ms |
| interop の呼び出し 1 回 | 約 1 µs |

ルール：

1. **毎フレームやタイマーでシーンを検索しないでください。** 代わりにフックでオブジェクトを把握します。`Awake` や `Start` の postfix でリストに追加します。すでに存在するものは、読み込み中に 1 回だけ検索します。
2. **毎フレームの処理は軽い条件で絞り込みます。** プレイヤーとの距離の 2 乗を 1 秒に数回確認し、プレイヤーが近くにいるときや自作の道具を持っているときだけ、レイキャストや重い処理を行います。
3. ゲームのデータから**導き出した値はキャッシュします**（アイテムのデータ、アイコン、マテリアル、名前）。
4. **頻繁に通る処理ではメモリを確保しません**。毎フレームの LINQ、クロージャー、文字列の整形は避けてください。
5. **変化していない UI は再描画しません**。ネットワークメッセージもタイマーではなく変化があったときに送ります。
6. **重い初期化は読み込み中に行います**。プレイ開始直後の数秒やコンストラクターでは行わないでください。

計測するには、疑わしいコードを `Stopwatch` で何度も実行して時間を測り、同じ場所で同じ方向を向いた状態で、Mod の有効時と無効時のフレーム時間を比べます。毎秒の引っかかりはスキャンを含むタイマー、一定のコストは毎フレームの処理、メニューを開いたときの引っかかりは UI の構築が原因です。

詳しくは：[08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md)

# テスト

コンパイルが通っても何の証明にもなりません。SotF の Mod のバグの大半は、実行中のゲームでしか現れません。誤ったキャスト、数フレーム遅れて読み込まれるモデル、発火しないフック、マルチプレイのタイミングなどです。

### まず安全を確保する

- セーブデータの**コピー**を使い、別のスロットでテストします。普段プレイしているセーブでは決してテストしないでください。
- テストでゲームの言語、設定、ファイルを変更したら、元に戻します。言語設定はその PC 上のすべてのゲームのコピーで共有されます。
- 作業が終わったら、テスト用の dll と開発用の Mod を `Mods/` から取り除きます。

### 作業サイクル

1. `dotnet build` を実行します。Mod がゲームにコピーされます。
2. `--savegame <test slot>` を付けてゲームを起動します。約 80 秒でワールドに入れます。
3. 機能を試します。
4. `Latest.log` を読みます。自分のログ行と、例外が出ていないかを確認します。
5. 実際に目で見るか、見た目に関わる機能ならスクリーンショットを撮ります。「ログでは動いている」と「見た目が正しい」は別の確認です。
6. ゲームを閉じ、コードを変更し、繰り返します。

`<GameDir>/boot.txt` には、ワールドを読み込むたびに実行するコンソールコマンドを 1 行に 1 つずつ書けます（例：`godmode on`）。コンソールでは、`godmode` や `settimeofday` などのバニラのコマンドが場面の準備に役立ちます。

### 自動チェック

何度も繰り返しテストするロジックには、小さな**テスト用 Mod** を書きます。自分の Mod の dll を参照し、コルーチンでワールドの読み込みを待ち、結果を確認して `[test] PASS` か `[test] FAIL` をログに書き、ゲームを終了します。リリースには含めないでください。

ゲームを再起動せずに手早く実験したい場合のために、sotf-mods-skill には**ライブブリッジ**（[`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)）があります。新しい実験用 dll を実行中のゲームに約 5 秒で読み込む開発用 Mod です。実行できるのは実験だけで、自分の Mod 自体は引き続き再起動が必要です。

### テストする項目

- 新しいワールドと既存のセーブデータ。
- セーブしてデスクトップに戻ってから読み込む場合と、セーブしてメインメニューに戻ってから読み込む場合。挙動が異なります。
- インベントリが満杯のとき、死亡、夜、そして機能を使える場合は洞窟。
- 別の言語（その後元に戻します）。
- プレイ中の設定変更。
- ログに例外が出ない 10 分から 15 分のセッション。遅れて発生するクラッシュもあります。

### マルチプレイのテスト

ホストとクライアントが必要です。友人、2 台目の PC、2 つ目の Steam アカウントのいずれかを用意してください。リリースのたびに次を確認します：

- ホストに見えるものがすべてクライアントにも見え、その逆も同じであること。
- クライアントが機能を見るだけでなく**使える**こと。
- 自作のオブジェクトがすでにあるセーブデータにクライアントが参加しても切断されないこと。
- ホストとしてセーブして再読み込みした後、何も重複したり失われたりしないこと。
- どちらのログにもエラーがないこと。

詳しくは：[09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md)

# 品質と仕上げ

Mod がゲームの一部のように感じられるかどうかを、プレイヤーは最初の 1 分で判断します。Sons of the Forest には HUD がほとんどなく、魔法もありません。それに合わせてください。

- **言葉で伝えず、見せる。** 「アイテムを設置しました！」や「Mod を読み込みました」といったメッセージは出しません。状態はワールドの中で見せます。中身が増えていく容器、うなる機械、点灯する明かりなどです。
- **魔法のような仕組みにしない。** 物事はメニューに書かれているからではなく、プレイヤーに見える理由（スロットに入ったアイテム、ワイヤー、水、時間の経過）によって起こるようにします。「K を押してアイテムを入手」より「作って使う」のほうが優れています。
- **ゲーム自身のアセットを使う**：バニラのモデル、FMOD のサウンド、パーティクル、インタラクションアイコン、クラフトマット、設計図の本。手間をかけずにアートスタイルやライティングと調和します。
- **ゲームと同じ流儀で名前を付ける**：短く具体的に（「Advanced Organic Recycler 3000」ではなく「Compost Bin」）、翻訳したうえで英語のフォールバックを用意します。
- **クライアントにも機能をすべて提供する。** 1 人のプレイヤーに見えるものは、全員に見えるようにします。
- **設定は少なく、既定値は適切に。** SDK の設定ページと、ゲーム自身の入力アクションを使います。
- **堅牢にする。** フックや更新ループから例外を投げてはいけません。エラーを捕まえ、1 回だけログに出し、動作を続けます。Mod を外してもセーブデータが壊れないようにしてください。
- **負荷を小さく。** 何もしていないときのフレームコストはゼロにし、プレイヤーが探し回る必要のある依存関係を作らないでください。
- **プレイヤー向けに書く。** README には、Mod の機能、ゲーム内での使い方、設定、対応言語、マルチプレイ対応、導入方法を書きます（[テンプレート](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)）。スクリーンショットでは、明るい場所で、誰の Steam 名も映さずに、ワールドの中で機能を見せます。
- **コードは小さく明快に**：1 ファイルに 1 機能、わかりやすい名前、使われていないコードやテストの残骸は残さないでください。

詳しくは：[10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md)

# リリースのパッケージ化

1. `manifest.json` の `version` を上げます。
2. `dotnet build -c Release` でビルドします。zip は `ReleaseBuild/MyMod.zip` に出力されます。
3. zip の中身を確認します。そのままゲームフォルダーに展開できる構成でなければなりません：

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- `.pdb`、interop dll、`0Harmony.dll`、UnityExplorer、テスト用 Mod は含めないでください。
- csproj には `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` が必要です（テンプレートには含まれています）。これがないと、dll にビルドフォルダーのフルパスが含まれ、そこには Windows のユーザー名も含まれます。
- 画像などのファイルは dll に埋め込み（`<EmbeddedResource Include="Assets\icons.png" />`）、`AssetLoaders.LoadTextureFromAssembly` で読み込めます。

詳しくは：[02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging)

# SOTF Mods で公開する

SOTF Mods は、プレイヤーが RedLoader 用の Mod を探してダウンロードする場所です。Mod には **Mod ページ**（名前、説明、画像、タグ）と**バージョン**（zip と変更履歴）があります。

### 最初の Mod ページ

[アカウントを作成](/register)し、[新しい Mod をアップロード](/dashboard/new/mod)します。次のものを用意しておいてください：

- 名前と、マルチプレイ対応について触れた 1 文か 2 文の概要。
- 説明（README をタイトルと画像を除いて使えます）。
- スクリーンショット（最初の 1 枚がサムネイルになります）。
- カテゴリー、タグ、ライセンス。
- マルチプレイでの役割：全プレイヤーに必要か、クライアント側のみか。
- zip と最初の変更履歴。

サイトは zip 内の `manifest.json` を読み取ります。`id` がサイト上の Mod の id に、`version` が最初のバージョンになります。新しい Mod ページは、公開される前にモデレーターが審査します。

### 更新

ダッシュボードの[自分の Mod](/dashboard/mods) から、新しい zip を同じ Mod の新しいバージョンとしてアップロードします。`id` は同じままにして `version` を上げてください。新しい Mod としてアップロードすると、id がすでに使われているため失敗します。変更履歴は**プレイヤー向けに**、プレイヤーにとって何が変わったかを短い箇条書きで書きます：

```text
- コンポスト容器にどれだけ入っているかが表示されるようになりました。
- 修正：マルチプレイでクライアントが容器を開けなかった問題。
```

クラス名や「コードをリファクタリング」といった内容は書かないでください。

### スクリプトから公開する（任意）

サイトにはクリエイター向けの API があります。ダッシュボードの [API ページ](/dashboard/api)で API キーを作成し、[クリエイター API ガイド](/developers/api.md)を読んでください。[`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) はバージョンをアップロードし、[`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) は新しい Mod ページを下書きとして作成してサイトのチェック結果を表示し、指示したときだけ申請します。どちらも API キーを環境変数 `SOTF_API_KEY` から読み取ります。キーをファイル、コマンドライン、コミットに貼り付けないでください。

### オープンソース（推奨）

ソース、README、LICENSE（MIT がよく使われます）、変更履歴を含む公開 GitHub リポジトリがあると、プレイヤーは Mod を信頼しやすくなり、ほかの Mod 制作者の学習にも役立ちます。push する前に毎回、個人的な情報が含まれていないか確認してください。API キー、Windows のユーザーフォルダー以下のパス、メールアドレス、Steam 名、セーブデータ、ログ、`*.csproj.user` などです。[`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template) を使ってください。

詳しくは：[11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md)

# リリース後：保守

### バージョンと互換性

- SemVer：修正はパッチ（`1.0.1`）、機能追加はマイナー（`1.1.0`）、セーブデータや設定の互換性がなくなる変更はメジャー（`2.0.0`）。
- リリース後は、アイテム ID、レシピ ID、プレハブ ID、セーブ名、設定キーを**決して変更しないでください**。セーブデータやプレイヤーの設定がそれに依存しています。代わりに新しいものを追加します。
- セーブデータの形式が変わったら、その `Version` を上げ、古いデータは捨てずに読み込み時に変換します。

### バグ報告

次の順で情報を求めます：

1. 問題が起きたセッションの `<GameDir>/_Redloader/Latest.log`。次回の起動時に上書きされるので、再起動する前にコピーしてもらう必要があります。プレイヤーは[ログを共有](/logs)から非公開のリンクで共有できます。
2. Mod の一覧とバージョン。
3. シングルプレイかマルチプレイか。ホスト、クライアント、専用サーバーのどれか。
4. 直前に何をしていたか。

ログにはプレイヤーの Steam 名やパスが含まれることがあります。公開の issue に貼り付けないでください。

### ゲームや RedLoader が更新されたとき

1. 次回の起動時に RedLoader に interop を再生成させます。
2. すべての Mod をビルドし直します。名前が変わったメンバーや削除されたメンバーはコンパイルエラーでわかります。
3. フックをテストし直します。以前は呼ばれていたメソッドが、インライン化されているかもしれません。
4. 依存している ID を確認します。
5. 修正版を公開し、どのゲームバージョンへの対応かを変更履歴に書きます。

RedLoader 自体が更新された場合は、まずリリースノートを読み（0.8.0 は全面的な書き直しでした）、新しいバージョンが必要な場合にだけ `loaderVersion` を上げてください。

### Mod の開発終了

Mod ページと README でその旨を伝え、最後に動いたバージョンをダウンロードできるようにしておき、そのセーブデータが読める状態を保ってください。

詳しくは：[12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md)

# トラブルシューティング

| 症状 | 考えられる原因 | 対処 |
| --- | --- | --- |
| タイトル画面に MODS ボタンがない | RedLoader が読み込まれていない | `version.dll` がゲームの exe の横にあるか確認します。一部の Windows アップデートで読み込みが壊れることがあります（RedLoader issue #48）。ウイルス対策ソフトも確認してください。 |
| 最初の数回の起動に約 9 分かかる | Defender が生成された 235 個の dll をスキャンしている | `<GameDir>` を Defender の除外に追加します。 |
| Mod が MODS の一覧にない | マニフェストがない、フォルダーが違う、または `loaderVersion` がインストール済みのローダーより新しい | `Mods/MyMod.dll` と `Mods/MyMod/manifest.json` の名前を一致させ、`loaderVersion` を `0.8.6` にします。 |
| 専用サーバーで読み込まれない | `platform` が `Client` | `Universal` に設定します。 |
| コンソールコマンドが何もしない | メソッドが `static` でない、またはチートなしのマルチプレイ | `static` にします。マルチプレイではコンソールにチートが必要です。 |
| 読み込み後にアイテムがインベントリから消える | 登録が遅すぎる | `OnSdkInitialized` と `OnBeforeLoadSave` で登録します。 |
| Harmony パッチが発火しない | メソッドがインライン化されている（`CallerCount(0)`）、または別のオーバーロードをパッチしている | ログ出力で確認し、呼び出し元をパッチします。 |
| `NotSupportedException: Method unstripping failed` | その Unity メソッドがゲームから取り除かれている | 代替手段を使います。 |
| `==` での比較が失敗する、`Contains` で見つからない | Il2Cpp のラッパー | `GetInstanceID()` か `.Pointer` で比較します。 |
| 建築物を配置して数分後、またはインベントリを開いたときにゲームがクラッシュする | SonsSdk 0.8.6 のガベージコレクター関連の 2 つのバグのどちらか | [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector) の修正を適用します。 |
| パネルを閉じた後もすべてのキーがロックされたまま | SUI の入力ロックのバグ | クックブックの [UI のセクション](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui)を参照してください。 |
| クライアントが参加してすぐに切断される | クライアントの読み込み中に Bolt プレハブ ID のどれかが未登録 | `PrefabDatabase.Find` の prefix から登録します（[マルチプレイ](#multiplayer)を参照）。 |
| 参加後、クライアントに自作オブジェクトの重複が見える | クライアント自身のセーブデータからワールドのデータを読み込んでいる | `BoltNetwork.isClient` のときは `Load` ですぐに return します。 |
| クライアントは機能を見られるが使えない | 処理がホスト上でローカルにしか実行されていない | ホストにリクエストを送ります（[マルチプレイ](#multiplayer)を参照）。 |
| 毎秒ゲームがカクつく | シーンの定期的なスキャン | フックとリストを使います（[パフォーマンス](#performance)を参照）。 |
| インタラクションアイコンが表示されない | `refresh` が `true` でない、またはプレイヤーが GUI をオフにしている | `CreateLinkUi(..., true)`。ゲームの設定で GUI がオフの場合、Mod の表示は出せません。 |
| アイテム名がキーのまま表示される、または複数形がおかしい | ローカライズのエントリが足りない | `I_<id>` と `I_<id>_PLURAL` に `ItemsTable.AddEntry` を使います。 |
| dll の中に Windows のユーザー名が含まれる | Release ビルドに pdb のパスが埋め込まれている | Release で `DebugType none` にします。 |
| テスト後にゲームが別の言語で起動する | テストで共有の言語設定が変わった | 元に戻し、`PlayerPrefs.Save()` を呼びます。 |
| `Latest.log` に手がかりがないままゲームが落ちる | ネイティブクラッシュ | `ErrorLog.log`、`Player.log`、Windows イベントビューアーのアプリケーションログ（イベント 1000 と 1026）を確認します。 |

# 実際の Mod から学ぶ

次の 5 つの Mod はオープンソース（MIT）で、このガイドの内容をすべて守っています。実際に動くコードを読むのが、いちばん早い学び方です。

| Mod | 学べること |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | モデルを組み合わせたツールのクローン、バニラの建築物の再利用、独自の設計図、調理鍋の制御の乗っ取り、成長と天候、返却処理を含むホスト権限方式のネットワーク、16 言語 |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | 釣りのミニゲーム：アイテムと手持ちのプロップ、水面と波の検出、釣り糸、FMOD のループ、トロフィーの展示台、見た目だけの同期、専用サーバー対応 |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | NPC の AI の制御、ルートモーションでの歩行、ポーズ、アイテムを渡すバッグ、tactipad での指示、ロープ、マルチプレイでのスナップショットとリクエスト |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | 独自アイコンのアイテム、設計図の建築物、電気と配線、実際のゲーム内装置の再利用、Bolt プレハブ、ホスト権限方式のワールド状態 |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | 完全な 2D UI：キャンバス、TextMeshPro、スクロール、ドラッグアンドドロップ、コードからのクラフト、インベントリキーの乗っ取り、16 言語 |

[13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) には、これらの Mod で使われているすべての手法が、該当するファイルとメソッドへのリンク付きで載っています。

コミュニティのリソース：

- [RedLoader のドキュメント](https://tonimacaroni.github.io/RedLoader/)
- [コミュニティのチュートリアル](https://imaxel0.github.io/sotf-mods-tutorials/)（SUI、AssetBundles、Harmony の章）。注意：`LocalPlayer` は `TheForest.Utils` にあり、デバッグコマンドは `static` にする必要があり、テンプレートを使う場合は `Sons.dll` を手動で追加する手順は不要です。

AI コーディングエージェントを使う場合は、[`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md) を渡してください。同じ知識をエージェント向けに書いたものです。

# 用語集

| 用語 | 意味 |
| --- | --- |
| **IL2CPP** | C# をネイティブコードとして配布する Unity の方式です。ゲームのコードが読めない理由です。 |
| **interop、ラッパー** | ゲームのクラスを写し取り、呼び出しをネイティブコードに転送する自動生成の C# クラスです。 |
| **RedLoader** | Sons of the Forest 用の Mod ローダーです。 |
| **SonsSdk** | このゲーム用の RedLoader の SDK です：`SonsMod`、イベント、アイテム、セーブデータ、UI、ネットワーク用のヘルパー。 |
| **Harmony、prefix、postfix** | フック用のライブラリ、ゲームのメソッドの前に実行されるコード、後に実行されるコードです。 |
| **Bolt** | ゲームのマルチプレイ用ライブラリです。 |
| **ホスト、クライアント、専用サーバー** | ホストするプレイヤー、参加するプレイヤー、ローカルプレイヤーのいないサーバーです。 |
| **ホスト権限方式** | 共有の状態を変更するのはホストだけで、クライアントはリクエストを送ります。 |
| **`NetEvent`、パケット** | SonsSdk の独自ネットワークメッセージです。 |
| **Bolt エンティティ、プレハブ ID** | ネットワーク対応オブジェクトと、その種類を全プレイヤーで識別する番号です。 |
| **`ItemData`** | アイテムの定義です：ID、名前、フラグ、モデル。 |
| **Layout item group** | インベントリやクラフトマット上のアイテムのモデルです。 |
| **設計図、クラフトノード** | 設計図の本にある建築物と、プレイヤーが材料を入れていく半透明の枠組みです。 |
| **LinkUi** | ゲームのインタラクションアイコン（オブジェクト上に表示されるキー）です。 |
| **FMOD イベント** | `event:/physics/water/water_impact_small` のような名前を持つゲームのサウンドです。 |
| **`Latest.log`** | `<GameDir>/_Redloader/` にある、現在のセッションの RedLoader のログです。 |
| **SemVer** | メジャー.マイナー.パッチ形式のバージョン番号です。 |

# リリース前チェックリスト

リリースのたびにコピーして使ってください。

- [ ] シングルプレイ、ホスト、クライアントで動作し、クライアントが機能を見るだけでなく使える。
- [ ] 自作のオブジェクトがすでにあるセーブデータにクライアントが参加しても切断されない。
- [ ] セーブして終了してから読み込み、セーブしてメニューに戻ってから読み込んでも、何も重複したり失われたりしない。
- [ ] 10 分から 15 分のセッションの後も `Latest.log` に例外がない。
- [ ] 何もしていないときに測定できるフレームコストがなく、定期的なカクつきもない。
- [ ] HUD にテキストを大量に出さず、状態はバニラのアイコン、サウンド、モデルを使ってワールドの中で見せている。
- [ ] 表示されるすべての文字列が翻訳され、英語のフォールバックがある。
- [ ] 独自の設計図や `ItemBuilder.AddInventoryItem` を使う場合、SDK のクラッシュ修正を適用している。
- [ ] `version` を上げ、`loaderVersion` は `0.8.6`、`platform` は正しく、`id` は変わっていない。
- [ ] zip の構成が正しい：pdb なし、interop dll なし、dll にローカルパスなし。
- [ ] README とプレイヤー向けの変更履歴を書いた。
- [ ] テスト用 Mod、開発用 Mod、テスト用セーブを削除し、ゲームの設定を元に戻した。
- [ ] push する前に、リポジトリにキー、パス、メールアドレス、Steam 名が含まれていないか確認した。
