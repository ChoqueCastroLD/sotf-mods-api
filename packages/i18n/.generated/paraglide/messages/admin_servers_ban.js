/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_BanInputs */

const en_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ban this address`)
};

const es_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloquear esta dirección`)
};

const de_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Diese Adresse sperren`)
};

const fr_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bannir cette adresse`)
};

const it_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Banna questo indirizzo`)
};

const nl_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dit adres verbannen`)
};

const pl_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokuj ten adres`)
};

const pt_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloquear este endereço`)
};

const ru_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокировать этот адрес`)
};

const sv_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärra den här adressen`)
};

const tr_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu adresi yasakla`)
};

const zh_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`封禁此地址`)
};

const ja_admin_servers_ban = /** @type {(inputs: Admin_Servers_BanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このアドレスを禁止`)
};

/**
* | output |
* | --- |
* | "Ban this address" |
*
* @param {Admin_Servers_BanInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_ban = /** @type {((inputs?: Admin_Servers_BanInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_BanInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_ban(inputs)
	if (locale === "de") return de_admin_servers_ban(inputs)
	if (locale === "fr") return fr_admin_servers_ban(inputs)
	if (locale === "it") return it_admin_servers_ban(inputs)
	if (locale === "nl") return nl_admin_servers_ban(inputs)
	if (locale === "pl") return pl_admin_servers_ban(inputs)
	if (locale === "pt") return pt_admin_servers_ban(inputs)
	if (locale === "ru") return ru_admin_servers_ban(inputs)
	if (locale === "sv") return sv_admin_servers_ban(inputs)
	if (locale === "tr") return tr_admin_servers_ban(inputs)
	if (locale === "zh") return zh_admin_servers_ban(inputs)
	if (locale === "ja") return ja_admin_servers_ban(inputs)
	return en_admin_servers_ban(inputs)
});
