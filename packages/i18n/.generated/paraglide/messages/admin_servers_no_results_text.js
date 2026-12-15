/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_No_Results_TextInputs */

const en_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Try other words or filters.`)
};

const es_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prueba con otras palabras o filtros.`)
};

const de_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Andere Wörter oder Filter versuchen.`)
};

const fr_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Essayez d’autres mots ou filtres.`)
};

const it_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prova altre parole o altri filtri.`)
};

const nl_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Probeer andere woorden of filters.`)
};

const pl_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spróbuj innych słów lub filtrów.`)
};

const pt_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tente outras palavras ou filtros.`)
};

const ru_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Попробуйте другие слова или фильтры.`)
};

const sv_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prova andra ord eller filter.`)
};

const tr_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başka kelimeler veya filtreler dene.`)
};

const zh_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`试试其他关键词或筛选条件。`)
};

const ja_admin_servers_no_results_text = /** @type {(inputs: Admin_Servers_No_Results_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`別の言葉や絞り込みを試してください。`)
};

/**
* | output |
* | --- |
* | "Try other words or filters." |
*
* @param {Admin_Servers_No_Results_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_no_results_text = /** @type {((inputs?: Admin_Servers_No_Results_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_No_Results_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_no_results_text(inputs)
	if (locale === "de") return de_admin_servers_no_results_text(inputs)
	if (locale === "fr") return fr_admin_servers_no_results_text(inputs)
	if (locale === "it") return it_admin_servers_no_results_text(inputs)
	if (locale === "nl") return nl_admin_servers_no_results_text(inputs)
	if (locale === "pl") return pl_admin_servers_no_results_text(inputs)
	if (locale === "pt") return pt_admin_servers_no_results_text(inputs)
	if (locale === "ru") return ru_admin_servers_no_results_text(inputs)
	if (locale === "sv") return sv_admin_servers_no_results_text(inputs)
	if (locale === "tr") return tr_admin_servers_no_results_text(inputs)
	if (locale === "zh") return zh_admin_servers_no_results_text(inputs)
	if (locale === "ja") return ja_admin_servers_no_results_text(inputs)
	return en_admin_servers_no_results_text(inputs)
});
