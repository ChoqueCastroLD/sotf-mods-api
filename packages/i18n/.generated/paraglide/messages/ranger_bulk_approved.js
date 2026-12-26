/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Ranger_Bulk_ApprovedInputs */

const en_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Approved: ${i?.count}`)
};

const es_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aprobados: ${i?.count}`)
};

const de_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Freigegeben: ${i?.count}`)
};

const fr_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Approuvés : ${i?.count}`)
};

const it_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Approvati: ${i?.count}`)
};

const nl_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Goedgekeurd: ${i?.count}`)
};

const pl_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zatwierdzone: ${i?.count}`)
};

const pt_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aprovados: ${i?.count}`)
};

const ru_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Одобрено: ${i?.count}`)
};

const sv_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Godkända: ${i?.count}`)
};

const tr_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Onaylandı: ${i?.count}`)
};

const zh_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`已批准：${i?.count}`)
};

const ja_ranger_bulk_approved = /** @type {(inputs: Ranger_Bulk_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`承認しました：${i?.count}`)
};

/**
* | output |
* | --- |
* | "Approved: {count}" |
*
* @param {Ranger_Bulk_ApprovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_bulk_approved = /** @type {((inputs: Ranger_Bulk_ApprovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_ApprovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_bulk_approved(inputs)
	if (locale === "de") return de_ranger_bulk_approved(inputs)
	if (locale === "fr") return fr_ranger_bulk_approved(inputs)
	if (locale === "it") return it_ranger_bulk_approved(inputs)
	if (locale === "nl") return nl_ranger_bulk_approved(inputs)
	if (locale === "pl") return pl_ranger_bulk_approved(inputs)
	if (locale === "pt") return pt_ranger_bulk_approved(inputs)
	if (locale === "ru") return ru_ranger_bulk_approved(inputs)
	if (locale === "sv") return sv_ranger_bulk_approved(inputs)
	if (locale === "tr") return tr_ranger_bulk_approved(inputs)
	if (locale === "zh") return zh_ranger_bulk_approved(inputs)
	if (locale === "ja") return ja_ranger_bulk_approved(inputs)
	return en_ranger_bulk_approved(inputs)
});
