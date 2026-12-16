/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Error_ReportsInputs */

const en_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Error reports`)
};

const es_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Reportes de errores`)
};

const de_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fehlerberichte`)
};

const fr_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rapports d’erreurs`)
};

const it_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Segnalazioni di errori`)
};

const nl_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Foutrapporten`)
};

const pl_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Raporty błędów`)
};

const pt_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Relatórios de erros`)
};

const ru_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отчёты об ошибках`)
};

const sv_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Felrapporter`)
};

const tr_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hata raporları`)
};

const zh_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`错误报告`)
};

const ja_admin_launcher_error_reports = /** @type {(inputs: Admin_Launcher_Error_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`エラーレポート`)
};

/**
* | output |
* | --- |
* | "Error reports" |
*
* @param {Admin_Launcher_Error_ReportsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_error_reports = /** @type {((inputs?: Admin_Launcher_Error_ReportsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Error_ReportsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_error_reports(inputs)
	if (locale === "de") return de_admin_launcher_error_reports(inputs)
	if (locale === "fr") return fr_admin_launcher_error_reports(inputs)
	if (locale === "it") return it_admin_launcher_error_reports(inputs)
	if (locale === "nl") return nl_admin_launcher_error_reports(inputs)
	if (locale === "pl") return pl_admin_launcher_error_reports(inputs)
	if (locale === "pt") return pt_admin_launcher_error_reports(inputs)
	if (locale === "ru") return ru_admin_launcher_error_reports(inputs)
	if (locale === "sv") return sv_admin_launcher_error_reports(inputs)
	if (locale === "tr") return tr_admin_launcher_error_reports(inputs)
	if (locale === "zh") return zh_admin_launcher_error_reports(inputs)
	if (locale === "ja") return ja_admin_launcher_error_reports(inputs)
	return en_admin_launcher_error_reports(inputs)
});
