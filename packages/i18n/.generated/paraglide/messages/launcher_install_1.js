/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_1Inputs */

const en_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download the installer with the button above.`)
};

const es_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pulsa el botón de arriba para descargar el instalador.`)
};

const de_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lade den Installer mit der Schaltfläche oben herunter.`)
};

const fr_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Téléchargez l’installeur avec le bouton ci-dessus.`)
};

const it_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scarica l’installer con il pulsante qui sopra.`)
};

const nl_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download het installatieprogramma met de knop hierboven.`)
};

const pl_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz instalator przyciskiem powyżej.`)
};

const pt_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixe o instalador com o botão acima.`)
};

const ru_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачайте установщик кнопкой выше.`)
};

const sv_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ladda ned installationsprogrammet med knappen ovan.`)
};

const tr_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yukarıdaki düğmeyle kurulum programını indir.`)
};

const zh_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`点击上方按钮下载安装程序。`)
};

const ja_launcher_install_1 = /** @type {(inputs: Launcher_Install_1Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`上のボタンからインストーラーをダウンロードします。`)
};

/**
* | output |
* | --- |
* | "Download the installer with the button above." |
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
