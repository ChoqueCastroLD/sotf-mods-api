/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Review_UnapproveInputs */

const en_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Take down`)
};

const es_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Retirar`)
};

const de_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Herunternehmen`)
};

const fr_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Retirer`)
};

const it_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rimuovi`)
};

const nl_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Offline halen`)
};

const pl_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wycofaj`)
};

const pt_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Retirar`)
};

const ru_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Снять с публикации`)
};

const sv_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta ner`)
};

const tr_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kaldır`)
};

const zh_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`下架`)
};

const ja_modpacks_review_unapprove = /** @type {(inputs: Modpacks_Review_UnapproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`取り下げる`)
};

/**
* | output |
* | --- |
* | "Take down" |
*
* @param {Modpacks_Review_UnapproveInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_review_unapprove = /** @type {((inputs?: Modpacks_Review_UnapproveInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Review_UnapproveInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_review_unapprove(inputs)
	if (locale === "de") return de_modpacks_review_unapprove(inputs)
	if (locale === "fr") return fr_modpacks_review_unapprove(inputs)
	if (locale === "it") return it_modpacks_review_unapprove(inputs)
	if (locale === "nl") return nl_modpacks_review_unapprove(inputs)
	if (locale === "pl") return pl_modpacks_review_unapprove(inputs)
	if (locale === "pt") return pt_modpacks_review_unapprove(inputs)
	if (locale === "ru") return ru_modpacks_review_unapprove(inputs)
	if (locale === "sv") return sv_modpacks_review_unapprove(inputs)
	if (locale === "tr") return tr_modpacks_review_unapprove(inputs)
	if (locale === "zh") return zh_modpacks_review_unapprove(inputs)
	if (locale === "ja") return ja_modpacks_review_unapprove(inputs)
	return en_modpacks_review_unapprove(inputs)
});
