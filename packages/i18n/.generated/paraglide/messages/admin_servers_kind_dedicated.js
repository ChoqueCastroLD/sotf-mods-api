/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Kind_DedicatedInputs */

const en_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicated`)
};

const es_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicado`)
};

const de_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dediziert`)
};

const fr_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dédié`)
};

const it_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicato`)
};

const nl_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicated`)
};

const pl_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedykowany`)
};

const pt_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicado`)
};

const ru_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выделенный`)
};

const sv_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedikerad`)
};

const tr_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Özel`)
};

const zh_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`专用服务器`)
};

const ja_admin_servers_kind_dedicated = /** @type {(inputs: Admin_Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`専用サーバー`)
};

/**
* | output |
* | --- |
* | "Dedicated" |
*
* @param {Admin_Servers_Kind_DedicatedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_kind_dedicated = /** @type {((inputs?: Admin_Servers_Kind_DedicatedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Kind_DedicatedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_kind_dedicated(inputs)
	if (locale === "de") return de_admin_servers_kind_dedicated(inputs)
	if (locale === "fr") return fr_admin_servers_kind_dedicated(inputs)
	if (locale === "it") return it_admin_servers_kind_dedicated(inputs)
	if (locale === "nl") return nl_admin_servers_kind_dedicated(inputs)
	if (locale === "pl") return pl_admin_servers_kind_dedicated(inputs)
	if (locale === "pt") return pt_admin_servers_kind_dedicated(inputs)
	if (locale === "ru") return ru_admin_servers_kind_dedicated(inputs)
	if (locale === "sv") return sv_admin_servers_kind_dedicated(inputs)
	if (locale === "tr") return tr_admin_servers_kind_dedicated(inputs)
	if (locale === "zh") return zh_admin_servers_kind_dedicated(inputs)
	if (locale === "ja") return ja_admin_servers_kind_dedicated(inputs)
	return en_admin_servers_kind_dedicated(inputs)
});
