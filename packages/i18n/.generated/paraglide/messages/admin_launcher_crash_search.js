/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Crash_SearchInputs */

const en_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crash report`)
};

const es_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Informe de fallo`)
};

const de_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Absturzbericht`)
};

const fr_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rapport de plantage`)
};

const it_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Report di crash`)
};

const nl_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crashrapport`)
};

const pl_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Raport o awarii`)
};

const pt_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Relatório de falha`)
};

const ru_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отчёт о сбое`)
};

const sv_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kraschrapport`)
};

const tr_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çökme raporu`)
};

const zh_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`崩溃报告`)
};

const ja_admin_launcher_crash_search = /** @type {(inputs: Admin_Launcher_Crash_SearchInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`クラッシュレポート`)
};

/**
* | output |
* | --- |
* | "Crash report" |
*
* @param {Admin_Launcher_Crash_SearchInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_crash_search = /** @type {((inputs?: Admin_Launcher_Crash_SearchInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_SearchInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_crash_search(inputs)
	if (locale === "de") return de_admin_launcher_crash_search(inputs)
	if (locale === "fr") return fr_admin_launcher_crash_search(inputs)
	if (locale === "it") return it_admin_launcher_crash_search(inputs)
	if (locale === "nl") return nl_admin_launcher_crash_search(inputs)
	if (locale === "pl") return pl_admin_launcher_crash_search(inputs)
	if (locale === "pt") return pt_admin_launcher_crash_search(inputs)
	if (locale === "ru") return ru_admin_launcher_crash_search(inputs)
	if (locale === "sv") return sv_admin_launcher_crash_search(inputs)
	if (locale === "tr") return tr_admin_launcher_crash_search(inputs)
	if (locale === "zh") return zh_admin_launcher_crash_search(inputs)
	if (locale === "ja") return ja_admin_launcher_crash_search(inputs)
	return en_admin_launcher_crash_search(inputs)
});
