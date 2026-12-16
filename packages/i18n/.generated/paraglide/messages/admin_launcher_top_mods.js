/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Top_ModsInputs */

const en_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Most used mods`)
};

const es_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods más usados`)
};

const de_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meistgenutzte Mods`)
};

const fr_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods les plus utilisés`)
};

const it_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod più usate`)
};

const nl_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meest gebruikte mods`)
};

const pl_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Najczęściej używane mody`)
};

const pt_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods mais usados`)
};

const ru_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Самые используемые моды`)
};

const sv_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mest använda mods`)
};

const tr_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En çok kullanılan modlar`)
};

const zh_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最常用的模组`)
};

const ja_admin_launcher_top_mods = /** @type {(inputs: Admin_Launcher_Top_ModsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`よく使われるモッド`)
};

/**
* | output |
* | --- |
* | "Most used mods" |
*
* @param {Admin_Launcher_Top_ModsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_top_mods = /** @type {((inputs?: Admin_Launcher_Top_ModsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Top_ModsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_top_mods(inputs)
	if (locale === "de") return de_admin_launcher_top_mods(inputs)
	if (locale === "fr") return fr_admin_launcher_top_mods(inputs)
	if (locale === "it") return it_admin_launcher_top_mods(inputs)
	if (locale === "nl") return nl_admin_launcher_top_mods(inputs)
	if (locale === "pl") return pl_admin_launcher_top_mods(inputs)
	if (locale === "pt") return pt_admin_launcher_top_mods(inputs)
	if (locale === "ru") return ru_admin_launcher_top_mods(inputs)
	if (locale === "sv") return sv_admin_launcher_top_mods(inputs)
	if (locale === "tr") return tr_admin_launcher_top_mods(inputs)
	if (locale === "zh") return zh_admin_launcher_top_mods(inputs)
	if (locale === "ja") return ja_admin_launcher_top_mods(inputs)
	return en_admin_launcher_top_mods(inputs)
});
