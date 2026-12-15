/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Col_Banned_AtInputs */

const en_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Banned`)
};

const es_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloqueada`)
};

const de_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gesperrt am`)
};

const fr_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bannie le`)
};

const it_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bannato il`)
};

const nl_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verbannen op`)
};

const pl_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokowano`)
};

const pt_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloqueado em`)
};

const ru_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокирован`)
};

const sv_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärrad`)
};

const tr_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasaklanma`)
};

const zh_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`封禁时间`)
};

const ja_admin_servers_col_banned_at = /** @type {(inputs: Admin_Servers_Col_Banned_AtInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止日時`)
};

/**
* | output |
* | --- |
* | "Banned" |
*
* @param {Admin_Servers_Col_Banned_AtInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_col_banned_at = /** @type {((inputs?: Admin_Servers_Col_Banned_AtInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Col_Banned_AtInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_col_banned_at(inputs)
	if (locale === "de") return de_admin_servers_col_banned_at(inputs)
	if (locale === "fr") return fr_admin_servers_col_banned_at(inputs)
	if (locale === "it") return it_admin_servers_col_banned_at(inputs)
	if (locale === "nl") return nl_admin_servers_col_banned_at(inputs)
	if (locale === "pl") return pl_admin_servers_col_banned_at(inputs)
	if (locale === "pt") return pt_admin_servers_col_banned_at(inputs)
	if (locale === "ru") return ru_admin_servers_col_banned_at(inputs)
	if (locale === "sv") return sv_admin_servers_col_banned_at(inputs)
	if (locale === "tr") return tr_admin_servers_col_banned_at(inputs)
	if (locale === "zh") return zh_admin_servers_col_banned_at(inputs)
	if (locale === "ja") return ja_admin_servers_col_banned_at(inputs)
	return en_admin_servers_col_banned_at(inputs)
});
