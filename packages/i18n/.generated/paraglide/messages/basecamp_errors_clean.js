/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Errors_CleanInputs */

const en_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No errors from this mod. Nice work.`)
};

const es_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sin errores de este mod. Buen trabajo.`)
};

const de_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Keine Fehler durch diesen Mod. Gute Arbeit.`)
};

const fr_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucune erreur de ce mod. Bon travail.`)
};

const it_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nessun errore da questa mod. Ottimo lavoro.`)
};

const nl_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geen fouten door deze mod. Goed gedaan.`)
};

const pl_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Brak błędów z tego moda. Dobra robota.`)
};

const pt_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nenhum erro deste mod. Bom trabalho.`)
};

const ru_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибок этого мода нет. Отличная работа.`)
};

const sv_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga fel från modden. Bra jobbat.`)
};

const tr_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu moddan hata yok. Eline sağlık.`)
};

const zh_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`该模组没有错误，做得好。`)
};

const ja_basecamp_errors_clean = /** @type {(inputs: Basecamp_Errors_CleanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`この MOD のエラーはありません。お見事です。`)
};

/**
* | output |
* | --- |
* | "No errors from this mod. Nice work." |
*
* @param {Basecamp_Errors_CleanInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_errors_clean = /** @type {((inputs?: Basecamp_Errors_CleanInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_CleanInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_errors_clean(inputs)
	if (locale === "de") return de_basecamp_errors_clean(inputs)
	if (locale === "fr") return fr_basecamp_errors_clean(inputs)
	if (locale === "it") return it_basecamp_errors_clean(inputs)
	if (locale === "nl") return nl_basecamp_errors_clean(inputs)
	if (locale === "pl") return pl_basecamp_errors_clean(inputs)
	if (locale === "pt") return pt_basecamp_errors_clean(inputs)
	if (locale === "ru") return ru_basecamp_errors_clean(inputs)
	if (locale === "sv") return sv_basecamp_errors_clean(inputs)
	if (locale === "tr") return tr_basecamp_errors_clean(inputs)
	if (locale === "zh") return zh_basecamp_errors_clean(inputs)
	if (locale === "ja") return ja_basecamp_errors_clean(inputs)
	return en_basecamp_errors_clean(inputs)
});
