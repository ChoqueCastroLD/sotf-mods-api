/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ui_Domain_Badge_OutdatedInputs */

const en_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Outdated`)
};

const es_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Desactualizado`)
};

const de_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Veraltet`)
};

const fr_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Obsolète`)
};

const it_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Obsoleto`)
};

const nl_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verouderd`)
};

const pl_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nieaktualny`)
};

const pt_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Desatualizado`)
};

const ru_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Устарел`)
};

const sv_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Föråldrad`)
};

const tr_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Güncel değil`)
};

const zh_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已过时`)
};

const ja_ui_domain_badge_outdated = /** @type {(inputs: Ui_Domain_Badge_OutdatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`非対応`)
};

/**
* | output |
* | --- |
* | "Outdated" |
*
* @param {Ui_Domain_Badge_OutdatedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ui_domain_badge_outdated = /** @type {((inputs?: Ui_Domain_Badge_OutdatedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ui_Domain_Badge_OutdatedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ui_domain_badge_outdated(inputs)
	if (locale === "de") return de_ui_domain_badge_outdated(inputs)
	if (locale === "fr") return fr_ui_domain_badge_outdated(inputs)
	if (locale === "it") return it_ui_domain_badge_outdated(inputs)
	if (locale === "nl") return nl_ui_domain_badge_outdated(inputs)
	if (locale === "pl") return pl_ui_domain_badge_outdated(inputs)
	if (locale === "pt") return pt_ui_domain_badge_outdated(inputs)
	if (locale === "ru") return ru_ui_domain_badge_outdated(inputs)
	if (locale === "sv") return sv_ui_domain_badge_outdated(inputs)
	if (locale === "tr") return tr_ui_domain_badge_outdated(inputs)
	if (locale === "zh") return zh_ui_domain_badge_outdated(inputs)
	if (locale === "ja") return ja_ui_domain_badge_outdated(inputs)
	return en_ui_domain_badge_outdated(inputs)
});
