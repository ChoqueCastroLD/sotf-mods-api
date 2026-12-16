/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_TitleInputs */

const en_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Install`)
};

const es_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalación`)
};

const de_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installation`)
};

const fr_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installation`)
};

const it_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installazione`)
};

const nl_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installeren`)
};

const pl_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalacja`)
};

const pt_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalação`)
};

const ru_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установка`)
};

const sv_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installera`)
};

const tr_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kurulum`)
};

const zh_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安装`)
};

const ja_launcher_install_title = /** @type {(inputs: Launcher_Install_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`インストール`)
};

/**
* | output |
* | --- |
* | "Install" |
*
* @param {Launcher_Install_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_title = /** @type {((inputs?: Launcher_Install_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_title(inputs)
	if (locale === "de") return de_launcher_install_title(inputs)
	if (locale === "fr") return fr_launcher_install_title(inputs)
	if (locale === "it") return it_launcher_install_title(inputs)
	if (locale === "nl") return nl_launcher_install_title(inputs)
	if (locale === "pl") return pl_launcher_install_title(inputs)
	if (locale === "pt") return pt_launcher_install_title(inputs)
	if (locale === "ru") return ru_launcher_install_title(inputs)
	if (locale === "sv") return sv_launcher_install_title(inputs)
	if (locale === "tr") return tr_launcher_install_title(inputs)
	if (locale === "zh") return zh_launcher_install_title(inputs)
	if (locale === "ja") return ja_launcher_install_title(inputs)
	return en_launcher_install_title(inputs)
});
