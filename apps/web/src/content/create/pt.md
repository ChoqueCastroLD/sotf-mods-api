---
title: "Como criar mods de Sons of the Forest: o guia completo"
description: "Crie um mod de Sons of the Forest com RedLoader e SonsSdk: ambiente, primeiro mod, Harmony, Il2Cpp, multijogador, testes, empacotamento e publicação no SOTF Mods."
anchors: [how-it-works, setup, first-mod, anatomy, game-code, harmony, il2cpp, building-blocks, multiplayer, performance, testing, quality, packaging, publishing, maintenance, troubleshooting, examples, glossary, checklist]
---

Este guia leva você do zero, sem nada instalado, até um mod bem acabado e pronto para multijogador, que os jogadores baixam no SOTF Mods, e depois mostra como mantê-lo funcionando. Na primeira vez, leia na ordem; depois, vá direto à parte de que precisar.

Você precisa saber ler C# básico. Não precisa conhecer os detalhes internos da Unity, engenharia reversa nem redes: o guia explica cada assunto na primeira vez em que ele aparece.

Tudo aqui foi conferido com o **RedLoader 0.8.6** e a build atual do jogo na Steam. A versão mais aprofundada e técnica de cada parte está no [repositório sotf-mods-skill](https://github.com/ChoqueCastroLD/sotf-mods-skill), com link no fim de cada seção.

A versão curta, se você quiser ver o caminho inteiro primeiro:

1. Instale o jogo, o [RedLoader](#setup) e o .NET SDK.
2. Crie um projeto a partir do template e [compile seu primeiro mod](#first-mod). Leva uns dez minutos.
3. Encontre as classes do jogo de que precisa com o dnSpyEx e o UnityExplorer, e [crie hooks nelas com o Harmony](#harmony).
4. [Faça o mod funcionar no multijogador](#multiplayer) e [teste-o](#testing) em uma sessão de verdade.
5. [Empacote o zip](#packaging) e [publique no SOTF Mods](#publishing).

# Como funcionam os mods de Sons of the Forest

Sons of the Forest é um jogo da Unity feito com **IL2CPP**: o código C# dos desenvolvedores foi convertido em C++ e compilado em código de máquina nativo (`GameAssembly.dll`). Isso tem duas consequências que você vai sentir o tempo todo:

- **Não existe código C# do jogo para ler.** Você vê os nomes de classes, campos e métodos, mas não o que os métodos fazem.
- Seu código C# não conversa diretamente com o código nativo. Ele passa por **wrappers de interop**: classes C# geradas com os mesmos nomes das classes do jogo, cujos métodos repassam cada chamada para o jogo nativo.

Quatro peças tornam os mods possíveis:

| Peça | O que é |
| --- | --- |
| **RedLoader** | O carregador de mods, um fork do MelonLoader. Ele é injetado no jogo quando o jogo abre, gera os wrappers de interop para o código do jogo e carrega seu mod. |
| **SonsSdk** | O SDK do RedLoader para este jogo. Ele oferece uma classe base para o mod (`SonsMod`), eventos de ciclo de vida e helpers para itens, saves, configurações, UI, sons, blueprints e rede. |
| **HarmonyX** | Uma biblioteca que cria hooks em métodos do jogo, para que seu código rode antes ou depois deles, ou os substitua. Vem junto com o RedLoader. |
| **Photon Bolt** | A biblioteca de multijogador do jogo. Mods multijogador a usam pelos helpers de pacotes do SonsSdk. |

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

A plataforma é estável: o último patch de conteúdo do jogo saiu em 15 de janeiro de 2025, e o RedLoader 0.8.6 (fevereiro de 2025) é a última versão. O que você aprende e cria hoje continua funcionando, a menos que um dos dois seja atualizado (veja [Depois do lançamento](#maintenance)).

# Prepare seu PC

### O jogo

Instale Sons of the Forest pela Steam. A pasta padrão é:

```text
C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest
```

Este guia chama essa pasta de `<GameDir>`. Se você instalou o jogo em outro lugar, use o seu caminho onde aparecer `<GameDir>`.

### RedLoader

1. Baixe o `Redloader.zip` nas [versões do RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Extraia em `<GameDir>`. Agora você tem uma pasta `_Redloader`, o `version.dll` e o `doorstop_config.ini` ao lado do exe do jogo.
3. Abra o jogo. A primeira abertura gera os wrappers de interop (235 dlls) e leva alguns minutos. Se demorar muito mais (uns 9 minutos), o Windows Defender está analisando cada dll gerada: adicione uma exclusão do Defender para `<GameDir>`.
4. Na tela inicial, agora deve aparecer um botão **MODS**. Isso significa que o RedLoader está funcionando.

O instalador RedManager, com link na [documentação do RedLoader](https://tonimacaroni.github.io/RedLoader/), faz o mesmo e também instala extras. Os jogadores seguem os mesmos passos no nosso [guia de instalação](/install).

Para ver uma janela de log enquanto o jogo roda, defina `show_console = true` em `<GameDir>/UserData/_Redloader.cfg`.

### Ferramentas de desenvolvimento

| Ferramenta | Para que serve |
| --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) 6 ou mais recente | Compila seu mod. Os mods usam `net6` como alvo, e SDKs mais novos (até o 10) compilam sem problema. |
| Um editor de C# | Visual Studio, Rider ou VS Code com a extensão de C#. Qualquer um que abra um `.csproj`. |
| [dnSpyEx](https://github.com/dnSpyEx/dnSpy) | Navega pelas classes, campos e assinaturas de métodos do jogo em uma janela. |
| `ilspycmd` (`dotnet tool install -g ilspycmd`) | Descompila o SonsSdk e o RedLoader. Eles são C# normal, então você consegue ler exatamente o que cada helper faz. |
| UnityExplorer_Sons 4.9.4 (opcional) | Um inspetor dentro do jogo: navegue por objetos ao vivo, leia e edite campos, rode C#. F7 abre e fecha. Só para desenvolvimento; nunca faça seu mod depender dele. |
| Git e uma conta no GitHub (opcional) | Controle de versão e um repositório público do código. |
| Python 3 (opcional) | Só se você quiser publicar por scripts (veja [Publicação](#publishing)). |

### Onde fica cada coisa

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

Os saves, o log da própria Unity (`Player.log`) e as configurações do jogo ficam em `%USERPROFILE%\AppData\LocalLow\Endnight\SonsOfTheForest`. Os slots de save do modo single player são as pastas numeradas em `Saves\<steamid>\SinglePlayer\`.

Mais: [01-prerequisites](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/01-prerequisites.md).

# Seu primeiro mod

### Crie o projeto

Há duas formas. Escolha uma.

**A. O template oficial**

```text
dotnet new install RedLoader.Templates@1.2.7
dotnet new sotfmod -n MyMod -g "<GameDir>" -o MyMod -c false
```

`-g` é a pasta do jogo, e `-c false` deixa de fora os comentários do template. Depois:

- apague `Config.cs`, `MyModUi.cs` e a pasta `run` se ainda não precisar de configurações nem de UI;
- remova a linha `$schema` do `manifest.json` (essa URL retorna 404);
- deixe o `MyMod.csproj.user` fora do git, porque ele guarda o caminho local do seu jogo.

**B. Os templates do sotf-mods-skill**

Copie os arquivos de [`templates/`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/templates) para uma pasta nova e renomeie `MyMod` em todos os lugares: nomes de arquivo, o namespace, o `id` do manifest e o id de rede em `Net.cs`. Renomeie `gitignore.template` para `.gitignore`. Esse projeto compila sem avisos e já inclui os padrões de save, loop de atualização e multijogador usados mais adiante neste guia.

### Escreva o código

Substitua a classe do mod por esta:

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

O que cada linha faz:

- `SonsMod` é a classe base que o RedLoader procura.
- `HarmonyPatchAll = true` aplica automaticamente todos os patches do Harmony do seu projeto (veja [Harmony](#harmony)).
- `OnSdkInitialized` roda uma vez, quando a tela inicial está pronta. `OnGameStart` roda toda vez que um mundo termina de carregar.
- `RLog.Msg` escreve em `_Redloader/Latest.log`. Comece cada linha com o nome do seu mod para conseguir encontrá-la.
- `[DebugCommand]` adiciona um comando de console. O método **precisa ser `static`**. 392 é o id do item graveto.

### Compile e rode

```text
dotnet build
```

A build copia o `MyMod.dll` para `<GameDir>/Mods/` e o `manifest.json` para `<GameDir>/Mods/MyMod/`. Depois:

1. Abra o jogo. Seu mod aparece no menu **MODS** da tela inicial.
2. Abra `<GameDir>/_Redloader/Latest.log` e procure `[MyMod] SDK ready`.
3. Carregue um mundo. `[MyMod] world loaded` aparece no log.
4. Pressione **F1** para abrir o console, digite `givesticks` e pressione Enter. Cinco gravetos aparecem no seu inventário.

**Os mods não têm hot reload.** Depois de cada mudança: feche o jogo, compile e abra de novo.

Para entrar em um mundo mais rápido, adicione `--savegame <slot>` às opções de inicialização do jogo na Steam (clique com o botão direito no jogo, depois Propriedades, depois Opções de inicialização). `<slot>` é o nome da pasta de um save single player. Crie um save separado para testes; nunca teste em um save que importa para você.

Variantes úteis de build:

```text
dotnet build -c Release                                  release build + ReleaseBuild/MyMod.zip
dotnet build -p:DisableCopyToGame=True                   build without touching the game folder
dotnet build -p:GameDir="D:\Games\Sons Of The Forest"    another install folder
```

Mais: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md).

# Anatomia de um mod

### Os arquivos

| Arquivo | Função |
| --- | --- |
| `MyMod.csproj` | O projeto. Referencia o RedLoader, o SonsSdk, o Harmony e as dlls de interop do jogo em `<GameDir>` com `Private=false`, para que nenhuma delas seja copiada para a sua build. |
| `Directory.Build.targets` | Depois de cada build, copia o mod para o jogo. Em Release, também cria o zip que os jogadores instalam. |
| `manifest.json` | Diz ao RedLoader o que é o seu mod. |
| `MyMod.cs` | A classe do mod. |
| mais arquivos `.cs` | Um recurso por arquivo, conforme o mod cresce. |

Nunca faça commit nem distribua as dlls de interop de `_Redloader/Game`. Elas são geradas no PC de cada jogador.

### O manifest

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

- O RedLoader lê `Mods/<nome da dll>/manifest.json`, então o nome da pasta precisa ser igual ao nome da dll.
- O `id` é único, sem espaços, e nunca muda depois do lançamento. O SOTF Mods usa ele para reconhecer seu mod: uma versão nova precisa manter o mesmo `id`, e um mod novo não pode reutilizar um `id` que já está em uso.
- `version` segue o SemVer (`1.2.3`).
- `loaderVersion` é verificado: um mod que pede um carregador mais novo que o instalado é recusado. Use `0.8.6`.
- `platform`: `Client` (o padrão) não carrega em servidor dedicado, `Server` não carrega no jogo de um jogador, e `Universal` carrega nos dois.
- `dependencies` lista os ids dos mods sem os quais o seu não funciona. Deixe de fora se não houver nenhum.

### O ciclo de vida

| Etapa | Quando roda | Para que usar |
| --- | --- | --- |
| construtor | quando o mod é carregado | flags como `HarmonyPatchAll = true`, mais nada |
| `OnInitializeMod()` | cedo, antes de existir qualquer objeto do jogo | criar as entradas de configuração |
| `OnSdkInitialized()` | **uma vez**, na tela inicial | registrar itens, sons, saves, pacotes de rede, UI de configurações |
| `OnGameStart()` | **toda** vez que um mundo é carregado | preparação por mundo que precisa do jogador |
| `OnSonsSceneInitialized(scene)` | em cada cena do jogo (`Title`, `Loading`, `Game`) | zerar seu estado quando o jogador volta para a tela inicial |
| `IOnBeforeLoadSaveReceiver.OnBeforeLoadSave()` | logo antes de um save ser carregado | registrar tudo o que o save precisa encontrar (seus itens) |

Três detalhes de timing que causam a maioria dos bugs no começo:

- **`LocalPlayer.IsInWorld` é false** enquanto o inventário, o livro de blueprints ou um menu está aberto, durante cutscenes (a introdução dura uns 45 s) e depois da morte. Lógica que precisa continuar rodando (timers, máquinas) não pode depender disso.
- **`OnSdkInitialized` nunca roda em servidor dedicado**, porque o servidor não tem tela inicial. Coloque seu registro em um método `Setup()` que não faz nada na segunda vez e chame-o em `OnSdkInitialized`, `OnBeforeLoadSave` e `OnGameStart`.
- **Campos estáticos sobrevivem** à volta para a tela inicial e ao carregamento de outro mundo. Zere-os em `OnSonsSceneInitialized(ESonsScene.Title)`, ou os dados de um mundo vazam para o próximo.

O esqueleto em [`templates/MyMod.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/MyMod.cs) mostra os três: um `Setup()` idempotente, um reset na tela inicial, um save e um loop de atualização que roda quatro vezes por segundo e não consegue derrubar o jogo.

Mais: [03-sdk-api](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/03-sdk-api.md).

# Como se orientar no código do jogo

É aqui que vai a maior parte do seu tempo: descobrir qual classe faz o quê. As dlls de interop contêm **só nomes e assinaturas**. Os corpos dos métodos são stubs que chamam o código nativo, então um descompilador mostra o que existe, não como funciona.

A regra de ouro: **nunca chame uma API que você não viu** em um dump ou no jogo rodando. Nomes que parecem certos muitas vezes estão errados. Por exemplo, o jogador é `TheForest.Utils.LocalPlayer`, não algo no namespace `Sons`.

### Leia as assinaturas

- Abra as dlls de `<GameDir>/_Redloader/Game` no **dnSpyEx**. A maior parte do código de gameplay está em `Sons.dll`; veja também `Sons.Item`, `Sons.Construction`, `Sons.Gui`, `Sons.Electricity`, `Sons.Weapon`, `Sons.Ai.Vail`, `Sons.Multiplayer`, `Endnight` e `bolt`.
- Ou use a ferramenta TypeDump em [`scripts/TypeDump`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/TypeDump) para buscas rápidas pela linha de comando: membros de um tipo, tipos cujo nome contém uma palavra, métodos com um determinado nome.
- Os campos privados das classes do jogo aparecem como propriedades públicas com o mesmo nome (`_recipeDatabase`), então você pode ler e escrever neles.
- Todo método de interop tem um atributo `[CallerCount(n)]`. **`CallerCount(0)` é um alerta**: o código nativo talvez nunca chame esse método diretamente (ele foi incorporado inline nos métodos que o chamam), então um hook nele pode nunca rodar.

### Observe o jogo rodando

- O **UnityExplorer** (F7) mostra a cena ao vivo, incluindo objetos que o jogo mantém entre cenas. Use-o para ver como um objeto é montado (qual filho tem o collider, o modelo, o componente de rede) e para ler valores de campos enquanto joga.
- Os comandos do SDK no console também ajudam: `dump items` grava todos os itens em um arquivo de texto em `<GameDir>`.
- Para descobrir *quando* algo roda ou *qual* é um valor durante uma ação, escreva uma **sonda**: um pequeno patch do Harmony que registra a chamada e os argumentos no log. Faça a ação no jogo e leia o log.

### Leia o SDK

O SonsSdk e o RedLoader são C# gerenciado normal. Descompile-os (`ilspycmd -p -o out "<GameDir>/_Redloader/net6/SonsSdk.dll"`) para ver exatamente o que um helper faz e quando um evento dispara.

### Anote tudo

Mantenha no projeto um arquivo de anotações com cada fato que você confirmou: o tipo, o campo, o que ele faz e como você conferiu. É o jeito mais barato de nunca repetir uma hora de busca.

Mais: [06-reverse-engineering](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/06-reverse-engineering.md).

# Mudando o jogo com o Harmony

O Harmony faz seu código rodar quando o jogo chama um dos métodos dele:

- um **postfix** roda depois do método e pode ler ou mudar o resultado;
- um **prefix** roda antes dele e pode pular o original retornando `false`.

Com `HarmonyPatchAll = true` no construtor, toda classe marcada com `[HarmonyPatch]` é aplicada quando o mod carrega.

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

`__instance` é o objeto cujo método rodou. Os argumentos ficam disponíveis pelo nome, e o valor de retorno como `ref T __result`.

Regras:

- **Filtre primeiro.** Um hook roda para todo objeto daquele tipo, inclusive os vanilla e os de outros mods. Confira na primeira linha se é o *seu* item ou objeto, e deixe todo o resto como está.
- **Mantenha mínimos os hooks em métodos muito chamados.** Cada chamada atravessa do código nativo para o seu. Nada de alocações, nada de buscas.
- **Se um patch nunca dispara**, o método pode estar inline nos métodos que o chamam (`CallerCount(0)`). Confirme com um log e faça o patch no método que chama.
- Métodos com nomes gerados (implementações explícitas de interface) recebem patch pelo nome em string, por exemplo `"Sons_Save_ISaveGameSerializer_..._OnDeserialize"`.
- Use prefixes e postfixes. Transpilers editam o código do wrapper, não o código nativo, então não fazem o que você espera.

Mais: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#harmony).

# Il2Cpp: as regras que economizam horas

"Compila, mas dá crash" quase sempre quer dizer que uma destas regras foi quebrada.

1. **Um wrapper não é o objeto.** `GetComponent`, `transform.parent` e os indexadores de listas retornam um wrapper *novo* a cada vez. `a == b` pode ser false para o mesmo objeto, e `HashSet`, chaves de `Dictionary`, `Contains` e `Distinct` comparam wrappers. Compare e use como chave `GetInstanceID()` ou `.Pointer`.
2. **Verificações de null usam o `==` da Unity.** Um objeto Unity destruído não é null em C#: escreva `if (go == null)`, não `go is null` nem `go?.x`.
3. **Faça casts com `TryCast<T>()`.** O `is` e o `as` do C# só enxergam o tipo declarado do wrapper. Um `Component` que na verdade é um `ItemRenderable` precisa de `c.TryCast<ItemRenderable>()` (null se não for).
4. **As coleções do jogo são coleções Il2Cpp** (`Il2CppSystem.Collections.Generic.List<T>`). `foreach` funciona; para usar LINQ, copie antes para uma `List<T>` normal.
5. **Faça cast explícito de delegates**: `button.onClick.AddListener((UnityEngine.Events.UnityAction)OnClick);`. Os eventos do jogo aparecem como métodos `add_X` e `remove_X`.
6. **Crie structs Il2Cpp com `new X()`**, nunca com `default`: `default` não envolve nada e lança exceção quando o jogo o lê.
7. **Corrotinas** são métodos `IEnumerator` comuns iniciados com `.RunCoro()` (do `RedLoader`). `yield return null` espera um frame. É assim que você "espera um frame" depois de criar algo.
8. **Edite cópias enquanto estão inativas.** `Object.Instantiate` de um prefab ativo roda o `Awake` dele na hora, com os valores do original. Instancie sob um pai inativo, mude os campos e depois ative.
9. **Evite criar suas próprias classes MonoBehaviour.** Classes injetadas são invisíveis para o garbage collector do jogo: objetos referenciados só por elas são liberados, e o jogo dá crash nativo minutos depois. Use classes C# comuns conduzidas pelo loop de atualização, mantenha os objetos do jogo em listas estáticas e use hooks para saber quando os objetos aparecem.
10. **Alguns métodos da Unity foram removidos (stripped)** do jogo, mesmo compilando. Chamar um deles lança `NotSupportedException: Method unstripping failed`. Teste uma vez e tenha uma alternativa.
11. **Cada chamada de interop custa cerca de 1 µs.** Em loops, guarde em cache o que você lê.

Mais: [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md).

# Blocos básicos

Versões curtas do que a maioria dos mods precisa. Cada uma tem link para a receita conferida no [cookbook](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md), e os [mods de exemplo](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) mostram cada uma dentro de um mod publicado.

### O jogador e o inventário

`TheForest.Utils.LocalPlayer` é o jogador local: `Transform`, `MainCamTr` (a câmera), `Inventory`, `Vitals`, `IsInWorld`.

```csharp
var inv = LocalPlayer.Inventory;
inv.AddItem(392, 2, true, false, null);
inv.RemoveItem(392, 1, false, false, false, null, false);
var sticks = inv.AmountOf(392, false, false);
```

Quando o inventário está cheio, `DropFakeItem(id, n)` solta o excesso no chão como item para pegar. Os dados de um item vêm de `ItemDatabaseManager.ItemById(id)`. Ids comuns: graveto 392, pedra 393, corda 403, fio 418, fita adesiva 419, peixe 436, panela 517. `ItemTools.Identifiers` no SDK tem uma constante com nome para cada item vanilla.

### Seu próprio item

Os itens com melhor aparência são **clones de um item vanilla** com id, nome e descrição novos:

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

- Registre o item em `OnSdkInitialized` **e** em `OnBeforeLoadSave`, protegido por `ItemTools.IsItemRegistered(MyId)`. Se registrar só em `OnGameStart`, o item some do inventário quando um save é carregado logo depois de abrir o jogo.
- Escolha ids longe dos vanilla (todos abaixo de 1000) e dos ids de outros mods. Nunca mude esses ids depois do lançamento.
- `ItemTools.CreateAndRegisterItem(id, name, maxAmount, icon, description)` é o jeito rápido: clona uma pena e usa o seu próprio ícone.
- Para ser *visto*, um item também precisa de modelos: no tapete do inventário, na mão (jogador local e jogadores remotos) e como item para pegar no mundo. Cada um é uma receita na [seção de itens](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#items) do cookbook.

### Uma receita de crafting

```csharp
new ItemTools.RecipeBuilder()
    .AddIngredient(392, 2)
    .AddIngredient(403, 1)
    .AddResult(MyId)
    .Animation(ItemTools.CraftAnimations.CraftedClub)
    .BuildAndAdd();
```

Monte a receita uma vez e pule essa etapa quando o banco de receitas já tiver uma receita para o seu resultado: as receitas sobrevivem à volta para a tela inicial. O resultado também precisa de um modelo no tapete de crafting ([crafting](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#crafting)).

### Estruturas construíveis (blueprints)

O `CustomBlueprintManager` do SonsSdk transforma um modelo em um blueprint que o jogador posiciona a partir do livro de blueprints e constrói peça por peça, como as estruturas vanilla. Cada peça do modelo que tem um `StructureCraftingNodeIngredient` é um ingrediente que o jogador adiciona.

Duas coisas são obrigatórias:

- o **pin contra o crash do SDK**: o SonsSdk 0.8.6 tem um bug em que uma lista interna é liberada e o jogo dá crash quando uma estrutura é posicionada. A correção é uma linha que mantém essa lista em um campo estático;
- o registro **antes de as estruturas carregarem** de um save, ou, no multijogador, antes de o servidor enviá-las.

As duas estão em [custom blueprint structures](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#custom-blueprint-structures). Bring the Printer e Garden Beds (com suas composteiras) são exemplos completos.

### Sons

O jogo usa FMOD e tem cerca de 5700 eventos de som. Reaproveite esses eventos antes de incluir seu próprio áudio:

```csharp
if (FMOD_StudioSystem.TryGetInstance(out var fmod, false))
    fmod.PlayOneShot("event:/physics/water/water_impact_small", position, null);
```

Sons em loop, pitch, como achar nomes de eventos e seus próprios arquivos de som (`SoundTools`) estão em [sound](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#sound).

### Partículas e efeitos

`ImpactEffectManager.SpawnSurfaceImpactObject` cria os próprios impactos do jogo em terra, água, faíscas e madeira. Você também pode montar um `ParticleSystem` por código com um material vanilla ([particles](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#particles-and-impacts)).

### Input

Leia as ações do próprio jogo, para respeitar as teclas que o jogador remapeou:

```csharp
var map = Sons.Input.InputSystem.InputMapping.@default;
if (LocalPlayer.IsInWorld && map.Take.WasPerformedThisFrame()) Use();
```

`PrimaryAction` é o botão esquerdo do mouse, `SecondaryAction` o direito, `Take` é apertar E, `Open` é segurar E, `Reload` é R ([input](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#input)).

### Ícones de interação

`SonsUiTools.CreateLinkUi(parent, "screen.take", distance, true)` mostra em um objeto o próprio ícone de tecla do jogo, o mesmo que os jogadores veem em itens vanilla e portas. Passe `true` como último argumento, ou nada aparece. Ids e ícones personalizados: [LinkUi](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#native-interaction-icons-linkui).

### Configurações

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

Chame `Config.Init()` em `OnInitializeMod` e depois `SettingsRegistry.CreateSettings(this, null, typeof(Config));` em `OnSdkInitialized`. Os jogadores ganham uma página de configurações em **MODS**, salva em `UserData/MyMod.cfg`. Nunca renomeie uma chave de configuração depois do lançamento.

### Salvando seus dados

Implemente `ICustomSaveable<T>` na classe do mod e registre uma vez com `SonsSaveTools.Register(this)`:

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

- Os dados são guardados como JSON dentro do save. Use tipos simples (números, strings, listas, classes pequenas), nunca objetos da Unity.
- Mantenha um campo `Version` para poder migrar saves antigos depois.
- `IncludeInPlayerSave => false` são dados do mundo, salvos pelo host. `true` são dados por jogador, como o que o jogador carrega.
- Registrar duas vezes lança exceção, então faça isso no seu `Setup()` idempotente.
- A verificação de `isClient` importa no multijogador (veja [Multijogador](#multiplayer)).

### Idiomas

O jogo vem em 16 idiomas. Dê aos seus itens nomes de verdade em cada idioma que você suportar, com inglês como fallback:

```csharp
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}", "My Club");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_PLURAL", "My Clubs");
LocalizationTools.ItemsTable.AddEntry($"I_{MyId}_DESC", "A club with a story.");
```

O idioma atual é `LocalizationSettings.SelectedLocale?.Identifier.Code`. Os títulos das páginas do livro de blueprints e os nomes das estruturas também são resolvidos na tabela **Items**. Sem uma entrada de plural, o jogo só acrescenta um "s" ([localization](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#localization)).

### UI personalizada

O SonsSdk inclui o **SUI**, um kit de UI para painéis e configurações, e você também pode montar a UI da Unity (canvas, TextMeshPro) por conta própria. Leia a [seção de UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) do cookbook antes do seu primeiro painel: `RegisterNewPanel(id, true)` tem um bug de bloqueio de input que deixa todas as teclas bloqueadas depois que o painel fecha, e a correção está descrita lá. Quick Inventory é um exemplo completo de UI 2D.

# Multijogador

Os jogadores esperam co-op. Um mod que só funciona no single player, dá aos clientes uma versão pior ou faz jogadores caírem da partida acaba com avaliações ruins.

### Papéis

| Você é | `BoltNetwork.isRunning` | `isServer` | `isClient` |
| --- | --- | --- | --- |
| Single player | false | false | false |
| Host | true | true | false |
| Servidor dedicado | true | true | false (e não existe jogador local) |
| Cliente | true | false | true |

"Sou eu quem manda?" é `!BoltNetwork.isClient`: true no single player, no host e no servidor dedicado. Use isso, não `isServer`, ou o recurso não funciona no single player.

### O design que funciona: host com autoridade

1. **O host é dono do estado**: posições, conteúdos, timers, dados salvos.
2. **Os clientes enviam pedidos** ao host. O host confere, aplica e transmite o resultado para todos.
3. **Cada jogador roda os visuais localmente** a partir do estado que recebe: modelos, partículas, sons.
4. **Envie o estado inteiro, não as mudanças.** "Esta caixa tem 7" sobrevive a uma mensagem perdida ou repetida; "+1" não.
5. **Quem entra depois pede.** Um cliente envia "olá" em `OnGameStart` e o host responde com o estado completo. O host também transmite sempre que algo muda. Nunca transmita por timer: um cliente que ainda está carregando perde essas mensagens e o Bolt lança erros.
6. **Todos os jogadores precisam do mod.** Diga isso no README e na página do mod.

### Mensagens personalizadas

Crie uma subclasse de `Packets.NetEvent` e registre uma vez com `Packets.Register(Net.Event)`:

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

- `NewPacket(size, target)`: `size` é o número de bytes que você escreve. Leia de volta na mesma ordem.
- Destinos: `OnlyServer` (para o host), `Others`, `Everyone` ou uma conexão específica.
- **O host não recebe as próprias transmissões**: aplique a mudança localmente você mesmo. No single player, `Send` não faz nada, e é por isso que `Request` trata esse caso diretamente.
- `from` é a conexão de quem enviou, no host, e `null` quando o próprio host é quem envia.

A versão completa, com olá, estado e pedido, é [`templates/Net.cs`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/Net.cs).

Para efeitos feitos de muitas partes (jatos, arremessos, destroços), envie **uma** mensagem pequena com as entradas e uma seed aleatória. Cada jogador simula os mesmos visuais a partir dessa seed, e só o dono aplica o resultado no gameplay.

### Objetos em rede

Estruturas vanilla, blueprints e itens colocados pelos próprios sistemas do jogo são replicados sozinhos. Um objeto em rede totalmente novo precisa de um prefab com um `BoltEntity`, um prefab id único e `EntityManager.RegisterPrefab` **em todos os jogadores**.

Um cliente que entra recebe os objetos **enquanto ainda está carregando**. Se o seu prefab id ainda não estiver registrado nessa hora, o cliente é desconectado logo depois de entrar. A solução é registrar a partir de um prefix do Harmony em `Bolt.PrefabDatabase.Find`, para que o registro aconteça no momento em que o Bolt pergunta pela primeira vez ([custom Bolt prefabs](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md#custom-bolt-prefabs)).

Nunca desative (`SetActive(false)`) um objeto que tem uma entidade Bolt na cena. Ele se desconecta de vez e dessincroniza a sessão. Esconda os renderers e os colliders dele no lugar.

### Saves no multijogador

Um cliente mantém o próprio save e carrega **todos** os saveables registrados ao entrar, até os dados do mundo. É por isso que `Load` retorna cedo quando `BoltNetwork.isClient`: senão o cliente restaura cópias desatualizadas dos objetos do host.

### As mãos dos outros jogadores

Os outros jogadores só veem seu item personalizado na mão se a cópia deles do seu avatar conhecer o prop desse item. Adicione-o em um prefix em `CoopPlayerRemoteSetup.AddHeldItem` ([held item](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#held-item)).

### Servidores dedicados

- Defina `"platform": "Universal"` no manifest.
- Lembre que `OnSdkInitialized` não roda lá (o `Setup()` idempotente de [Anatomia de um mod](#anatomy) resolve isso).
- Confira `!LoaderEnvironment.IsDedicatedServer` antes de mexer em `LocalPlayer`, porque um servidor não tem jogador.
- O RedLoader 0.8 não roda em servidores Linux com Docker.

Mais: [07-multiplayer](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/07-multiplayer.md).

# Desempenho

O jogo já leva muitos PCs ao limite. Um mod que custa 1 ms por frame, ou trava 100 ms uma vez por segundo, é notado e desinstalado. Os jogadores descrevem buscas periódicas como "travadinha de relógio".

| Operação | Custo em um mundo normal |
| --- | --- |
| Objetos carregados | cerca de 2,3 milhões |
| `Object.FindObjectsOfType<T>()` | cerca de 135 ms por chamada |
| `Resources.FindObjectsOfTypeAll<T>()` | cerca de 145 ms por chamada |
| uma chamada de interop | cerca de 1 µs |

As regras:

1. **Nunca busque na cena a cada frame nem por timer.** Descubra os objetos por hooks: um postfix no `Awake` ou no `Start` deles os adiciona à sua lista. Faça uma única busca durante o carregamento para o que já existe.
2. **Filtre o trabalho por frame de forma barata.** Confira a distância ao quadrado até o jogador algumas vezes por segundo, e só faça raycasts e trabalho pesado quando o jogador estiver perto ou segurando a sua ferramenta.
3. **Guarde em cache o que você deriva** dos dados do jogo (dados de itens, ícones, materiais, nomes).
4. **Não aloque nada em caminhos quentes**: nada de LINQ, closures ou formatação de strings a cada frame.
5. **Não redesenhe a UI que não mudou**, e envie mensagens de rede quando algo mudar, não por timer.
6. **Faça a preparação pesada durante o carregamento**, nunca nos primeiros segundos de jogo nem no construtor.

Para medir, cronometre o código suspeito com um `Stopwatch` ao longo de muitas execuções e compare o tempo de frame com o mod ligado e desligado no mesmo lugar, olhando na mesma direção. Uma travada a cada segundo indica um timer com busca, um custo constante indica trabalho por frame, e uma travada ao abrir um menu indica montagem de UI.

Mais: [08-performance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/08-performance.md).

# Testes

Compilar não prova nada. A maioria dos bugs em mods de SotF só aparece com o jogo rodando: casts errados, modelos que carregam alguns frames atrasados, hooks que nunca disparam, timing do multijogador.

### Segurança em primeiro lugar

- Teste em **cópias** de saves, em um slot separado. Nunca em um save que você joga.
- Se um teste mudar o idioma do jogo, uma configuração ou um arquivo, desfaça a mudança. A configuração de idioma é compartilhada por todas as cópias do jogo no PC.
- Tire de `Mods/` as dlls de teste e os mods de desenvolvimento quando terminar.

### O ciclo

1. `dotnet build`, que copia o mod para o jogo.
2. Abra o jogo com `--savegame <slot de teste>`. Ele chega ao mundo em cerca de 80 s.
3. Teste o recurso.
4. Leia o `Latest.log`: suas linhas e qualquer exceção.
5. Olhe o resultado, ou tire um print se for algo visual. "O log diz que funcionou" e "parece certo" são verificações diferentes.
6. Feche o jogo, mude o código, repita.

`<GameDir>/boot.txt` roda comandos de console a cada carregamento de mundo, um por linha (por exemplo `godmode on`). No console, comandos vanilla como `godmode` e `settimeofday` ajudam a preparar uma cena.

### Verificações automáticas

Para lógica que você testa de novo e de novo, escreva um pequeno **mod de teste** que referencia a dll do seu mod, espera o mundo em uma corrotina, confere o resultado, escreve `[test] PASS` ou `[test] FAIL` no log e fecha o jogo. Deixe-o fora do seu lançamento.

Para experimentos rápidos sem reiniciar o jogo, o sotf-mods-skill inclui uma **ponte ao vivo** ([`scripts/live`](https://github.com/ChoqueCastroLD/sotf-mods-skill/tree/main/scripts/live)): um mod de desenvolvimento que carrega uma dll de experimento nova no jogo rodando em cerca de 5 segundos. Ele só roda experimentos; o seu mod em si continua precisando de reinício.

### O que testar

- Um mundo novo e um save existente.
- Salvar, sair para a área de trabalho e carregar; depois salvar, ir ao menu principal e carregar. Os dois se comportam de forma diferente.
- Inventário cheio, morte, noite, uma caverna, se o seu recurso puder ser usado lá.
- Outro idioma (e depois voltar).
- Configurações alteradas durante o jogo.
- Uma sessão de 10 a 15 minutos sem exceções no log. Alguns crashes só aparecem mais tarde.

### Testes de multijogador

Você precisa de um host e de um cliente: um amigo, um segundo PC ou uma segunda conta da Steam. Em cada lançamento, confira:

- o cliente vê tudo o que o host vê, e vice-versa;
- o cliente consegue **usar** o recurso, não só assistir;
- um cliente que entra em um save que já contém seus objetos não é desconectado;
- depois de salvar e recarregar como host, nada é duplicado nem perdido;
- nenhum dos dois logs mostra erros.

Mais: [09-testing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/09-testing.md).

# Qualidade e acabamento

Os jogadores decidem no primeiro minuto se um mod parece parte do jogo. Sons of the Forest quase não tem HUD nem magia, então siga essa linha.

- **Mostre, não diga.** Nada de mensagens como "Item colocado!" ou "Mod carregado". Mostre o estado no mundo: uma caixa que enche, uma máquina que zumbe, uma luz que acende.
- **Nada de mecânicas mágicas.** As coisas acontecem por um motivo que o jogador consegue ver (um item em um slot, um fio, água, o tempo passando), não porque um menu diz. "Construa e use" é melhor que "aperte K para ganhar itens".
- **Use os próprios assets do jogo**: modelos vanilla, sons FMOD, partículas, ícones de interação, o tapete de crafting, o livro de blueprints. Eles combinam com o estilo visual e a iluminação sem esforço.
- **Dê nomes do jeito que o jogo dá**: curtos e concretos ("Composteira", não "Reciclador Orgânico Avançado 3000"), traduzidos, com fallback em inglês.
- **Os clientes recebem o recurso completo.** O que um jogador vê, todos os jogadores veem.
- **Poucas configurações, bons padrões.** Use a página de configurações do SDK e as próprias ações de input do jogo.
- **Seja robusto.** Nunca lance exceção de um hook ou de um loop de atualização: capture o erro, registre uma vez no log e continue rodando. Remover seu mod nunca pode corromper um save.
- **Pegada pequena.** Nenhum custo por frame quando parado, nenhuma dependência que os jogadores tenham que caçar.
- **Escreva para os jogadores.** O README diz o que o mod faz, como usá-lo no jogo, as configurações, os idiomas, o suporte a multijogador e como instalar ([template](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/README.template.md)). Os prints mostram o recurso no mundo, com boa luz, sem o nome de ninguém na Steam.
- **Mantenha o código pequeno e claro**: um recurso por arquivo, nomes claros, sem código morto nem restos de código de teste.

Mais: [10-quality-and-design](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/10-quality-and-design.md).

# Empacotando um lançamento

1. Aumente a `version` em `manifest.json`.
2. Compile com `dotnet build -c Release`. O zip é gravado em `ReleaseBuild/MyMod.zip`.
3. Confira o zip. Ele precisa extrair direto na pasta do jogo:

```text
MyMod.zip
  Mods/MyMod.dll
  Mods/MyMod/manifest.json
  Mods/MyMod/...        (data files, if your mod has any)
```

- Sem `.pdb`, sem dlls de interop, sem `0Harmony.dll`, sem UnityExplorer, sem mods de teste.
- Seu csproj precisa ter `<DebugType Condition="'$(Configuration)' == 'Release'">none</DebugType>` (os templates já têm). Sem isso, a dll contém o caminho completo da sua pasta de build, que inclui seu nome de usuário do Windows.
- Imagens e outros arquivos podem ser embutidos na dll (`<EmbeddedResource Include="Assets\icons.png" />`) e carregados com `AssetLoaders.LoadTextureFromAssembly`.

Mais: [02-project-setup](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/02-project-setup.md#release-packaging).

# Publicando no SOTF Mods

O SOTF Mods é onde os jogadores encontram e baixam mods do RedLoader. Um mod tem uma **página** (nome, descrição, imagens, tags) e **versões** (um zip e um changelog).

### Sua primeira página

[Crie uma conta](/register) e depois [envie um mod novo](/dashboard/new/mod). Tenha em mãos:

- um nome e um resumo de uma ou duas frases que mencione o suporte a multijogador;
- uma descrição (seu README serve, sem o título e as imagens);
- prints (o primeiro vira a miniatura);
- categoria, tags e licença;
- o papel no multijogador: todos os jogadores precisam dele, ou só do lado do cliente;
- o zip e o primeiro changelog.

O site lê o `manifest.json` do seu zip: o `id` vira o id do mod no site e a `version` a primeira versão. Páginas novas são revisadas por um moderador antes de ficarem públicas.

### Atualizações

Envie o zip novo como uma nova versão do mesmo mod, em [seus mods](/dashboard/mods) no painel. Mantenha o mesmo `id` e aumente a `version`: enviar como um mod novo falha, porque o id já está em uso. Escreva o changelog **para os jogadores**, em tópicos curtos sobre o que mudou para eles:

```text
- As composteiras agora mostram o quanto estão cheias.
- Corrigido: os clientes não conseguiam abrir a composteira no multijogador.
```

Nada de nomes de classes nem de "código refatorado".

### Publicando por scripts (opcional)

O site tem uma API para criadores: crie uma chave de API na [página da API](/dashboard/api) do seu painel e leia o [guia da API para criadores](/developers/api.md). [`scripts/publish-version.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-version.py) envia uma versão, e [`scripts/publish-new.py`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/scripts/publish-new.py) cria uma página nova como rascunho, mostra as verificações do site e só envia para revisão quando você pedir. Os dois leem sua chave de API da variável de ambiente `SOTF_API_KEY`. Nunca cole a chave em um arquivo, em uma linha de comando nem em um commit.

### Código aberto (recomendado)

Um repositório público no GitHub com o código, o README, a LICENSE (MIT é comum) e o changelog ajuda os jogadores a confiar no mod e ajuda outros modders a aprender. Antes de cada push, confira se não há nada privado nele: chaves de API, caminhos dentro da sua pasta de usuário do Windows, e-mails, nomes da Steam, saves, logs, `*.csproj.user`. Use o [`templates/gitignore.template`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/templates/gitignore.template).

Mais: [11-publishing](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/11-publishing.md).

# Depois do lançamento: manutenção

### Versões e compatibilidade

- SemVer: patch (`1.0.1`) para correções, minor (`1.1.0`) para recursos novos, major (`2.0.0`) quando saves ou configurações mudam de forma incompatível.
- **Nunca mude** um id de item, id de receita, prefab id, nome de save ou chave de configuração depois do lançamento. Os saves e as configurações dos jogadores dependem deles. Em vez disso, adicione novos.
- Quando o formato do seu save mudar, aumente o `Version` dele e converta os dados antigos ao carregar, em vez de jogá-los fora.

### Relatos de bugs

Peça, nesta ordem:

1. O `<GameDir>/_Redloader/Latest.log` da sessão em que aconteceu. Ele é sobrescrito na próxima abertura, então o jogador precisa copiá-lo antes de reiniciar. Os jogadores podem compartilhá-lo com um link privado em [Compartilhar logs](/logs).
2. A lista de mods e as versões.
3. Single player ou multijogador? Host, cliente ou servidor dedicado?
4. O que fizeram logo antes.

Os logs podem conter o nome do jogador na Steam e caminhos: não cole logs em issues públicas.

### Quando o jogo ou o RedLoader atualizam

1. Deixe o RedLoader gerar o interop de novo na próxima abertura.
2. Recompile todos os mods. Os erros de compilação mostram membros renomeados ou removidos.
3. Teste seus hooks de novo. Um método que era chamado pode agora estar inline.
4. Confira os ids de que você depende.
5. Publique versões corrigidas, dizendo no changelog qual versão do jogo elas corrigem.

Se o próprio RedLoader for atualizado, leia antes as notas da versão (a 0.8.0 foi uma reescrita completa) e aumente o `loaderVersion` só se você precisar da versão nova.

### Aposentando um mod

Avise na página do mod e no README, mantenha a última versão que funciona disponível para download e mantenha os dados de save dela legíveis.

Mais: [12-maintenance](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/12-maintenance.md).

# Solução de problemas

| Sintoma | Causa provável | Solução |
| --- | --- | --- |
| Não há botão MODS na tela inicial | O RedLoader não está carregando | Confira se o `version.dll` está ao lado do exe do jogo. Algumas atualizações do Windows quebram o carregamento (issue #48 do RedLoader). Confira seu antivírus. |
| As primeiras aberturas levam uns 9 minutos | O Defender analisa as 235 dlls geradas | Adicione uma exclusão do Defender para `<GameDir>`. |
| Seu mod não está na lista MODS | Manifest faltando ou na pasta errada, ou `loaderVersion` maior que o do carregador instalado | `Mods/MyMod.dll` e `Mods/MyMod/manifest.json` com nomes iguais, `loaderVersion` `0.8.6`. |
| Não carrega em servidor dedicado | `platform` está como `Client` | Mude para `Universal`. |
| Um comando de console não faz nada | O método não é `static`, ou você está no multijogador sem cheats | Torne-o `static`. No multijogador, o console precisa de cheats. |
| Seu item some do inventário depois de carregar | Registrado tarde demais | Registre em `OnSdkInitialized` e em `OnBeforeLoadSave`. |
| Um patch do Harmony nunca dispara | O método está inline (`CallerCount(0)`), ou você fez patch na sobrecarga errada | Confirme com uma linha de log e faça o patch no método que chama. |
| `NotSupportedException: Method unstripping failed` | Esse método da Unity foi removido do jogo | Use uma alternativa. |
| Comparar dois objetos com `==` falha, `Contains` não encontra | Wrappers Il2Cpp | Compare `GetInstanceID()` ou `.Pointer`. |
| O jogo dá crash minutos depois de posicionar sua estrutura, ou ao abrir o inventário | Um dos dois bugs de garbage collector do SonsSdk 0.8.6 | Aplique as correções em [05-il2cpp-gotchas](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/05-il2cpp-gotchas.md#injected-classes-classinjector). |
| Todas as teclas ficam bloqueadas depois que seu painel fecha | Bug de bloqueio de input do SUI | Veja a [seção de UI](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/04-game-api-cookbook.md#ui) do cookbook. |
| Um cliente entra e é desconectado na hora | Um dos seus prefab ids do Bolt não está registrado enquanto o cliente carrega | Registre a partir de um prefix em `PrefabDatabase.Find` (veja [Multijogador](#multiplayer)). |
| Um cliente vê duplicatas dos seus objetos depois de entrar | Dados do mundo carregados do save do próprio cliente | Retorne cedo em `Load` quando `BoltNetwork.isClient`. |
| Os clientes veem o recurso, mas não conseguem usá-lo | A ação só roda localmente no host | Envie um pedido ao host (veja [Multijogador](#multiplayer)). |
| O jogo dá uma travada a cada segundo | Uma busca periódica na cena | Use hooks e listas (veja [Desempenho](#performance)). |
| O ícone de interação nunca aparece | `refresh` não estava como `true`, ou o jogador desligou a GUI | `CreateLinkUi(..., true)`. Se a GUI estiver desligada nas configurações do jogo, nenhum ícone de mod pode aparecer. |
| O nome de um item aparece como chave, ou o plural está errado | Faltam entradas de localização | `ItemsTable.AddEntry` para `I_<id>` e `I_<id>_PLURAL`. |
| Seu nome de usuário do Windows aparece dentro da dll | A build Release embute o caminho do pdb | `DebugType none` em Release. |
| O jogo abre em outro idioma depois de um teste | Um teste mudou a configuração de idioma compartilhada | Volte a configuração e chame `PlayerPrefs.Save()`. |
| O jogo fecha sem nada útil no `Latest.log` | Um crash nativo | Confira o `ErrorLog.log`, o `Player.log` e o log de Aplicativo do Visualizador de Eventos do Windows (eventos 1000 e 1026). |

# Aprenda com mods de verdade

Estes cinco mods são de código aberto (MIT) e seguem tudo o que está neste guia. Ler código real e funcionando é o jeito mais rápido de aprender.

| Mod | O que mostra |
| --- | --- |
| [Garden Beds](https://github.com/ChoqueCastroLD/sotf-garden-beds) | Ferramentas clonadas com modelos compostos, reaproveitamento de uma estrutura vanilla, blueprints personalizados, controle da panela, crescimento e clima, rede com host com autoridade e reembolsos, 16 idiomas |
| [Gone Fishing](https://github.com/ChoqueCastroLD/sotf-gone-fishing) | Um minigame de pesca: itens e props de mão, detecção de água e ondas, uma linha de pesca, loops do FMOD, um suporte para troféu, sincronização só cosmética, suporte a servidor dedicado |
| [Captives](https://github.com/ChoqueCastroLD/sotf-captives) | Controle da IA de um NPC, caminhada com root motion, poses, uma bolsa para dar itens, ordens pelo tactipad, uma corda, snapshots e pedidos no multijogador |
| [Bring the Printer](https://github.com/ChoqueCastroLD/bringtheprinter) | Itens com ícones personalizados, uma estrutura de blueprint, eletricidade e fiação, reaproveitamento de um aparelho real do jogo, prefabs do Bolt, estado do mundo com host com autoridade |
| [Quick Inventory](https://github.com/ChoqueCastroLD/sotf-quick-inventory) | Uma UI 2D completa: canvas, TextMeshPro, rolagem, arrastar e soltar, crafting por código, controle da tecla do inventário, 16 idiomas |

O [13-example-mods](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/references/13-example-mods.md) lista cada técnica que esses mods usam, com links para o arquivo e o método exatos.

Recursos da comunidade:

- [Documentação do RedLoader](https://tonimacaroni.github.io/RedLoader/)
- [Tutoriais da comunidade](https://imaxel0.github.io/sotf-mods-tutorials/) (capítulos sobre SUI, AssetBundles e Harmony). Observação: `LocalPlayer` fica em `TheForest.Utils`, os comandos de debug precisam ser `static`, e os passos manuais para adicionar o `Sons.dll` não são necessários com o template.

Se você trabalha com um agente de programação com IA, entregue a ele o [`SKILL.md`](https://github.com/ChoqueCastroLD/sotf-mods-skill/blob/main/SKILL.md): é o mesmo conhecimento, escrito para agentes.

# Glossário

| Termo | Significado |
| --- | --- |
| **IL2CPP** | O jeito da Unity de distribuir C# como código nativo. É o motivo de o código do jogo não poder ser lido. |
| **Interop, wrappers** | Classes C# geradas que espelham as classes do jogo e repassam as chamadas para o código nativo. |
| **RedLoader** | O carregador de mods de Sons of the Forest. |
| **SonsSdk** | O SDK do RedLoader para este jogo: `SonsMod`, eventos e helpers para itens, saves, UI e rede. |
| **Harmony, prefix, postfix** | A biblioteca de hooks, o código que roda antes de um método do jogo e o código que roda depois dele. |
| **Bolt** | A biblioteca de multijogador do jogo. |
| **Host, cliente, servidor dedicado** | O jogador que hospeda, um jogador que entra, um servidor sem jogador local. |
| **Host com autoridade** | Só o host muda o estado compartilhado; os clientes pedem. |
| **`NetEvent`, pacote** | Uma mensagem de rede personalizada do SonsSdk. |
| **Entidade Bolt, prefab id** | Um objeto em rede e o número que identifica o tipo dele em todos os jogadores. |
| **`ItemData`** | A definição de um item: id, nomes, flags, modelos. |
| **Layout item group** | O modelo de um item no tapete do inventário ou de crafting. |
| **Blueprint, crafting node** | Uma estrutura do livro de blueprints e o fantasma dela que o jogador preenche com ingredientes. |
| **LinkUi** | O ícone de interação do jogo (a tecla mostrada nos objetos). |
| **Evento FMOD** | Um som do jogo, com nome como `event:/physics/water/water_impact_small`. |
| **`Latest.log`** | O log do RedLoader da sessão atual, em `<GameDir>/_Redloader/`. |
| **SemVer** | Números de versão no formato major.minor.patch. |

# Checklist de lançamento

Copie isto em cada lançamento.

- [ ] Funciona no single player, como host e como cliente, e o cliente consegue usar o recurso, não só ver.
- [ ] Um cliente que entra em um save que já tem seus objetos não é desconectado.
- [ ] Salvar, sair e carregar, depois salvar, ir ao menu e carregar: nada duplicado nem perdido.
- [ ] Nenhuma exceção no `Latest.log` depois de uma sessão de 10 a 15 minutos.
- [ ] Nenhum custo de frame mensurável quando parado, nenhuma travada periódica.
- [ ] Sem excesso de texto no HUD; estado mostrado no mundo com ícones, sons e modelos vanilla.
- [ ] Todo texto visível traduzido, com fallback em inglês.
- [ ] Correções de crash do SDK aplicadas, se você usa blueprints personalizados ou `ItemBuilder.AddInventoryItem`.
- [ ] `version` aumentada, `loaderVersion` `0.8.6`, `platform` correto, `id` sem mudança.
- [ ] Estrutura do zip correta: sem pdb, sem dlls de interop, sem caminhos locais na dll.
- [ ] README e changelog para os jogadores escritos.
- [ ] Mods de teste, mods de desenvolvimento e saves de teste removidos; configurações do jogo restauradas.
- [ ] Repositório conferido antes do push em busca de chaves, caminhos, e-mails e nomes da Steam.
