/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Missing_CtaInputs */

const en_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download it`)
};

const es_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Descárgalo`)
};

const de_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Herunterladen`)
};

const fr_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le télécharger`)
};

const it_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scaricalo`)
};

const nl_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download hem`)
};

const pl_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz`)
};

const pt_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixar`)
};

const ru_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачать`)
};

const sv_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ladda ned den`)
};

const tr_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İndir`)
};

const zh_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`下载`)
};

const ja_launcher_missing_cta = /** @type {(inputs: Launcher_Missing_CtaInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ダウンロード`)
};

/**
* | output |
* | --- |
* | "Download it" |
*
* @param {Launcher_Missing_CtaInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_missing_cta = /** @type {((inputs?: Launcher_Missing_CtaInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Missing_CtaInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_missing_cta(inputs)
	if (locale === "de") return de_launcher_missing_cta(inputs)
	if (locale === "fr") return fr_launcher_missing_cta(inputs)
	if (locale === "it") return it_launcher_missing_cta(inputs)
	if (locale === "nl") return nl_launcher_missing_cta(inputs)
	if (locale === "pl") return pl_launcher_missing_cta(inputs)
	if (locale === "pt") return pt_launcher_missing_cta(inputs)
	if (locale === "ru") return ru_launcher_missing_cta(inputs)
	if (locale === "sv") return sv_launcher_missing_cta(inputs)
	if (locale === "tr") return tr_launcher_missing_cta(inputs)
	if (locale === "zh") return zh_launcher_missing_cta(inputs)
	if (locale === "ja") return ja_launcher_missing_cta(inputs)
	return en_launcher_missing_cta(inputs)
});
