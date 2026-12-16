/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_2Inputs */

const en_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In Steam, right-click Sons Of The Forest, then choose Manage and Browse local files. The folder with SonsOfTheForest.exe opens.`)
};

const es_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En Steam, haz clic derecho en Sons Of The Forest y elige Manage y luego Browse local files. Se abre la carpeta con SonsOfTheForest.exe.`)
};

const de_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klicke in Steam mit der rechten Maustaste auf Sons Of The Forest und wähle Manage und dann Browse local files. Der Ordner mit SonsOfTheForest.exe öffnet sich.`)
};

const fr_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dans Steam, faites un clic droit sur Sons Of The Forest, puis choisissez Manage et Browse local files. Le dossier contenant SonsOfTheForest.exe s’ouvre.`)
};

const it_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Su Steam, fai clic destro su Sons Of The Forest, poi scegli Manage e Browse local files. Si apre la cartella con SonsOfTheForest.exe.`)
};

const nl_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klik in Steam met de rechtermuisknop op Sons Of The Forest en kies Manage en daarna Browse local files. De map met SonsOfTheForest.exe opent.`)
};

const pl_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`W Steam kliknij prawym przyciskiem Sons Of The Forest, a potem wybierz Manage i Browse local files. Otworzy się folder z plikiem SonsOfTheForest.exe.`)
};

const pt_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Na Steam, clique com o botão direito em Sons Of The Forest e escolha Manage e depois Browse local files. A pasta com o SonsOfTheForest.exe vai abrir.`)
};

const ru_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В Steam нажмите правой кнопкой мыши на Sons Of The Forest и выберите Manage, затем Browse local files. Откроется папка с SonsOfTheForest.exe.`)
};

const sv_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högerklicka på Sons Of The Forest i Steam och välj Manage och sedan Browse local files. Mappen med SonsOfTheForest.exe öppnas.`)
};

const tr_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam'de Sons Of The Forest'a sağ tıkla, sonra Manage ve Browse local files seçeneklerini seç. SonsOfTheForest.exe dosyasının bulunduğu klasör açılır.`)
};

const zh_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在 Steam 中右键点击 Sons Of The Forest，然后选择 Manage 和 Browse local files。包含 SonsOfTheForest.exe 的文件夹会打开。`)
};

const ja_launcher_install_2 = /** @type {(inputs: Launcher_Install_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam で Sons Of The Forest を右クリックし、Manage から Browse local files を選びます。SonsOfTheForest.exe のあるフォルダが開きます。`)
};

/**
* | output |
* | --- |
* | "In Steam, right-click Sons Of The Forest, then choose Manage and Browse local files. The folder with SonsOfTheForest.exe opens." |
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
