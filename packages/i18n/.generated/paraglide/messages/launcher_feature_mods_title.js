/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Mods_TitleInputs */

const en_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods from SOTF Mods`)
};

const es_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods de SOTF Mods`)
};

const de_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods von SOTF Mods`)
};

const fr_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les mods de SOTF Mods`)
};

const it_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod da SOTF Mods`)
};

const nl_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods van SOTF Mods`)
};

const pl_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mody z SOTF Mods`)
};

const pt_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods do SOTF Mods`)
};

const ru_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Моды с SOTF Mods`)
};

const sv_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moddar från SOTF Mods`)
};

const tr_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SOTF Mods'taki modlar`)
};

const zh_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`来自 SOTF Mods 的模组`)
};

const ja_launcher_feature_mods_title = /** @type {(inputs: Launcher_Feature_Mods_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SOTF Mods の MOD`)
};

/**
* | output |
* | --- |
* | "Mods from SOTF Mods" |
*
* @param {Launcher_Feature_Mods_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_mods_title = /** @type {((inputs?: Launcher_Feature_Mods_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Mods_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_mods_title(inputs)
	if (locale === "de") return de_launcher_feature_mods_title(inputs)
	if (locale === "fr") return fr_launcher_feature_mods_title(inputs)
	if (locale === "it") return it_launcher_feature_mods_title(inputs)
	if (locale === "nl") return nl_launcher_feature_mods_title(inputs)
	if (locale === "pl") return pl_launcher_feature_mods_title(inputs)
	if (locale === "pt") return pt_launcher_feature_mods_title(inputs)
	if (locale === "ru") return ru_launcher_feature_mods_title(inputs)
	if (locale === "sv") return sv_launcher_feature_mods_title(inputs)
	if (locale === "tr") return tr_launcher_feature_mods_title(inputs)
	if (locale === "zh") return zh_launcher_feature_mods_title(inputs)
	if (locale === "ja") return ja_launcher_feature_mods_title(inputs)
	return en_launcher_feature_mods_title(inputs)
});
