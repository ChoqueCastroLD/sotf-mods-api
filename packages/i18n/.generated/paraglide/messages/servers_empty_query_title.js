/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ query: NonNullable<unknown> }} Servers_Empty_Query_TitleInputs */

const en_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`No servers match "${i?.query}"`)
};

const es_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ningún servidor coincide con «${i?.query}»`)
};

const de_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Keine Server zu „${i?.query}“`)
};

const fr_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aucun serveur ne correspond à « ${i?.query} »`)
};

const it_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nessun server corrisponde a «${i?.query}»`)
};

const nl_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Geen servers gevonden voor ‘${i?.query}’`)
};

const pl_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Brak serwerów pasujących do „${i?.query}”`)
};

const pt_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nenhum servidor corresponde a “${i?.query}”`)
};

const ru_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Нет серверов по запросу «${i?.query}»`)
};

const sv_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Inga servrar matchar ”${i?.query}”`)
};

const tr_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`“${i?.query}” ile eşleşen sunucu yok`)
};

const zh_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`没有与“${i?.query}”匹配的服务器`)
};

const ja_servers_empty_query_title = /** @type {(inputs: Servers_Empty_Query_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`「${i?.query}」に一致するサーバーはありません`)
};

/**
* | output |
* | --- |
* | "No servers match \"{query}\"" |
*
* @param {Servers_Empty_Query_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_empty_query_title = /** @type {((inputs: Servers_Empty_Query_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Empty_Query_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_empty_query_title(inputs)
	if (locale === "de") return de_servers_empty_query_title(inputs)
	if (locale === "fr") return fr_servers_empty_query_title(inputs)
	if (locale === "it") return it_servers_empty_query_title(inputs)
	if (locale === "nl") return nl_servers_empty_query_title(inputs)
	if (locale === "pl") return pl_servers_empty_query_title(inputs)
	if (locale === "pt") return pt_servers_empty_query_title(inputs)
	if (locale === "ru") return ru_servers_empty_query_title(inputs)
	if (locale === "sv") return sv_servers_empty_query_title(inputs)
	if (locale === "tr") return tr_servers_empty_query_title(inputs)
	if (locale === "zh") return zh_servers_empty_query_title(inputs)
	if (locale === "ja") return ja_servers_empty_query_title(inputs)
	return en_servers_empty_query_title(inputs)
});
