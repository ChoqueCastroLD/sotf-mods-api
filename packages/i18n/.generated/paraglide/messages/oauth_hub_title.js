/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Oauth_Hub_TitleInputs */

const en_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const es_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const de_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const fr_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const it_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const nl_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const pl_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const pt_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const ru_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const sv_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const tr_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const zh_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

const ja_oauth_hub_title = /** @type {(inputs: Oauth_Hub_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest`)
};

/**
* | output |
* | --- |
* | "Hub of the Forest" |
*
* @param {Oauth_Hub_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const oauth_hub_title = /** @type {((inputs?: Oauth_Hub_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Oauth_Hub_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_oauth_hub_title(inputs)
	if (locale === "de") return de_oauth_hub_title(inputs)
	if (locale === "fr") return fr_oauth_hub_title(inputs)
	if (locale === "it") return it_oauth_hub_title(inputs)
	if (locale === "nl") return nl_oauth_hub_title(inputs)
	if (locale === "pl") return pl_oauth_hub_title(inputs)
	if (locale === "pt") return pt_oauth_hub_title(inputs)
	if (locale === "ru") return ru_oauth_hub_title(inputs)
	if (locale === "sv") return sv_oauth_hub_title(inputs)
	if (locale === "tr") return tr_oauth_hub_title(inputs)
	if (locale === "zh") return zh_oauth_hub_title(inputs)
	if (locale === "ja") return ja_oauth_hub_title(inputs)
	return en_oauth_hub_title(inputs)
});
