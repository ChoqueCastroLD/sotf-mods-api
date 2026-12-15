/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Profile_Milestones_TitleInputs */

const en_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Developer milestones`)
};

const es_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hitos de desarrollador`)
};

const de_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entwickler-Meilensteine`)
};

const fr_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Paliers de développeur`)
};

const it_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Traguardi da sviluppatore`)
};

const nl_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mijlpalen voor makers`)
};

const pl_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Osiągnięcia twórcy`)
};

const pt_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Marcos de desenvolvedor`)
};

const ru_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Этапы разработчика`)
};

const sv_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Milstolpar för skapare`)
};

const tr_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geliştirici kilometre taşları`)
};

const zh_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`开发者里程碑`)
};

const ja_profile_milestones_title = /** @type {(inputs: Profile_Milestones_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`開発者マイルストーン`)
};

/**
* | output |
* | --- |
* | "Developer milestones" |
*
* @param {Profile_Milestones_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const profile_milestones_title = /** @type {((inputs?: Profile_Milestones_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestones_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_profile_milestones_title(inputs)
	if (locale === "de") return de_profile_milestones_title(inputs)
	if (locale === "fr") return fr_profile_milestones_title(inputs)
	if (locale === "it") return it_profile_milestones_title(inputs)
	if (locale === "nl") return nl_profile_milestones_title(inputs)
	if (locale === "pl") return pl_profile_milestones_title(inputs)
	if (locale === "pt") return pt_profile_milestones_title(inputs)
	if (locale === "ru") return ru_profile_milestones_title(inputs)
	if (locale === "sv") return sv_profile_milestones_title(inputs)
	if (locale === "tr") return tr_profile_milestones_title(inputs)
	if (locale === "zh") return zh_profile_milestones_title(inputs)
	if (locale === "ja") return ja_profile_milestones_title(inputs)
	return en_profile_milestones_title(inputs)
});
