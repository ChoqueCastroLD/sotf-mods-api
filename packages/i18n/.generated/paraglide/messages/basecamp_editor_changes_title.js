/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Editor_Changes_TitleInputs */

const en_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A moderator asked for changes`)
};

const es_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un moderador pidió cambios`)
};

const de_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Moderator hat Änderungen angefordert`)
};

const fr_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un modérateur a demandé des modifications`)
};

const it_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un moderatore ha chiesto delle modifiche`)
};

const nl_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een moderator heeft om wijzigingen gevraagd`)
};

const pl_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moderator poprosił o zmiany`)
};

const pt_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um moderador pediu alterações`)
};

const ru_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модератор попросил внести изменения`)
};

const sv_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En moderator har bett om ändringar`)
};

const tr_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir moderatör değişiklik istedi`)
};

const zh_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`版主要求修改`)
};

const ja_basecamp_editor_changes_title = /** @type {(inputs: Basecamp_Editor_Changes_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`モデレーターが修正を求めています`)
};

/**
* | output |
* | --- |
* | "A moderator asked for changes" |
*
* @param {Basecamp_Editor_Changes_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_editor_changes_title = /** @type {((inputs?: Basecamp_Editor_Changes_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Editor_Changes_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_editor_changes_title(inputs)
	if (locale === "de") return de_basecamp_editor_changes_title(inputs)
	if (locale === "fr") return fr_basecamp_editor_changes_title(inputs)
	if (locale === "it") return it_basecamp_editor_changes_title(inputs)
	if (locale === "nl") return nl_basecamp_editor_changes_title(inputs)
	if (locale === "pl") return pl_basecamp_editor_changes_title(inputs)
	if (locale === "pt") return pt_basecamp_editor_changes_title(inputs)
	if (locale === "ru") return ru_basecamp_editor_changes_title(inputs)
	if (locale === "sv") return sv_basecamp_editor_changes_title(inputs)
	if (locale === "tr") return tr_basecamp_editor_changes_title(inputs)
	if (locale === "zh") return zh_basecamp_editor_changes_title(inputs)
	if (locale === "ja") return ja_basecamp_editor_changes_title(inputs)
	return en_basecamp_editor_changes_title(inputs)
});
