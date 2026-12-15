/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Ban_ReasonInputs */

const en_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Reason (optional)`)
};

const es_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Motivo (opcional)`)
};

const de_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Grund (optional)`)
};

const fr_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Motif (facultatif)`)
};

const it_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Motivo (facoltativo)`)
};

const nl_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Reden (optioneel)`)
};

const pl_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Powód (opcjonalnie)`)
};

const pt_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Motivo (opcional)`)
};

const ru_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Причина (необязательно)`)
};

const sv_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Orsak (valfritt)`)
};

const tr_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neden (isteğe bağlı)`)
};

const zh_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`原因（可选）`)
};

const ja_admin_servers_ban_reason = /** @type {(inputs: Admin_Servers_Ban_ReasonInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`理由(任意)`)
};

/**
* | output |
* | --- |
* | "Reason (optional)" |
*
* @param {Admin_Servers_Ban_ReasonInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_ban_reason = /** @type {((inputs?: Admin_Servers_Ban_ReasonInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Ban_ReasonInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_ban_reason(inputs)
	if (locale === "de") return de_admin_servers_ban_reason(inputs)
	if (locale === "fr") return fr_admin_servers_ban_reason(inputs)
	if (locale === "it") return it_admin_servers_ban_reason(inputs)
	if (locale === "nl") return nl_admin_servers_ban_reason(inputs)
	if (locale === "pl") return pl_admin_servers_ban_reason(inputs)
	if (locale === "pt") return pt_admin_servers_ban_reason(inputs)
	if (locale === "ru") return ru_admin_servers_ban_reason(inputs)
	if (locale === "sv") return sv_admin_servers_ban_reason(inputs)
	if (locale === "tr") return tr_admin_servers_ban_reason(inputs)
	if (locale === "zh") return zh_admin_servers_ban_reason(inputs)
	if (locale === "ja") return ja_admin_servers_ban_reason(inputs)
	return en_admin_servers_ban_reason(inputs)
});
