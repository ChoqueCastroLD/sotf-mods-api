/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Recent_TitleInputs */

const en_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Latest reports`)
};

const es_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Últimos informes`)
};

const de_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neueste Berichte`)
};

const fr_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Derniers rapports`)
};

const it_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ultimi report`)
};

const nl_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laatste rapporten`)
};

const pl_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Najnowsze raporty`)
};

const pt_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Últimos relatórios`)
};

const ru_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последние отчёты`)
};

const sv_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste rapporterna`)
};

const tr_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Son raporlar`)
};

const zh_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最新报告`)
};

const ja_admin_launcher_recent_title = /** @type {(inputs: Admin_Launcher_Recent_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最新のレポート`)
};

/**
* | output |
* | --- |
* | "Latest reports" |
*
* @param {Admin_Launcher_Recent_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_recent_title = /** @type {((inputs?: Admin_Launcher_Recent_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Recent_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_recent_title(inputs)
	if (locale === "de") return de_admin_launcher_recent_title(inputs)
	if (locale === "fr") return fr_admin_launcher_recent_title(inputs)
	if (locale === "it") return it_admin_launcher_recent_title(inputs)
	if (locale === "nl") return nl_admin_launcher_recent_title(inputs)
	if (locale === "pl") return pl_admin_launcher_recent_title(inputs)
	if (locale === "pt") return pt_admin_launcher_recent_title(inputs)
	if (locale === "ru") return ru_admin_launcher_recent_title(inputs)
	if (locale === "sv") return sv_admin_launcher_recent_title(inputs)
	if (locale === "tr") return tr_admin_launcher_recent_title(inputs)
	if (locale === "zh") return zh_admin_launcher_recent_title(inputs)
	if (locale === "ja") return ja_admin_launcher_recent_title(inputs)
	return en_admin_launcher_recent_title(inputs)
});
