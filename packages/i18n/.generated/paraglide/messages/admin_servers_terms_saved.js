/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Terms_SavedInputs */

const en_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blocked words saved`)
};

const es_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Palabras bloqueadas guardadas`)
};

const de_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gesperrte Wörter gespeichert`)
};

const fr_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mots bloqués enregistrés`)
};

const it_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parole bloccate salvate`)
};

const nl_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geblokkeerde woorden opgeslagen`)
};

const pl_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zapisano zablokowane słowa`)
};

const pt_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Palavras bloqueadas salvas`)
};

const ru_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запрещённые слова сохранены`)
};

const sv_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärrade ord sparade`)
};

const tr_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasaklı kelimeler kaydedildi`)
};

const zh_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已保存屏蔽词`)
};

const ja_admin_servers_terms_saved = /** @type {(inputs: Admin_Servers_Terms_SavedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止ワードを保存しました`)
};

/**
* | output |
* | --- |
* | "Blocked words saved" |
*
* @param {Admin_Servers_Terms_SavedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_terms_saved = /** @type {((inputs?: Admin_Servers_Terms_SavedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Terms_SavedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_terms_saved(inputs)
	if (locale === "de") return de_admin_servers_terms_saved(inputs)
	if (locale === "fr") return fr_admin_servers_terms_saved(inputs)
	if (locale === "it") return it_admin_servers_terms_saved(inputs)
	if (locale === "nl") return nl_admin_servers_terms_saved(inputs)
	if (locale === "pl") return pl_admin_servers_terms_saved(inputs)
	if (locale === "pt") return pt_admin_servers_terms_saved(inputs)
	if (locale === "ru") return ru_admin_servers_terms_saved(inputs)
	if (locale === "sv") return sv_admin_servers_terms_saved(inputs)
	if (locale === "tr") return tr_admin_servers_terms_saved(inputs)
	if (locale === "zh") return zh_admin_servers_terms_saved(inputs)
	if (locale === "ja") return ja_admin_servers_terms_saved(inputs)
	return en_admin_servers_terms_saved(inputs)
});
