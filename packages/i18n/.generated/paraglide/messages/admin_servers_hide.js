/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_HideInputs */

const en_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hide`)
};

const es_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ocultar`)
};

const de_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verbergen`)
};

const fr_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Masquer`)
};

const it_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nascondi`)
};

const nl_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verbergen`)
};

const pl_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ukryj`)
};

const pt_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ocultar`)
};

const ru_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скрыть`)
};

const sv_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dölj`)
};

const tr_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gizle`)
};

const zh_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`隐藏`)
};

const ja_admin_servers_hide = /** @type {(inputs: Admin_Servers_HideInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`非表示にする`)
};

/**
* | output |
* | --- |
* | "Hide" |
*
* @param {Admin_Servers_HideInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_hide = /** @type {((inputs?: Admin_Servers_HideInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_HideInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_hide(inputs)
	if (locale === "de") return de_admin_servers_hide(inputs)
	if (locale === "fr") return fr_admin_servers_hide(inputs)
	if (locale === "it") return it_admin_servers_hide(inputs)
	if (locale === "nl") return nl_admin_servers_hide(inputs)
	if (locale === "pl") return pl_admin_servers_hide(inputs)
	if (locale === "pt") return pt_admin_servers_hide(inputs)
	if (locale === "ru") return ru_admin_servers_hide(inputs)
	if (locale === "sv") return sv_admin_servers_hide(inputs)
	if (locale === "tr") return tr_admin_servers_hide(inputs)
	if (locale === "zh") return zh_admin_servers_hide(inputs)
	if (locale === "ja") return ja_admin_servers_hide(inputs)
	return en_admin_servers_hide(inputs)
});
