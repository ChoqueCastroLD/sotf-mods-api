/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Profile_Milestone_TopInputs */

const en_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Highest milestone reached`)
};

const es_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hito máximo alcanzado`)
};

const de_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Höchster Meilenstein erreicht`)
};

const fr_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Palier le plus haut atteint`)
};

const it_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Traguardo massimo raggiunto`)
};

const nl_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hoogste mijlpaal bereikt`)
};

const pl_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Osiągnięto najwyższy próg`)
};

const pt_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Marco máximo alcançado`)
};

const ru_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Достигнут высший этап`)
};

const sv_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Högsta milstolpen nådd`)
};

const tr_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En yüksek kilometre taşına ulaşıldı`)
};

const zh_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已达到最高里程碑`)
};

const ja_profile_milestone_top = /** @type {(inputs: Profile_Milestone_TopInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最高のマイルストーンに到達`)
};

/**
* | output |
* | --- |
* | "Highest milestone reached" |
*
* @param {Profile_Milestone_TopInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const profile_milestone_top = /** @type {((inputs?: Profile_Milestone_TopInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Profile_Milestone_TopInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_profile_milestone_top(inputs)
	if (locale === "de") return de_profile_milestone_top(inputs)
	if (locale === "fr") return fr_profile_milestone_top(inputs)
	if (locale === "it") return it_profile_milestone_top(inputs)
	if (locale === "nl") return nl_profile_milestone_top(inputs)
	if (locale === "pl") return pl_profile_milestone_top(inputs)
	if (locale === "pt") return pt_profile_milestone_top(inputs)
	if (locale === "ru") return ru_profile_milestone_top(inputs)
	if (locale === "sv") return sv_profile_milestone_top(inputs)
	if (locale === "tr") return tr_profile_milestone_top(inputs)
	if (locale === "zh") return zh_profile_milestone_top(inputs)
	if (locale === "ja") return ja_profile_milestone_top(inputs)
	return en_profile_milestone_top(inputs)
});
