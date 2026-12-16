/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_1Inputs */

const en_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download the zip with the button above.`)
};

const es_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Descarga el zip con el botón de arriba.`)
};

const de_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lade das Zip mit der Schaltfläche oben herunter.`)
};

const fr_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Téléchargez le zip avec le bouton ci-dessus.`)
};

const it_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scarica lo zip con il pulsante qui sopra.`)
};

const nl_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download de zip met de knop hierboven.`)
};

const pl_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz plik zip przyciskiem powyżej.`)
};

const pt_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixe o zip pelo botão acima.`)
};

const ru_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачайте zip-архив кнопкой выше.`)
};

const sv_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ladda ner zip-filen med knappen ovan.`)
};

const tr_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yukarıdaki düğmeyle zip dosyasını indir.`)
};

const zh_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`用上方的按钮下载 zip 压缩包。`)
};

const ja_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`上のボタンから zip をダウンロードします。`)
};

/**
* | output |
* | --- |
* | "Download the zip with the button above." |
*
* @param {Launcher_Install_1Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_1 = /** @type {((inputs?: Launcher_Install_1Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_1Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_1(inputs)
	if (locale === "de") return de_launcher_install_1(inputs)
	if (locale === "fr") return fr_launcher_install_1(inputs)
	if (locale === "it") return it_launcher_install_1(inputs)
	if (locale === "nl") return nl_launcher_install_1(inputs)
	if (locale === "pl") return pl_launcher_install_1(inputs)
	if (locale === "pt") return pt_launcher_install_1(inputs)
	if (locale === "ru") return ru_launcher_install_1(inputs)
	if (locale === "sv") return sv_launcher_install_1(inputs)
	if (locale === "tr") return tr_launcher_install_1(inputs)
	if (locale === "zh") return zh_launcher_install_1(inputs)
	if (locale === "ja") return ja_launcher_install_1(inputs)
	return en_launcher_install_1(inputs)
});
