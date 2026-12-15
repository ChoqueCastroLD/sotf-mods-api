/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Save_FailedInputs */

const en_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not update the server`)
};

const es_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudo actualizar el servidor`)
};

const de_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Der Server konnte nicht aktualisiert werden`)
};

const fr_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible de mettre à jour le serveur`)
};

const it_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile aggiornare il server`)
};

const nl_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De server kon niet worden bijgewerkt`)
};

const pl_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się zaktualizować serwera`)
};

const pt_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível atualizar o servidor`)
};

const ru_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить сервер`)
};

const sv_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Det gick inte att uppdatera servern`)
};

const tr_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sunucu güncellenemedi`)
};

const zh_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法更新服务器`)
};

const ja_admin_servers_save_failed = /** @type {(inputs: Admin_Servers_Save_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サーバーを更新できませんでした`)
};

/**
* | output |
* | --- |
* | "Could not update the server" |
*
* @param {Admin_Servers_Save_FailedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_save_failed = /** @type {((inputs?: Admin_Servers_Save_FailedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Save_FailedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_save_failed(inputs)
	if (locale === "de") return de_admin_servers_save_failed(inputs)
	if (locale === "fr") return fr_admin_servers_save_failed(inputs)
	if (locale === "it") return it_admin_servers_save_failed(inputs)
	if (locale === "nl") return nl_admin_servers_save_failed(inputs)
	if (locale === "pl") return pl_admin_servers_save_failed(inputs)
	if (locale === "pt") return pt_admin_servers_save_failed(inputs)
	if (locale === "ru") return ru_admin_servers_save_failed(inputs)
	if (locale === "sv") return sv_admin_servers_save_failed(inputs)
	if (locale === "tr") return tr_admin_servers_save_failed(inputs)
	if (locale === "zh") return zh_admin_servers_save_failed(inputs)
	if (locale === "ja") return ja_admin_servers_save_failed(inputs)
	return en_admin_servers_save_failed(inputs)
});
