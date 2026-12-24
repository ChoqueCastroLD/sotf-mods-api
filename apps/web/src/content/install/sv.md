---
title: Så installerar du moddar till Sons of the Forest
seoTitle: "Installera moddar till Sons of the Forest (2026): steg för steg"
description: Installera SotF Mods Launcher och hämta moddar inifrån spelet, eller sätt upp RedLoader manuellt. Steg för steg, med hjälp vid antivirusvarningar och patchar.
tldr: Ladda ner SotF Mods Launcher, kör installationsprogrammet och tryck på Spela i Steam. Launchern öppnas före spelet och installerar vilken modd eller vilket modpack som helst från den här sajten, tillsammans med de moddar som behövs. RedLoader, modd-laddaren, ingår redan. Du kan också ställa in allt manuellt; guiden går igenom båda sätten och de vanliga problemen.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Kontrollera spelet
  redloader: Installera launchern
  mods: Lägg till moddar
  verify: Kontrollera i spelet
  antivirus: Antivirusvarningar
  bepinex: BepInEx eller RedLoader?
  update: Uppdatera och avinstallera
  dedicated: Dedikerade servrar
  troubleshooting: Felsökning
  oneclick: Äldre installerare
faq:
  - q: Måste jag äga spelet på Steam?
    a: Ja. Moddar till Sons of the Forest fungerar med pc-versionen av spelet. RedLoader ändrar spelfilerna i din Steam-installation, så du behöver spelet installerat via Steam på Windows (eller på Linux och Steam Deck via Proton).
  - q: Kan jag bli bannad för att använda moddar?
    a: Sons of the Forest har inget anti-fusk, och gemenskapen använder moddar öppet. Spela bara flerspelare med folk som går med på moddar, och håll alla på samma moddar och versioner.
  - q: Förstör moddar mitt sparspel?
    a: De flesta moddar rör inte ditt sparspel. Moddar som lägger till föremål, byggen eller ändringar i världen kan lämna spår om du tar bort dem mitt i ett spel; moddsidan säger om det är säkert. Säkerhetskopiera sparmappen innan du testar stora moddar.
  - q: Varför händer ingenting när jag har installerat en modd?
    a: Oftast är launchern eller RedLoader inte installerad, modden packades upp i fel mapp, ett nödvändigt bibliotek saknas eller modden är gjord för BepInEx. Gå igenom kontrollerna under Felsökning och börja med RedLoader-konsolen.
  - q: Var finns spelfilerna?
    a: Högerklicka på Sons of the Forest i Steam, välj Hantera och sedan Bläddra bland lokala filer. Mappen som öppnas innehåller SonsOfTheForest.exe; dit ska RedLoader och dina moddar.
  - q: Fungerar moddar efter en speluppdatering?
    a: Inte alltid. En patch kan förstöra RedLoader eller enskilda moddar tills de uppdateras. Titta på moddens sida, kommentarerna och recensionerna för att se om den fungerar med den aktuella spelversionen.
---

# Kontrollera spelet

Moddar fungerar med **pc-versionen av Sons of the Forest på Steam** (Windows, eller Linux och Steam Deck via Proton). Uppdatera spelet i Steam innan du börjar: launchern och de flesta moddar följer den senaste patchen.

Hitta spelmappen: högerklicka på **Sons of the Forest** i Steam, välj sedan **Hantera** och **Bläddra bland lokala filer**. Mappen som öppnas innehåller `SonsOfTheForest.exe`. Oftast är det:

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> Kom det nyss en speluppdatering? Titta på moddens sida, kommentarerna och recensionerna för att se om den redan fungerar med den nya versionen.

# Installera launchern

Alla moddar på SOTF Mods behöver RedLoader, modd-laddaren som är gjord för Sons of the Forest. SotF Mods Launcher har den redan inbyggd, så launchern är det enda du installerar.

## Alternativ A: SotF Mods Launcher (rekommenderas)

1. Ladda ner installationsprogrammet från [launcherns sida](/launcher).
2. Kör `SotF-Mods-Launcher-Setup.exe`. Det hittar spelet i vilket Steam-bibliotek som helst, installerar Visual C++ om det saknas och laddar ner launchern.
3. Tryck på **Spela** i Steam. Launchern öppnas före spelet. Första starten tar några minuter medan RedLoader förbereder spelet; därefter visas menyn efter ungefär en sekund.

## Alternativ B: RedLoader manuellt

1. Ladda ner senaste `RedLoader.zip` från [RedLoaders officiella releaser](https://github.com/ToniMacaroni/RedLoader/releases).
2. Packa upp allt i spelmappen, bredvid `SonsOfTheForest.exe`.
3. Starta spelet en gång. RedLoader öppnar ett konsolfönster och skapar sina mappar: `_RedLoader`, `Mods` och `Libs`.

> [!WARNING]
> Ladda bara ner launchern från den här sajten eller dess GitHub-sida, och RedLoader från dess officiella GitHub-sida. Kopior på andra sajter kan vara inaktuella eller manipulerade.

# Lägg till moddar

**Med launchern:** öppna **MODS**, hitta modden och installera den. Moddarna den behöver installeras samtidigt. På den här sajten öppnar installationsknappen för en modd eller ett modpack den direkt i launchern.

**Manuellt:**

1. Läs **Krav** på moddsidan och installera först alla nödvändiga bibliotek.
2. Klicka på **Ladda ner** och öppna `.zip`-filen.
3. Packa upp den i spelmappen och behåll mapparna i zip-filen. Moddens filer hamnar i `Mods` (en `.dll`, ofta med en mapp med samma namn) och bibliotek i `Libs` när sådana ingår.
4. Innehåller zip-filen bara en `.dll`, lägg den direkt i mappen `Mods`.

> [!IMPORTANT]
> Moddar för dedikerade servrar ska ligga i serverns egen mapp, inte i spelmappen. Se [Dedikerade servrar](#dedicated).

# Kontrollera i spelet

1. Starta spelet från Steam som vanligt. Kontrollera i launchern att modden är installerad och påslagen i din profil. Har du installerat RedLoader manuellt öppnas dess konsol bredvid spelet och listar varje modd som laddas; fel visas i rött.
2. Tryck **F1** på startskärmen för att öppna RedLoader-panelen och kontrollera att dina moddar finns med. Moddar med inställningar visar dem där.
3. Starta eller ladda ett spel och testa modden.

Saknas en modd i listan, gå till [Felsökning](#troubleshooting).

# Antivirusvarningar (falsklarm)

Vissa antivirusprogram och Windows SmartScreen flaggar launchern, RedLoader eller en modd. Modd-laddare injicerar kod i spelet, precis det heuristiken letar efter, så varningar är vanliga även för rena filer.

Innan du litar på en fil:

- **Ladda bara ner från den officiella källan**: moddsidan på SOTF Mods eller de officiella GitHub-releaserna av launchern och RedLoader.
- **Jämför kontrollsumman.** Varje version på SOTF Mods visar filens SHA-256. Kör `Get-FileHash .\fil.zip` i PowerShell på Windows (eller `certutil -hashfile fil.zip SHA256`) och jämför resultatet.
- **Titta på skanningen.** Varje publicerad version skannas med VirusTotal; rapporten är länkad på versionssidan. Du kan också ladda upp filen till [VirusTotal](https://www.virustotal.com) själv.

Stämmer allt kan du återställa filen från karantänen och lägga till ett undantag **bara för spelmappen**. Stäng aldrig av antivirusprogrammet helt. Om något verkar fel, rapportera modden från dess sida: moderatorer går igenom rapporter snabbt.

# BepInEx eller RedLoader?

SOTF Mods listar moddar för **RedLoader**. Moddar gjorda för BepInEx (vanliga på andra sajter) behöver en annan laddare: i RedLoaders mappar gör de helt enkelt ingenting och visar inget fel.

- Kontrollera att en modd är gjord för RedLoader innan du installerar den.
- Installera inte båda laddarna samtidigt. Om du har använt BepInEx tidigare, ta bort dess filer från spelmappen (`BepInEx`, `doorstop_config.ini` och `winhttp.dll`).

# Uppdatera och avinstallera

**Uppdatera en modd:** launchern visar uppdateringar för dina moddar och installerar dem. Manuellt laddar du ner den nya versionen och skriver över de gamla filerna. Läs ändringsloggen först: vissa uppdateringar kräver ett nytt bibliotek eller en ren konfiguration.

**Uppdatera launchern eller RedLoader:** launchern uppdaterar sig själv. Manuellt packar du upp den nya releasen över den gamla. Om spelet inte längre startar efter en spelpatch, vänta på en ny RedLoader-release.

**Ta bort en modd:** ta bort den i launchern, eller radera dess `.dll` och mapp i `Mods`. Kolla moddsidan först: vissa moddar går inte att ta bort säkert mitt i ett spel.

**Ta bort RedLoader helt:** radera `_RedLoader`, `Mods` och `Libs` och de andra filer som RedLoaders zip lade bredvid `SonsOfTheForest.exe`. Öppna sedan **Egenskaper** i Steam, därefter **Installerade filer**, och välj **Verifiera spelfilernas integritet**.

# Dedikerade servrar

RedLoader fungerar också på den dedikerade servern för Sons of the Forest.

1. Installera RedLoader i servermappen (den med `SonsOfTheForestDS.exe`), på samma sätt som vid manuell installation.
2. Installera bara moddar vars sida säger att de stöder dedikerade servrar, i serverns mapp `Mods`.
3. Läs flerspelarnoteringen för varje modd: vissa behövs bara på servern, andra även i varje spelares spel. Alla måste använda samma versioner.

Många serverleverantörer erbjuder RedLoader som ett ettklicksval i sin panel. Om din inte gör det, ladda upp filerna med deras filhanterare eller via FTP.

# Felsökning

## Ingenting händer: ingen konsol, inga moddar

Launchern eller RedLoader körs inte. Se till att filerna ligger bredvid `SonsOfTheForest.exe` (inte i en undermapp), att du startade spelet via Steam och att antivirusprogrammet inte har satt dem i karantän. Kör installationsprogrammet igen om du är osäker.

## Spelet kraschar eller stängs vid start

Det händer oftast efter en speluppdatering. Leta bland [RedLoaders releaser](https://github.com/ToniMacaroni/RedLoader/releases) efter en version som stöder den nya builden. För att hitta en trasig modd, flytta ut alla moddar ur `Mods` och lägg tillbaka dem några i taget.

## En modd syns inte i listan

Den ligger troligen i fel mapp, saknar ett nödvändigt bibliotek eller är gjord för BepInEx. Läs de röda raderna i RedLoader-konsolen: de namnger filen eller biblioteket som saknas.

## ”Windows skyddade datorn”

SmartScreen varnar för program den sällan ser. Om du laddade ner installationsprogrammet från [launcherns sida](/launcher), klicka på **Mer information** och sedan på **Kör ändå**. Se [Antivirusvarningar](#antivirus).

## Installationsprogrammet hittar inte spelet

Installera manuellt: på [launcherns sida](/launcher) finns en zip-fil som du packar upp i mappen med `SonsOfTheForest.exe`.

## Spelare kan inte ansluta eller det blir desynk i flerspelare

Går du med på en server från launchern installeras exakt de moddversioner som servern kör. Utan den måste alla köra samma moddar och versioner, om inte en modd säger att bara värden behöver den. Jämför era moddlistor och uppdatera till samma versioner.

# Äldre installerare och hanterare

Den gamla installeraren **SOTF Mods One-Click** (`sotfmodsoneclick-setup`) fungerar inte längre med sajten. Om du har installerat den, avinstallera den via **Windows-inställningar**, under **Appar**.

[SotF Mods Launcher](/launcher) ersätter den och SotF Mods Manager. Moddarna du redan har blir launcherns Default-profil. [RedManager](https://github.com/ToniMacaroni/RedManager/releases), moddhanteraren från RedLoaders utvecklare, fungerar fortfarande om du hellre vill använda den.
