/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Console_Nav_ServersInputs */

const en_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers`)
};

const es_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores`)
};

const de_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const fr_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs`)
};

const it_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const nl_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers`)
};

const pl_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery`)
};

const pt_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores`)
};

const ru_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы`)
};

const sv_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar`)
};

const tr_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucular`)
};

const zh_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器`)
};

const ja_console_nav_servers = /** @type {(inputs: Console_Nav_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバー`)
};

/**
* | output |
* | --- |
* | "Servers" |
*
* @param {Console_Nav_ServersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const console_nav_servers = /** @type {((inputs?: Console_Nav_ServersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Console_Nav_ServersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_console_nav_servers(inputs)
	if (locale === "de") return de_console_nav_servers(inputs)
	if (locale === "fr") return fr_console_nav_servers(inputs)
	if (locale === "it") return it_console_nav_servers(inputs)
	if (locale === "nl") return nl_console_nav_servers(inputs)
	if (locale === "pl") return pl_console_nav_servers(inputs)
	if (locale === "pt") return pt_console_nav_servers(inputs)
	if (locale === "ru") return ru_console_nav_servers(inputs)
	if (locale === "sv") return sv_console_nav_servers(inputs)
	if (locale === "tr") return tr_console_nav_servers(inputs)
	if (locale === "zh") return zh_console_nav_servers(inputs)
	if (locale === "ja") return ja_console_nav_servers(inputs)
	return en_console_nav_servers(inputs)
});
