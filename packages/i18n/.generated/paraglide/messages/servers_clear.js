/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_ClearInputs */

const en_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Clear search`)
};

const es_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Borrar búsqueda`)
};

const de_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Suche löschen`)
};

const fr_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Effacer la recherche`)
};

const it_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cancella ricerca`)
};

const nl_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zoekopdracht wissen`)
};

const pl_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wyczyść wyszukiwanie`)
};

const pt_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Limpar busca`)
};

const ru_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Очистить поиск`)
};

const sv_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rensa sökningen`)
};

const tr_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aramayı temizle`)
};

const zh_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`清除搜索`)
};

const ja_servers_clear = /** @type {(inputs: Servers_ClearInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`検索をクリア`)
};

/**
* | output |
* | --- |
* | "Clear search" |
*
* @param {Servers_ClearInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_clear = /** @type {((inputs?: Servers_ClearInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_ClearInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_clear(inputs)
	if (locale === "de") return de_servers_clear(inputs)
	if (locale === "fr") return fr_servers_clear(inputs)
	if (locale === "it") return it_servers_clear(inputs)
	if (locale === "nl") return nl_servers_clear(inputs)
	if (locale === "pl") return pl_servers_clear(inputs)
	if (locale === "pt") return pt_servers_clear(inputs)
	if (locale === "ru") return ru_servers_clear(inputs)
	if (locale === "sv") return sv_servers_clear(inputs)
	if (locale === "tr") return tr_servers_clear(inputs)
	if (locale === "zh") return zh_servers_clear(inputs)
	if (locale === "ja") return ja_servers_clear(inputs)
	return en_servers_clear(inputs)
});
