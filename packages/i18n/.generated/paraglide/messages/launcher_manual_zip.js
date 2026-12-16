/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Manual_ZipInputs */

const en_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip on GitHub`)
};

const es_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip en GitHub`)
};

const de_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip auf GitHub`)
};

const fr_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip sur GitHub`)
};

const it_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip su GitHub`)
};

const nl_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip op GitHub`)
};

const pl_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip na GitHub`)
};

const pt_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip no GitHub`)
};

const ru_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip на GitHub`)
};

const sv_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zip på GitHub`)
};

const tr_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub'da zip`)
};

const zh_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub 上的 zip`)
};

const ja_launcher_manual_zip = /** @type {(inputs: Launcher_Manual_ZipInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub の zip`)
};

/**
* | output |
* | --- |
* | "Zip on GitHub" |
*
* @param {Launcher_Manual_ZipInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_manual_zip = /** @type {((inputs?: Launcher_Manual_ZipInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Manual_ZipInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_manual_zip(inputs)
	if (locale === "de") return de_launcher_manual_zip(inputs)
	if (locale === "fr") return fr_launcher_manual_zip(inputs)
	if (locale === "it") return it_launcher_manual_zip(inputs)
	if (locale === "nl") return nl_launcher_manual_zip(inputs)
	if (locale === "pl") return pl_launcher_manual_zip(inputs)
	if (locale === "pt") return pt_launcher_manual_zip(inputs)
	if (locale === "ru") return ru_launcher_manual_zip(inputs)
	if (locale === "sv") return sv_launcher_manual_zip(inputs)
	if (locale === "tr") return tr_launcher_manual_zip(inputs)
	if (locale === "zh") return zh_launcher_manual_zip(inputs)
	if (locale === "ja") return ja_launcher_manual_zip(inputs)
	return en_launcher_manual_zip(inputs)
});
