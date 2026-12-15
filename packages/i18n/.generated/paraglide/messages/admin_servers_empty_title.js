/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Empty_TitleInputs */

const en_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No servers yet`)
};

const es_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todavía no hay servidores`)
};

const de_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noch keine Server`)
};

const fr_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucun serveur pour l’instant`)
};

const it_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ancora nessun server`)
};

const nl_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nog geen servers`)
};

const pl_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie ma jeszcze serwerów`)
};

const pt_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ainda não há servidores`)
};

const ru_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверов пока нет`)
};

const sv_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga servrar än`)
};

const tr_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Henüz sunucu yok`)
};

const zh_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`还没有服务器`)
};

const ja_admin_servers_empty_title = /** @type {(inputs: Admin_Servers_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`まだサーバーはありません`)
};

/**
* | output |
* | --- |
* | "No servers yet" |
*
* @param {Admin_Servers_Empty_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_empty_title = /** @type {((inputs?: Admin_Servers_Empty_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Empty_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_empty_title(inputs)
	if (locale === "de") return de_admin_servers_empty_title(inputs)
	if (locale === "fr") return fr_admin_servers_empty_title(inputs)
	if (locale === "it") return it_admin_servers_empty_title(inputs)
	if (locale === "nl") return nl_admin_servers_empty_title(inputs)
	if (locale === "pl") return pl_admin_servers_empty_title(inputs)
	if (locale === "pt") return pt_admin_servers_empty_title(inputs)
	if (locale === "ru") return ru_admin_servers_empty_title(inputs)
	if (locale === "sv") return sv_admin_servers_empty_title(inputs)
	if (locale === "tr") return tr_admin_servers_empty_title(inputs)
	if (locale === "zh") return zh_admin_servers_empty_title(inputs)
	if (locale === "ja") return ja_admin_servers_empty_title(inputs)
	return en_admin_servers_empty_title(inputs)
});
