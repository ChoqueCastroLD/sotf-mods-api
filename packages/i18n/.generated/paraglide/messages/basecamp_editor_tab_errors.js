/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Editor_Tab_ErrorsInputs */

const en_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errors`)
};

const es_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errores`)
};

const de_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fehler`)
};

const fr_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erreurs`)
};

const it_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errori`)
};

const nl_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fouten`)
};

const pl_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Błędy`)
};

const pt_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erros`)
};

const ru_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибки`)
};

const sv_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel`)
};

const tr_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hatalar`)
};

const zh_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`错误`)
};

const ja_basecamp_editor_tab_errors = /** @type {(inputs: Basecamp_Editor_Tab_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`エラー`)
};

/**
* | output |
* | --- |
* | "Errors" |
*
* @param {Basecamp_Editor_Tab_ErrorsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_editor_tab_errors = /** @type {((inputs?: Basecamp_Editor_Tab_ErrorsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Editor_Tab_ErrorsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_editor_tab_errors(inputs)
	if (locale === "de") return de_basecamp_editor_tab_errors(inputs)
	if (locale === "fr") return fr_basecamp_editor_tab_errors(inputs)
	if (locale === "it") return it_basecamp_editor_tab_errors(inputs)
	if (locale === "nl") return nl_basecamp_editor_tab_errors(inputs)
	if (locale === "pl") return pl_basecamp_editor_tab_errors(inputs)
	if (locale === "pt") return pt_basecamp_editor_tab_errors(inputs)
	if (locale === "ru") return ru_basecamp_editor_tab_errors(inputs)
	if (locale === "sv") return sv_basecamp_editor_tab_errors(inputs)
	if (locale === "tr") return tr_basecamp_editor_tab_errors(inputs)
	if (locale === "zh") return zh_basecamp_editor_tab_errors(inputs)
	if (locale === "ja") return ja_basecamp_editor_tab_errors(inputs)
	return en_basecamp_editor_tab_errors(inputs)
});
