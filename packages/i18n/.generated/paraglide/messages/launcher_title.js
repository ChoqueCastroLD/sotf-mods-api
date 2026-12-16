/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_TitleInputs */

const en_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const es_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const de_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const fr_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const it_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const nl_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const pl_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const pt_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const ru_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const sv_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const tr_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const zh_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

const ja_launcher_title = /** @type {(inputs: Launcher_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher`)
};

/**
* | output |
* | --- |
* | "SotF Mods Launcher" |
*
* @param {Launcher_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_title = /** @type {((inputs?: Launcher_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_title(inputs)
	if (locale === "de") return de_launcher_title(inputs)
	if (locale === "fr") return fr_launcher_title(inputs)
	if (locale === "it") return it_launcher_title(inputs)
	if (locale === "nl") return nl_launcher_title(inputs)
	if (locale === "pl") return pl_launcher_title(inputs)
	if (locale === "pt") return pt_launcher_title(inputs)
	if (locale === "ru") return ru_launcher_title(inputs)
	if (locale === "sv") return sv_launcher_title(inputs)
	if (locale === "tr") return tr_launcher_title(inputs)
	if (locale === "zh") return zh_launcher_title(inputs)
	if (locale === "ja") return ja_launcher_title(inputs)
	return en_launcher_title(inputs)
});
