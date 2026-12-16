/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_No_LogsInputs */

const en_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`The report came without logs.`)
};

const es_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`El informe llegó sin registros.`)
};

const de_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Der Bericht kam ohne Logs.`)
};

const fr_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le rapport est arrivé sans journaux.`)
};

const it_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Il report è arrivato senza log.`)
};

const nl_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Het rapport kwam zonder logs.`)
};

const pl_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Raport przyszedł bez logów.`)
};

const pt_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O relatório veio sem logs.`)
};

const ru_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отчёт пришёл без логов.`)
};

const sv_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rapporten kom utan loggar.`)
};

const tr_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rapor günlüksüz geldi.`)
};

const zh_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`该报告没有附带日志。`)
};

const ja_admin_launcher_no_logs = /** @type {(inputs: Admin_Launcher_No_LogsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このレポートにはログがありません。`)
};

/**
* | output |
* | --- |
* | "The report came without logs." |
*
* @param {Admin_Launcher_No_LogsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_no_logs = /** @type {((inputs?: Admin_Launcher_No_LogsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_No_LogsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_no_logs(inputs)
	if (locale === "de") return de_admin_launcher_no_logs(inputs)
	if (locale === "fr") return fr_admin_launcher_no_logs(inputs)
	if (locale === "it") return it_admin_launcher_no_logs(inputs)
	if (locale === "nl") return nl_admin_launcher_no_logs(inputs)
	if (locale === "pl") return pl_admin_launcher_no_logs(inputs)
	if (locale === "pt") return pt_admin_launcher_no_logs(inputs)
	if (locale === "ru") return ru_admin_launcher_no_logs(inputs)
	if (locale === "sv") return sv_admin_launcher_no_logs(inputs)
	if (locale === "tr") return tr_admin_launcher_no_logs(inputs)
	if (locale === "zh") return zh_admin_launcher_no_logs(inputs)
	if (locale === "ja") return ja_admin_launcher_no_logs(inputs)
	return en_admin_launcher_no_logs(inputs)
});
