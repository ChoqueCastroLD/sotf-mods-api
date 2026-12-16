/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_2Inputs */

const en_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Run SotF-Mods-Launcher-Setup.exe. It finds the game on any drive or Steam library, installs Visual C++ if it is missing and downloads the launcher after checking its checksum.`)
};

const es_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ejecuta SotF-Mods-Launcher-Setup.exe. Encuentra el juego en cualquier disco o biblioteca de Steam, instala Visual C++ si falta y descarga el launcher tras comprobar su checksum.`)
};

const de_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Starte SotF-Mods-Launcher-Setup.exe. Er findet das Spiel auf jedem Laufwerk oder in jeder Steam-Bibliothek, installiert Visual C++, falls es fehlt, und lädt den Launcher nach einer Prüfsummenprüfung herunter.`)
};

const fr_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lancez SotF-Mods-Launcher-Setup.exe. Il trouve le jeu sur n’importe quel disque ou bibliothèque Steam, installe Visual C++ s’il manque et télécharge le launcher après avoir vérifié sa somme de contrôle.`)
};

const it_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Esegui SotF-Mods-Launcher-Setup.exe. Trova il gioco su qualsiasi disco o libreria Steam, installa Visual C++ se manca e scarica il launcher dopo aver verificato il checksum.`)
};

const nl_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Start SotF-Mods-Launcher-Setup.exe. Het vindt de game op elke schijf of Steam-bibliotheek, installeert Visual C++ als het ontbreekt en downloadt de launcher nadat de checksum is gecontroleerd.`)
};

const pl_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uruchom SotF-Mods-Launcher-Setup.exe. Znajdzie grę na dowolnym dysku lub w bibliotece Steam, zainstaluje Visual C++, jeśli go brakuje, i pobierze launcher po sprawdzeniu sumy kontrolnej.`)
};

const pt_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Execute o SotF-Mods-Launcher-Setup.exe. Ele encontra o jogo em qualquer disco ou biblioteca da Steam, instala o Visual C++ se estiver faltando e baixa o launcher depois de verificar o checksum.`)
};

const ru_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запустите SotF-Mods-Launcher-Setup.exe. Он найдёт игру на любом диске или в любой библиотеке Steam, установит Visual C++, если его нет, и скачает лаунчер после проверки контрольной суммы.`)
};

const sv_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kör SotF-Mods-Launcher-Setup.exe. Det hittar spelet på vilken disk eller Steam-bibliotek som helst, installerar Visual C++ om det saknas och laddar ned launchern efter att ha kontrollerat dess checksumma.`)
};

const tr_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF-Mods-Launcher-Setup.exe dosyasını çalıştır. Oyunu herhangi bir sürücüde veya Steam kitaplığında bulur, eksikse Visual C++ kurar ve checksum doğrulamasından sonra başlatıcıyı indirir.`)
};

const zh_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`运行 SotF-Mods-Launcher-Setup.exe。它会在任意磁盘或 Steam 库中找到游戏，缺少 Visual C++ 时自动安装，并在校验 checksum 后下载启动器。`)
};

const ja_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF-Mods-Launcher-Setup.exe を実行します。どのドライブや Steam ライブラリにあるゲームも検出し、Visual C++ がなければインストールして、checksum を確認してからランチャーをダウンロードします。`)
};

/**
* | output |
* | --- |
* | "Run SotF-Mods-Launcher-Setup.exe. It finds the game on any drive or Steam library, installs Visual C++ if it is missing and downloads the launcher after chec..." |
*
* @param {Launcher_Install_2Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_2 = /** @type {((inputs?: Launcher_Install_2Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_2Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_2(inputs)
	if (locale === "de") return de_launcher_install_2(inputs)
	if (locale === "fr") return fr_launcher_install_2(inputs)
	if (locale === "it") return it_launcher_install_2(inputs)
	if (locale === "nl") return nl_launcher_install_2(inputs)
	if (locale === "pl") return pl_launcher_install_2(inputs)
	if (locale === "pt") return pt_launcher_install_2(inputs)
	if (locale === "ru") return ru_launcher_install_2(inputs)
	if (locale === "sv") return sv_launcher_install_2(inputs)
	if (locale === "tr") return tr_launcher_install_2(inputs)
	if (locale === "zh") return zh_launcher_install_2(inputs)
	if (locale === "ja") return ja_launcher_install_2(inputs)
	return en_launcher_install_2(inputs)
});
