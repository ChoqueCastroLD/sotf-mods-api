/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_All_VersionsInputs */

const en_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`All versions`)
};

const es_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todas las versiones`)
};

const de_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle Versionen`)
};

const fr_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Toutes les versions`)
};

const it_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tutte le versioni`)
};

const nl_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alle versies`)
};

const pl_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wszystkie wersje`)
};

const pt_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Todas as versões`)
};

const ru_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Все версии`)
};

const sv_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Alla versioner`)
};

const tr_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tüm sürümler`)
};

const zh_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`所有版本`)
};

const ja_admin_launcher_all_versions = /** @type {(inputs: Admin_Launcher_All_VersionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`すべてのバージョン`)
};

/**
* | output |
* | --- |
* | "All versions" |
*
* @param {Admin_Launcher_All_VersionsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_all_versions = /** @type {((inputs?: Admin_Launcher_All_VersionsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_All_VersionsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_all_versions(inputs)
	if (locale === "de") return de_admin_launcher_all_versions(inputs)
	if (locale === "fr") return fr_admin_launcher_all_versions(inputs)
	if (locale === "it") return it_admin_launcher_all_versions(inputs)
	if (locale === "nl") return nl_admin_launcher_all_versions(inputs)
	if (locale === "pl") return pl_admin_launcher_all_versions(inputs)
	if (locale === "pt") return pt_admin_launcher_all_versions(inputs)
	if (locale === "ru") return ru_admin_launcher_all_versions(inputs)
	if (locale === "sv") return sv_admin_launcher_all_versions(inputs)
	if (locale === "tr") return tr_admin_launcher_all_versions(inputs)
	if (locale === "zh") return zh_admin_launcher_all_versions(inputs)
	if (locale === "ja") return ja_admin_launcher_all_versions(inputs)
	return en_admin_launcher_all_versions(inputs)
});
