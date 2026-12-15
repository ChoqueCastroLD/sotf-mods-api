/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Search_LabelInputs */

const en_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Search servers`)
};

const es_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Buscar servidores`)
};

const de_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server suchen`)
};

const fr_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rechercher des serveurs`)
};

const it_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cerca server`)
};

const nl_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers zoeken`)
};

const pl_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Szukaj serwerów`)
};

const pt_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Buscar servidores`)
};

const ru_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск серверов`)
};

const sv_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök servrar`)
};

const tr_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucu ara`)
};

const zh_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`搜索服务器`)
};

const ja_servers_search_label = /** @type {(inputs: Servers_Search_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーを検索`)
};

/**
* | output |
* | --- |
* | "Search servers" |
*
* @param {Servers_Search_LabelInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_search_label = /** @type {((inputs?: Servers_Search_LabelInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Search_LabelInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_search_label(inputs)
	if (locale === "de") return de_servers_search_label(inputs)
	if (locale === "fr") return fr_servers_search_label(inputs)
	if (locale === "it") return it_servers_search_label(inputs)
	if (locale === "nl") return nl_servers_search_label(inputs)
	if (locale === "pl") return pl_servers_search_label(inputs)
	if (locale === "pt") return pt_servers_search_label(inputs)
	if (locale === "ru") return ru_servers_search_label(inputs)
	if (locale === "sv") return sv_servers_search_label(inputs)
	if (locale === "tr") return tr_servers_search_label(inputs)
	if (locale === "zh") return zh_servers_search_label(inputs)
	if (locale === "ja") return ja_servers_search_label(inputs)
	return en_servers_search_label(inputs)
});
