/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Breakdowns_DescriptionInputs */

const en_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installs active in the period, or how many times for menu choices and profiles.`)
};

const es_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalaciones activas en el periodo, o cuántas veces para las opciones del menú y los perfiles.`)
};

const de_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Im Zeitraum aktive Installationen, bei Menüauswahl und Profilen die Anzahl der Vorgänge.`)
};

const fr_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installations actives sur la période, ou nombre de fois pour les choix du menu et les profils.`)
};

const it_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installazioni attive nel periodo, oppure quante volte per le scelte del menu e i profili.`)
};

const nl_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installaties die actief waren in de periode, of hoe vaak voor menukeuzes en profielen.`)
};

const pl_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalacje aktywne w okresie lub liczba razy dla wyborów w menu i profili.`)
};

const pt_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalações ativas no período, ou quantas vezes para as escolhas do menu e os perfis.`)
};

const ru_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установки, активные за период, или число раз для выбора в меню и профилей.`)
};

const sv_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationer som varit aktiva under perioden, eller antal gånger för menyval och profiler.`)
};

const tr_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dönemde aktif olan kurulumlar; menü seçimleri ve profiller için kaç kez olduğu.`)
};

const zh_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`期间内活跃的安装数；菜单选项和配置文件则为次数。`)
};

const ja_admin_launcher_breakdowns_description = /** @type {(inputs: Admin_Launcher_Breakdowns_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`期間内にアクティブだったインストール数。メニューの選択とプロファイルは回数です。`)
};

/**
* | output |
* | --- |
* | "Installs active in the period, or how many times for menu choices and profiles." |
*
* @param {Admin_Launcher_Breakdowns_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_breakdowns_description = /** @type {((inputs?: Admin_Launcher_Breakdowns_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Breakdowns_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_breakdowns_description(inputs)
	if (locale === "de") return de_admin_launcher_breakdowns_description(inputs)
	if (locale === "fr") return fr_admin_launcher_breakdowns_description(inputs)
	if (locale === "it") return it_admin_launcher_breakdowns_description(inputs)
	if (locale === "nl") return nl_admin_launcher_breakdowns_description(inputs)
	if (locale === "pl") return pl_admin_launcher_breakdowns_description(inputs)
	if (locale === "pt") return pt_admin_launcher_breakdowns_description(inputs)
	if (locale === "ru") return ru_admin_launcher_breakdowns_description(inputs)
	if (locale === "sv") return sv_admin_launcher_breakdowns_description(inputs)
	if (locale === "tr") return tr_admin_launcher_breakdowns_description(inputs)
	if (locale === "zh") return zh_admin_launcher_breakdowns_description(inputs)
	if (locale === "ja") return ja_admin_launcher_breakdowns_description(inputs)
	return en_admin_launcher_breakdowns_description(inputs)
});
