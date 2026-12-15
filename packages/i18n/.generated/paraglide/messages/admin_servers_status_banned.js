/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Status_BannedInputs */

const en_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Banned`)
};

const es_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloqueado`)
};

const de_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gesperrt`)
};

const fr_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Banni`)
};

const it_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bannato`)
};

const nl_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verbannen`)
};

const pl_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokowany`)
};

const pt_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloqueado`)
};

const ru_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокирован`)
};

const sv_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärrad`)
};

const tr_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasaklı`)
};

const zh_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已封禁`)
};

const ja_admin_servers_status_banned = /** @type {(inputs: Admin_Servers_Status_BannedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止`)
};

/**
* | output |
* | --- |
* | "Banned" |
*
* @param {Admin_Servers_Status_BannedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_status_banned = /** @type {((inputs?: Admin_Servers_Status_BannedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Status_BannedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_status_banned(inputs)
	if (locale === "de") return de_admin_servers_status_banned(inputs)
	if (locale === "fr") return fr_admin_servers_status_banned(inputs)
	if (locale === "it") return it_admin_servers_status_banned(inputs)
	if (locale === "nl") return nl_admin_servers_status_banned(inputs)
	if (locale === "pl") return pl_admin_servers_status_banned(inputs)
	if (locale === "pt") return pt_admin_servers_status_banned(inputs)
	if (locale === "ru") return ru_admin_servers_status_banned(inputs)
	if (locale === "sv") return sv_admin_servers_status_banned(inputs)
	if (locale === "tr") return tr_admin_servers_status_banned(inputs)
	if (locale === "zh") return zh_admin_servers_status_banned(inputs)
	if (locale === "ja") return ja_admin_servers_status_banned(inputs)
	return en_admin_servers_status_banned(inputs)
});
