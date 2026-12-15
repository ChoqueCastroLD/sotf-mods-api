/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Status_SteamInputs */

const en_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Not on Steam`)
};

const es_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No está en Steam`)
};

const de_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht auf Steam`)
};

const fr_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Absent de Steam`)
};

const it_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non su Steam`)
};

const nl_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet op Steam`)
};

const pl_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Brak na Steam`)
};

const pt_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fora da Steam`)
};

const ru_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет в Steam`)
};

const sv_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte på Steam`)
};

const tr_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam’de yok`)
};

const zh_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`不在 Steam 上`)
};

const ja_admin_servers_status_steam = /** @type {(inputs: Admin_Servers_Status_SteamInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam にない`)
};

/**
* | output |
* | --- |
* | "Not on Steam" |
*
* @param {Admin_Servers_Status_SteamInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_status_steam = /** @type {((inputs?: Admin_Servers_Status_SteamInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Status_SteamInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_status_steam(inputs)
	if (locale === "de") return de_admin_servers_status_steam(inputs)
	if (locale === "fr") return fr_admin_servers_status_steam(inputs)
	if (locale === "it") return it_admin_servers_status_steam(inputs)
	if (locale === "nl") return nl_admin_servers_status_steam(inputs)
	if (locale === "pl") return pl_admin_servers_status_steam(inputs)
	if (locale === "pt") return pt_admin_servers_status_steam(inputs)
	if (locale === "ru") return ru_admin_servers_status_steam(inputs)
	if (locale === "sv") return sv_admin_servers_status_steam(inputs)
	if (locale === "tr") return tr_admin_servers_status_steam(inputs)
	if (locale === "zh") return zh_admin_servers_status_steam(inputs)
	if (locale === "ja") return ja_admin_servers_status_steam(inputs)
	return en_admin_servers_status_steam(inputs)
});
