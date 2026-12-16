/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Manual_TitleInputs */

const en_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Manual install`)
};

const es_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalación manual`)
};

const de_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Manuelle Installation`)
};

const fr_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installation manuelle`)
};

const it_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installazione manuale`)
};

const nl_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Handmatig installeren`)
};

const pl_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalacja ręczna`)
};

const pt_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalação manual`)
};

const ru_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ручная установка`)
};

const sv_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Manuell installation`)
};

const tr_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Elle kurulum`)
};

const zh_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`手动安装`)
};

const ja_launcher_manual_title = /** @type {(inputs: Launcher_Manual_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`手動インストール`)
};

/**
* | output |
* | --- |
* | "Manual install" |
*
* @param {Launcher_Manual_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_manual_title = /** @type {((inputs?: Launcher_Manual_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Manual_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_manual_title(inputs)
	if (locale === "de") return de_launcher_manual_title(inputs)
	if (locale === "fr") return fr_launcher_manual_title(inputs)
	if (locale === "it") return it_launcher_manual_title(inputs)
	if (locale === "nl") return nl_launcher_manual_title(inputs)
	if (locale === "pl") return pl_launcher_manual_title(inputs)
	if (locale === "pt") return pt_launcher_manual_title(inputs)
	if (locale === "ru") return ru_launcher_manual_title(inputs)
	if (locale === "sv") return sv_launcher_manual_title(inputs)
	if (locale === "tr") return tr_launcher_manual_title(inputs)
	if (locale === "zh") return zh_launcher_manual_title(inputs)
	if (locale === "ja") return ja_launcher_manual_title(inputs)
	return en_launcher_manual_title(inputs)
});
