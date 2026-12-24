/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ranger_Severity_NoticeInputs */

const en_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tip`)
};

const es_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consejo`)
};

const de_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipp`)
};

const fr_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Conseil`)
};

const it_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consiglio`)
};

const nl_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tip`)
};

const pl_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wskazówka`)
};

const pt_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dica`)
};

const ru_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Совет`)
};

const sv_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tips`)
};

const tr_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İpucu`)
};

const zh_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`提示`)
};

const ja_ranger_severity_notice = /** @type {(inputs: Ranger_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ヒント`)
};

/**
* | output |
* | --- |
* | "Tip" |
*
* @param {Ranger_Severity_NoticeInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_severity_notice = /** @type {((inputs?: Ranger_Severity_NoticeInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Severity_NoticeInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_severity_notice(inputs)
	if (locale === "de") return de_ranger_severity_notice(inputs)
	if (locale === "fr") return fr_ranger_severity_notice(inputs)
	if (locale === "it") return it_ranger_severity_notice(inputs)
	if (locale === "nl") return nl_ranger_severity_notice(inputs)
	if (locale === "pl") return pl_ranger_severity_notice(inputs)
	if (locale === "pt") return pt_ranger_severity_notice(inputs)
	if (locale === "ru") return ru_ranger_severity_notice(inputs)
	if (locale === "sv") return sv_ranger_severity_notice(inputs)
	if (locale === "tr") return tr_ranger_severity_notice(inputs)
	if (locale === "zh") return zh_ranger_severity_notice(inputs)
	if (locale === "ja") return ja_ranger_severity_notice(inputs)
	return en_ranger_severity_notice(inputs)
});
