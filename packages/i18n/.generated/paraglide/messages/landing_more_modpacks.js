/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Landing_More_ModpacksInputs */

const en_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const es_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const de_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const fr_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const it_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const nl_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const pl_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const pt_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks`)
};

const ru_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сборки модов`)
};

const sv_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpaket`)
};

const tr_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod paketleri`)
};

const zh_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`模组包`)
};

const ja_landing_more_modpacks = /** @type {(inputs: Landing_More_ModpacksInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MOD パック`)
};

/**
* | output |
* | --- |
* | "Modpacks" |
*
* @param {Landing_More_ModpacksInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const landing_more_modpacks = /** @type {((inputs?: Landing_More_ModpacksInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Landing_More_ModpacksInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_landing_more_modpacks(inputs)
	if (locale === "de") return de_landing_more_modpacks(inputs)
	if (locale === "fr") return fr_landing_more_modpacks(inputs)
	if (locale === "it") return it_landing_more_modpacks(inputs)
	if (locale === "nl") return nl_landing_more_modpacks(inputs)
	if (locale === "pl") return pl_landing_more_modpacks(inputs)
	if (locale === "pt") return pt_landing_more_modpacks(inputs)
	if (locale === "ru") return ru_landing_more_modpacks(inputs)
	if (locale === "sv") return sv_landing_more_modpacks(inputs)
	if (locale === "tr") return tr_landing_more_modpacks(inputs)
	if (locale === "zh") return zh_landing_more_modpacks(inputs)
	if (locale === "ja") return ja_landing_more_modpacks(inputs)
	return en_landing_more_modpacks(inputs)
});
