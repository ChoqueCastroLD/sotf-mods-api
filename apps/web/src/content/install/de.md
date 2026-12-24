---
title: Mods für Sons of the Forest installieren
seoTitle: "Sons-of-the-Forest-Mods installieren (2026): Schritt für Schritt"
description: SotF Mods Launcher installieren und Mods direkt im Spiel holen oder RedLoader von Hand einrichten. Schritt für Schritt, mit Hilfe bei Virenwarnungen und Patches.
tldr: Lade SotF Mods Launcher herunter, führe den Installer aus und klicke in Steam auf Spielen. Der Launcher öffnet sich vor dem Spiel und installiert jeden Mod und jedes Modpack von dieser Seite samt den benötigten Mods. RedLoader, der Mod-Loader, ist schon dabei. Du kannst auch alles von Hand einrichten; die Anleitung deckt beide Wege und die üblichen Probleme ab.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Spiel prüfen
  redloader: Launcher installieren
  mods: Mods hinzufügen
  verify: Im Spiel prüfen
  antivirus: Virenwarnungen
  bepinex: BepInEx oder RedLoader?
  update: Aktualisieren und entfernen
  dedicated: Dedizierte Server
  troubleshooting: Fehlerbehebung
  oneclick: Ältere Installer
faq:
  - q: Muss ich das Spiel auf Steam besitzen?
    a: Ja. Mods für Sons of the Forest laufen mit der PC-Version des Spiels. RedLoader verändert die Spieldateien in deiner Steam-Installation, du brauchst also das Spiel von Steam unter Windows (oder unter Linux und auf dem Steam Deck mit Proton).
  - q: Kann ich wegen Mods gebannt werden?
    a: Sons of the Forest hat keinen Anti-Cheat, und die Community nutzt Mods ganz offen. Spiel im Mehrspielermodus nur mit Leuten, die mit Mods einverstanden sind, und haltet alle dieselben Mods und Versionen.
  - q: Machen Mods meinen Spielstand kaputt?
    a: Die meisten Mods verändern deinen Spielstand nicht. Mods, die Gegenstände, Gebäude oder Weltänderungen hinzufügen, können Spuren hinterlassen, wenn du sie mitten im Spielstand entfernst; die Mod-Seite sagt, ob das sicher ist. Sichere deinen Spielstand-Ordner, bevor du große Mods ausprobierst.
  - q: Warum passiert nach der Installation eines Mods nichts?
    a: Meist ist der Launcher oder RedLoader nicht installiert, der Mod wurde in den falschen Ordner entpackt, eine benötigte Bibliothek fehlt oder der Mod ist für BepInEx. Geh die Punkte unter Fehlerbehebung durch und fang mit der RedLoader-Konsole an.
  - q: Wo sind meine Spieldateien?
    a: Klicke in Steam mit der rechten Maustaste auf Sons of the Forest, wähle Verwalten und dann Lokale Dateien durchsuchen. Der Ordner, der sich öffnet, enthält SonsOfTheForest.exe; dort kommen RedLoader und deine Mods hin.
  - q: Funktionieren Mods nach einem Spielupdate?
    a: Nicht immer. Ein Spielpatch kann RedLoader oder einzelne Mods kaputt machen, bis sie aktualisiert werden. Prüfe auf der Mod-Seite, in den Kommentaren und Bewertungen, ob der Mod mit der aktuellen Spielversion läuft.
---

# Spiel prüfen

Mods funktionieren mit der **PC-Version von Sons of the Forest auf Steam** (Windows, oder Linux und Steam Deck mit Proton). Aktualisiere das Spiel in Steam, bevor du anfängst: Der Launcher und die meisten Mods folgen dem neuesten Patch.

Finde deinen Spielordner: Klicke in Steam mit der rechten Maustaste auf **Sons of the Forest**, wähle dann **Verwalten** und **Lokale Dateien durchsuchen**. Der Ordner, der sich öffnet, enthält `SonsOfTheForest.exe`. Meist ist es:

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> Gerade ein Spielupdate gehabt? Prüfe auf der Mod-Seite, in den Kommentaren und Bewertungen, ob der Mod schon mit der neuen Version funktioniert.

# Launcher installieren

Jeder Mod auf SOTF Mods braucht RedLoader, den Mod-Loader für Sons of the Forest. SotF Mods Launcher bringt ihn schon mit, du installierst also nur den Launcher.

## Option A: SotF Mods Launcher (empfohlen)

1. Lade den Installer von der [Launcher-Seite](/launcher) herunter.
2. Führe `SotF-Mods-Launcher-Setup.exe` aus. Der Installer findet das Spiel in jeder Steam-Bibliothek, installiert Visual C++, falls es fehlt, und lädt den Launcher herunter.
3. Klicke in Steam auf **Spielen**. Der Launcher öffnet sich vor dem Spiel. Der erste Start dauert ein paar Minuten, während RedLoader das Spiel vorbereitet; danach erscheint das Menü in etwa einer Sekunde.

## Option B: RedLoader von Hand

1. Lade die neueste `RedLoader.zip` von den [offiziellen RedLoader-Releases](https://github.com/ToniMacaroni/RedLoader/releases) herunter.
2. Entpacke alles in deinen Spielordner, neben `SonsOfTheForest.exe`.
3. Starte das Spiel einmal. RedLoader öffnet ein Konsolenfenster und legt seine Ordner an: `_RedLoader`, `Mods` und `Libs`.

> [!WARNING]
> Lade den Launcher nur von dieser Seite oder seiner GitHub-Seite herunter und RedLoader von seiner offiziellen GitHub-Seite. Kopien auf anderen Seiten können veraltet oder manipuliert sein.

# Mods hinzufügen

**Mit dem Launcher:** Öffne **MODS**, such den Mod und installiere ihn. Die Mods, die er braucht, werden mitinstalliert. Auf dieser Seite öffnet der Installieren-Button eines Mods oder Modpacks ihn direkt im Launcher.

**Von Hand:**

1. Lies auf der Mod-Seite die **Voraussetzungen** und installiere zuerst alle benötigten Bibliotheken.
2. Klicke auf **Herunterladen** und öffne die `.zip`.
3. Entpacke sie in deinen Spielordner und behalte die Ordner aus der Zip bei. Mod-Dateien landen in `Mods` (eine `.dll`, oft mit einem gleichnamigen Ordner), Bibliotheken in `Libs`, wenn sie eine mitbringen.
4. Enthält die Zip nur eine `.dll`, leg sie direkt in den Ordner `Mods`.

> [!IMPORTANT]
> Mods für dedizierte Server gehören in den Ordner des Servers, nicht in den Spielordner. Siehe [Dedizierte Server](#dedicated).

# Im Spiel prüfen

1. Starte das Spiel wie gewohnt über Steam. Prüfe im Launcher, dass der Mod installiert und in deinem Profil aktiviert ist. Hast du RedLoader von Hand eingerichtet, öffnet sich seine Konsole neben dem Spiel und listet jeden geladenen Mod auf; Fehler erscheinen rot.
2. Drück im Titelbildschirm **F1**, um das RedLoader-Panel zu öffnen, und prüfe, ob deine Mods aufgeführt sind. Mods mit Einstellungen zeigen sie dort.
3. Starte oder lade ein Spiel und probier den Mod aus.

Fehlt ein Mod in der Liste, geh zu [Fehlerbehebung](#troubleshooting).

# Virenwarnungen (Fehlalarme)

Manche Virenscanner und Windows SmartScreen schlagen beim Launcher, bei RedLoader oder bei einem Mod an. Mod-Loader schleusen Code ins Spiel ein, und genau das suchen Heuristiken, daher sind Warnungen auch bei sauberen Dateien häufig.

Bevor du einer Datei vertraust:

- **Lade nur von der offiziellen Quelle**: der Mod-Seite auf SOTF Mods oder den offiziellen GitHub-Releases des Launchers und von RedLoader.
- **Vergleiche die Prüfsumme.** Jede Version auf SOTF Mods zeigt den SHA-256 der Datei. Führe unter Windows in der PowerShell `Get-FileHash .\datei.zip` aus (oder `certutil -hashfile datei.zip SHA256`) und vergleiche das Ergebnis.
- **Sieh dir den Scan an.** Jede veröffentlichte Version wird mit VirusTotal gescannt; der Bericht ist auf der Versionsseite verlinkt. Du kannst die Datei auch selbst bei [VirusTotal](https://www.virustotal.com) hochladen.

Passt alles, kannst du die Datei aus der Quarantäne holen und eine Ausnahme **nur für den Spielordner** anlegen. Schalte deinen Virenschutz nie ganz ab. Wirkt etwas verdächtig, melde den Mod über seine Seite: Die Moderatoren prüfen Meldungen schnell.

# BepInEx oder RedLoader?

SOTF Mods listet Mods für **RedLoader**. Mods für BepInEx (auf anderen Seiten verbreitet) brauchen einen anderen Loader: In den RedLoader-Ordnern tun sie einfach nichts und zeigen keinen Fehler.

- Prüfe vor der Installation, dass ein Mod für RedLoader gemacht ist.
- Installiere nicht beide Loader gleichzeitig. Hast du vorher BepInEx genutzt, entferne seine Dateien aus dem Spielordner (`BepInEx`, `doorstop_config.ini` und `winhttp.dll`).

# Aktualisieren und entfernen

**Mod aktualisieren:** Der Launcher zeigt die Updates deiner Mods an und installiert sie. Von Hand lädst du die neue Version herunter und überschreibst die alten Dateien. Lies vorher das Änderungsprotokoll: Manche Updates brauchen eine neue Bibliothek oder eine frische Konfiguration.

**Launcher oder RedLoader aktualisieren:** Der Launcher aktualisiert sich selbst. Von Hand entpackst du das neue Release über das alte. Wenn das Spiel nach einem Patch nicht mehr startet, warte auf ein neues RedLoader-Release.

**Mod entfernen:** Entferne ihn im Launcher oder lösche seine `.dll` und seinen Ordner aus `Mods`. Schau vorher auf die Mod-Seite: Manche Mods lassen sich nicht gefahrlos mitten im Spielstand entfernen.

**RedLoader komplett entfernen:** Lösche `_RedLoader`, `Mods` und `Libs` sowie die übrigen Dateien, die die RedLoader-Zip neben `SonsOfTheForest.exe` angelegt hat. Öffne dann in Steam **Eigenschaften**, danach **Installierte Dateien**, und wähle **Spieldateien auf Fehler überprüfen**.

# Dedizierte Server

RedLoader läuft auch auf dem dedizierten Server von Sons of the Forest.

1. Installiere RedLoader in den Serverordner (den mit `SonsOfTheForestDS.exe`), genau wie bei der manuellen Installation.
2. Installiere nur Mods, deren Seite dedizierte Server unterstützt, in den Ordner `Mods` des Servers.
3. Beachte den Mehrspieler-Hinweis jedes Mods: Manche braucht nur der Server, andere auch das Spiel jedes Spielers. Alle müssen dieselben Versionen nutzen.

Viele Server-Hoster bieten RedLoader als Ein-Klick-Option in ihrem Panel an. Wenn deiner das nicht tut, lade die Dateien über seinen Dateimanager oder per FTP hoch.

# Fehlerbehebung

## Es passiert nichts: keine Konsole, keine Mods

Der Launcher oder RedLoader läuft nicht. Achte darauf, dass ihre Dateien neben `SonsOfTheForest.exe` liegen (nicht in einem Unterordner), dass du das Spiel über Steam gestartet hast und dass dein Virenscanner sie nicht in Quarantäne verschoben hat. Führe im Zweifel den Installer noch einmal aus.

## Das Spiel stürzt beim Start ab oder schließt sich

Das passiert meist nach einem Spielupdate. Suche bei den [RedLoader-Releases](https://github.com/ToniMacaroni/RedLoader/releases) nach einer Version, die den neuen Build unterstützt. Um einen fehlerhaften Mod zu finden, nimm alle Mods aus `Mods` heraus und füge sie in kleinen Gruppen wieder hinzu.

## Ein Mod fehlt in der Liste

Wahrscheinlich liegt er im falschen Ordner, eine benötigte Bibliothek fehlt oder er ist für BepInEx. Lies die roten Zeilen in der RedLoader-Konsole: Sie nennen die fehlende Datei oder Bibliothek.

## „Der Computer wurde durch Windows geschützt“

SmartScreen warnt vor Programmen, die es selten sieht. Wenn du den Installer von der [Launcher-Seite](/launcher) heruntergeladen hast, klicke auf **Weitere Informationen** und dann auf **Trotzdem ausführen**. Siehe [Virenwarnungen](#antivirus).

## Der Installer findet das Spiel nicht

Installiere von Hand: Auf der [Launcher-Seite](/launcher) gibt es eine Zip, die du in den Ordner mit `SonsOfTheForest.exe` entpackst.

## Mitspieler können nicht beitreten oder es gibt Desyncs

Trittst du einem Server über den Launcher bei, werden genau die Mod-Versionen installiert, die dieser Server nutzt. Ohne Launcher müssen alle dieselben Mods und Versionen nutzen, außer ein Mod sagt, dass nur der Host ihn braucht. Vergleicht eure Mod-Listen und aktualisiert auf dieselben Versionen.

# Ältere Installer und Manager

Der alte **SOTF Mods One-Click**-Installer (`sotfmodsoneclick-setup`) funktioniert nicht mehr mit der Seite. Falls du ihn installiert hast, deinstalliere ihn in den **Windows-Einstellungen** unter **Apps**.

[SotF Mods Launcher](/launcher) ersetzt ihn und den SotF Mods Manager. Die Mods, die du schon hast, werden zum Default-Profil des Launchers. [RedManager](https://github.com/ToniMacaroni/RedManager/releases), der Mod-Manager vom Entwickler von RedLoader, funktioniert weiterhin, falls du ihn lieber nutzt.
