/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_UnbanInputs */

const en_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lift ban`)
};

const es_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Levantar bloqueo`)
};

const de_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sperre aufheben`)
};

const fr_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lever le bannissement`)
};

const it_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Revoca ban`)
};

const nl_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ban opheffen`)
};

const pl_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zdejmij blokadę`)
};

const pt_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remover bloqueio`)
};

const ru_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Снять блокировку`)
};

const sv_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Häv spärr`)
};

const tr_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasağı kaldır`)
};

const zh_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`解除封禁`)
};

const ja_admin_servers_unban = /** @type {(inputs: Admin_Servers_UnbanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止を解除`)
};

/**
* | output |
* | --- |
* | "Lift ban" |
*
* @param {Admin_Servers_UnbanInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_unban = /** @type {((inputs?: Admin_Servers_UnbanInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_UnbanInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_unban(inputs)
	if (locale === "de") return de_admin_servers_unban(inputs)
	if (locale === "fr") return fr_admin_servers_unban(inputs)
	if (locale === "it") return it_admin_servers_unban(inputs)
	if (locale === "nl") return nl_admin_servers_unban(inputs)
	if (locale === "pl") return pl_admin_servers_unban(inputs)
	if (locale === "pt") return pt_admin_servers_unban(inputs)
	if (locale === "ru") return ru_admin_servers_unban(inputs)
	if (locale === "sv") return sv_admin_servers_unban(inputs)
	if (locale === "tr") return tr_admin_servers_unban(inputs)
	if (locale === "zh") return zh_admin_servers_unban(inputs)
	if (locale === "ja") return ja_admin_servers_unban(inputs)
	return en_admin_servers_unban(inputs)
});
