/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_SourceInputs */

const en_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Source code`)
};

const es_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Código fuente`)
};

const de_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Quellcode`)
};

const fr_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Code source`)
};

const it_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Codice sorgente`)
};

const nl_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Broncode`)
};

const pl_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kod źródłowy`)
};

const pt_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Código-fonte`)
};

const ru_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Исходный код`)
};

const sv_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Källkod`)
};

const tr_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kaynak kodu`)
};

const zh_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`源代码`)
};

const ja_launcher_source = /** @type {(inputs: Launcher_SourceInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ソースコード`)
};

/**
* | output |
* | --- |
* | "Source code" |
*
* @param {Launcher_SourceInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_source = /** @type {((inputs?: Launcher_SourceInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_SourceInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_source(inputs)
	if (locale === "de") return de_launcher_source(inputs)
	if (locale === "fr") return fr_launcher_source(inputs)
	if (locale === "it") return it_launcher_source(inputs)
	if (locale === "nl") return nl_launcher_source(inputs)
	if (locale === "pl") return pl_launcher_source(inputs)
	if (locale === "pt") return pt_launcher_source(inputs)
	if (locale === "ru") return ru_launcher_source(inputs)
	if (locale === "sv") return sv_launcher_source(inputs)
	if (locale === "tr") return tr_launcher_source(inputs)
	if (locale === "zh") return zh_launcher_source(inputs)
	if (locale === "ja") return ja_launcher_source(inputs)
	return en_launcher_source(inputs)
});
