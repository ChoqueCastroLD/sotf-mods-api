/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Fact_RedloaderInputs */

const en_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Built on RedLoader 0.8.6`)
};

const es_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Basado en RedLoader 0.8.6`)
};

const de_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Basiert auf RedLoader 0.8.6`)
};

const fr_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Basé sur RedLoader 0.8.6`)
};

const it_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Basato su RedLoader 0.8.6`)
};

const nl_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gebouwd op RedLoader 0.8.6`)
};

const pl_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oparty na RedLoader 0.8.6`)
};

const pt_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Feito com base no RedLoader 0.8.6`)
};

const ru_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Основан на RedLoader 0.8.6`)
};

const sv_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Byggd på RedLoader 0.8.6`)
};

const tr_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`RedLoader 0.8.6 üzerine kurulu`)
};

const zh_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`基于 RedLoader 0.8.6`)
};

const ja_launcher_fact_redloader = /** @type {(inputs: Launcher_Fact_RedloaderInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`RedLoader 0.8.6 ベース`)
};

/**
* | output |
* | --- |
* | "Built on RedLoader 0.8.6" |
*
* @param {Launcher_Fact_RedloaderInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_fact_redloader = /** @type {((inputs?: Launcher_Fact_RedloaderInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Fact_RedloaderInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_fact_redloader(inputs)
	if (locale === "de") return de_launcher_fact_redloader(inputs)
	if (locale === "fr") return fr_launcher_fact_redloader(inputs)
	if (locale === "it") return it_launcher_fact_redloader(inputs)
	if (locale === "nl") return nl_launcher_fact_redloader(inputs)
	if (locale === "pl") return pl_launcher_fact_redloader(inputs)
	if (locale === "pt") return pt_launcher_fact_redloader(inputs)
	if (locale === "ru") return ru_launcher_fact_redloader(inputs)
	if (locale === "sv") return sv_launcher_fact_redloader(inputs)
	if (locale === "tr") return tr_launcher_fact_redloader(inputs)
	if (locale === "zh") return zh_launcher_fact_redloader(inputs)
	if (locale === "ja") return ja_launcher_fact_redloader(inputs)
	return en_launcher_fact_redloader(inputs)
});
