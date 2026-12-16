/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_ModInputs */

const en_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const es_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const de_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const fr_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const it_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const nl_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const pl_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const pt_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const ru_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Мод`)
};

const sv_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const tr_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod`)
};

const zh_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`模组`)
};

const ja_admin_launcher_mod = /** @type {(inputs: Admin_Launcher_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`モッド`)
};

/**
* | output |
* | --- |
* | "Mod" |
*
* @param {Admin_Launcher_ModInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_mod = /** @type {((inputs?: Admin_Launcher_ModInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_ModInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_mod(inputs)
	if (locale === "de") return de_admin_launcher_mod(inputs)
	if (locale === "fr") return fr_admin_launcher_mod(inputs)
	if (locale === "it") return it_admin_launcher_mod(inputs)
	if (locale === "nl") return nl_admin_launcher_mod(inputs)
	if (locale === "pl") return pl_admin_launcher_mod(inputs)
	if (locale === "pt") return pt_admin_launcher_mod(inputs)
	if (locale === "ru") return ru_admin_launcher_mod(inputs)
	if (locale === "sv") return sv_admin_launcher_mod(inputs)
	if (locale === "tr") return tr_admin_launcher_mod(inputs)
	if (locale === "zh") return zh_admin_launcher_mod(inputs)
	if (locale === "ja") return ja_admin_launcher_mod(inputs)
	return en_admin_launcher_mod(inputs)
});
