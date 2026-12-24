/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown> }} Modpacks_Review_UnapprovedInputs */

const en_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} was taken down`)
};

const es_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} se retiró del sitio`)
};

const de_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} wurde heruntergenommen`)
};

const fr_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} a été retiré`)
};

const it_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} è stato rimosso`)
};

const nl_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} is offline gehaald`)
};

const pl_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} został wycofany`)
};

const pt_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} foi retirado do site`)
};

const ru_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Модпак ${i?.name} снят с публикации`)
};

const sv_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} har tagits ner`)
};

const tr_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} kaldırıldı`)
};

const zh_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} 已下架`)
};

const ja_modpacks_review_unapproved = /** @type {(inputs: Modpacks_Review_UnapprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} を取り下げました`)
};

/**
* | output |
* | --- |
* | "{name} was taken down" |
*
* @param {Modpacks_Review_UnapprovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_review_unapproved = /** @type {((inputs: Modpacks_Review_UnapprovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Review_UnapprovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_review_unapproved(inputs)
	if (locale === "de") return de_modpacks_review_unapproved(inputs)
	if (locale === "fr") return fr_modpacks_review_unapproved(inputs)
	if (locale === "it") return it_modpacks_review_unapproved(inputs)
	if (locale === "nl") return nl_modpacks_review_unapproved(inputs)
	if (locale === "pl") return pl_modpacks_review_unapproved(inputs)
	if (locale === "pt") return pt_modpacks_review_unapproved(inputs)
	if (locale === "ru") return ru_modpacks_review_unapproved(inputs)
	if (locale === "sv") return sv_modpacks_review_unapproved(inputs)
	if (locale === "tr") return tr_modpacks_review_unapproved(inputs)
	if (locale === "zh") return zh_modpacks_review_unapproved(inputs)
	if (locale === "ja") return ja_modpacks_review_unapproved(inputs)
	return en_modpacks_review_unapproved(inputs)
});
