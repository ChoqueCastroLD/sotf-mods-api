/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Log_UnityInputs */

const en_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity crash`)
};

const es_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fallo de Unity`)
};

const de_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity-Absturz`)
};

const fr_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plantage Unity`)
};

const it_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crash di Unity`)
};

const nl_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity-crash`)
};

const pl_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Awaria Unity`)
};

const pt_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Falha do Unity`)
};

const ru_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбой Unity`)
};

const sv_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity-krasch`)
};

const tr_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity çökmesi`)
};

const zh_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity 崩溃`)
};

const ja_admin_launcher_log_unity = /** @type {(inputs: Admin_Launcher_Log_UnityInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unity クラッシュ`)
};

/**
* | output |
* | --- |
* | "Unity crash" |
*
* @param {Admin_Launcher_Log_UnityInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_log_unity = /** @type {((inputs?: Admin_Launcher_Log_UnityInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Log_UnityInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_log_unity(inputs)
	if (locale === "de") return de_admin_launcher_log_unity(inputs)
	if (locale === "fr") return fr_admin_launcher_log_unity(inputs)
	if (locale === "it") return it_admin_launcher_log_unity(inputs)
	if (locale === "nl") return nl_admin_launcher_log_unity(inputs)
	if (locale === "pl") return pl_admin_launcher_log_unity(inputs)
	if (locale === "pt") return pt_admin_launcher_log_unity(inputs)
	if (locale === "ru") return ru_admin_launcher_log_unity(inputs)
	if (locale === "sv") return sv_admin_launcher_log_unity(inputs)
	if (locale === "tr") return tr_admin_launcher_log_unity(inputs)
	if (locale === "zh") return zh_admin_launcher_log_unity(inputs)
	if (locale === "ja") return ja_admin_launcher_log_unity(inputs)
	return en_admin_launcher_log_unity(inputs)
});
