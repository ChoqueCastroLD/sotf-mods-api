/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ version: NonNullable<unknown> }} Launcher_Fact_VersionInputs */

const en_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Version ${i?.version}`)
};

const es_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versión ${i?.version}`)
};

const de_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Version ${i?.version}`)
};

const fr_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Version ${i?.version}`)
};

const it_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versione ${i?.version}`)
};

const nl_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versie ${i?.version}`)
};

const pl_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Wersja ${i?.version}`)
};

const pt_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Versão ${i?.version}`)
};

const ru_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Версия ${i?.version}`)
};

const sv_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Version ${i?.version}`)
};

const tr_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Sürüm ${i?.version}`)
};

const zh_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`版本 ${i?.version}`)
};

const ja_launcher_fact_version = /** @type {(inputs: Launcher_Fact_VersionInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`バージョン ${i?.version}`)
};

/**
* | output |
* | --- |
* | "Version {version}" |
*
* @param {Launcher_Fact_VersionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_fact_version = /** @type {((inputs: Launcher_Fact_VersionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Fact_VersionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_fact_version(inputs)
	if (locale === "de") return de_launcher_fact_version(inputs)
	if (locale === "fr") return fr_launcher_fact_version(inputs)
	if (locale === "it") return it_launcher_fact_version(inputs)
	if (locale === "nl") return nl_launcher_fact_version(inputs)
	if (locale === "pl") return pl_launcher_fact_version(inputs)
	if (locale === "pt") return pt_launcher_fact_version(inputs)
	if (locale === "ru") return ru_launcher_fact_version(inputs)
	if (locale === "sv") return sv_launcher_fact_version(inputs)
	if (locale === "tr") return tr_launcher_fact_version(inputs)
	if (locale === "zh") return zh_launcher_fact_version(inputs)
	if (locale === "ja") return ja_launcher_fact_version(inputs)
	return en_launcher_fact_version(inputs)
});
