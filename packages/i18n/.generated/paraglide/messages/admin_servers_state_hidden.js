/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_State_HiddenInputs */

const en_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hidden or banned`)
};

const es_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ocultos o bloqueados`)
};

const de_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verborgen oder gesperrt`)
};

const fr_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Masqués ou bannis`)
};

const it_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nascosti o bannati`)
};

const nl_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verborgen of verbannen`)
};

const pl_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ukryte lub zablokowane`)
};

const pt_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ocultos ou bloqueados`)
};

const ru_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скрытые или заблокированные`)
};

const sv_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dolda eller spärrade`)
};

const tr_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gizli veya yasaklı`)
};

const zh_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已隐藏或已封禁`)
};

const ja_admin_servers_state_hidden = /** @type {(inputs: Admin_Servers_State_HiddenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`非表示または禁止`)
};

/**
* | output |
* | --- |
* | "Hidden or banned" |
*
* @param {Admin_Servers_State_HiddenInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_state_hidden = /** @type {((inputs?: Admin_Servers_State_HiddenInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_State_HiddenInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_state_hidden(inputs)
	if (locale === "de") return de_admin_servers_state_hidden(inputs)
	if (locale === "fr") return fr_admin_servers_state_hidden(inputs)
	if (locale === "it") return it_admin_servers_state_hidden(inputs)
	if (locale === "nl") return nl_admin_servers_state_hidden(inputs)
	if (locale === "pl") return pl_admin_servers_state_hidden(inputs)
	if (locale === "pt") return pt_admin_servers_state_hidden(inputs)
	if (locale === "ru") return ru_admin_servers_state_hidden(inputs)
	if (locale === "sv") return sv_admin_servers_state_hidden(inputs)
	if (locale === "tr") return tr_admin_servers_state_hidden(inputs)
	if (locale === "zh") return zh_admin_servers_state_hidden(inputs)
	if (locale === "ja") return ja_admin_servers_state_hidden(inputs)
	return en_admin_servers_state_hidden(inputs)
});
