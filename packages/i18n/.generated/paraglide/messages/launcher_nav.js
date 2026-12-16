/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_NavInputs */

const en_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const es_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const de_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const fr_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const it_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const nl_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const pl_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const pt_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const ru_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const sv_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const tr_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const zh_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const ja_launcher_nav = /** @type {(inputs: Launcher_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

/**
* | output |
* | --- |
* | "SotF Mods Launcher" |
*
* @param {Launcher_NavInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_nav = /** @type {((inputs?: Launcher_NavInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_NavInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_nav(inputs)
	if (locale === "de") return de_launcher_nav(inputs)
	if (locale === "fr") return fr_launcher_nav(inputs)
	if (locale === "it") return it_launcher_nav(inputs)
	if (locale === "nl") return nl_launcher_nav(inputs)
	if (locale === "pl") return pl_launcher_nav(inputs)
	if (locale === "pt") return pt_launcher_nav(inputs)
	if (locale === "ru") return ru_launcher_nav(inputs)
	if (locale === "sv") return sv_launcher_nav(inputs)
	if (locale === "tr") return tr_launcher_nav(inputs)
	if (locale === "zh") return zh_launcher_nav(inputs)
	if (locale === "ja") return ja_launcher_nav(inputs)
	return en_launcher_nav(inputs)
});
