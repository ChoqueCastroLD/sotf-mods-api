/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Status_HiddenInputs */

const en_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hidden`)
};

const es_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oculto`)
};

const de_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verborgen`)
};

const fr_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Masqué`)
};

const it_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nascosto`)
};

const nl_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verborgen`)
};

const pl_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ukryty`)
};

const pt_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oculto`)
};

const ru_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скрыт`)
};

const sv_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dold`)
};

const tr_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gizli`)
};

const zh_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已隐藏`)
};

const ja_admin_servers_status_hidden = /** @type {(inputs: Admin_Servers_Status_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`非表示`)
};

/**
* | output |
* | --- |
* | "Hidden" |
*
* @param {Admin_Servers_Status_HiddenInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_status_hidden = /** @type {((inputs?: Admin_Servers_Status_HiddenInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Status_HiddenInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_status_hidden(inputs)
	if (locale === "de") return de_admin_servers_status_hidden(inputs)
	if (locale === "fr") return fr_admin_servers_status_hidden(inputs)
	if (locale === "it") return it_admin_servers_status_hidden(inputs)
	if (locale === "nl") return nl_admin_servers_status_hidden(inputs)
	if (locale === "pl") return pl_admin_servers_status_hidden(inputs)
	if (locale === "pt") return pt_admin_servers_status_hidden(inputs)
	if (locale === "ru") return ru_admin_servers_status_hidden(inputs)
	if (locale === "sv") return sv_admin_servers_status_hidden(inputs)
	if (locale === "tr") return tr_admin_servers_status_hidden(inputs)
	if (locale === "zh") return zh_admin_servers_status_hidden(inputs)
	if (locale === "ja") return ja_admin_servers_status_hidden(inputs)
	return en_admin_servers_status_hidden(inputs)
});
