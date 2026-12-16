/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Continue_TitleInputs */

const en_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fast Continue`)
};

const es_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Continue rápido`)
};

const de_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schnelles Continue`)
};

const fr_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Continue rapide`)
};

const it_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Continue rapido`)
};

const nl_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Snel Continue`)
};

const pl_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Szybkie Continue`)
};

const pt_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Continue rápido`)
};

const ru_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Быстрый Continue`)
};

const sv_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Snabb Continue`)
};

const tr_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hızlı Continue`)
};

const zh_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`快速 Continue`)
};

const ja_launcher_feature_continue_title = /** @type {(inputs: Launcher_Feature_Continue_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すばやく Continue`)
};

/**
* | output |
* | --- |
* | "Fast Continue" |
*
* @param {Launcher_Feature_Continue_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_continue_title = /** @type {((inputs?: Launcher_Feature_Continue_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Continue_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_continue_title(inputs)
	if (locale === "de") return de_launcher_feature_continue_title(inputs)
	if (locale === "fr") return fr_launcher_feature_continue_title(inputs)
	if (locale === "it") return it_launcher_feature_continue_title(inputs)
	if (locale === "nl") return nl_launcher_feature_continue_title(inputs)
	if (locale === "pl") return pl_launcher_feature_continue_title(inputs)
	if (locale === "pt") return pt_launcher_feature_continue_title(inputs)
	if (locale === "ru") return ru_launcher_feature_continue_title(inputs)
	if (locale === "sv") return sv_launcher_feature_continue_title(inputs)
	if (locale === "tr") return tr_launcher_feature_continue_title(inputs)
	if (locale === "zh") return zh_launcher_feature_continue_title(inputs)
	if (locale === "ja") return ja_launcher_feature_continue_title(inputs)
	return en_launcher_feature_continue_title(inputs)
});
