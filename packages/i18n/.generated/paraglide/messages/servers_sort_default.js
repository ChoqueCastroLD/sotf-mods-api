/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Sort_DefaultInputs */

const en_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Recommended`)
};

const es_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Recomendados`)
};

const de_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Empfohlen`)
};

const fr_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Recommandés`)
};

const it_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consigliati`)
};

const nl_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aanbevolen`)
};

const pl_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Polecane`)
};

const pt_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Recomendados`)
};

const ru_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Рекомендуемые`)
};

const sv_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rekommenderade`)
};

const tr_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Önerilen`)
};

const zh_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`推荐顺序`)
};

const ja_servers_sort_default = /** @type {(inputs: Servers_Sort_DefaultInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`おすすめ`)
};

/**
* | output |
* | --- |
* | "Recommended" |
*
* @param {Servers_Sort_DefaultInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_sort_default = /** @type {((inputs?: Servers_Sort_DefaultInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Sort_DefaultInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_sort_default(inputs)
	if (locale === "de") return de_servers_sort_default(inputs)
	if (locale === "fr") return fr_servers_sort_default(inputs)
	if (locale === "it") return it_servers_sort_default(inputs)
	if (locale === "nl") return nl_servers_sort_default(inputs)
	if (locale === "pl") return pl_servers_sort_default(inputs)
	if (locale === "pt") return pt_servers_sort_default(inputs)
	if (locale === "ru") return ru_servers_sort_default(inputs)
	if (locale === "sv") return sv_servers_sort_default(inputs)
	if (locale === "tr") return tr_servers_sort_default(inputs)
	if (locale === "zh") return zh_servers_sort_default(inputs)
	if (locale === "ja") return ja_servers_sort_default(inputs)
	return en_servers_sort_default(inputs)
});
