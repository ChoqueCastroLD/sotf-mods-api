/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Col_ServerInputs */

const en_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const es_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidor`)
};

const de_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const fr_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveur`)
};

const it_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const nl_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const pl_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwer`)
};

const pt_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidor`)
};

const ru_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сервер`)
};

const sv_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server`)
};

const tr_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucu`)
};

const zh_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器`)
};

const ja_admin_servers_col_server = /** @type {(inputs: Admin_Servers_Col_ServerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバー`)
};

/**
* | output |
* | --- |
* | "Server" |
*
* @param {Admin_Servers_Col_ServerInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_col_server = /** @type {((inputs?: Admin_Servers_Col_ServerInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Col_ServerInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_col_server(inputs)
	if (locale === "de") return de_admin_servers_col_server(inputs)
	if (locale === "fr") return fr_admin_servers_col_server(inputs)
	if (locale === "it") return it_admin_servers_col_server(inputs)
	if (locale === "nl") return nl_admin_servers_col_server(inputs)
	if (locale === "pl") return pl_admin_servers_col_server(inputs)
	if (locale === "pt") return pt_admin_servers_col_server(inputs)
	if (locale === "ru") return ru_admin_servers_col_server(inputs)
	if (locale === "sv") return sv_admin_servers_col_server(inputs)
	if (locale === "tr") return tr_admin_servers_col_server(inputs)
	if (locale === "zh") return zh_admin_servers_col_server(inputs)
	if (locale === "ja") return ja_admin_servers_col_server(inputs)
	return en_admin_servers_col_server(inputs)
});
