/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Bans_EmptyInputs */

const en_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No banned addresses.`)
};

const es_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No hay direcciones bloqueadas.`)
};

const de_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Keine gesperrten Adressen.`)
};

const fr_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucune adresse bannie.`)
};

const it_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nessun indirizzo bannato.`)
};

const nl_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geen verbannen adressen.`)
};

const pl_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Brak zablokowanych adresów.`)
};

const pt_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nenhum endereço bloqueado.`)
};

const ru_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Заблокированных адресов нет.`)
};

const sv_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga spärrade adresser.`)
};

const tr_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasaklı adres yok.`)
};

const zh_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`没有已封禁的地址。`)
};

const ja_admin_servers_bans_empty = /** @type {(inputs: Admin_Servers_Bans_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止されたアドレスはありません。`)
};

/**
* | output |
* | --- |
* | "No banned addresses." |
*
* @param {Admin_Servers_Bans_EmptyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_bans_empty = /** @type {((inputs?: Admin_Servers_Bans_EmptyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Bans_EmptyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_bans_empty(inputs)
	if (locale === "de") return de_admin_servers_bans_empty(inputs)
	if (locale === "fr") return fr_admin_servers_bans_empty(inputs)
	if (locale === "it") return it_admin_servers_bans_empty(inputs)
	if (locale === "nl") return nl_admin_servers_bans_empty(inputs)
	if (locale === "pl") return pl_admin_servers_bans_empty(inputs)
	if (locale === "pt") return pt_admin_servers_bans_empty(inputs)
	if (locale === "ru") return ru_admin_servers_bans_empty(inputs)
	if (locale === "sv") return sv_admin_servers_bans_empty(inputs)
	if (locale === "tr") return tr_admin_servers_bans_empty(inputs)
	if (locale === "zh") return zh_admin_servers_bans_empty(inputs)
	if (locale === "ja") return ja_admin_servers_bans_empty(inputs)
	return en_admin_servers_bans_empty(inputs)
});
