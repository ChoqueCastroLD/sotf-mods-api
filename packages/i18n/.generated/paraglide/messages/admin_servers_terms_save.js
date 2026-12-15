/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Terms_SaveInputs */

const en_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Save words`)
};

const es_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guardar palabras`)
};

const de_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wörter speichern`)
};

const fr_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enregistrer les mots`)
};

const it_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Salva parole`)
};

const nl_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Woorden opslaan`)
};

const pl_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zapisz słowa`)
};

const pt_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Salvar palavras`)
};

const ru_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохранить слова`)
};

const sv_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spara ord`)
};

const tr_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kelimeleri kaydet`)
};

const zh_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`保存词语`)
};

const ja_admin_servers_terms_save = /** @type {(inputs: Admin_Servers_Terms_SaveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ワードを保存`)
};

/**
* | output |
* | --- |
* | "Save words" |
*
* @param {Admin_Servers_Terms_SaveInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_terms_save = /** @type {((inputs?: Admin_Servers_Terms_SaveInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Terms_SaveInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_terms_save(inputs)
	if (locale === "de") return de_admin_servers_terms_save(inputs)
	if (locale === "fr") return fr_admin_servers_terms_save(inputs)
	if (locale === "it") return it_admin_servers_terms_save(inputs)
	if (locale === "nl") return nl_admin_servers_terms_save(inputs)
	if (locale === "pl") return pl_admin_servers_terms_save(inputs)
	if (locale === "pt") return pt_admin_servers_terms_save(inputs)
	if (locale === "ru") return ru_admin_servers_terms_save(inputs)
	if (locale === "sv") return sv_admin_servers_terms_save(inputs)
	if (locale === "tr") return tr_admin_servers_terms_save(inputs)
	if (locale === "zh") return zh_admin_servers_terms_save(inputs)
	if (locale === "ja") return ja_admin_servers_terms_save(inputs)
	return en_admin_servers_terms_save(inputs)
});
