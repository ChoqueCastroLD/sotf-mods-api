/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Explore_Tags_AllInputs */

const en_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`All tags`)
};

const es_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todas las etiquetas`)
};

const de_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle Tags`)
};

const fr_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tous les tags`)
};

const it_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tutti i tag`)
};

const nl_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle tags`)
};

const pl_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wszystkie tagi`)
};

const pt_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todas as tags`)
};

const ru_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все теги`)
};

const sv_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla taggar`)
};

const tr_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tüm etiketler`)
};

const zh_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`全部标签`)
};

const ja_explore_tags_all = /** @type {(inputs: Explore_Tags_AllInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すべてのタグ`)
};

/**
* | output |
* | --- |
* | "All tags" |
*
* @param {Explore_Tags_AllInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const explore_tags_all = /** @type {((inputs?: Explore_Tags_AllInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Explore_Tags_AllInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_explore_tags_all(inputs)
	if (locale === "de") return de_explore_tags_all(inputs)
	if (locale === "fr") return fr_explore_tags_all(inputs)
	if (locale === "it") return it_explore_tags_all(inputs)
	if (locale === "nl") return nl_explore_tags_all(inputs)
	if (locale === "pl") return pl_explore_tags_all(inputs)
	if (locale === "pt") return pt_explore_tags_all(inputs)
	if (locale === "ru") return ru_explore_tags_all(inputs)
	if (locale === "sv") return sv_explore_tags_all(inputs)
	if (locale === "tr") return tr_explore_tags_all(inputs)
	if (locale === "zh") return zh_explore_tags_all(inputs)
	if (locale === "ja") return ja_explore_tags_all(inputs)
	return en_explore_tags_all(inputs)
});
