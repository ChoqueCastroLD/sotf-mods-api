---
title: Sons of the Forest の Mod の導入方法
seoTitle: Sons of the Forest の Mod 導入方法（2026）：手順ガイド
description: SotF Mods Launcher を入れてゲーム内から Mod を入手するか、RedLoader を手動で設定します。ウイルス対策の誤検知やパッチ対応も含む手順ガイド。
tldr: SotF Mods Launcher をダウンロードしてインストーラーを実行し、Steam で「プレイ」を押します。ランチャーはゲームの前に開き、このサイトのどの Mod や Mod パックも、必要な Mod と一緒に導入できます。Mod ローダーの RedLoader は最初から入っています。すべて手動で設定することもできます。このガイドでは両方の方法とよくある問題を解説します。
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: ゲームを確認
  redloader: ランチャーを導入
  mods: Mod を追加
  verify: ゲーム内で確認
  antivirus: ウイルス対策の警告
  bepinex: BepInEx と RedLoader
  update: 更新とアンインストール
  dedicated: 専用サーバー
  troubleshooting: トラブルシューティング
  oneclick: 以前のインストーラー
faq:
  - q: Steam でゲームを持っている必要がありますか？
    a: はい。Sons of the Forest の Mod はゲームの PC 版で動作します。RedLoader は Steam にインストールされたゲームファイルを変更するため、Windows の Steam 版（または Proton 経由の Linux や Steam Deck）が必要です。
  - q: Mod を使うと BAN されますか？
    a: Sons of the Forest にはチート対策システムがなく、コミュニティでは Mod が公然と使われています。マルチプレイでは Mod の使用に同意した人とだけ遊び、全員が同じ Mod とバージョンを使ってください。
  - q: Mod でセーブデータが壊れますか？
    a: ほとんどの Mod はセーブデータに触れません。アイテムや建築物、ワールドの変更を加える Mod は、プレイ途中で外すと痕跡が残ることがあります。安全に外せるかどうかは Mod のページに書かれています。大きな Mod を試す前にセーブフォルダーをバックアップしてください。
  - q: Mod を入れても何も起きないのはなぜ？
    a: たいていはランチャーまたは RedLoader が未導入、Mod を間違ったフォルダーに展開した、必要なライブラリが足りない、または BepInEx 用の Mod である、のいずれかです。RedLoader のコンソールから順に、トラブルシューティングの項目を確認してください。
  - q: ゲームファイルはどこにありますか？
    a: Steam で Sons of the Forest を右クリックし、管理、ローカルファイルを閲覧の順に選びます。開いたフォルダーに SonsOfTheForest.exe があり、RedLoader と Mod はそこに入れます。
  - q: ゲームのアップデート後も Mod は動きますか？
    a: 必ずしも動くとは限りません。パッチで RedLoader や一部の Mod が更新されるまで動かなくなることがあります。Mod のページ、コメント、レビューで、現在のゲームバージョンで動くか確認してください。
---

# ゲームを確認

Mod は **Steam 版 Sons of the Forest の PC 版**で動作します（Windows、または Proton 経由の Linux と Steam Deck）。始める前に Steam でゲームを更新してください。ランチャーとほとんどの Mod は最新パッチに合わせて作られています。

ゲームフォルダーを探します。Steam で **Sons of the Forest** を右クリックし、**管理**、**ローカルファイルを閲覧** の順に選びます。開いたフォルダーに `SonsOfTheForest.exe` があります。通常は次の場所です：

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> ゲームが更新されたばかりなら、Mod のページ、コメント、レビューで、新しいバージョンですでに動くか確認しましょう。

# ランチャーを導入

SOTF Mods のすべての Mod には、Sons of the Forest 用に作られた Mod ローダー RedLoader が必要です。SotF Mods Launcher には最初から入っているので、導入するのはランチャーだけです。

## 方法 A：SotF Mods Launcher（推奨）

1. [ランチャーのページ](/launcher) からインストーラーをダウンロードします。
2. `SotF-Mods-Launcher-Setup.exe` を実行します。どの Steam ライブラリにあってもゲームを見つけ、Visual C++ がなければインストールし、ランチャーをダウンロードします。
3. Steam で **プレイ** を押します。ゲームの前にランチャーが開きます。初回の起動は RedLoader がゲームを準備するため数分かかります。以降はメニューが 1 秒ほどで表示されます。

## 方法 B：RedLoader を手動で導入

1. [RedLoader の公式リリース](https://github.com/ToniMacaroni/RedLoader/releases) から最新の `RedLoader.zip` をダウンロードします。
2. 中身をすべてゲームフォルダーの `SonsOfTheForest.exe` と同じ場所に展開します。
3. ゲームを一度起動します。RedLoader がコンソールウィンドウを開き、`_RedLoader`、`Mods`、`Libs` の各フォルダーを作成します。

> [!WARNING]
> ランチャーはこのサイトかその GitHub ページから、RedLoader は公式の GitHub ページからダウンロードしてください。ほかのサイトのコピーは古いか改ざんされている可能性があります。

# Mod を追加

**ランチャーの場合：** **MODS** を開き、Mod を探してインストールします。必要な Mod も一緒にインストールされます。このサイトでは、Mod や Mod パックのインストールボタンを押すとランチャーで直接開きます。

**手動の場合：**

1. Mod のページで **必要なもの** を確認し、必要なライブラリを先にすべて導入します。
2. **ダウンロード** をクリックして `.zip` を開きます。
3. zip 内のフォルダー構成を保ったままゲームフォルダーに展開します。Mod のファイルは `Mods`（`.dll` と、多くの場合同名のフォルダー）に、ライブラリが含まれていれば `Libs` に入ります。
4. zip に `.dll` しか入っていない場合は、そのまま `Mods` フォルダーに入れてください。

> [!IMPORTANT]
> 専用サーバー用の Mod はゲームフォルダーではなく、サーバー自身のフォルダーに入れます。[専用サーバー](#dedicated) を参照してください。

# ゲーム内で確認

1. いつもどおり Steam からゲームを起動します。ランチャーで、その Mod がインストール済みで、プロファイルで有効になっていることを確認します。RedLoader を手動で入れた場合は、コンソールがゲームの横に開き、読み込んだ Mod を一覧表示します。エラーは赤で表示されます。
2. タイトル画面で **F1** を押して RedLoader のパネルを開き、Mod が一覧にあることを確認します。設定のある Mod はここに設定が表示されます。
3. ゲームを開始またはロードして Mod を試します。

一覧に Mod がない場合は [トラブルシューティング](#troubleshooting) へ。

# ウイルス対策の警告（誤検知）

一部のウイルス対策ソフトや Windows SmartScreen は、ランチャー、RedLoader、あるいは Mod を検出することがあります。Mod ローダーはゲームにコードを注入するため、まさにヒューリスティック検出の対象になり、安全なファイルでも警告が出ることはよくあります。

ファイルを信頼する前に：

- **公式の入手先だけから** ダウンロードします。SOTF Mods の Mod ページ、またはランチャーと RedLoader の公式 GitHub リリースです。
- **チェックサムを照合します。** SOTF Mods の各バージョンにはファイルの SHA-256 が表示されています。Windows の PowerShell で `Get-FileHash .\file.zip`（または `certutil -hashfile file.zip SHA256`）を実行して比べてください。
- **スキャン結果を確認します。** 公開された各バージョンは VirusTotal でスキャンされ、レポートはバージョンページにリンクされています。自分で [VirusTotal](https://www.virustotal.com) にアップロードすることもできます。

すべて一致すれば、ファイルを隔離から戻し、**ゲームフォルダーだけ**を除外に追加できます。ウイルス対策を完全に無効にするのはやめましょう。怪しい点があれば Mod のページから報告してください。モデレーターがすぐに確認します。

# BepInEx と RedLoader

SOTF Mods に掲載されているのは **RedLoader** 用の Mod です。BepInEx 用の Mod（ほかのサイトでよく見かけます）には別のローダーが必要で、RedLoader のフォルダーに入れても何も起きず、エラーも表示されません。

- 導入前に、その Mod が RedLoader 用かどうかを確認してください。
- 2 つのローダーを同時に入れないでください。以前 BepInEx を使っていた場合は、ゲームフォルダーからそのファイル（`BepInEx`、`doorstop_config.ini`、`winhttp.dll`）を削除してください。

# 更新とアンインストール

**Mod の更新：** ランチャーが Mod の更新を表示し、インストールします。手動の場合は新しいバージョンをダウンロードして古いファイルに上書きします。先に変更履歴を読んでください。新しいライブラリや設定の初期化が必要な更新もあります。

**ランチャーや RedLoader の更新：** ランチャーは自動で更新されます。手動の場合は新しいリリースを古いものの上に展開します。ゲームにパッチが入ったあとでゲームが起動しなくなった場合は、RedLoader の新しいリリースを待ちましょう。

**Mod の削除：** ランチャーで削除するか、`Mods` からその `.dll` とフォルダーを削除します。先に Mod のページを確認してください。プレイ途中で安全に外せない Mod もあります。

**RedLoader を完全に削除：** `_RedLoader`、`Mods`、`Libs` と、RedLoader の zip が `SonsOfTheForest.exe` の横に追加したほかのファイルを削除します。そのあと Steam で **プロパティ** を開き、**インストール済みファイル** から **ゲームファイルの整合性を確認** を選びます。

# 専用サーバー

RedLoader は Sons of the Forest の専用サーバーでも動作します。

1. 手動導入と同じ手順で、サーバーフォルダー（`SonsOfTheForestDS.exe` があるフォルダー）に RedLoader を導入します。
2. ページに専用サーバー対応と書かれている Mod だけを、サーバーの `Mods` フォルダーに入れます。
3. 各 Mod のマルチプレイに関する注意を確認します。サーバーだけで必要なものもあれば、全プレイヤーのゲームにも必要なものもあります。全員が同じバージョンを使ってください。

多くのゲームサーバー事業者は、管理パネルで RedLoader をワンクリックで導入できるようにしています。対応していない場合は、ファイルマネージャーや FTP でファイルをアップロードしてください。

# トラブルシューティング

## 何も起きない：コンソールも Mod も出ない

ランチャーまたは RedLoader が動いていません。ファイルが `SonsOfTheForest.exe` と同じ場所（サブフォルダーではなく）にあるか、Steam からゲームを起動したか、ウイルス対策ソフトに隔離されていないかを確認してください。迷ったらインストーラーをもう一度実行しましょう。

## 起動時にゲームがクラッシュする・閉じる

たいていはゲームのアップデート後に起こります。[RedLoader のリリース](https://github.com/ToniMacaroni/RedLoader/releases) で、新しいビルドに対応したバージョンを探してください。原因の Mod を探すには、`Mods` からすべての Mod を出し、少しずつ戻していきます。

## Mod が一覧に出ない

フォルダーが間違っている、必要なライブラリが足りない、または BepInEx 用の Mod である可能性が高いです。RedLoader のコンソールの赤い行を読んでください。足りないファイルやライブラリの名前が表示されています。

## 「Windows によって PC が保護されました」

SmartScreen は、あまり見かけないプログラムに警告を出します。[ランチャーのページ](/launcher) からインストーラーをダウンロードしたなら、**詳細情報** をクリックし、続けて **実行** をクリックしてください。[ウイルス対策の警告](#antivirus) も参照してください。

## インストーラーがゲームを見つけられない

手動で導入してください。[ランチャーのページ](/launcher) にある zip を、`SonsOfTheForest.exe` があるフォルダーに展開します。

## マルチプレイで参加できない・同期がずれる

ランチャーからサーバーに参加すると、そのサーバーが使っているのと同じバージョンの Mod がインストールされます。ランチャーを使わない場合は、ホストだけが必要と書かれた Mod を除き、全員が同じ Mod とバージョンを使う必要があります。Mod の一覧を見比べて、同じバージョンに更新してください。

# 以前のインストーラーとマネージャー

旧 **SOTF Mods One-Click** インストーラー（`sotfmodsoneclick-setup`）はサイトと連携しなくなりました。インストールしている場合は **Windows の設定** の **アプリ** からアンインストールしてください。

[SotF Mods Launcher](/launcher) がこれと SotF Mods Manager に代わるものです。すでに入っている Mod は、ランチャーの Default プロファイルになります。RedLoader の開発者による Mod マネージャー [RedManager](https://github.com/ToniMacaroni/RedManager/releases) も、好みであれば引き続き使えます。
