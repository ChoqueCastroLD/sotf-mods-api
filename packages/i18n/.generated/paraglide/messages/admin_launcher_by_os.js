/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_By_OsInputs */

const en_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows version`)
};

const es_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versión de Windows`)
};

const de_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows-Version`)
};

const fr_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Version de Windows`)
};

const it_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versione di Windows`)
};

const nl_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows-versie`)
};

const pl_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wersja Windows`)
};

const pt_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versão do Windows`)
};

const ru_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Версия Windows`)
};

const sv_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows-version`)
};

const tr_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows sürümü`)
};

const zh_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows 版本`)
};

const ja_admin_launcher_by_os = /** @type {(inputs: Admin_Launcher_By_OsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows のバージョン`)
};

/**
* | output |
* | --- |
* | "Windows version" |
*
* @param {Admin_Launcher_By_OsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_by_os = /** @type {((inputs?: Admin_Launcher_By_OsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_By_OsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_by_os(inputs)
	if (locale === "de") return de_admin_launcher_by_os(inputs)
	if (locale === "fr") return fr_admin_launcher_by_os(inputs)
	if (locale === "it") return it_admin_launcher_by_os(inputs)
	if (locale === "nl") return nl_admin_launcher_by_os(inputs)
	if (locale === "pl") return pl_admin_launcher_by_os(inputs)
	if (locale === "pt") return pt_admin_launcher_by_os(inputs)
	if (locale === "ru") return ru_admin_launcher_by_os(inputs)
	if (locale === "sv") return sv_admin_launcher_by_os(inputs)
	if (locale === "tr") return tr_admin_launcher_by_os(inputs)
	if (locale === "zh") return zh_admin_launcher_by_os(inputs)
	if (locale === "ja") return ja_admin_launcher_by_os(inputs)
	return en_admin_launcher_by_os(inputs)
});
