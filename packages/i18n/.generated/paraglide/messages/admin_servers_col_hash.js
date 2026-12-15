/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Col_HashInputs */

const en_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP hash`)
};

const es_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hash de IP`)
};

const de_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP-Hash`)
};

const fr_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hash d’IP`)
};

const it_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hash IP`)
};

const nl_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP-hash`)
};

const pl_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hasz IP`)
};

const pt_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hash de IP`)
};

const ru_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Хеш IP`)
};

const sv_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP-hash`)
};

const tr_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP hash`)
};

const zh_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP 哈希`)
};

const ja_admin_servers_col_hash = /** @type {(inputs: Admin_Servers_Col_HashInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`IP ハッシュ`)
};

/**
* | output |
* | --- |
* | "IP hash" |
*
* @param {Admin_Servers_Col_HashInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_col_hash = /** @type {((inputs?: Admin_Servers_Col_HashInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Col_HashInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_col_hash(inputs)
	if (locale === "de") return de_admin_servers_col_hash(inputs)
	if (locale === "fr") return fr_admin_servers_col_hash(inputs)
	if (locale === "it") return it_admin_servers_col_hash(inputs)
	if (locale === "nl") return nl_admin_servers_col_hash(inputs)
	if (locale === "pl") return pl_admin_servers_col_hash(inputs)
	if (locale === "pt") return pt_admin_servers_col_hash(inputs)
	if (locale === "ru") return ru_admin_servers_col_hash(inputs)
	if (locale === "sv") return sv_admin_servers_col_hash(inputs)
	if (locale === "tr") return tr_admin_servers_col_hash(inputs)
	if (locale === "zh") return zh_admin_servers_col_hash(inputs)
	if (locale === "ja") return ja_admin_servers_col_hash(inputs)
	return en_admin_servers_col_hash(inputs)
});
