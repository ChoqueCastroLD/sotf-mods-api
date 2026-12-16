/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Profiles_TitleInputs */

const en_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiles`)
};

const es_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Perfiles`)
};

const de_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profile`)
};

const fr_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profils`)
};

const it_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profili`)
};

const nl_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profielen`)
};

const pl_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profile`)
};

const pt_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Perfis`)
};

const ru_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Профили`)
};

const sv_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiler`)
};

const tr_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiller`)
};

const zh_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`配置`)
};

const ja_launcher_feature_profiles_title = /** @type {(inputs: Launcher_Feature_Profiles_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロファイル`)
};

/**
* | output |
* | --- |
* | "Profiles" |
*
* @param {Launcher_Feature_Profiles_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_profiles_title = /** @type {((inputs?: Launcher_Feature_Profiles_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Profiles_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_profiles_title(inputs)
	if (locale === "de") return de_launcher_feature_profiles_title(inputs)
	if (locale === "fr") return fr_launcher_feature_profiles_title(inputs)
	if (locale === "it") return it_launcher_feature_profiles_title(inputs)
	if (locale === "nl") return nl_launcher_feature_profiles_title(inputs)
	if (locale === "pl") return pl_launcher_feature_profiles_title(inputs)
	if (locale === "pt") return pt_launcher_feature_profiles_title(inputs)
	if (locale === "ru") return ru_launcher_feature_profiles_title(inputs)
	if (locale === "sv") return sv_launcher_feature_profiles_title(inputs)
	if (locale === "tr") return tr_launcher_feature_profiles_title(inputs)
	if (locale === "zh") return zh_launcher_feature_profiles_title(inputs)
	if (locale === "ja") return ja_launcher_feature_profiles_title(inputs)
	return en_launcher_feature_profiles_title(inputs)
});
