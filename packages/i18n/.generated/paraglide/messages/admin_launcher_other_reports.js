/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Other_ReportsInputs */

const en_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Other reports of this install`)
};

const es_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Otros informes de esta instalación`)
};

const de_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Weitere Berichte dieser Installation`)
};

const fr_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Autres rapports de cette installation`)
};

const it_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Altri report di questa installazione`)
};

const nl_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Andere rapporten van deze installatie`)
};

const pl_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inne raporty tej instalacji`)
};

const pt_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Outros relatórios desta instalação`)
};

const ru_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Другие отчёты этой установки`)
};

const sv_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Andra rapporter från den här installationen`)
};

const tr_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu kurulumun diğer raporları`)
};

const zh_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`此安装的其他报告`)
};

const ja_admin_launcher_other_reports = /** @type {(inputs: Admin_Launcher_Other_ReportsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このインストールの他のレポート`)
};

/**
* | output |
* | --- |
* | "Other reports of this install" |
*
* @param {Admin_Launcher_Other_ReportsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_other_reports = /** @type {((inputs?: Admin_Launcher_Other_ReportsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Other_ReportsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_other_reports(inputs)
	if (locale === "de") return de_admin_launcher_other_reports(inputs)
	if (locale === "fr") return fr_admin_launcher_other_reports(inputs)
	if (locale === "it") return it_admin_launcher_other_reports(inputs)
	if (locale === "nl") return nl_admin_launcher_other_reports(inputs)
	if (locale === "pl") return pl_admin_launcher_other_reports(inputs)
	if (locale === "pt") return pt_admin_launcher_other_reports(inputs)
	if (locale === "ru") return ru_admin_launcher_other_reports(inputs)
	if (locale === "sv") return sv_admin_launcher_other_reports(inputs)
	if (locale === "tr") return tr_admin_launcher_other_reports(inputs)
	if (locale === "zh") return zh_admin_launcher_other_reports(inputs)
	if (locale === "ja") return ja_admin_launcher_other_reports(inputs)
	return en_admin_launcher_other_reports(inputs)
});
