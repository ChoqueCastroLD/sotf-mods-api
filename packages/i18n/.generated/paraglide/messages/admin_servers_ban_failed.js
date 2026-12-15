/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Ban_FailedInputs */

const en_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not change the ban`)
};

const es_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudo cambiar el bloqueo`)
};

const de_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Die Sperre konnte nicht geändert werden`)
};

const fr_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible de modifier le bannissement`)
};

const it_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile modificare il ban`)
};

const nl_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De ban kon niet worden gewijzigd`)
};

const pl_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się zmienić blokady`)
};

const pt_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível alterar o bloqueio`)
};

const ru_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось изменить блокировку`)
};

const sv_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att ändra spärren`)
};

const tr_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasak değiştirilemedi`)
};

const zh_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法更改封禁`)
};

const ja_admin_servers_ban_failed = /** @type {(inputs: Admin_Servers_Ban_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止を変更できませんでした`)
};

/**
* | output |
* | --- |
* | "Could not change the ban" |
*
* @param {Admin_Servers_Ban_FailedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_ban_failed = /** @type {((inputs?: Admin_Servers_Ban_FailedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Ban_FailedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_ban_failed(inputs)
	if (locale === "de") return de_admin_servers_ban_failed(inputs)
	if (locale === "fr") return fr_admin_servers_ban_failed(inputs)
	if (locale === "it") return it_admin_servers_ban_failed(inputs)
	if (locale === "nl") return nl_admin_servers_ban_failed(inputs)
	if (locale === "pl") return pl_admin_servers_ban_failed(inputs)
	if (locale === "pt") return pt_admin_servers_ban_failed(inputs)
	if (locale === "ru") return ru_admin_servers_ban_failed(inputs)
	if (locale === "sv") return sv_admin_servers_ban_failed(inputs)
	if (locale === "tr") return tr_admin_servers_ban_failed(inputs)
	if (locale === "zh") return zh_admin_servers_ban_failed(inputs)
	if (locale === "ja") return ja_admin_servers_ban_failed(inputs)
	return en_admin_servers_ban_failed(inputs)
});
