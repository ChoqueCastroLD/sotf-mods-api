/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Bans_DescriptionInputs */

const en_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Addresses are stored as a keyed hash, never in clear.`)
};

const es_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Las direcciones se guardan como hash con clave, nunca en claro.`)
};

const de_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adressen werden als Hash mit Schlüssel gespeichert, nie im Klartext.`)
};

const fr_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les adresses sont stockées sous forme de hash à clé, jamais en clair.`)
};

const it_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gli indirizzi sono salvati come hash con chiave, mai in chiaro.`)
};

const nl_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adressen worden opgeslagen als hash met sleutel, nooit leesbaar.`)
};

const pl_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresy są przechowywane jako hasz z kluczem, nigdy jawnym tekstem.`)
};

const pt_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Os endereços são guardados como hash com chave, nunca em texto puro.`)
};

const ru_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Адреса хранятся в виде хеша с ключом, никогда в открытом виде.`)
};

const sv_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresser lagras som en nyckelhash, aldrig i klartext.`)
};

const tr_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresler hiçbir zaman açık metin olarak değil, anahtarlı hash olarak saklanır.`)
};

const zh_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`地址以带密钥的哈希形式存储，从不保存明文。`)
};

const ja_admin_servers_bans_description = /** @type {(inputs: Admin_Servers_Bans_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アドレスはキー付きハッシュとして保存され、平文では保存されません。`)
};

/**
* | output |
* | --- |
* | "Addresses are stored as a keyed hash, never in clear." |
*
* @param {Admin_Servers_Bans_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_bans_description = /** @type {((inputs?: Admin_Servers_Bans_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Bans_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_bans_description(inputs)
	if (locale === "de") return de_admin_servers_bans_description(inputs)
	if (locale === "fr") return fr_admin_servers_bans_description(inputs)
	if (locale === "it") return it_admin_servers_bans_description(inputs)
	if (locale === "nl") return nl_admin_servers_bans_description(inputs)
	if (locale === "pl") return pl_admin_servers_bans_description(inputs)
	if (locale === "pt") return pt_admin_servers_bans_description(inputs)
	if (locale === "ru") return ru_admin_servers_bans_description(inputs)
	if (locale === "sv") return sv_admin_servers_bans_description(inputs)
	if (locale === "tr") return tr_admin_servers_bans_description(inputs)
	if (locale === "zh") return zh_admin_servers_bans_description(inputs)
	if (locale === "ja") return ja_admin_servers_bans_description(inputs)
	return en_admin_servers_bans_description(inputs)
});
