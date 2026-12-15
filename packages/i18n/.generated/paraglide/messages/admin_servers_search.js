/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_SearchInputs */

const en_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Search by name, address or IP hash`)
};

const es_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Buscar por nombre, dirección o hash de IP`)
};

const de_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nach Name, Adresse oder IP-Hash suchen`)
};

const fr_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rechercher par nom, adresse ou hash d’IP`)
};

const it_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cerca per nome, indirizzo o hash IP`)
};

const nl_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zoeken op naam, adres of IP-hash`)
};

const pl_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Szukaj po nazwie, adresie lub haszu IP`)
};

const pt_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Buscar por nome, endereço ou hash de IP`)
};

const ru_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поиск по названию, адресу или хешу IP`)
};

const sv_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sök på namn, adress eller IP-hash`)
};

const tr_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ad, adres veya IP hash ile ara`)
};

const zh_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`按名称、地址或 IP 哈希搜索`)
};

const ja_admin_servers_search = /** @type {(inputs: Admin_Servers_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`名前、アドレス、IP ハッシュで検索`)
};

/**
* | output |
* | --- |
* | "Search by name, address or IP hash" |
*
* @param {Admin_Servers_SearchInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_search = /** @type {((inputs?: Admin_Servers_SearchInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_SearchInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_search(inputs)
	if (locale === "de") return de_admin_servers_search(inputs)
	if (locale === "fr") return fr_admin_servers_search(inputs)
	if (locale === "it") return it_admin_servers_search(inputs)
	if (locale === "nl") return nl_admin_servers_search(inputs)
	if (locale === "pl") return pl_admin_servers_search(inputs)
	if (locale === "pt") return pt_admin_servers_search(inputs)
	if (locale === "ru") return ru_admin_servers_search(inputs)
	if (locale === "sv") return sv_admin_servers_search(inputs)
	if (locale === "tr") return tr_admin_servers_search(inputs)
	if (locale === "zh") return zh_admin_servers_search(inputs)
	if (locale === "ja") return ja_admin_servers_search(inputs)
	return en_admin_servers_search(inputs)
});
