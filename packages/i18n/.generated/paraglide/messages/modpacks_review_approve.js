/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Review_ApproveInputs */

const en_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Publish again`)
};

const es_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Volver a publicar`)
};

const de_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wieder veröffentlichen`)
};

const fr_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Republier`)
};

const it_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pubblica di nuovo`)
};

const nl_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Opnieuw publiceren`)
};

const pl_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Opublikuj ponownie`)
};

const pt_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Publicar novamente`)
};

const ru_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Опубликовать снова`)
};

const sv_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Publicera igen`)
};

const tr_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yeniden yayınla`)
};

const zh_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`重新发布`)
};

const ja_modpacks_review_approve = /** @type {(inputs: Modpacks_Review_ApproveInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`再公開`)
};

/**
* | output |
* | --- |
* | "Publish again" |
*
* @param {Modpacks_Review_ApproveInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_review_approve = /** @type {((inputs?: Modpacks_Review_ApproveInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Review_ApproveInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_review_approve(inputs)
	if (locale === "de") return de_modpacks_review_approve(inputs)
	if (locale === "fr") return fr_modpacks_review_approve(inputs)
	if (locale === "it") return it_modpacks_review_approve(inputs)
	if (locale === "nl") return nl_modpacks_review_approve(inputs)
	if (locale === "pl") return pl_modpacks_review_approve(inputs)
	if (locale === "pt") return pt_modpacks_review_approve(inputs)
	if (locale === "ru") return ru_modpacks_review_approve(inputs)
	if (locale === "sv") return sv_modpacks_review_approve(inputs)
	if (locale === "tr") return tr_modpacks_review_approve(inputs)
	if (locale === "zh") return zh_modpacks_review_approve(inputs)
	if (locale === "ja") return ja_modpacks_review_approve(inputs)
	return en_modpacks_review_approve(inputs)
});
