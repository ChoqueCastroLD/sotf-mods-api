/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Bans_TitleInputs */

const en_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Banned addresses`)
};

const es_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Direcciones bloqueadas`)
};

const de_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gesperrte Adressen`)
};

const fr_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresses bannies`)
};

const it_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indirizzi bannati`)
};

const nl_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verbannen adressen`)
};

const pl_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokowane adresy`)
};

const pt_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Endereços bloqueados`)
};

const ru_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокированные адреса`)
};

const sv_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärrade adresser`)
};

const tr_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasaklı adresler`)
};

const zh_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已封禁的地址`)
};

const ja_admin_servers_bans_title = /** @type {(inputs: Admin_Servers_Bans_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止されたアドレス`)
};

/**
* | output |
* | --- |
* | "Banned addresses" |
*
* @param {Admin_Servers_Bans_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_bans_title = /** @type {((inputs?: Admin_Servers_Bans_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Bans_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_bans_title(inputs)
	if (locale === "de") return de_admin_servers_bans_title(inputs)
	if (locale === "fr") return fr_admin_servers_bans_title(inputs)
	if (locale === "it") return it_admin_servers_bans_title(inputs)
	if (locale === "nl") return nl_admin_servers_bans_title(inputs)
	if (locale === "pl") return pl_admin_servers_bans_title(inputs)
	if (locale === "pt") return pt_admin_servers_bans_title(inputs)
	if (locale === "ru") return ru_admin_servers_bans_title(inputs)
	if (locale === "sv") return sv_admin_servers_bans_title(inputs)
	if (locale === "tr") return tr_admin_servers_bans_title(inputs)
	if (locale === "zh") return zh_admin_servers_bans_title(inputs)
	if (locale === "ja") return ja_admin_servers_bans_title(inputs)
	return en_admin_servers_bans_title(inputs)
});
