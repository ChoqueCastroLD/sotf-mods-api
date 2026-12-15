/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Sort_LabelInputs */

const en_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sort`)
};

const es_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ordenar`)
};

const de_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sortieren`)
};

const fr_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trier`)
};

const it_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ordina`)
};

const nl_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sorteren`)
};

const pl_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sortuj`)
};

const pt_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ordenar`)
};

const ru_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сортировка`)
};

const sv_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sortera`)
};

const tr_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sırala`)
};

const zh_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`排序`)
};

const ja_servers_sort_label = /** @type {(inputs: Servers_Sort_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`並べ替え`)
};

/**
* | output |
* | --- |
* | "Sort" |
*
* @param {Servers_Sort_LabelInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_sort_label = /** @type {((inputs?: Servers_Sort_LabelInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Sort_LabelInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_sort_label(inputs)
	if (locale === "de") return de_servers_sort_label(inputs)
	if (locale === "fr") return fr_servers_sort_label(inputs)
	if (locale === "it") return it_servers_sort_label(inputs)
	if (locale === "nl") return nl_servers_sort_label(inputs)
	if (locale === "pl") return pl_servers_sort_label(inputs)
	if (locale === "pt") return pt_servers_sort_label(inputs)
	if (locale === "ru") return ru_servers_sort_label(inputs)
	if (locale === "sv") return sv_servers_sort_label(inputs)
	if (locale === "tr") return tr_servers_sort_label(inputs)
	if (locale === "zh") return zh_servers_sort_label(inputs)
	if (locale === "ja") return ja_servers_sort_label(inputs)
	return en_servers_sort_label(inputs)
});
