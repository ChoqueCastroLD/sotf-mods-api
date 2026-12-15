/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Col_ServersInputs */

const en_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers`)
};

const es_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores`)
};

const de_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const fr_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs`)
};

const it_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const nl_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers`)
};

const pl_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery`)
};

const pt_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores`)
};

const ru_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы`)
};

const sv_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar`)
};

const tr_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucular`)
};

const zh_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器`)
};

const ja_admin_servers_col_servers = /** @type {(inputs: Admin_Servers_Col_ServersInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバー`)
};

/**
* | output |
* | --- |
* | "Servers" |
*
* @param {Admin_Servers_Col_ServersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_col_servers = /** @type {((inputs?: Admin_Servers_Col_ServersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Col_ServersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_col_servers(inputs)
	if (locale === "de") return de_admin_servers_col_servers(inputs)
	if (locale === "fr") return fr_admin_servers_col_servers(inputs)
	if (locale === "it") return it_admin_servers_col_servers(inputs)
	if (locale === "nl") return nl_admin_servers_col_servers(inputs)
	if (locale === "pl") return pl_admin_servers_col_servers(inputs)
	if (locale === "pt") return pt_admin_servers_col_servers(inputs)
	if (locale === "ru") return ru_admin_servers_col_servers(inputs)
	if (locale === "sv") return sv_admin_servers_col_servers(inputs)
	if (locale === "tr") return tr_admin_servers_col_servers(inputs)
	if (locale === "zh") return zh_admin_servers_col_servers(inputs)
	if (locale === "ja") return ja_admin_servers_col_servers(inputs)
	return en_admin_servers_col_servers(inputs)
});
