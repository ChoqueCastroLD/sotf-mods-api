/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_State_OnlineInputs */

const en_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const es_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En línea`)
};

const de_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const fr_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En ligne`)
};

const it_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const nl_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const pl_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const pt_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const ru_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В сети`)
};

const sv_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Online`)
};

const tr_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çevrimiçi`)
};

const zh_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在线`)
};

const ja_admin_servers_state_online = /** @type {(inputs: Admin_Servers_State_OnlineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`オンライン`)
};

/**
* | output |
* | --- |
* | "Online" |
*
* @param {Admin_Servers_State_OnlineInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_state_online = /** @type {((inputs?: Admin_Servers_State_OnlineInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_State_OnlineInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_state_online(inputs)
	if (locale === "de") return de_admin_servers_state_online(inputs)
	if (locale === "fr") return fr_admin_servers_state_online(inputs)
	if (locale === "it") return it_admin_servers_state_online(inputs)
	if (locale === "nl") return nl_admin_servers_state_online(inputs)
	if (locale === "pl") return pl_admin_servers_state_online(inputs)
	if (locale === "pt") return pt_admin_servers_state_online(inputs)
	if (locale === "ru") return ru_admin_servers_state_online(inputs)
	if (locale === "sv") return sv_admin_servers_state_online(inputs)
	if (locale === "tr") return tr_admin_servers_state_online(inputs)
	if (locale === "zh") return zh_admin_servers_state_online(inputs)
	if (locale === "ja") return ja_admin_servers_state_online(inputs)
	return en_admin_servers_state_online(inputs)
});
