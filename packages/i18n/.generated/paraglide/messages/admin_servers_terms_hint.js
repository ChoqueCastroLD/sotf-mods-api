/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Terms_HintInputs */

const en_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`One word or phrase per line.`)
};

const es_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Una palabra o frase por línea.`)
};

const de_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Wort oder eine Wendung pro Zeile.`)
};

const fr_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un mot ou une expression par ligne.`)
};

const it_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Una parola o frase per riga.`)
};

const nl_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eén woord of zin per regel.`)
};

const pl_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jedno słowo lub wyrażenie w wierszu.`)
};

const pt_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uma palavra ou frase por linha.`)
};

const ru_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Одно слово или фраза на строку.`)
};

const sv_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ett ord eller en fras per rad.`)
};

const tr_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Her satıra bir kelime veya ifade.`)
};

const zh_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`每行一个词或短语。`)
};

const ja_admin_servers_terms_hint = /** @type {(inputs: Admin_Servers_Terms_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`1 行に 1 つの語句を入力します。`)
};

/**
* | output |
* | --- |
* | "One word or phrase per line." |
*
* @param {Admin_Servers_Terms_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_terms_hint = /** @type {((inputs?: Admin_Servers_Terms_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Terms_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_terms_hint(inputs)
	if (locale === "de") return de_admin_servers_terms_hint(inputs)
	if (locale === "fr") return fr_admin_servers_terms_hint(inputs)
	if (locale === "it") return it_admin_servers_terms_hint(inputs)
	if (locale === "nl") return nl_admin_servers_terms_hint(inputs)
	if (locale === "pl") return pl_admin_servers_terms_hint(inputs)
	if (locale === "pt") return pt_admin_servers_terms_hint(inputs)
	if (locale === "ru") return ru_admin_servers_terms_hint(inputs)
	if (locale === "sv") return sv_admin_servers_terms_hint(inputs)
	if (locale === "tr") return tr_admin_servers_terms_hint(inputs)
	if (locale === "zh") return zh_admin_servers_terms_hint(inputs)
	if (locale === "ja") return ja_admin_servers_terms_hint(inputs)
	return en_admin_servers_terms_hint(inputs)
});
