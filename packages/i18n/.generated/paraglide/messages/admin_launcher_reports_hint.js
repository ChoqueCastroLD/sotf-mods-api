/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Admin_Launcher_Reports_HintInputs */

const en_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Plus ${i?.count} error reports`)
};

const es_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Más ${i?.count} reportes de errores`)
};

const de_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Dazu ${i?.count} Fehlerberichte`)
};

const fr_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Plus ${i?.count} rapports d’erreurs`)
};

const it_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Più ${i?.count} segnalazioni di errori`)
};

const nl_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Plus ${i?.count} foutrapporten`)
};

const pl_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Oraz ${i?.count} raportów błędów`)
};

const pt_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mais ${i?.count} relatórios de erros`)
};

const ru_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`И ещё ${i?.count} отчётов об ошибках`)
};

const sv_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Plus ${i?.count} felrapporter`)
};

const tr_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ayrıca ${i?.count} hata raporu`)
};

const zh_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`另有 ${i?.count} 份错误报告`)
};

const ja_admin_launcher_reports_hint = /** @type {(inputs: Admin_Launcher_Reports_HintInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`ほかにエラーレポート ${i?.count} 件`)
};

/**
* | output |
* | --- |
* | "Plus {count} error reports" |
*
* @param {Admin_Launcher_Reports_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_reports_hint = /** @type {((inputs: Admin_Launcher_Reports_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Reports_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_reports_hint(inputs)
	if (locale === "de") return de_admin_launcher_reports_hint(inputs)
	if (locale === "fr") return fr_admin_launcher_reports_hint(inputs)
	if (locale === "it") return it_admin_launcher_reports_hint(inputs)
	if (locale === "nl") return nl_admin_launcher_reports_hint(inputs)
	if (locale === "pl") return pl_admin_launcher_reports_hint(inputs)
	if (locale === "pt") return pt_admin_launcher_reports_hint(inputs)
	if (locale === "ru") return ru_admin_launcher_reports_hint(inputs)
	if (locale === "sv") return sv_admin_launcher_reports_hint(inputs)
	if (locale === "tr") return tr_admin_launcher_reports_hint(inputs)
	if (locale === "zh") return zh_admin_launcher_reports_hint(inputs)
	if (locale === "ja") return ja_admin_launcher_reports_hint(inputs)
	return en_admin_launcher_reports_hint(inputs)
});
