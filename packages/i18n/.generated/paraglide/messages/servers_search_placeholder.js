/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Search_PlaceholderInputs */

const en_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Search servers by name`)
};

const es_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Buscar servidores por nombre`)
};

const de_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server nach Name suchen`)
};

const fr_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rechercher un serveur par nom`)
};

const it_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cerca server per nome`)
};

const nl_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers zoeken op naam`)
};

const pl_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Szukaj serwerów po nazwie`)
};

const pt_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Buscar servidores pelo nome`)
};

const ru_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Искать серверы по названию`)
};

const sv_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök servrar efter namn`)
};

const tr_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucuları ada göre ara`)
};

const zh_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`按名称搜索服务器`)
};

const ja_servers_search_placeholder = /** @type {(inputs: Servers_Search_PlaceholderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバー名で検索`)
};

/**
* | output |
* | --- |
* | "Search servers by name" |
*
* @param {Servers_Search_PlaceholderInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_search_placeholder = /** @type {((inputs?: Servers_Search_PlaceholderInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Search_PlaceholderInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_search_placeholder(inputs)
	if (locale === "de") return de_servers_search_placeholder(inputs)
	if (locale === "fr") return fr_servers_search_placeholder(inputs)
	if (locale === "it") return it_servers_search_placeholder(inputs)
	if (locale === "nl") return nl_servers_search_placeholder(inputs)
	if (locale === "pl") return pl_servers_search_placeholder(inputs)
	if (locale === "pt") return pt_servers_search_placeholder(inputs)
	if (locale === "ru") return ru_servers_search_placeholder(inputs)
	if (locale === "sv") return sv_servers_search_placeholder(inputs)
	if (locale === "tr") return tr_servers_search_placeholder(inputs)
	if (locale === "zh") return zh_servers_search_placeholder(inputs)
	if (locale === "ja") return ja_servers_search_placeholder(inputs)
	return en_servers_search_placeholder(inputs)
});
