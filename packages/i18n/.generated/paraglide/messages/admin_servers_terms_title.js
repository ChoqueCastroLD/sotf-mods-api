/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Terms_TitleInputs */

const en_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Blocked words`)
};

const es_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Palabras bloqueadas`)
};

const de_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gesperrte Wörter`)
};

const fr_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mots bloqués`)
};

const it_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parole bloccate`)
};

const nl_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geblokkeerde woorden`)
};

const pl_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zablokowane słowa`)
};

const pt_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Palavras bloqueadas`)
};

const ru_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запрещённые слова`)
};

const sv_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spärrade ord`)
};

const tr_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yasaklı kelimeler`)
};

const zh_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`屏蔽词`)
};

const ja_admin_servers_terms_title = /** @type {(inputs: Admin_Servers_Terms_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`禁止ワード`)
};

/**
* | output |
* | --- |
* | "Blocked words" |
*
* @param {Admin_Servers_Terms_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_terms_title = /** @type {((inputs?: Admin_Servers_Terms_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Terms_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_terms_title(inputs)
	if (locale === "de") return de_admin_servers_terms_title(inputs)
	if (locale === "fr") return fr_admin_servers_terms_title(inputs)
	if (locale === "it") return it_admin_servers_terms_title(inputs)
	if (locale === "nl") return nl_admin_servers_terms_title(inputs)
	if (locale === "pl") return pl_admin_servers_terms_title(inputs)
	if (locale === "pt") return pt_admin_servers_terms_title(inputs)
	if (locale === "ru") return ru_admin_servers_terms_title(inputs)
	if (locale === "sv") return sv_admin_servers_terms_title(inputs)
	if (locale === "tr") return tr_admin_servers_terms_title(inputs)
	if (locale === "zh") return zh_admin_servers_terms_title(inputs)
	if (locale === "ja") return ja_admin_servers_terms_title(inputs)
	return en_admin_servers_terms_title(inputs)
});
