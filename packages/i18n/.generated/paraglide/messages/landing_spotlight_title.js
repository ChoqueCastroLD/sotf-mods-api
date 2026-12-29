/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Landing_Spotlight_TitleInputs */

const en_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod spotlight`)
};

const es_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods destacados`)
};

const de_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods im Rampenlicht`)
};

const fr_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods à l’honneur`)
};

const it_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod in vetrina`)
};

const nl_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods in de schijnwerpers`)
};

const pl_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mody w centrum uwagi`)
};

const pt_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods em destaque`)
};

const ru_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Моды в центре внимания`)
};

const sv_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moddar i rampljuset`)
};

const tr_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öne çıkan modlar`)
};

const zh_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`模组聚光灯`)
};

const ja_landing_spotlight_title = /** @type {(inputs: Landing_Spotlight_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`注目のMOD`)
};

/**
* | output |
* | --- |
* | "Mod spotlight" |
*
* @param {Landing_Spotlight_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const landing_spotlight_title = /** @type {((inputs?: Landing_Spotlight_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Landing_Spotlight_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_landing_spotlight_title(inputs)
	if (locale === "de") return de_landing_spotlight_title(inputs)
	if (locale === "fr") return fr_landing_spotlight_title(inputs)
	if (locale === "it") return it_landing_spotlight_title(inputs)
	if (locale === "nl") return nl_landing_spotlight_title(inputs)
	if (locale === "pl") return pl_landing_spotlight_title(inputs)
	if (locale === "pt") return pt_landing_spotlight_title(inputs)
	if (locale === "ru") return ru_landing_spotlight_title(inputs)
	if (locale === "sv") return sv_landing_spotlight_title(inputs)
	if (locale === "tr") return tr_landing_spotlight_title(inputs)
	if (locale === "zh") return zh_landing_spotlight_title(inputs)
	if (locale === "ja") return ja_landing_spotlight_title(inputs)
	return en_landing_spotlight_title(inputs)
});
