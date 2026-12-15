/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_No_Results_TitleInputs */

const en_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No servers match`)
};

const es_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ningún servidor coincide`)
};

const de_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Keine passenden Server`)
};

const fr_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucun serveur ne correspond`)
};

const it_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nessun server corrisponde`)
};

const nl_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geen servers gevonden`)
};

const pl_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Brak pasujących serwerów`)
};

const pt_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nenhum servidor encontrado`)
};

const ru_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подходящих серверов нет`)
};

const sv_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga servrar matchar`)
};

const tr_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eşleşen sunucu yok`)
};

const zh_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`没有匹配的服务器`)
};

const ja_admin_servers_no_results_title = /** @type {(inputs: Admin_Servers_No_Results_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`一致するサーバーはありません`)
};

/**
* | output |
* | --- |
* | "No servers match" |
*
* @param {Admin_Servers_No_Results_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_no_results_title = /** @type {((inputs?: Admin_Servers_No_Results_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_No_Results_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_no_results_title(inputs)
	if (locale === "de") return de_admin_servers_no_results_title(inputs)
	if (locale === "fr") return fr_admin_servers_no_results_title(inputs)
	if (locale === "it") return it_admin_servers_no_results_title(inputs)
	if (locale === "nl") return nl_admin_servers_no_results_title(inputs)
	if (locale === "pl") return pl_admin_servers_no_results_title(inputs)
	if (locale === "pt") return pt_admin_servers_no_results_title(inputs)
	if (locale === "ru") return ru_admin_servers_no_results_title(inputs)
	if (locale === "sv") return sv_admin_servers_no_results_title(inputs)
	if (locale === "tr") return tr_admin_servers_no_results_title(inputs)
	if (locale === "zh") return zh_admin_servers_no_results_title(inputs)
	if (locale === "ja") return ja_admin_servers_no_results_title(inputs)
	return en_admin_servers_no_results_title(inputs)
});
