---
title: Cómo instalar mods de Sons of the Forest
seoTitle: "Cómo instalar mods de Sons of the Forest (2026): paso a paso"
description: Instala SotF Mods Launcher y consigue mods desde el juego, o instala RedLoader a mano. Paso a paso, con soluciones para antivirus y parches.
tldr: Descarga SotF Mods Launcher, ejecuta el instalador y pulsa Jugar en Steam. El launcher se abre antes del juego e instala cualquier mod o modpack de este sitio junto con los mods que necesita. RedLoader, el cargador de mods, ya viene incluido. También puedes hacerlo todo a mano; la guía cubre las dos formas y los problemas habituales.
anchors: [check, redloader, mods, verify, antivirus, bepinex, update, dedicated, troubleshooting, oneclick]
nav:
  check: Revisa tu juego
  redloader: Instala el launcher
  mods: Añade mods
  verify: Compruébalo en el juego
  antivirus: Avisos del antivirus
  bepinex: ¿BepInEx o RedLoader?
  update: Actualizar y desinstalar
  dedicated: Servidores dedicados
  troubleshooting: Solución de problemas
  oneclick: Instaladores antiguos
faq:
  - q: ¿Necesito tener el juego en Steam?
    a: Sí. Los mods de Sons of the Forest funcionan en la versión de PC del juego. RedLoader modifica los archivos del juego en tu instalación de Steam, así que necesitas el juego instalado desde Steam en Windows (o en Linux y Steam Deck con Proton).
  - q: ¿Me pueden banear por usar mods?
    a: Sons of the Forest no tiene antitrampas y la comunidad usa mods abiertamente. En multijugador, únete o crea partidas solo con jugadores que estén de acuerdo en usar mods, y que todos usen los mismos mods y versiones.
  - q: ¿Los mods romperán mi partida guardada?
    a: La mayoría de los mods no tocan tu partida. Los que añaden objetos, construcciones o cambios en el mundo pueden dejar rastros si los quitas a mitad de partida; la página del mod indica si se puede quitar sin riesgo. Haz una copia de tu carpeta de partidas antes de probar mods grandes.
  - q: ¿Por qué no pasa nada después de instalar un mod?
    a: Normalmente el launcher o RedLoader no están instalados, el mod se extrajo en la carpeta equivocada, falta una librería necesaria o el mod era para BepInEx. Sigue las comprobaciones de la sección de solución de problemas, empezando por la consola de RedLoader.
  - q: ¿Dónde están los archivos del juego?
    a: En Steam, haz clic derecho en Sons of the Forest, elige Administrar y luego Ver archivos locales. La carpeta que se abre contiene SonsOfTheForest.exe; RedLoader y tus mods van ahí.
  - q: ¿Los mods funcionan después de una actualización del juego?
    a: No siempre. Un parche del juego puede romper RedLoader o algunos mods hasta que se actualicen. Mira la página del mod, sus comentarios y reseñas para saber si funciona con la versión actual del juego.
---

# Revisa tu juego

Los mods funcionan con la **versión de PC de Sons of the Forest en Steam** (Windows, o Linux y Steam Deck con Proton). Actualiza el juego en Steam antes de empezar: el launcher y la mayoría de los mods siguen el último parche.

Encuentra la carpeta del juego: en Steam, haz clic derecho en **Sons of the Forest**, luego elige **Administrar** y **Ver archivos locales**. La carpeta que se abre contiene `SonsOfTheForest.exe`. Normalmente es:

`C:\Program Files (x86)\Steam\steamapps\common\Sons Of The Forest`

> [!TIP]
> ¿Acaba de salir una actualización del juego? Mira la página del mod, sus comentarios y reseñas para saber si ya funciona con la nueva versión.

# Instala el launcher

Todos los mods de SOTF Mods necesitan RedLoader, el cargador de mods hecho para Sons of the Forest. SotF Mods Launcher ya lo incluye, así que el launcher es lo único que instalas.

## Opción A: SotF Mods Launcher (recomendada)

1. Descarga el instalador desde la [página del launcher](/launcher).
2. Ejecuta `SotF-Mods-Launcher-Setup.exe`. Encuentra el juego en cualquier biblioteca de Steam, instala Visual C++ si falta y descarga el launcher.
3. Pulsa **Jugar** en Steam. El launcher se abre antes del juego. El primer arranque tarda unos minutos mientras RedLoader prepara el juego; después, el menú aparece en alrededor de un segundo.

## Opción B: RedLoader a mano

1. Descarga el último `RedLoader.zip` desde las [versiones oficiales de RedLoader](https://github.com/ToniMacaroni/RedLoader/releases).
2. Extrae todo en la carpeta del juego, junto a `SonsOfTheForest.exe`.
3. Abre el juego una vez. RedLoader abre una ventana de consola y crea sus carpetas: `_RedLoader`, `Mods` y `Libs`.

> [!WARNING]
> Descarga el launcher solo desde este sitio o su página de GitHub, y RedLoader desde su página oficial de GitHub. Las copias en otros sitios pueden estar desactualizadas o manipuladas.

# Añade mods

**Con el launcher:** abre **MODS**, busca el mod e instálalo. Los mods que necesita se instalan con él. En este sitio, el botón de instalar de un mod o modpack lo abre directamente en el launcher.

**A mano:**

1. En la página del mod, lee **Requisitos** e instala primero todas las librerías necesarias.
2. Haz clic en **Descargar** y abre el `.zip`.
3. Extráelo en la carpeta del juego, respetando las carpetas del zip. Los archivos del mod acaban en `Mods` (un `.dll`, a menudo con una carpeta del mismo nombre) y las librerías en `Libs` cuando traen una.
4. Si el zip solo contiene un `.dll`, ponlo directamente en la carpeta `Mods`.

> [!IMPORTANT]
> Los mods para servidores dedicados van en la carpeta del propio servidor, no en la del juego. Consulta [Servidores dedicados](#dedicated).

# Compruébalo en el juego

1. Abre el juego desde Steam como siempre. En el launcher, comprueba que el mod está instalado y activado en tu perfil. Con RedLoader a mano, su consola se abre junto al juego y muestra cada mod que carga; los errores aparecen en rojo.
2. En la pantalla de título, pulsa **F1** para abrir el panel de RedLoader y comprueba que tus mods aparecen. Los mods con ajustes los muestran ahí.
3. Empieza o carga una partida y prueba el mod.

Si falta un mod en la lista, ve a [Solución de problemas](#troubleshooting).

# Avisos del antivirus (falsos positivos)

Algunos antivirus y Windows SmartScreen marcan el launcher, RedLoader o algún mod. Los cargadores de mods inyectan código en el juego, que es justo lo que buscan las heurísticas, así que los avisos son habituales incluso con archivos limpios.

Antes de fiarte de un archivo:

- **Descárgalo solo de la fuente oficial**: la página del mod en SOTF Mods o las versiones oficiales del launcher y de RedLoader en GitHub.
- **Compara el checksum.** Cada versión en SOTF Mods muestra el SHA-256 del archivo. En Windows, ejecuta `Get-FileHash .\archivo.zip` en PowerShell (o `certutil -hashfile archivo.zip SHA256`) y compara el resultado.
- **Revisa el análisis.** Cada versión publicada se analiza con VirusTotal; el informe está enlazado en la página de la versión. También puedes subir el archivo tú mismo a [VirusTotal](https://www.virustotal.com).

Si todo coincide, puedes restaurar el archivo de la cuarentena y añadir una exclusión **solo para la carpeta del juego**. Nunca desactives el antivirus por completo. Si algo no cuadra, reporta el mod desde su página: los moderadores revisan los reportes rápido.

# ¿BepInEx o RedLoader?

SOTF Mods publica mods para **RedLoader**. Los mods hechos para BepInEx (habituales en otros sitios) necesitan otro cargador: puestos en las carpetas de RedLoader simplemente no hacen nada y no muestran ningún error.

- Comprueba que el mod dice que es para RedLoader antes de instalarlo.
- No instales los dos cargadores a la vez. Si usaste BepInEx antes, borra sus archivos de la carpeta del juego (`BepInEx`, `doorstop_config.ini` y `winhttp.dll`).

# Actualizar y desinstalar

**Actualizar un mod:** el launcher muestra las actualizaciones de tus mods y las instala. A mano, descarga la nueva versión y sobrescribe los archivos antiguos. Lee antes el registro de cambios: algunas actualizaciones necesitan una librería nueva o una configuración limpia.

**Actualizar el launcher o RedLoader:** el launcher se actualiza solo. A mano, extrae la nueva versión encima de la anterior. Tras un parche del juego, si el juego deja de iniciarse, espera a una nueva versión de RedLoader.

**Quitar un mod:** quítalo en el launcher, o borra su `.dll` y su carpeta de `Mods`. Mira antes la página del mod: algunos mods no se pueden quitar a mitad de partida sin riesgo.

**Quitar RedLoader por completo:** borra `_RedLoader`, `Mods` y `Libs` y los demás archivos que el zip de RedLoader añadió junto a `SonsOfTheForest.exe`; después, en Steam, abre **Propiedades**, luego **Archivos instalados**, y elige **Verificar la integridad de los archivos del juego**.

# Servidores dedicados

RedLoader también funciona en el servidor dedicado de Sons of the Forest.

1. Instala RedLoader en la carpeta del servidor (la que contiene `SonsOfTheForestDS.exe`), igual que en la instalación manual.
2. Instala solo mods cuya página diga que admiten servidores dedicados, en la carpeta `Mods` del servidor.
3. Revisa la nota de multijugador de cada mod: algunos solo hacen falta en el servidor y otros también en el juego de cada jugador. Todos deben usar las mismas versiones.

Muchos proveedores de servidores ofrecen RedLoader como opción de un clic en su panel. Si el tuyo no, sube los archivos con su gestor de archivos o por FTP.

# Solución de problemas

## No pasa nada: ni consola ni mods

El launcher o RedLoader no se están ejecutando. Asegúrate de que sus archivos están junto a `SonsOfTheForest.exe` (no en una subcarpeta), de que abriste el juego desde Steam y de que el antivirus no los puso en cuarentena. Si dudas, vuelve a ejecutar el instalador.

## El juego se cuelga o se cierra al arrancar

Suele pasar tras una actualización del juego. Busca en las [versiones de RedLoader](https://github.com/ToniMacaroni/RedLoader/releases) una que admita la nueva build. Para encontrar el mod culpable, saca todos los mods de `Mods` y vuelve a añadirlos de pocos en pocos.

## Un mod no aparece en la lista

Probablemente está en la carpeta equivocada, le falta una librería necesaria o es para BepInEx. Lee las líneas rojas de la consola de RedLoader: indican el archivo o la librería que falta.

## Windows protegió tu PC

SmartScreen avisa de programas que no ha visto a menudo. Si descargaste el instalador desde la [página del launcher](/launcher), haz clic en **Más información** y luego en **Ejecutar de todas formas**. Consulta [Avisos del antivirus](#antivirus).

## El instalador no encuentra el juego

Instálalo a mano: la [página del launcher](/launcher) tiene un zip que se extrae en la carpeta donde está `SonsOfTheForest.exe`.

## Los jugadores no pueden unirse o hay desincronización en multijugador

Al unirte a un servidor desde el launcher se instalan las versiones exactas de los mods que usa ese servidor. Sin él, todos deben usar los mismos mods y versiones, salvo que un mod diga que solo lo necesita el host. Comparen sus listas de mods y actualicen a las mismas versiones.

# Instaladores y gestores antiguos

El antiguo instalador **SOTF Mods One-Click** (`sotfmodsoneclick-setup`) ya no funciona con el sitio. Si lo instalaste, desinstálalo desde **Configuración de Windows**, en **Aplicaciones**.

[SotF Mods Launcher](/launcher) lo sustituye, igual que a SotF Mods Manager. Los mods que ya tienes pasan a ser el perfil Default del launcher. [RedManager](https://github.com/ToniMacaroni/RedManager/releases), el gestor de mods del desarrollador de RedLoader, sigue funcionando si lo prefieres.
