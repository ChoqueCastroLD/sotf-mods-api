/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown>, name: NonNullable<unknown> }} Profile_Milestone_RemainingInputs */

const en_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} more to reach ${i?.name}`)
};

const es_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Faltan ${i?.count} para ${i?.name}`)
};

const de_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Noch ${i?.count} bis ${i?.name}`)
};

const fr_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Encore ${i?.count} pour atteindre ${i?.name}`)
};

const it_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ne mancano ${i?.count} per ${i?.name}`)
};

const nl_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nog ${i?.count} tot ${i?.name}`)
};

const pl_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Brakuje ${i?.count} do ${i?.name}`)
};

const pt_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Faltam ${i?.count} para ${i?.name}`)
};

const ru_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ещё ${i?.count} до ${i?.name}`)
};

const sv_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} kvar till ${i?.name}`)
};

const tr_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} için ${i?.count} kaldı`)
};

const zh_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`距离 ${i?.name} 还差 ${i?.count}`)
};

const ja_profile_milestone_remaining = /** @type {(inputs: Profile_Milestone_RemainingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} まであと ${i?.count}`)
};

/**
* | output |
* | --- |
* | "{count} more to reach {name}" |
*
* @param {Profile_Milestone_RemainingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const profile_milestone_remaining = /** @type {((inputs: Profile_Milestone_RemainingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestone_RemainingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_profile_milestone_remaining(inputs)
	if (locale === "de") return de_profile_milestone_remaining(inputs)
	if (locale === "fr") return fr_profile_milestone_remaining(inputs)
	if (locale === "it") return it_profile_milestone_remaining(inputs)
	if (locale === "nl") return nl_profile_milestone_remaining(inputs)
	if (locale === "pl") return pl_profile_milestone_remaining(inputs)
	if (locale === "pt") return pt_profile_milestone_remaining(inputs)
	if (locale === "ru") return ru_profile_milestone_remaining(inputs)
	if (locale === "sv") return sv_profile_milestone_remaining(inputs)
	if (locale === "tr") return tr_profile_milestone_remaining(inputs)
	if (locale === "zh") return zh_profile_milestone_remaining(inputs)
	if (locale === "ja") return ja_profile_milestone_remaining(inputs)
	return en_profile_milestone_remaining(inputs)
});
