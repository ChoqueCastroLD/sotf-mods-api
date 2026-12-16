/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Version_FilterInputs */

const en_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher version`)
};

const es_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versión del launcher`)
};

const de_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher-Version`)
};

const fr_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Version du launcher`)
};

const it_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versione del launcher`)
};

const nl_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcherversie`)
};

const pl_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wersja launchera`)
};

const pt_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versão do launcher`)
};

const ru_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Версия лаунчера`)
};

const sv_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcherversion`)
};

const tr_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher sürümü`)
};

const zh_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器版本`)
};

const ja_admin_launcher_version_filter = /** @type {(inputs: Admin_Launcher_Version_FilterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーのバージョン`)
};

/**
* | output |
* | --- |
* | "Launcher version" |
*
* @param {Admin_Launcher_Version_FilterInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_version_filter = /** @type {((inputs?: Admin_Launcher_Version_FilterInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Version_FilterInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_version_filter(inputs)
	if (locale === "de") return de_admin_launcher_version_filter(inputs)
	if (locale === "fr") return fr_admin_launcher_version_filter(inputs)
	if (locale === "it") return it_admin_launcher_version_filter(inputs)
	if (locale === "nl") return nl_admin_launcher_version_filter(inputs)
	if (locale === "pl") return pl_admin_launcher_version_filter(inputs)
	if (locale === "pt") return pt_admin_launcher_version_filter(inputs)
	if (locale === "ru") return ru_admin_launcher_version_filter(inputs)
	if (locale === "sv") return sv_admin_launcher_version_filter(inputs)
	if (locale === "tr") return tr_admin_launcher_version_filter(inputs)
	if (locale === "zh") return zh_admin_launcher_version_filter(inputs)
	if (locale === "ja") return ja_admin_launcher_version_filter(inputs)
	return en_admin_launcher_version_filter(inputs)
});
