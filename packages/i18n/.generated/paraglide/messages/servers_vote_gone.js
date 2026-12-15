/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Vote_GoneInputs */

const en_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`This server went offline`)
};

const es_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Este servidor se desconectó`)
};

const de_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dieser Server ist offline gegangen`)
};

const fr_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ce serveur s’est déconnecté`)
};

const it_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Questo server è andato offline`)
};

const nl_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Deze server is offline gegaan`)
};

const pl_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ten serwer przeszedł w tryb offline`)
};

const pt_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Este servidor ficou offline`)
};

const ru_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Этот сервер отключился`)
};

const sv_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servern gick offline`)
};

const tr_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu sunucu çevrim dışı oldu`)
};

const zh_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`此服务器已离线`)
};

const ja_servers_vote_gone = /** @type {(inputs: Servers_Vote_GoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このサーバーはオフラインになりました`)
};

/**
* | output |
* | --- |
* | "This server went offline" |
*
* @param {Servers_Vote_GoneInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_vote_gone = /** @type {((inputs?: Servers_Vote_GoneInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Vote_GoneInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_vote_gone(inputs)
	if (locale === "de") return de_servers_vote_gone(inputs)
	if (locale === "fr") return fr_servers_vote_gone(inputs)
	if (locale === "it") return it_servers_vote_gone(inputs)
	if (locale === "nl") return nl_servers_vote_gone(inputs)
	if (locale === "pl") return pl_servers_vote_gone(inputs)
	if (locale === "pt") return pt_servers_vote_gone(inputs)
	if (locale === "ru") return ru_servers_vote_gone(inputs)
	if (locale === "sv") return sv_servers_vote_gone(inputs)
	if (locale === "tr") return tr_servers_vote_gone(inputs)
	if (locale === "zh") return zh_servers_vote_gone(inputs)
	if (locale === "ja") return ja_servers_vote_gone(inputs)
	return en_servers_vote_gone(inputs)
});
