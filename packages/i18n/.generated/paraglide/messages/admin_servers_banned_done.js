/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Banned_DoneInputs */

const en_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Address banned`)
};

const es_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dirección bloqueada`)
};

const de_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresse gesperrt`)
};

const fr_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresse bannie`)
};

const it_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indirizzo bannato`)
};

const nl_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres verbannen`)
};

const pl_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokowano adres`)
};

const pt_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Endereço bloqueado`)
};

const ru_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Адрес заблокирован`)
};

const sv_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adressen spärrad`)
};

const tr_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres yasaklandı`)
};

const zh_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`地址已封禁`)
};

const ja_admin_servers_banned_done = /** @type {(inputs: Admin_Servers_Banned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アドレスを禁止しました`)
};

/**
* | output |
* | --- |
* | "Address banned" |
*
* @param {Admin_Servers_Banned_DoneInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_banned_done = /** @type {((inputs?: Admin_Servers_Banned_DoneInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Banned_DoneInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_banned_done(inputs)
	if (locale === "de") return de_admin_servers_banned_done(inputs)
	if (locale === "fr") return fr_admin_servers_banned_done(inputs)
	if (locale === "it") return it_admin_servers_banned_done(inputs)
	if (locale === "nl") return nl_admin_servers_banned_done(inputs)
	if (locale === "pl") return pl_admin_servers_banned_done(inputs)
	if (locale === "pt") return pt_admin_servers_banned_done(inputs)
	if (locale === "ru") return ru_admin_servers_banned_done(inputs)
	if (locale === "sv") return sv_admin_servers_banned_done(inputs)
	if (locale === "tr") return tr_admin_servers_banned_done(inputs)
	if (locale === "zh") return zh_admin_servers_banned_done(inputs)
	if (locale === "ja") return ja_admin_servers_banned_done(inputs)
	return en_admin_servers_banned_done(inputs)
});
