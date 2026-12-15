/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Kind_LobbyInputs */

const en_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const es_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const de_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const fr_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const it_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const nl_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const pl_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const pt_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const ru_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лобби`)
};

const sv_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobby`)
};

const tr_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lobi`)
};

const zh_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`大厅`)
};

const ja_admin_servers_kind_lobby = /** @type {(inputs: Admin_Servers_Kind_LobbyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ロビー`)
};

/**
* | output |
* | --- |
* | "Lobby" |
*
* @param {Admin_Servers_Kind_LobbyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_kind_lobby = /** @type {((inputs?: Admin_Servers_Kind_LobbyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Kind_LobbyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_kind_lobby(inputs)
	if (locale === "de") return de_admin_servers_kind_lobby(inputs)
	if (locale === "fr") return fr_admin_servers_kind_lobby(inputs)
	if (locale === "it") return it_admin_servers_kind_lobby(inputs)
	if (locale === "nl") return nl_admin_servers_kind_lobby(inputs)
	if (locale === "pl") return pl_admin_servers_kind_lobby(inputs)
	if (locale === "pt") return pt_admin_servers_kind_lobby(inputs)
	if (locale === "ru") return ru_admin_servers_kind_lobby(inputs)
	if (locale === "sv") return sv_admin_servers_kind_lobby(inputs)
	if (locale === "tr") return tr_admin_servers_kind_lobby(inputs)
	if (locale === "zh") return zh_admin_servers_kind_lobby(inputs)
	if (locale === "ja") return ja_admin_servers_kind_lobby(inputs)
	return en_admin_servers_kind_lobby(inputs)
});
