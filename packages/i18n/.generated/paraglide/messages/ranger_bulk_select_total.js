/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ total: NonNullable<unknown> }} Ranger_Bulk_Select_TotalInputs */

const en_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Select all ${i?.total}`)
};

const es_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Seleccionar los ${i?.total}`)
};

const de_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Alle ${i?.total} auswählen`)
};

const fr_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Tout sélectionner (${i?.total})`)
};

const it_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Seleziona tutti e ${i?.total}`)
};

const nl_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Alle ${i?.total} selecteren`)
};

const pl_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zaznacz wszystkie (${i?.total})`)
};

const pt_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Selecionar todos os ${i?.total}`)
};

const ru_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Выбрать все (${i?.total})`)
};

const sv_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Markera alla ${i?.total}`)
};

const tr_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Tümünü seç (${i?.total})`)
};

const zh_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`选择全部 ${i?.total} 项`)
};

const ja_ranger_bulk_select_total = /** @type {(inputs: Ranger_Bulk_Select_TotalInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.total} 件すべてを選択`)
};

/**
* | output |
* | --- |
* | "Select all {total}" |
*
* @param {Ranger_Bulk_Select_TotalInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_bulk_select_total = /** @type {((inputs: Ranger_Bulk_Select_TotalInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_Select_TotalInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_bulk_select_total(inputs)
	if (locale === "de") return de_ranger_bulk_select_total(inputs)
	if (locale === "fr") return fr_ranger_bulk_select_total(inputs)
	if (locale === "it") return it_ranger_bulk_select_total(inputs)
	if (locale === "nl") return nl_ranger_bulk_select_total(inputs)
	if (locale === "pl") return pl_ranger_bulk_select_total(inputs)
	if (locale === "pt") return pt_ranger_bulk_select_total(inputs)
	if (locale === "ru") return ru_ranger_bulk_select_total(inputs)
	if (locale === "sv") return sv_ranger_bulk_select_total(inputs)
	if (locale === "tr") return tr_ranger_bulk_select_total(inputs)
	if (locale === "zh") return zh_ranger_bulk_select_total(inputs)
	if (locale === "ja") return ja_ranger_bulk_select_total(inputs)
	return en_ranger_bulk_select_total(inputs)
});
