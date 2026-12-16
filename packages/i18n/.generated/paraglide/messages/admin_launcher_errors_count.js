/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Admin_Launcher_Errors_CountInputs */

const en_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} errors`)
};

const es_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} errores`)
};

const de_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} Fehler`)
};

const fr_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} erreurs`)
};

const it_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} errori`)
};

const nl_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} fouten`)
};

const pl_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Błędy: ${i?.count}`)
};

const pt_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} erros`)
};

const ru_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ошибок: ${i?.count}`)
};

const sv_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} fel`)
};

const tr_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} hata`)
};

const zh_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.count} 个错误`)
};

const ja_admin_launcher_errors_count = /** @type {(inputs: Admin_Launcher_Errors_CountInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`エラー ${i?.count} 件`)
};

/**
* | output |
* | --- |
* | "{count} errors" |
*
* @param {Admin_Launcher_Errors_CountInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_errors_count = /** @type {((inputs: Admin_Launcher_Errors_CountInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Errors_CountInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_errors_count(inputs)
	if (locale === "de") return de_admin_launcher_errors_count(inputs)
	if (locale === "fr") return fr_admin_launcher_errors_count(inputs)
	if (locale === "it") return it_admin_launcher_errors_count(inputs)
	if (locale === "nl") return nl_admin_launcher_errors_count(inputs)
	if (locale === "pl") return pl_admin_launcher_errors_count(inputs)
	if (locale === "pt") return pt_admin_launcher_errors_count(inputs)
	if (locale === "ru") return ru_admin_launcher_errors_count(inputs)
	if (locale === "sv") return sv_admin_launcher_errors_count(inputs)
	if (locale === "tr") return tr_admin_launcher_errors_count(inputs)
	if (locale === "zh") return zh_admin_launcher_errors_count(inputs)
	if (locale === "ja") return ja_admin_launcher_errors_count(inputs)
	return en_admin_launcher_errors_count(inputs)
});
