---
title: Mods voor Sons of the Forest installeren
seoTitle: "Sons of the Forest-mods installeren (2026): stap voor stap"
description: Installeer SotF Mods Launcher en haal mods binnen de game, of zet RedLoader handmatig op. Stap voor stap, met oplossingen voor antivirusmeldingen en patches.
tldr: Download SotF Mods Launcher, voer de installer uit en klik in Steam op Spelen. De launcher opent vóór de game en installeert elke mod of elk modpack van deze site, samen met de mods die nodig zijn. RedLoader, de modloader, zit er al bij. Je kunt ook alles handmatig instellen; de gids behandelt beide manieren en de bekende problemen.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Controleer je game
  redloader: Launcher installeren
  mods: Mods toevoegen
  verify: Controleren in de game
  antivirus: Antivirusmeldingen
  bepinex: BepInEx of RedLoader?
  update: Bijwerken en verwijderen
  dedicated: Dedicated servers
  troubleshooting: Problemen oplossen
  oneclick: Oudere installers
faq:
  - q: Moet ik de game op Steam hebben?
    a: Ja. Mods voor Sons of the Forest werken met de pc-versie van de game. RedLoader past de gamebestanden in je Steam-installatie aan, dus je hebt de game nodig via Steam op Windows (of op Linux en Steam Deck via Proton).
  - q: Kan ik een ban krijgen voor het gebruik van mods?
    a: Sons of the Forest heeft geen anti-cheat en de community gebruikt mods openlijk. Speel in multiplayer alleen met spelers die akkoord zijn met mods, en gebruik allemaal dezelfde mods en versies.
  - q: Maken mods mijn savegame kapot?
    a: De meeste mods raken je savegame niet aan. Mods die voorwerpen, gebouwen of wereldwijzigingen toevoegen, kunnen sporen achterlaten als je ze halverwege verwijdert; de modpagina vermeldt of dat veilig kan. Maak een back-up van je savemap voordat je grote mods probeert.
  - q: Waarom gebeurt er niets nadat ik een mod heb geïnstalleerd?
    a: Meestal is de launcher of RedLoader niet geïnstalleerd, is de mod in de verkeerde map uitgepakt, ontbreekt een vereiste bibliotheek of is de mod gemaakt voor BepInEx. Volg de controles bij Problemen oplossen en begin met de RedLoader-console.
  - q: Waar staan mijn gamebestanden?
    a: Klik in Steam met rechts op Sons of the Forest, kies Beheren en daarna Lokale bestanden bekijken. De map die opent bevat SonsOfTheForest.exe; daar horen RedLoader en je mods.
  - q: Werken mods na een game-update?
    a: Niet altijd. Een patch kan RedLoader of losse mods breken tot ze worden bijgewerkt. Bekijk de modpagina, de reacties en de reviews om te zien of de mod met de huidige gameversie werkt.
---

# Controleer je game

Mods werken met de **pc-versie van Sons of the Forest op Steam** (Windows, of Linux en Steam Deck via Proton). Werk de game in Steam bij voordat je begint: de launcher en de meeste mods volgen de nieuwste patch.

Zoek je gamemap: klik in Steam met rechts op **Sons of the Forest**, kies daarna **Beheren** en **Lokale bestanden bekijken**. De map die opent bevat `SonsOfTheForest.exe`. Meestal is dat:

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> Net een game-update gehad? Bekijk de modpagina, de reacties en de reviews om te zien of de mod al met de nieuwe versie werkt.

# Launcher installeren

Elke mod op SOTF Mods heeft RedLoader nodig, de modloader die voor Sons of the Forest is gemaakt. SotF Mods Launcher heeft hem al aan boord, dus de launcher is het enige wat je installeert.

## Optie A: SotF Mods Launcher (aanbevolen)

1. Download de installer van de [launcherpagina](/launcher).
2. Voer `SotF-Mods-Launcher-Setup.exe` uit. Die vindt de game in elke Steam-bibliotheek, installeert Visual C++ als dat ontbreekt en downloadt de launcher.
3. Klik in Steam op **Spelen**. De launcher opent vóór de game. De eerste start duurt een paar minuten terwijl RedLoader de game voorbereidt; daarna verschijnt het menu na ongeveer een seconde.

## Optie B: RedLoader handmatig

1. Download de nieuwste `RedLoader.zip` van de [officiële RedLoader-releases](https://github.com/ToniMacaroni/RedLoader/releases).
2. Pak alles uit in je gamemap, naast `SonsOfTheForest.exe`.
3. Start de game één keer. RedLoader opent een consolevenster en maakt zijn mappen aan: `_RedLoader`, `Mods` en `Libs`.

> [!WARNING]
> Download de launcher alleen van deze site of zijn GitHub-pagina, en RedLoader van zijn officiële GitHub-pagina. Kopieën op andere sites kunnen verouderd of aangepast zijn.

# Mods toevoegen

**Met de launcher:** open **MODS**, zoek de mod en installeer hem. De mods die hij nodig heeft, worden meegeïnstalleerd. Op deze site opent de installatieknop van een mod of modpack die direct in de launcher.

**Handmatig:**

1. Lees op de modpagina de **Vereisten** en installeer eerst alle vereiste bibliotheken.
2. Klik op **Downloaden** en open de `.zip`.
3. Pak hem uit in je gamemap en behoud de mappen uit de zip. Modbestanden komen in `Mods` (een `.dll`, vaak met een map met dezelfde naam) en bibliotheken in `Libs` als ze er een meeleveren.
4. Bevat de zip alleen een `.dll`, zet die dan direct in de map `Mods`.

> [!IMPORTANT]
> Mods voor dedicated servers horen in de map van de server, niet in de gamemap. Zie [Dedicated servers](#dedicated).

# Controleren in de game

1. Start de game zoals altijd via Steam. Controleer in de launcher of de mod is geïnstalleerd en aanstaat in je profiel. Heb je RedLoader handmatig geïnstalleerd, dan opent zijn console naast de game en toont die elke mod die wordt geladen; fouten staan in het rood.
2. Druk in het titelscherm op **F1** om het RedLoader-paneel te openen en controleer of je mods erin staan. Mods met instellingen tonen die daar.
3. Start of laad een game en probeer de mod.

Ontbreekt er een mod in de lijst, ga dan naar [Problemen oplossen](#troubleshooting).

# Antivirusmeldingen (vals alarm)

Sommige virusscanners en Windows SmartScreen markeren de launcher, RedLoader of een mod. Modloaders injecteren code in de game, precies waar heuristieken naar zoeken, dus meldingen zijn gewoon, ook bij schone bestanden.

Voordat je een bestand vertrouwt:

- **Download alleen van de officiële bron**: de modpagina op SOTF Mods of de officiële GitHub-releases van de launcher en RedLoader.
- **Vergelijk de checksum.** Elke versie op SOTF Mods toont de SHA-256 van het bestand. Voer op Windows in PowerShell `Get-FileHash .\bestand.zip` uit (of `certutil -hashfile bestand.zip SHA256`) en vergelijk de uitkomst.
- **Bekijk de scan.** Elke gepubliceerde versie wordt gescand met VirusTotal; het rapport staat gelinkt op de versiepagina. Je kunt het bestand ook zelf uploaden naar [VirusTotal](https://www.virustotal.com).

Klopt alles, dan kun je het bestand uit quarantaine halen en een uitzondering toevoegen **alleen voor de gamemap**. Zet je virusscanner nooit helemaal uit. Lijkt er iets niet te kloppen, meld de mod dan via zijn pagina: moderators bekijken meldingen snel.

# BepInEx of RedLoader?

SOTF Mods toont mods voor **RedLoader**. Mods voor BepInEx (gebruikelijk op andere sites) hebben een andere loader nodig: in de mappen van RedLoader doen ze gewoon niets en geven ze geen foutmelding.

- Controleer vóór het installeren dat een mod voor RedLoader is gemaakt.
- Installeer niet beide loaders tegelijk. Gebruikte je eerder BepInEx, verwijder dan zijn bestanden uit de gamemap (`BepInEx`, `doorstop_config.ini` en `winhttp.dll`).

# Bijwerken en verwijderen

**Een mod bijwerken:** de launcher toont de updates van je mods en installeert ze. Handmatig download je de nieuwe versie en overschrijf je de oude bestanden. Lees eerst de changelog: sommige updates vragen om een nieuwe bibliotheek of een schone configuratie.

**De launcher of RedLoader bijwerken:** de launcher werkt zichzelf bij. Handmatig pak je de nieuwe release uit over de oude. Als de game na een gamepatch niet meer start, wacht dan op een nieuwe RedLoader-release.

**Een mod verwijderen:** verwijder hem in de launcher, of verwijder zijn `.dll` en zijn map uit `Mods`. Kijk eerst op de modpagina: sommige mods kun je niet veilig halverwege een savegame verwijderen.

**RedLoader helemaal verwijderen:** verwijder `_RedLoader`, `Mods` en `Libs` en de andere bestanden die de RedLoader-zip naast `SonsOfTheForest.exe` heeft gezet. Open daarna in Steam **Eigenschappen**, dan **Geïnstalleerde bestanden**, en kies **Integriteit van gamebestanden controleren**.

# Dedicated servers

RedLoader draait ook op de dedicated server van Sons of the Forest.

1. Installeer RedLoader in de servermap (die met `SonsOfTheForestDS.exe`), net als bij de handmatige installatie.
2. Installeer alleen mods waarvan de pagina zegt dat ze dedicated servers ondersteunen, in de map `Mods` van de server.
3. Lees de multiplayernotitie van elke mod: sommige zijn alleen op de server nodig, andere ook in de game van elke speler. Iedereen moet dezelfde versies gebruiken.

Veel serverhosts bieden RedLoader aan als optie met één klik in hun paneel. Doet de jouwe dat niet, upload de bestanden dan via hun bestandsbeheer of FTP.

# Problemen oplossen

## Er gebeurt niets: geen console, geen mods

De launcher of RedLoader draait niet. Controleer of hun bestanden naast `SonsOfTheForest.exe` staan (niet in een submap), of je de game via Steam hebt gestart en of je virusscanner ze niet in quarantaine heeft gezet. Voer bij twijfel de installer opnieuw uit.

## De game crasht of sluit bij het opstarten

Dat gebeurt meestal na een game-update. Zoek bij de [RedLoader-releases](https://github.com/ToniMacaroni/RedLoader/releases) naar een versie die de nieuwe build ondersteunt. Om een defecte mod te vinden, haal je alle mods uit `Mods` en zet je ze in kleine groepjes terug.

## Een mod staat niet in de lijst

Waarschijnlijk staat hij in de verkeerde map, ontbreekt een vereiste bibliotheek of is hij voor BepInEx. Lees de rode regels in de RedLoader-console: daar staat welk bestand of welke bibliotheek ontbreekt.

## ‘Windows heeft uw pc beschermd’

SmartScreen waarschuwt voor programma’s die het zelden ziet. Heb je de installer van de [launcherpagina](/launcher) gedownload, klik dan op **Meer informatie** en daarna op **Toch uitvoeren**. Zie [Antivirusmeldingen](#antivirus).

## De installer vindt de game niet

Installeer handmatig: op de [launcherpagina](/launcher) staat een zip die je uitpakt in de map met `SonsOfTheForest.exe`.

## Spelers kunnen niet joinen of er is desync in multiplayer

Join je een server vanuit de launcher, dan worden precies de modversies geïnstalleerd die die server draait. Zonder launcher moet iedereen dezelfde mods en versies gebruiken, tenzij een mod zegt dat alleen de host hem nodig heeft. Vergelijk jullie modlijsten en werk bij naar dezelfde versies.

# Oudere installers en managers

De oude **SOTF Mods One-Click**-installer (`sotfmodsoneclick-setup`) werkt niet meer met de site. Heb je hem geïnstalleerd, verwijder hem dan via **Windows-instellingen**, onder **Apps**.

[SotF Mods Launcher](/launcher) vervangt hem en SotF Mods Manager. De mods die je al hebt, worden het Default-profiel van de launcher. [RedManager](https://github.com/ToniMacaroni/RedManager/releases), de modmanager van de ontwikkelaar van RedLoader, werkt nog steeds als je die liever gebruikt.
