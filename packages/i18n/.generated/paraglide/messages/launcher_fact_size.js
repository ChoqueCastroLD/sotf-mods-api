/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ size: NonNullable<unknown> }} Launcher_Fact_SizeInputs */

const en_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.size} MB zip`)
};

const es_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip de ${i?.size} MB`)
};

const de_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip mit ${i?.size} MB`)
};

const fr_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip de ${i?.size} Mo`)
};

const it_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip da ${i?.size} MB`)
};

const nl_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip van ${i?.size} MB`)
};

const pl_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip, ${i?.size} MB`)
};

const pt_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip de ${i?.size} MB`)
};

const ru_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip, ${i?.size} МБ`)
};

const sv_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zip på ${i?.size} MB`)
};

const tr_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.size} MB zip`)
};

const zh_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.size} MB zip 压缩包`)
};

const ja_launcher_fact_size = /** @type {(inputs: Launcher_Fact_SizeInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.size} MB の zip`)
};

/**
* | output |
* | --- |
* | "{size} MB zip" |
*
* @param {Launcher_Fact_SizeInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_fact_size = /** @type {((inputs: Launcher_Fact_SizeInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Fact_SizeInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_fact_size(inputs)
	if (locale === "de") return de_launcher_fact_size(inputs)
	if (locale === "fr") return fr_launcher_fact_size(inputs)
	if (locale === "it") return it_launcher_fact_size(inputs)
	if (locale === "nl") return nl_launcher_fact_size(inputs)
	if (locale === "pl") return pl_launcher_fact_size(inputs)
	if (locale === "pt") return pt_launcher_fact_size(inputs)
	if (locale === "ru") return ru_launcher_fact_size(inputs)
	if (locale === "sv") return sv_launcher_fact_size(inputs)
	if (locale === "tr") return tr_launcher_fact_size(inputs)
	if (locale === "zh") return zh_launcher_fact_size(inputs)
	if (locale === "ja") return ja_launcher_fact_size(inputs)
	return en_launcher_fact_size(inputs)
});
