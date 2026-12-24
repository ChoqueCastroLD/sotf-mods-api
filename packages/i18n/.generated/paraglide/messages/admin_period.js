/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ start: NonNullable<unknown>, end: NonNullable<unknown> }} Admin_PeriodInputs */

const en_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} to ${i?.end}`)
};

const es_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} a ${i?.end}`)
};

const de_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} bis ${i?.end}`)
};

const fr_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} à ${i?.end}`)
};

const it_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} a ${i?.end}`)
};

const nl_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} tot ${i?.end}`)
};

const pl_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} do ${i?.end}`)
};

const pt_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} a ${i?.end}`)
};

const ru_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`с ${i?.start} по ${i?.end}`)
};

const sv_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} till ${i?.end}`)
};

const tr_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} ile ${i?.end}`)
};

const zh_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} 至 ${i?.end}`)
};

const ja_admin_period = /** @type {(inputs: Admin_PeriodInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.start} から ${i?.end}`)
};

/**
* | output |
* | --- |
* | "{start} to {end}" |
*
* @param {Admin_PeriodInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_period = /** @type {((inputs: Admin_PeriodInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_PeriodInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_period(inputs)
	if (locale === "de") return de_admin_period(inputs)
	if (locale === "fr") return fr_admin_period(inputs)
	if (locale === "it") return it_admin_period(inputs)
	if (locale === "nl") return nl_admin_period(inputs)
	if (locale === "pl") return pl_admin_period(inputs)
	if (locale === "pt") return pt_admin_period(inputs)
	if (locale === "ru") return ru_admin_period(inputs)
	if (locale === "sv") return sv_admin_period(inputs)
	if (locale === "tr") return tr_admin_period(inputs)
	if (locale === "zh") return zh_admin_period(inputs)
	if (locale === "ja") return ja_admin_period(inputs)
	return en_admin_period(inputs)
});
