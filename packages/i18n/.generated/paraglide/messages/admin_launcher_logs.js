/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_LogsInputs */

const en_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logs`)
};

const es_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Registros`)
};

const de_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logs`)
};

const fr_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Journaux`)
};

const it_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log`)
};

const nl_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logs`)
};

const pl_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logi`)
};

const pt_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logs`)
};

const ru_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Логи`)
};

const sv_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Loggar`)
};

const tr_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Günlükler`)
};

const zh_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`日志`)
};

const ja_admin_launcher_logs = /** @type {(inputs: Admin_Launcher_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ログ`)
};

/**
* | output |
* | --- |
* | "Logs" |
*
* @param {Admin_Launcher_LogsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_logs = /** @type {((inputs?: Admin_Launcher_LogsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_LogsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_logs(inputs)
	if (locale === "de") return de_admin_launcher_logs(inputs)
	if (locale === "fr") return fr_admin_launcher_logs(inputs)
	if (locale === "it") return it_admin_launcher_logs(inputs)
	if (locale === "nl") return nl_admin_launcher_logs(inputs)
	if (locale === "pl") return pl_admin_launcher_logs(inputs)
	if (locale === "pt") return pt_admin_launcher_logs(inputs)
	if (locale === "ru") return ru_admin_launcher_logs(inputs)
	if (locale === "sv") return sv_admin_launcher_logs(inputs)
	if (locale === "tr") return tr_admin_launcher_logs(inputs)
	if (locale === "zh") return zh_admin_launcher_logs(inputs)
	if (locale === "ja") return ja_admin_launcher_logs(inputs)
	return en_admin_launcher_logs(inputs)
});
