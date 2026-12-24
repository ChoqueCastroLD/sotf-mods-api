/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Landing_More_ServersInputs */

const en_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers online`)
};

const es_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores en línea`)
};

const de_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server online`)
};

const fr_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs en ligne`)
};

const it_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server online`)
};

const nl_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers online`)
};

const pl_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery online`)
};

const pt_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores online`)
};

const ru_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы онлайн`)
};

const sv_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar online`)
};

const tr_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çevrimiçi sunucular`)
};

const zh_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在线服务器`)
};

const ja_landing_more_servers = /** @type {(inputs: Landing_More_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`オンラインのサーバー`)
};

/**
* | output |
* | --- |
* | "Servers online" |
*
* @param {Landing_More_ServersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const landing_more_servers = /** @type {((inputs?: Landing_More_ServersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Landing_More_ServersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_landing_more_servers(inputs)
	if (locale === "de") return de_landing_more_servers(inputs)
	if (locale === "fr") return fr_landing_more_servers(inputs)
	if (locale === "it") return it_landing_more_servers(inputs)
	if (locale === "nl") return nl_landing_more_servers(inputs)
	if (locale === "pl") return pl_landing_more_servers(inputs)
	if (locale === "pt") return pt_landing_more_servers(inputs)
	if (locale === "ru") return ru_landing_more_servers(inputs)
	if (locale === "sv") return sv_landing_more_servers(inputs)
	if (locale === "tr") return tr_landing_more_servers(inputs)
	if (locale === "zh") return zh_landing_more_servers(inputs)
	if (locale === "ja") return ja_landing_more_servers(inputs)
	return en_landing_more_servers(inputs)
});
