/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Modpacks_TitleInputs */

const en_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks and builds`)
};

const es_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks y builds`)
};

const de_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks und Builds`)
};

const fr_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks et builds`)
};

const it_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack e build`)
};

const nl_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks en builds`)
};

const pl_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacki i buildy`)
};

const pt_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks e builds`)
};

const ru_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модпаки и постройки`)
};

const sv_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpaket och byggen`)
};

const tr_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod paketleri ve yapılar`)
};

const zh_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`整合包和建筑`)
};

const ja_launcher_feature_modpacks_title = /** @type {(inputs: Launcher_Feature_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modパックと建築`)
};

/**
* | output |
* | --- |
* | "Modpacks and builds" |
*
* @param {Launcher_Feature_Modpacks_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_modpacks_title = /** @type {((inputs?: Launcher_Feature_Modpacks_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Modpacks_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_modpacks_title(inputs)
	if (locale === "de") return de_launcher_feature_modpacks_title(inputs)
	if (locale === "fr") return fr_launcher_feature_modpacks_title(inputs)
	if (locale === "it") return it_launcher_feature_modpacks_title(inputs)
	if (locale === "nl") return nl_launcher_feature_modpacks_title(inputs)
	if (locale === "pl") return pl_launcher_feature_modpacks_title(inputs)
	if (locale === "pt") return pt_launcher_feature_modpacks_title(inputs)
	if (locale === "ru") return ru_launcher_feature_modpacks_title(inputs)
	if (locale === "sv") return sv_launcher_feature_modpacks_title(inputs)
	if (locale === "tr") return tr_launcher_feature_modpacks_title(inputs)
	if (locale === "zh") return zh_launcher_feature_modpacks_title(inputs)
	if (locale === "ja") return ja_launcher_feature_modpacks_title(inputs)
	return en_launcher_feature_modpacks_title(inputs)
});
