/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_KindInputs */

const en_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type`)
};

const es_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo`)
};

const de_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

const fr_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type`)
};

const it_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo`)
};

const nl_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type`)
};

const pl_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

const pt_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo`)
};

const ru_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

const sv_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

const tr_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tür`)
};

const zh_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`类型`)
};

const ja_admin_launcher_kind = /** @type {(inputs: Admin_Launcher_KindInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`種類`)
};

/**
* | output |
* | --- |
* | "Type" |
*
* @param {Admin_Launcher_KindInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_kind = /** @type {((inputs?: Admin_Launcher_KindInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_KindInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_kind(inputs)
	if (locale === "de") return de_admin_launcher_kind(inputs)
	if (locale === "fr") return fr_admin_launcher_kind(inputs)
	if (locale === "it") return it_admin_launcher_kind(inputs)
	if (locale === "nl") return nl_admin_launcher_kind(inputs)
	if (locale === "pl") return pl_admin_launcher_kind(inputs)
	if (locale === "pt") return pt_admin_launcher_kind(inputs)
	if (locale === "ru") return ru_admin_launcher_kind(inputs)
	if (locale === "sv") return sv_admin_launcher_kind(inputs)
	if (locale === "tr") return tr_admin_launcher_kind(inputs)
	if (locale === "zh") return zh_admin_launcher_kind(inputs)
	if (locale === "ja") return ja_admin_launcher_kind(inputs)
	return en_admin_launcher_kind(inputs)
});
