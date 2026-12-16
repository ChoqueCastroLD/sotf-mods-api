/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Problems_TitleInputs */

const en_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errors and crashes`)
};

const es_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errores y fallos`)
};

const de_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fehler und Abstürze`)
};

const fr_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erreurs et plantages`)
};

const it_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errori e crash`)
};

const nl_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fouten en crashes`)
};

const pl_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Błędy i awarie`)
};

const pt_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erros e falhas`)
};

const ru_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибки и сбои`)
};

const sv_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel och krascher`)
};

const tr_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hatalar ve çökmeler`)
};

const zh_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`错误与崩溃`)
};

const ja_admin_launcher_problems_title = /** @type {(inputs: Admin_Launcher_Problems_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`エラーとクラッシュ`)
};

/**
* | output |
* | --- |
* | "Errors and crashes" |
*
* @param {Admin_Launcher_Problems_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_problems_title = /** @type {((inputs?: Admin_Launcher_Problems_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Problems_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_problems_title(inputs)
	if (locale === "de") return de_admin_launcher_problems_title(inputs)
	if (locale === "fr") return fr_admin_launcher_problems_title(inputs)
	if (locale === "it") return it_admin_launcher_problems_title(inputs)
	if (locale === "nl") return nl_admin_launcher_problems_title(inputs)
	if (locale === "pl") return pl_admin_launcher_problems_title(inputs)
	if (locale === "pt") return pt_admin_launcher_problems_title(inputs)
	if (locale === "ru") return ru_admin_launcher_problems_title(inputs)
	if (locale === "sv") return sv_admin_launcher_problems_title(inputs)
	if (locale === "tr") return tr_admin_launcher_problems_title(inputs)
	if (locale === "zh") return zh_admin_launcher_problems_title(inputs)
	if (locale === "ja") return ja_admin_launcher_problems_title(inputs)
	return en_admin_launcher_problems_title(inputs)
});
