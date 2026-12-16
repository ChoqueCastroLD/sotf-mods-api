/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_TitleInputs */

const en_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Before you download`)
};

const es_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Antes de descargar`)
};

const de_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vor dem Download`)
};

const fr_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avant de télécharger`)
};

const it_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prima di scaricare`)
};

const nl_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Voordat je downloadt`)
};

const pl_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zanim pobierzesz`)
};

const pt_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Antes de baixar`)
};

const ru_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Перед скачиванием`)
};

const sv_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Innan du laddar ner`)
};

const tr_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İndirmeden önce`)
};

const zh_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`下载前须知`)
};

const ja_launcher_faq_title = /** @type {(inputs: Launcher_Faq_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ダウンロードの前に`)
};

/**
* | output |
* | --- |
* | "Before you download" |
*
* @param {Launcher_Faq_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_title = /** @type {((inputs?: Launcher_Faq_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_title(inputs)
	if (locale === "de") return de_launcher_faq_title(inputs)
	if (locale === "fr") return fr_launcher_faq_title(inputs)
	if (locale === "it") return it_launcher_faq_title(inputs)
	if (locale === "nl") return nl_launcher_faq_title(inputs)
	if (locale === "pl") return pl_launcher_faq_title(inputs)
	if (locale === "pt") return pt_launcher_faq_title(inputs)
	if (locale === "ru") return ru_launcher_faq_title(inputs)
	if (locale === "sv") return sv_launcher_faq_title(inputs)
	if (locale === "tr") return tr_launcher_faq_title(inputs)
	if (locale === "zh") return zh_launcher_faq_title(inputs)
	if (locale === "ja") return ja_launcher_faq_title(inputs)
	return en_launcher_faq_title(inputs)
});
