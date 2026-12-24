---
title: Comment installer des mods pour Sons of the Forest
seoTitle: "Installer des mods Sons of the Forest (2026) : pas à pas"
description: "Installez SotF Mods Launcher et obtenez des mods depuis le jeu, ou RedLoader à la main. Pas à pas, avec les solutions aux alertes antivirus et aux patchs."
tldr: Téléchargez SotF Mods Launcher, lancez l’installateur et cliquez sur Jouer dans Steam. Le launcher s’ouvre avant le jeu et installe n’importe quel mod ou modpack de ce site avec les mods dont il a besoin. RedLoader, le chargeur de mods, est déjà inclus. Vous pouvez aussi tout installer à la main ; le guide couvre les deux méthodes et les problèmes courants.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Vérifier le jeu
  redloader: Installer le launcher
  mods: Ajouter des mods
  verify: Vérifier en jeu
  antivirus: Alertes antivirus
  bepinex: BepInEx ou RedLoader ?
  update: Mettre à jour et désinstaller
  dedicated: Serveurs dédiés
  troubleshooting: Dépannage
  oneclick: Anciens installateurs
faq:
  - q: Dois-je posséder le jeu sur Steam ?
    a: Oui. Les mods de Sons of the Forest fonctionnent avec la version PC du jeu. RedLoader modifie les fichiers du jeu dans votre installation Steam ; il vous faut donc le jeu installé depuis Steam sous Windows (ou sous Linux et Steam Deck via Proton).
  - q: Puis-je être banni pour avoir utilisé des mods ?
    a: Sons of the Forest n’a pas d’anti-triche et la communauté utilise les mods ouvertement. En multijoueur, ne rejoignez ou n’hébergez des parties qu’avec des joueurs d’accord pour utiliser des mods, et gardez tout le monde sur les mêmes mods et versions.
  - q: Les mods vont-ils casser ma sauvegarde ?
    a: La plupart des mods ne touchent pas à votre sauvegarde. Ceux qui ajoutent des objets, des constructions ou des changements au monde peuvent laisser des traces si vous les retirez en cours de partie ; la page du mod indique s’il peut être retiré sans risque. Sauvegardez votre dossier de parties avant d’essayer de gros mods.
  - q: Pourquoi rien ne se passe après l’installation d’un mod ?
    a: En général, le launcher ou RedLoader n’est pas installé, le mod a été extrait dans le mauvais dossier, une bibliothèque requise manque ou le mod a été fait pour BepInEx. Suivez les vérifications de la section Dépannage, en commençant par la console de RedLoader.
  - q: Où sont les fichiers du jeu ?
    a: Dans Steam, faites un clic droit sur Sons of the Forest, choisissez Gérer puis Parcourir les fichiers locaux. Le dossier qui s’ouvre contient SonsOfTheForest.exe ; RedLoader et vos mods vont là.
  - q: Les mods fonctionnent-ils après une mise à jour du jeu ?
    a: Pas toujours. Un patch peut casser RedLoader ou certains mods jusqu’à leur mise à jour. Consultez la page du mod, ses commentaires et ses avis pour savoir s’il fonctionne avec la version actuelle du jeu.
---

# Vérifier le jeu

Les mods fonctionnent avec la **version PC de Sons of the Forest sur Steam** (Windows, ou Linux et Steam Deck via Proton). Mettez le jeu à jour dans Steam avant de commencer : le launcher et la plupart des mods suivent le dernier patch.

Trouvez le dossier du jeu : dans Steam, faites un clic droit sur **Sons of the Forest**, puis choisissez **Gérer** et **Parcourir les fichiers locaux**. Le dossier qui s’ouvre contient `SonsOfTheForest.exe`. En général, c’est :

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> Une mise à jour du jeu vient de sortir ? Consultez la page du mod, ses commentaires et ses avis pour savoir s’il fonctionne déjà avec la nouvelle version.

# Installer le launcher

Tous les mods de SOTF Mods ont besoin de RedLoader, le chargeur de mods conçu pour Sons of the Forest. SotF Mods Launcher l’inclut déjà : le launcher est donc la seule chose à installer.

## Option A : SotF Mods Launcher (recommandé)

1. Téléchargez l’installateur depuis la [page du launcher](/launcher).
2. Lancez `SotF-Mods-Launcher-Setup.exe`. Il trouve le jeu dans n’importe quelle bibliothèque Steam, installe Visual C++ s’il manque et télécharge le launcher.
3. Cliquez sur **Jouer** dans Steam. Le launcher s’ouvre avant le jeu. Le premier démarrage prend quelques minutes, le temps que RedLoader prépare le jeu ; ensuite, le menu apparaît en une seconde environ.

## Option B : RedLoader à la main

1. Téléchargez le dernier `RedLoader.zip` depuis les [versions officielles de RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Extrayez tout dans le dossier du jeu, à côté de `SonsOfTheForest.exe`.
3. Lancez le jeu une fois. RedLoader ouvre une fenêtre de console et crée ses dossiers : `_RedLoader`, `Mods` et `Libs`.

> [!WARNING]
> Ne téléchargez le launcher que depuis ce site ou sa page GitHub, et RedLoader depuis sa page GitHub officielle. Les copies hébergées ailleurs peuvent être obsolètes ou modifiées.

# Ajouter des mods

**Avec le launcher :** ouvrez **MODS**, trouvez le mod et installez-le. Les mods dont il a besoin sont installés avec lui. Sur ce site, le bouton d’installation d’un mod ou d’un modpack l’ouvre directement dans le launcher.

**À la main :**

1. Sur la page du mod, lisez **Prérequis** et installez d’abord toutes les bibliothèques requises.
2. Cliquez sur **Télécharger** et ouvrez le `.zip`.
3. Extrayez-le dans le dossier du jeu en conservant les dossiers du zip. Les fichiers du mod arrivent dans `Mods` (un `.dll`, souvent avec un dossier du même nom) et les bibliothèques dans `Libs` quand il y en a.
4. Si le zip ne contient qu’un `.dll`, placez-le directement dans le dossier `Mods`.

> [!IMPORTANT]
> Les mods pour serveurs dédiés vont dans le dossier du serveur, pas dans celui du jeu. Voir [Serveurs dédiés](#dedicated).

# Vérifier en jeu

1. Lancez le jeu depuis Steam comme d’habitude. Dans le launcher, vérifiez que le mod est installé et activé dans votre profil. Avec RedLoader installé à la main, sa console s’ouvre à côté du jeu et liste chaque mod chargé ; les erreurs s’affichent en rouge.
2. Sur l’écran titre, appuyez sur **F1** pour ouvrir le panneau de RedLoader et vérifiez que vos mods y figurent. Les mods qui ont des réglages les affichent là.
3. Lancez ou chargez une partie et essayez le mod.

S’il manque un mod dans la liste, allez à [Dépannage](#troubleshooting).

# Alertes antivirus (faux positifs)

Certains antivirus et Windows SmartScreen signalent le launcher, RedLoader ou un mod. Les chargeurs de mods injectent du code dans le jeu, précisément ce que recherchent les heuristiques ; les alertes sont donc fréquentes même pour des fichiers sains.

Avant de faire confiance à un fichier :

- **Téléchargez-le uniquement depuis la source officielle** : la page du mod sur SOTF Mods, ou les versions GitHub officielles du launcher et de RedLoader.
- **Comparez la somme de contrôle.** Chaque version sur SOTF Mods affiche le SHA-256 du fichier. Sous Windows, lancez `Get-FileHash .\fichier.zip` dans PowerShell (ou `certutil -hashfile fichier.zip SHA256`) et comparez le résultat.
- **Consultez l’analyse.** Chaque version publiée est analysée avec VirusTotal ; le rapport est lié sur la page de la version. Vous pouvez aussi envoyer le fichier vous-même sur [VirusTotal](https://www.virustotal.com).

Si tout correspond, vous pouvez restaurer le fichier depuis la quarantaine et ajouter une exclusion **pour le dossier du jeu uniquement**. Ne désactivez jamais complètement votre antivirus. Si quelque chose semble anormal, signalez le mod depuis sa page : les modérateurs traitent les signalements rapidement.

# BepInEx ou RedLoader ?

SOTF Mods répertorie des mods pour **RedLoader**. Les mods faits pour BepInEx (courants sur d’autres sites) ont besoin d’un autre chargeur : placés dans les dossiers de RedLoader, ils ne font tout simplement rien et n’affichent aucune erreur.

- Vérifiez qu’un mod est bien conçu pour RedLoader avant de l’installer.
- N’installez pas les deux chargeurs en même temps. Si vous avez utilisé BepInEx, supprimez ses fichiers du dossier du jeu (`BepInEx`, `doorstop_config.ini` et `winhttp.dll`).

# Mettre à jour et désinstaller

**Mettre à jour un mod :** le launcher affiche les mises à jour de vos mods et les installe. À la main, téléchargez la nouvelle version et écrasez les anciens fichiers. Lisez d’abord le journal des modifications : certaines mises à jour exigent une nouvelle bibliothèque ou une configuration neuve.

**Mettre à jour le launcher ou RedLoader :** le launcher se met à jour tout seul. À la main, extrayez la nouvelle version par-dessus l’ancienne. Après un patch du jeu, si le jeu ne démarre plus, attendez une nouvelle version de RedLoader.

**Retirer un mod :** retirez-le dans le launcher, ou supprimez son `.dll` et son dossier dans `Mods`. Consultez d’abord la page du mod : certains ne peuvent pas être retirés sans risque en cours de partie.

**Retirer complètement RedLoader :** supprimez `_RedLoader`, `Mods` et `Libs` ainsi que les autres fichiers ajoutés par le zip de RedLoader à côté de `SonsOfTheForest.exe`, puis dans Steam ouvrez **Propriétés**, ensuite **Fichiers installés**, et choisissez **Vérifier l’intégrité des fichiers du jeu**.

# Serveurs dédiés

RedLoader fonctionne aussi sur le serveur dédié de Sons of the Forest.

1. Installez RedLoader dans le dossier du serveur (celui qui contient `SonsOfTheForestDS.exe`), comme pour l’installation manuelle.
2. N’installez que des mods dont la page indique qu’ils prennent en charge les serveurs dédiés, dans le dossier `Mods` du serveur.
3. Lisez la note multijoueur de chaque mod : certains ne sont nécessaires que sur le serveur, d’autres aussi dans le jeu de chaque joueur. Tout le monde doit utiliser les mêmes versions.

Beaucoup d’hébergeurs de serveurs proposent RedLoader en un clic dans leur panneau. Sinon, envoyez les fichiers avec leur gestionnaire de fichiers ou par FTP.

# Dépannage

## Rien ne se passe : ni console ni mods

Le launcher ou RedLoader ne s’exécute pas. Vérifiez que leurs fichiers sont à côté de `SonsOfTheForest.exe` (pas dans un sous-dossier), que vous avez lancé le jeu depuis Steam et que votre antivirus ne les a pas mis en quarantaine. En cas de doute, relancez l’installateur.

## Le jeu plante ou se ferme au démarrage

Cela arrive surtout après une mise à jour du jeu. Cherchez dans les [versions de RedLoader](https://github.com/ToniMacaroni/RedLoader/releases) une version compatible avec le nouveau build. Pour trouver un mod fautif, sortez tous les mods de `Mods` et remettez-les quelques-uns à la fois.

## Un mod n’apparaît pas dans la liste

Il est sans doute dans le mauvais dossier, il lui manque une bibliothèque requise, ou il est fait pour BepInEx. Lisez les lignes rouges de la console RedLoader : elles nomment le fichier ou la bibliothèque manquante.

## « Windows a protégé votre ordinateur »

SmartScreen avertit pour les programmes qu’il voit rarement. Si vous avez téléchargé l’installateur depuis la [page du launcher](/launcher), cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**. Voir [Alertes antivirus](#antivirus).

## L’installateur ne trouve pas le jeu

Installez à la main : la [page du launcher](/launcher) propose un zip à extraire dans le dossier qui contient `SonsOfTheForest.exe`.

## Des joueurs ne peuvent pas rejoindre ou il y a des désynchronisations

Rejoindre un serveur depuis le launcher installe les versions exactes des mods que ce serveur utilise. Sans lui, tout le monde doit utiliser les mêmes mods et versions, sauf si un mod indique que seul l’hôte en a besoin. Comparez vos listes de mods et passez aux mêmes versions.

# Anciens installateurs et gestionnaires

L’ancien installateur **SOTF Mods One-Click** (`sotfmodsoneclick-setup`) ne fonctionne plus avec le site. Si vous l’avez installé, désinstallez-le depuis les **Paramètres Windows**, dans **Applications**.

[SotF Mods Launcher](/launcher) le remplace, tout comme SotF Mods Manager. Les mods que vous avez déjà deviennent le profil Default du launcher. [RedManager](https://github.com/ToniMacaroni/RedManager/releases), le gestionnaire de mods du développeur de RedLoader, fonctionne toujours si vous le préférez.
