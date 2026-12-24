/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Failing_TitleInputs */

const en_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods that fail the most`)
};

const es_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods que más fallan`)
};

const de_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods mit den meisten Fehlern`)
};

const fr_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods qui échouent le plus`)
};

const it_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod che falliscono di più`)
};

const nl_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods die het vaakst falen`)
};

const pl_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mody, które najczęściej zawodzą`)
};

const pt_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods que mais falham`)
};

const ru_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Моды с наибольшим числом сбоев`)
};

const sv_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moddar som fallerar mest`)
};

const tr_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En çok hata veren modlar`)
};

const zh_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`出错最多的模组`)
};

const ja_admin_launcher_failing_title = /** @type {(inputs: Admin_Launcher_Failing_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最も失敗している MOD`)
};

/**
* | output |
* | --- |
* | "Mods that fail the most" |
*
* @param {Admin_Launcher_Failing_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_failing_title = /** @type {((inputs?: Admin_Launcher_Failing_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_failing_title(inputs)
	if (locale === "de") return de_admin_launcher_failing_title(inputs)
	if (locale === "fr") return fr_admin_launcher_failing_title(inputs)
	if (locale === "it") return it_admin_launcher_failing_title(inputs)
	if (locale === "nl") return nl_admin_launcher_failing_title(inputs)
	if (locale === "pl") return pl_admin_launcher_failing_title(inputs)
	if (locale === "pt") return pt_admin_launcher_failing_title(inputs)
	if (locale === "ru") return ru_admin_launcher_failing_title(inputs)
	if (locale === "sv") return sv_admin_launcher_failing_title(inputs)
	if (locale === "tr") return tr_admin_launcher_failing_title(inputs)
	if (locale === "zh") return zh_admin_launcher_failing_title(inputs)
	if (locale === "ja") return ja_admin_launcher_failing_title(inputs)
	return en_admin_launcher_failing_title(inputs)
});
