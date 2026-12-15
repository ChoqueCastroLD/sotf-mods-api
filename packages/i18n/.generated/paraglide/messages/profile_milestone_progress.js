/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ downloads: NonNullable<unknown>, target: NonNullable<unknown> }} Profile_Milestone_ProgressInputs */

const en_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} of ${i?.target} downloads`)
};

const es_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} de ${i?.target} descargas`)
};

const de_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} von ${i?.target} Downloads`)
};

const fr_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} sur ${i?.target} téléchargements`)
};

const it_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} su ${i?.target} download`)
};

const nl_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} van ${i?.target} downloads`)
};

const pl_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} z ${i?.target} pobrań`)
};

const pt_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} de ${i?.target} downloads`)
};

const ru_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} из ${i?.target} загрузок`)
};

const sv_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} av ${i?.target} nedladdningar`)
};

const tr_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.target} indirmenin ${i?.downloads} kadarı`)
};

const zh_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} / ${i?.target} 次下载`)
};

const ja_profile_milestone_progress = /** @type {(inputs: Profile_Milestone_ProgressInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.downloads} / ${i?.target} ダウンロード`)
};

/**
* | output |
* | --- |
* | "{downloads} of {target} downloads" |
*
* @param {Profile_Milestone_ProgressInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const profile_milestone_progress = /** @type {((inputs: Profile_Milestone_ProgressInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestone_ProgressInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_profile_milestone_progress(inputs)
	if (locale === "de") return de_profile_milestone_progress(inputs)
	if (locale === "fr") return fr_profile_milestone_progress(inputs)
	if (locale === "it") return it_profile_milestone_progress(inputs)
	if (locale === "nl") return nl_profile_milestone_progress(inputs)
	if (locale === "pl") return pl_profile_milestone_progress(inputs)
	if (locale === "pt") return pt_profile_milestone_progress(inputs)
	if (locale === "ru") return ru_profile_milestone_progress(inputs)
	if (locale === "sv") return sv_profile_milestone_progress(inputs)
	if (locale === "tr") return tr_profile_milestone_progress(inputs)
	if (locale === "zh") return zh_profile_milestone_progress(inputs)
	if (locale === "ja") return ja_profile_milestone_progress(inputs)
	return en_profile_milestone_progress(inputs)
});
