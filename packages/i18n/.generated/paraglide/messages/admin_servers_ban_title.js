/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown> }} Admin_Servers_Ban_TitleInputs */

const en_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ban the address of ${i?.name}?`)
};

const es_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`¿Bloquear la dirección de ${i?.name}?`)
};

const de_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Adresse von ${i?.name} sperren?`)
};

const fr_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Bannir l’adresse de ${i?.name} ?`)
};

const it_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Bannare l’indirizzo di ${i?.name}?`)
};

const nl_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Het adres van ${i?.name} verbannen?`)
};

const pl_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zablokować adres serwera ${i?.name}?`)
};

const pt_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Bloquear o endereço de ${i?.name}?`)
};

const ru_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Заблокировать адрес сервера ${i?.name}?`)
};

const sv_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Spärra adressen för ${i?.name}?`)
};

const tr_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} sunucusunun adresi yasaklansın mı?`)
};

const zh_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`要封禁 ${i?.name} 的地址吗？`)
};

const ja_admin_servers_ban_title = /** @type {(inputs: Admin_Servers_Ban_TitleInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} のアドレスを禁止しますか?`)
};

/**
* | output |
* | --- |
* | "Ban the address of {name}?" |
*
* @param {Admin_Servers_Ban_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_ban_title = /** @type {((inputs: Admin_Servers_Ban_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Ban_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_ban_title(inputs)
	if (locale === "de") return de_admin_servers_ban_title(inputs)
	if (locale === "fr") return fr_admin_servers_ban_title(inputs)
	if (locale === "it") return it_admin_servers_ban_title(inputs)
	if (locale === "nl") return nl_admin_servers_ban_title(inputs)
	if (locale === "pl") return pl_admin_servers_ban_title(inputs)
	if (locale === "pt") return pt_admin_servers_ban_title(inputs)
	if (locale === "ru") return ru_admin_servers_ban_title(inputs)
	if (locale === "sv") return sv_admin_servers_ban_title(inputs)
	if (locale === "tr") return tr_admin_servers_ban_title(inputs)
	if (locale === "zh") return zh_admin_servers_ban_title(inputs)
	if (locale === "ja") return ja_admin_servers_ban_title(inputs)
	return en_admin_servers_ban_title(inputs)
});
