/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_State_UnlistedInputs */

const en_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Not visible on Steam`)
};

const es_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No visibles en Steam`)
};

const de_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht auf Steam sichtbar`)
};

const fr_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non visibles sur Steam`)
};

const it_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non visibili su Steam`)
};

const nl_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet zichtbaar op Steam`)
};

const pl_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niewidoczne na Steam`)
};

const pt_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não visíveis na Steam`)
};

const ru_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не видны в Steam`)
};

const sv_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte synliga på Steam`)
};

const tr_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam’de görünmeyen`)
};

const zh_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam 上不可见`)
};

const ja_admin_servers_state_unlisted = /** @type {(inputs: Admin_Servers_State_UnlistedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam に表示されていない`)
};

/**
* | output |
* | --- |
* | "Not visible on Steam" |
*
* @param {Admin_Servers_State_UnlistedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_state_unlisted = /** @type {((inputs?: Admin_Servers_State_UnlistedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_State_UnlistedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_state_unlisted(inputs)
	if (locale === "de") return de_admin_servers_state_unlisted(inputs)
	if (locale === "fr") return fr_admin_servers_state_unlisted(inputs)
	if (locale === "it") return it_admin_servers_state_unlisted(inputs)
	if (locale === "nl") return nl_admin_servers_state_unlisted(inputs)
	if (locale === "pl") return pl_admin_servers_state_unlisted(inputs)
	if (locale === "pt") return pt_admin_servers_state_unlisted(inputs)
	if (locale === "ru") return ru_admin_servers_state_unlisted(inputs)
	if (locale === "sv") return sv_admin_servers_state_unlisted(inputs)
	if (locale === "tr") return tr_admin_servers_state_unlisted(inputs)
	if (locale === "zh") return zh_admin_servers_state_unlisted(inputs)
	if (locale === "ja") return ja_admin_servers_state_unlisted(inputs)
	return en_admin_servers_state_unlisted(inputs)
});
