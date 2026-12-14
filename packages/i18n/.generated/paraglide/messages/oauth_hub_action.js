/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Oauth_Hub_ActionInputs */

const en_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Link on Hub of the Forest`)
};

const es_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vincular en Hub of the Forest`)
};

const de_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auf Hub of the Forest verknüpfen`)
};

const fr_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lier sur Hub of the Forest`)
};

const it_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Collega su Hub of the Forest`)
};

const nl_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koppelen op Hub of the Forest`)
};

const pl_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Połącz w Hub of the Forest`)
};

const pt_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vincular no Hub of the Forest`)
};

const ru_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Связать в Hub of the Forest`)
};

const sv_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koppla på Hub of the Forest`)
};

const tr_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest’ta bağla`)
};

const zh_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在 Hub of the Forest 关联`)
};

const ja_oauth_hub_action = /** @type {(inputs: Oauth_Hub_ActionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hub of the Forest で連携`)
};

/**
* | output |
* | --- |
* | "Link on Hub of the Forest" |
*
* @param {Oauth_Hub_ActionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const oauth_hub_action = /** @type {((inputs?: Oauth_Hub_ActionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Oauth_Hub_ActionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_oauth_hub_action(inputs)
	if (locale === "de") return de_oauth_hub_action(inputs)
	if (locale === "fr") return fr_oauth_hub_action(inputs)
	if (locale === "it") return it_oauth_hub_action(inputs)
	if (locale === "nl") return nl_oauth_hub_action(inputs)
	if (locale === "pl") return pl_oauth_hub_action(inputs)
	if (locale === "pt") return pt_oauth_hub_action(inputs)
	if (locale === "ru") return ru_oauth_hub_action(inputs)
	if (locale === "sv") return sv_oauth_hub_action(inputs)
	if (locale === "tr") return tr_oauth_hub_action(inputs)
	if (locale === "zh") return zh_oauth_hub_action(inputs)
	if (locale === "ja") return ja_oauth_hub_action(inputs)
	return en_oauth_hub_action(inputs)
});
