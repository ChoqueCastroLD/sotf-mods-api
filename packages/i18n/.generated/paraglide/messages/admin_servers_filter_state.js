/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Filter_StateInputs */

const en_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`State`)
};

const es_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Estado`)
};

const de_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zustand`)
};

const fr_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`État`)
};

const it_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stato`)
};

const nl_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Staat`)
};

const pl_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stan`)
};

const pt_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Estado`)
};

const ru_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Состояние`)
};

const sv_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Läge`)
};

const tr_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Durum`)
};

const zh_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`状态`)
};

const ja_admin_servers_filter_state = /** @type {(inputs: Admin_Servers_Filter_StateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`状態`)
};

/**
* | output |
* | --- |
* | "State" |
*
* @param {Admin_Servers_Filter_StateInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_filter_state = /** @type {((inputs?: Admin_Servers_Filter_StateInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Filter_StateInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_filter_state(inputs)
	if (locale === "de") return de_admin_servers_filter_state(inputs)
	if (locale === "fr") return fr_admin_servers_filter_state(inputs)
	if (locale === "it") return it_admin_servers_filter_state(inputs)
	if (locale === "nl") return nl_admin_servers_filter_state(inputs)
	if (locale === "pl") return pl_admin_servers_filter_state(inputs)
	if (locale === "pt") return pt_admin_servers_filter_state(inputs)
	if (locale === "ru") return ru_admin_servers_filter_state(inputs)
	if (locale === "sv") return sv_admin_servers_filter_state(inputs)
	if (locale === "tr") return tr_admin_servers_filter_state(inputs)
	if (locale === "zh") return zh_admin_servers_filter_state(inputs)
	if (locale === "ja") return ja_admin_servers_filter_state(inputs)
	return en_admin_servers_filter_state(inputs)
});
