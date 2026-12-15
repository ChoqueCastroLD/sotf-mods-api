/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Sort_VotesInputs */

const en_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Most voted`)
};

const es_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Más votados`)
};

const de_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meiste Stimmen`)
};

const fr_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les plus votés`)
};

const it_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Più votati`)
};

const nl_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meeste stemmen`)
};

const pl_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Najwięcej głosów`)
};

const pt_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mais votados`)
};

const ru_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Больше голосов`)
};

const sv_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Flest röster`)
};

const tr_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En çok oy alan`)
};

const zh_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`票数最多`)
};

const ja_servers_sort_votes = /** @type {(inputs: Servers_Sort_VotesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`投票数順`)
};

/**
* | output |
* | --- |
* | "Most voted" |
*
* @param {Servers_Sort_VotesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_sort_votes = /** @type {((inputs?: Servers_Sort_VotesInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Sort_VotesInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_sort_votes(inputs)
	if (locale === "de") return de_servers_sort_votes(inputs)
	if (locale === "fr") return fr_servers_sort_votes(inputs)
	if (locale === "it") return it_servers_sort_votes(inputs)
	if (locale === "nl") return nl_servers_sort_votes(inputs)
	if (locale === "pl") return pl_servers_sort_votes(inputs)
	if (locale === "pt") return pt_servers_sort_votes(inputs)
	if (locale === "ru") return ru_servers_sort_votes(inputs)
	if (locale === "sv") return sv_servers_sort_votes(inputs)
	if (locale === "tr") return tr_servers_sort_votes(inputs)
	if (locale === "zh") return zh_servers_sort_votes(inputs)
	if (locale === "ja") return ja_servers_sort_votes(inputs)
	return en_servers_sort_votes(inputs)
});
