/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Nav_ShortInputs */

const en_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const es_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const de_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const fr_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const it_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const nl_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const pl_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const pt_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const ru_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лаунчер`)
};

const sv_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const tr_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcı`)
};

const zh_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器`)
};

const ja_launcher_nav_short = /** @type {(inputs: Launcher_Nav_ShortInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャー`)
};

/**
* | output |
* | --- |
* | "Launcher" |
*
* @param {Launcher_Nav_ShortInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_nav_short = /** @type {((inputs?: Launcher_Nav_ShortInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Nav_ShortInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_nav_short(inputs)
	if (locale === "de") return de_launcher_nav_short(inputs)
	if (locale === "fr") return fr_launcher_nav_short(inputs)
	if (locale === "it") return it_launcher_nav_short(inputs)
	if (locale === "nl") return nl_launcher_nav_short(inputs)
	if (locale === "pl") return pl_launcher_nav_short(inputs)
	if (locale === "pt") return pt_launcher_nav_short(inputs)
	if (locale === "ru") return ru_launcher_nav_short(inputs)
	if (locale === "sv") return sv_launcher_nav_short(inputs)
	if (locale === "tr") return tr_launcher_nav_short(inputs)
	if (locale === "zh") return zh_launcher_nav_short(inputs)
	if (locale === "ja") return ja_launcher_nav_short(inputs)
	return en_launcher_nav_short(inputs)
});
