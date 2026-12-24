/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Upload_Severity_NoticeInputs */

const en_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tip`)
};

const es_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consejo`)
};

const de_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipp`)
};

const fr_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Conseil`)
};

const it_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consiglio`)
};

const nl_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tip`)
};

const pl_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wskazówka`)
};

const pt_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dica`)
};

const ru_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Совет`)
};

const sv_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tips`)
};

const tr_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İpucu`)
};

const zh_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`提示`)
};

const ja_upload_severity_notice = /** @type {(inputs: Upload_Severity_NoticeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ヒント`)
};

/**
* | output |
* | --- |
* | "Tip" |
*
* @param {Upload_Severity_NoticeInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const upload_severity_notice = /** @type {((inputs?: Upload_Severity_NoticeInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Severity_NoticeInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_upload_severity_notice(inputs)
	if (locale === "de") return de_upload_severity_notice(inputs)
	if (locale === "fr") return fr_upload_severity_notice(inputs)
	if (locale === "it") return it_upload_severity_notice(inputs)
	if (locale === "nl") return nl_upload_severity_notice(inputs)
	if (locale === "pl") return pl_upload_severity_notice(inputs)
	if (locale === "pt") return pt_upload_severity_notice(inputs)
	if (locale === "ru") return ru_upload_severity_notice(inputs)
	if (locale === "sv") return sv_upload_severity_notice(inputs)
	if (locale === "tr") return tr_upload_severity_notice(inputs)
	if (locale === "zh") return zh_upload_severity_notice(inputs)
	if (locale === "ja") return ja_upload_severity_notice(inputs)
	return en_upload_severity_notice(inputs)
});
