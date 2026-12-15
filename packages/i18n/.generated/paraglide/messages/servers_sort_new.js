/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Sort_NewInputs */

const en_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Newest`)
};

const es_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Más recientes`)
};

const de_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neueste`)
};

const fr_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les plus récents`)
};

const it_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Più recenti`)
};

const nl_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nieuwste`)
};

const pl_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Najnowsze`)
};

const pt_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mais recentes`)
};

const ru_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новые`)
};

const sv_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nyast`)
};

const tr_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En yeni`)
};

const zh_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最新`)
};

const ja_servers_sort_new = /** @type {(inputs: Servers_Sort_NewInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`新しい順`)
};

/**
* | output |
* | --- |
* | "Newest" |
*
* @param {Servers_Sort_NewInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_sort_new = /** @type {((inputs?: Servers_Sort_NewInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Sort_NewInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_sort_new(inputs)
	if (locale === "de") return de_servers_sort_new(inputs)
	if (locale === "fr") return fr_servers_sort_new(inputs)
	if (locale === "it") return it_servers_sort_new(inputs)
	if (locale === "nl") return nl_servers_sort_new(inputs)
	if (locale === "pl") return pl_servers_sort_new(inputs)
	if (locale === "pt") return pt_servers_sort_new(inputs)
	if (locale === "ru") return ru_servers_sort_new(inputs)
	if (locale === "sv") return sv_servers_sort_new(inputs)
	if (locale === "tr") return tr_servers_sort_new(inputs)
	if (locale === "zh") return zh_servers_sort_new(inputs)
	if (locale === "ja") return ja_servers_sort_new(inputs)
	return en_servers_sort_new(inputs)
});
