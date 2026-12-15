/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Col_SeenInputs */

const en_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Last heartbeat`)
};

const es_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Última señal`)
};

const de_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Letzter Heartbeat`)
};

const fr_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dernier signal`)
};

const it_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ultimo segnale`)
};

const nl_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laatste heartbeat`)
};

const pl_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ostatni sygnał`)
};

const pt_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Último sinal`)
};

const ru_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний сигнал`)
};

const sv_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste heartbeat`)
};

const tr_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Son sinyal`)
};

const zh_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最后心跳`)
};

const ja_admin_servers_col_seen = /** @type {(inputs: Admin_Servers_Col_SeenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最終ハートビート`)
};

/**
* | output |
* | --- |
* | "Last heartbeat" |
*
* @param {Admin_Servers_Col_SeenInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_col_seen = /** @type {((inputs?: Admin_Servers_Col_SeenInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Col_SeenInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_col_seen(inputs)
	if (locale === "de") return de_admin_servers_col_seen(inputs)
	if (locale === "fr") return fr_admin_servers_col_seen(inputs)
	if (locale === "it") return it_admin_servers_col_seen(inputs)
	if (locale === "nl") return nl_admin_servers_col_seen(inputs)
	if (locale === "pl") return pl_admin_servers_col_seen(inputs)
	if (locale === "pt") return pt_admin_servers_col_seen(inputs)
	if (locale === "ru") return ru_admin_servers_col_seen(inputs)
	if (locale === "sv") return sv_admin_servers_col_seen(inputs)
	if (locale === "tr") return tr_admin_servers_col_seen(inputs)
	if (locale === "zh") return zh_admin_servers_col_seen(inputs)
	if (locale === "ja") return ja_admin_servers_col_seen(inputs)
	return en_admin_servers_col_seen(inputs)
});
