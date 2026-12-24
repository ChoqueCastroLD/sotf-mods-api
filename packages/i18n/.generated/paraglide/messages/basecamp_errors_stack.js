/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Errors_StackInputs */

const en_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Show the log`)
};

const es_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ver el registro`)
};

const de_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log anzeigen`)
};

const fr_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Voir le journal`)
};

const it_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mostra il log`)
};

const nl_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log tonen`)
};

const pl_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pokaż log`)
};

const pt_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ver o log`)
};

const ru_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать лог`)
};

const sv_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa loggen`)
};

const tr_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Günlüğü göster`)
};

const zh_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`查看日志`)
};

const ja_basecamp_errors_stack = /** @type {(inputs: Basecamp_Errors_StackInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ログを表示`)
};

/**
* | output |
* | --- |
* | "Show the log" |
*
* @param {Basecamp_Errors_StackInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_stack = /** @type {((inputs?: Basecamp_Errors_StackInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_StackInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_stack(inputs)
	if (locale === "de") return de_basecamp_errors_stack(inputs)
	if (locale === "fr") return fr_basecamp_errors_stack(inputs)
	if (locale === "it") return it_basecamp_errors_stack(inputs)
	if (locale === "nl") return nl_basecamp_errors_stack(inputs)
	if (locale === "pl") return pl_basecamp_errors_stack(inputs)
	if (locale === "pt") return pt_basecamp_errors_stack(inputs)
	if (locale === "ru") return ru_basecamp_errors_stack(inputs)
	if (locale === "sv") return sv_basecamp_errors_stack(inputs)
	if (locale === "tr") return tr_basecamp_errors_stack(inputs)
	if (locale === "zh") return zh_basecamp_errors_stack(inputs)
	if (locale === "ja") return ja_basecamp_errors_stack(inputs)
	return en_basecamp_errors_stack(inputs)
});
