/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Profile_Milestone_ReachedInputs */

const en_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Reached`)
};

const es_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alcanzado`)
};

const de_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erreicht`)
};

const fr_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Atteint`)
};

const it_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Raggiunto`)
};

const nl_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bereikt`)
};

const pl_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Osiągnięto`)
};

const pt_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alcançado`)
};

const ru_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Достигнут`)
};

const sv_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppnådd`)
};

const tr_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ulaşıldı`)
};

const zh_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已达成`)
};

const ja_profile_milestone_reached = /** @type {(inputs: Profile_Milestone_ReachedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`到達`)
};

/**
* | output |
* | --- |
* | "Reached" |
*
* @param {Profile_Milestone_ReachedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const profile_milestone_reached = /** @type {((inputs?: Profile_Milestone_ReachedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestone_ReachedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_profile_milestone_reached(inputs)
	if (locale === "de") return de_profile_milestone_reached(inputs)
	if (locale === "fr") return fr_profile_milestone_reached(inputs)
	if (locale === "it") return it_profile_milestone_reached(inputs)
	if (locale === "nl") return nl_profile_milestone_reached(inputs)
	if (locale === "pl") return pl_profile_milestone_reached(inputs)
	if (locale === "pt") return pt_profile_milestone_reached(inputs)
	if (locale === "ru") return ru_profile_milestone_reached(inputs)
	if (locale === "sv") return sv_profile_milestone_reached(inputs)
	if (locale === "tr") return tr_profile_milestone_reached(inputs)
	if (locale === "zh") return zh_profile_milestone_reached(inputs)
	if (locale === "ja") return ja_profile_milestone_reached(inputs)
	return en_profile_milestone_reached(inputs)
});
