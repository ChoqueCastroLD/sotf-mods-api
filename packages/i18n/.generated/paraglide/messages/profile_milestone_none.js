/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Profile_Milestone_NoneInputs */

const en_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No milestone yet`)
};

const es_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aún sin hito`)
};

const de_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noch kein Meilenstein`)
};

const fr_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucun palier pour l’instant`)
};

const it_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ancora nessun traguardo`)
};

const nl_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nog geen mijlpaal`)
};

const pl_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jeszcze bez progu`)
};

const pt_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nenhum marco ainda`)
};

const ru_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пока без этапа`)
};

const sv_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingen milstolpe än`)
};

const tr_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Henüz kilometre taşı yok`)
};

const zh_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`尚未达到里程碑`)
};

const ja_profile_milestone_none = /** @type {(inputs: Profile_Milestone_NoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`まだマイルストーンはありません`)
};

/**
* | output |
* | --- |
* | "No milestone yet" |
*
* @param {Profile_Milestone_NoneInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const profile_milestone_none = /** @type {((inputs?: Profile_Milestone_NoneInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestone_NoneInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_profile_milestone_none(inputs)
	if (locale === "de") return de_profile_milestone_none(inputs)
	if (locale === "fr") return fr_profile_milestone_none(inputs)
	if (locale === "it") return it_profile_milestone_none(inputs)
	if (locale === "nl") return nl_profile_milestone_none(inputs)
	if (locale === "pl") return pl_profile_milestone_none(inputs)
	if (locale === "pt") return pt_profile_milestone_none(inputs)
	if (locale === "ru") return ru_profile_milestone_none(inputs)
	if (locale === "sv") return sv_profile_milestone_none(inputs)
	if (locale === "tr") return tr_profile_milestone_none(inputs)
	if (locale === "zh") return zh_profile_milestone_none(inputs)
	if (locale === "ja") return ja_profile_milestone_none(inputs)
	return en_profile_milestone_none(inputs)
});
