/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Mod_In_Modpacks_TitleInputs */

const en_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In these modpacks`)
};

const es_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En estos modpacks`)
};

const de_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In diesen Modpacks`)
};

const fr_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dans ces modpacks`)
};

const it_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In questi modpack`)
};

const nl_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In deze modpacks`)
};

const pl_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`W tych modpackach`)
};

const pt_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nestes modpacks`)
};

const ru_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В этих сборках`)
};

const sv_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I dessa modpaket`)
};

const tr_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu mod paketlerinde`)
};

const zh_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`收录于以下模组包`)
};

const ja_mod_in_modpacks_title = /** @type {(inputs: Mod_In_Modpacks_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`収録している MOD パック`)
};

/**
* | output |
* | --- |
* | "In these modpacks" |
*
* @param {Mod_In_Modpacks_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_in_modpacks_title = /** @type {((inputs?: Mod_In_Modpacks_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_In_Modpacks_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_in_modpacks_title(inputs)
	if (locale === "de") return de_mod_in_modpacks_title(inputs)
	if (locale === "fr") return fr_mod_in_modpacks_title(inputs)
	if (locale === "it") return it_mod_in_modpacks_title(inputs)
	if (locale === "nl") return nl_mod_in_modpacks_title(inputs)
	if (locale === "pl") return pl_mod_in_modpacks_title(inputs)
	if (locale === "pt") return pt_mod_in_modpacks_title(inputs)
	if (locale === "ru") return ru_mod_in_modpacks_title(inputs)
	if (locale === "sv") return sv_mod_in_modpacks_title(inputs)
	if (locale === "tr") return tr_mod_in_modpacks_title(inputs)
	if (locale === "zh") return zh_mod_in_modpacks_title(inputs)
	if (locale === "ja") return ja_mod_in_modpacks_title(inputs)
	return en_mod_in_modpacks_title(inputs)
});
