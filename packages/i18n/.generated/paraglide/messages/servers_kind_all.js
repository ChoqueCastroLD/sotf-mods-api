/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Kind_AllInputs */

const en_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`All`)
};

const es_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todos`)
};

const de_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle`)
};

const fr_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tous`)
};

const it_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tutti`)
};

const nl_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle`)
};

const pl_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wszystkie`)
};

const pt_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todos`)
};

const ru_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все`)
};

const sv_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla`)
};

const tr_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tümü`)
};

const zh_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`全部`)
};

const ja_servers_kind_all = /** @type {(inputs: Servers_Kind_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すべて`)
};

/**
* | output |
* | --- |
* | "All" |
*
* @param {Servers_Kind_AllInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_kind_all = /** @type {((inputs?: Servers_Kind_AllInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Kind_AllInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_kind_all(inputs)
	if (locale === "de") return de_servers_kind_all(inputs)
	if (locale === "fr") return fr_servers_kind_all(inputs)
	if (locale === "it") return it_servers_kind_all(inputs)
	if (locale === "nl") return nl_servers_kind_all(inputs)
	if (locale === "pl") return pl_servers_kind_all(inputs)
	if (locale === "pt") return pt_servers_kind_all(inputs)
	if (locale === "ru") return ru_servers_kind_all(inputs)
	if (locale === "sv") return sv_servers_kind_all(inputs)
	if (locale === "tr") return tr_servers_kind_all(inputs)
	if (locale === "zh") return zh_servers_kind_all(inputs)
	if (locale === "ja") return ja_servers_kind_all(inputs)
	return en_servers_kind_all(inputs)
});
