/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Status_OfflineInputs */

const en_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const es_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sin conexión`)
};

const de_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const fr_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hors ligne`)
};

const it_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const nl_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const pl_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const pt_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const ru_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не в сети`)
};

const sv_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline`)
};

const tr_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çevrimdışı`)
};

const zh_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`离线`)
};

const ja_admin_servers_status_offline = /** @type {(inputs: Admin_Servers_Status_OfflineInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`オフライン`)
};

/**
* | output |
* | --- |
* | "Offline" |
*
* @param {Admin_Servers_Status_OfflineInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_status_offline = /** @type {((inputs?: Admin_Servers_Status_OfflineInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Status_OfflineInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_status_offline(inputs)
	if (locale === "de") return de_admin_servers_status_offline(inputs)
	if (locale === "fr") return fr_admin_servers_status_offline(inputs)
	if (locale === "it") return it_admin_servers_status_offline(inputs)
	if (locale === "nl") return nl_admin_servers_status_offline(inputs)
	if (locale === "pl") return pl_admin_servers_status_offline(inputs)
	if (locale === "pt") return pt_admin_servers_status_offline(inputs)
	if (locale === "ru") return ru_admin_servers_status_offline(inputs)
	if (locale === "sv") return sv_admin_servers_status_offline(inputs)
	if (locale === "tr") return tr_admin_servers_status_offline(inputs)
	if (locale === "zh") return zh_admin_servers_status_offline(inputs)
	if (locale === "ja") return ja_admin_servers_status_offline(inputs)
	return en_admin_servers_status_offline(inputs)
});
