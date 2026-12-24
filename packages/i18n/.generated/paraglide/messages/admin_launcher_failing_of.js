/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ affected: NonNullable<unknown>, installs: NonNullable<unknown> }} Admin_Launcher_Failing_OfInputs */

const en_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} of ${i?.installs}`)
};

const es_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} de ${i?.installs}`)
};

const de_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} von ${i?.installs}`)
};

const fr_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} sur ${i?.installs}`)
};

const it_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} su ${i?.installs}`)
};

const nl_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} van ${i?.installs}`)
};

const pl_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} z ${i?.installs}`)
};

const pt_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} de ${i?.installs}`)
};

const ru_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} из ${i?.installs}`)
};

const sv_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} av ${i?.installs}`)
};

const tr_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} / ${i?.installs}`)
};

const zh_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} / ${i?.installs}`)
};

const ja_admin_launcher_failing_of = /** @type {(inputs: Admin_Launcher_Failing_OfInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.affected} / ${i?.installs}`)
};

/**
* | output |
* | --- |
* | "{affected} of {installs}" |
*
* @param {Admin_Launcher_Failing_OfInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_failing_of = /** @type {((inputs: Admin_Launcher_Failing_OfInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_OfInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_failing_of(inputs)
	if (locale === "de") return de_admin_launcher_failing_of(inputs)
	if (locale === "fr") return fr_admin_launcher_failing_of(inputs)
	if (locale === "it") return it_admin_launcher_failing_of(inputs)
	if (locale === "nl") return nl_admin_launcher_failing_of(inputs)
	if (locale === "pl") return pl_admin_launcher_failing_of(inputs)
	if (locale === "pt") return pt_admin_launcher_failing_of(inputs)
	if (locale === "ru") return ru_admin_launcher_failing_of(inputs)
	if (locale === "sv") return sv_admin_launcher_failing_of(inputs)
	if (locale === "tr") return tr_admin_launcher_failing_of(inputs)
	if (locale === "zh") return zh_admin_launcher_failing_of(inputs)
	if (locale === "ja") return ja_admin_launcher_failing_of(inputs)
	return en_admin_launcher_failing_of(inputs)
});
