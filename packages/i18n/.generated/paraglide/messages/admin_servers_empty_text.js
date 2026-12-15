/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Empty_TextInputs */

const en_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers appear here after their first heartbeat.`)
};

const es_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Los servidores aparecen aquí tras su primera señal.`)
};

const de_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server erscheinen hier nach ihrem ersten Heartbeat.`)
};

const fr_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les serveurs apparaissent ici après leur premier signal.`)
};

const it_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I server compaiono qui dopo il loro primo segnale.`)
};

const nl_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers verschijnen hier na hun eerste heartbeat.`)
};

const pl_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery pojawiają się tutaj po pierwszym sygnale.`)
};

const pt_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Os servidores aparecem aqui depois do primeiro sinal.`)
};

const ru_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы появляются здесь после первого сигнала.`)
};

const sv_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar visas här efter sin första heartbeat.`)
};

const tr_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucular ilk sinyallerinden sonra burada görünür.`)
};

const zh_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`服务器在首次心跳后会出现在这里。`)
};

const ja_admin_servers_empty_text = /** @type {(inputs: Admin_Servers_Empty_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最初のハートビートの後、サーバーがここに表示されます。`)
};

/**
* | output |
* | --- |
* | "Servers appear here after their first heartbeat." |
*
* @param {Admin_Servers_Empty_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_empty_text = /** @type {((inputs?: Admin_Servers_Empty_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Empty_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_empty_text(inputs)
	if (locale === "de") return de_admin_servers_empty_text(inputs)
	if (locale === "fr") return fr_admin_servers_empty_text(inputs)
	if (locale === "it") return it_admin_servers_empty_text(inputs)
	if (locale === "nl") return nl_admin_servers_empty_text(inputs)
	if (locale === "pl") return pl_admin_servers_empty_text(inputs)
	if (locale === "pt") return pt_admin_servers_empty_text(inputs)
	if (locale === "ru") return ru_admin_servers_empty_text(inputs)
	if (locale === "sv") return sv_admin_servers_empty_text(inputs)
	if (locale === "tr") return tr_admin_servers_empty_text(inputs)
	if (locale === "zh") return zh_admin_servers_empty_text(inputs)
	if (locale === "ja") return ja_admin_servers_empty_text(inputs)
	return en_admin_servers_empty_text(inputs)
});
