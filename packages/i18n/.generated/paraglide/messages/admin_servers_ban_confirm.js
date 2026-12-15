/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Ban_ConfirmInputs */

const en_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ban`)
};

const es_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloquear`)
};

const de_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sperren`)
};

const fr_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bannir`)
};

const it_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Banna`)
};

const nl_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verbannen`)
};

const pl_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokuj`)
};

const pt_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloquear`)
};

const ru_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокировать`)
};

const sv_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärra`)
};

const tr_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasakla`)
};

const zh_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`封禁`)
};

const ja_admin_servers_ban_confirm = /** @type {(inputs: Admin_Servers_Ban_ConfirmInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止する`)
};

/**
* | output |
* | --- |
* | "Ban" |
*
* @param {Admin_Servers_Ban_ConfirmInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_ban_confirm = /** @type {((inputs?: Admin_Servers_Ban_ConfirmInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Ban_ConfirmInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_ban_confirm(inputs)
	if (locale === "de") return de_admin_servers_ban_confirm(inputs)
	if (locale === "fr") return fr_admin_servers_ban_confirm(inputs)
	if (locale === "it") return it_admin_servers_ban_confirm(inputs)
	if (locale === "nl") return nl_admin_servers_ban_confirm(inputs)
	if (locale === "pl") return pl_admin_servers_ban_confirm(inputs)
	if (locale === "pt") return pt_admin_servers_ban_confirm(inputs)
	if (locale === "ru") return ru_admin_servers_ban_confirm(inputs)
	if (locale === "sv") return sv_admin_servers_ban_confirm(inputs)
	if (locale === "tr") return tr_admin_servers_ban_confirm(inputs)
	if (locale === "zh") return zh_admin_servers_ban_confirm(inputs)
	if (locale === "ja") return ja_admin_servers_ban_confirm(inputs)
	return en_admin_servers_ban_confirm(inputs)
});
