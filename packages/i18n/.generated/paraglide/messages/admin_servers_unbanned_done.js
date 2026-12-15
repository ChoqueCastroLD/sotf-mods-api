/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Unbanned_DoneInputs */

const en_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ban lifted`)
};

const es_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloqueo levantado`)
};

const de_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sperre aufgehoben`)
};

const fr_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bannissement levé`)
};

const it_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ban revocato`)
};

const nl_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ban opgeheven`)
};

const pl_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zdjęto blokadę`)
};

const pt_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bloqueio removido`)
};

const ru_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Блокировка снята`)
};

const sv_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärren hävd`)
};

const tr_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasak kaldırıldı`)
};

const zh_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已解除封禁`)
};

const ja_admin_servers_unbanned_done = /** @type {(inputs: Admin_Servers_Unbanned_DoneInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止を解除しました`)
};

/**
* | output |
* | --- |
* | "Ban lifted" |
*
* @param {Admin_Servers_Unbanned_DoneInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_unbanned_done = /** @type {((inputs?: Admin_Servers_Unbanned_DoneInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Unbanned_DoneInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_unbanned_done(inputs)
	if (locale === "de") return de_admin_servers_unbanned_done(inputs)
	if (locale === "fr") return fr_admin_servers_unbanned_done(inputs)
	if (locale === "it") return it_admin_servers_unbanned_done(inputs)
	if (locale === "nl") return nl_admin_servers_unbanned_done(inputs)
	if (locale === "pl") return pl_admin_servers_unbanned_done(inputs)
	if (locale === "pt") return pt_admin_servers_unbanned_done(inputs)
	if (locale === "ru") return ru_admin_servers_unbanned_done(inputs)
	if (locale === "sv") return sv_admin_servers_unbanned_done(inputs)
	if (locale === "tr") return tr_admin_servers_unbanned_done(inputs)
	if (locale === "zh") return zh_admin_servers_unbanned_done(inputs)
	if (locale === "ja") return ja_admin_servers_unbanned_done(inputs)
	return en_admin_servers_unbanned_done(inputs)
});
