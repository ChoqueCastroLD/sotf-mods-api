/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_EyebrowInputs */

const en_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guide for mod makers`)
};

const es_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guía para crear mods`)
};

const de_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Leitfaden für Modder`)
};

const fr_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guide pour créer des mods`)
};

const it_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guida per creare mod`)
};

const nl_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gids voor modmakers`)
};

const pl_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Poradnik tworzenia modów`)
};

const pt_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guia para criar mods`)
};

const ru_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Руководство по созданию модов`)
};

const sv_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guide för moddare`)
};

const tr_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod yapım rehberi`)
};

const zh_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod 制作指南`)
};

const ja_content_create_eyebrow = /** @type {(inputs: Content_Create_EyebrowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod制作ガイド`)
};

/**
* | output |
* | --- |
* | "Guide for mod makers" |
*
* @param {Content_Create_EyebrowInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_eyebrow = /** @type {((inputs?: Content_Create_EyebrowInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_EyebrowInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_eyebrow(inputs)
	if (locale === "de") return de_content_create_eyebrow(inputs)
	if (locale === "fr") return fr_content_create_eyebrow(inputs)
	if (locale === "it") return it_content_create_eyebrow(inputs)
	if (locale === "nl") return nl_content_create_eyebrow(inputs)
	if (locale === "pl") return pl_content_create_eyebrow(inputs)
	if (locale === "pt") return pt_content_create_eyebrow(inputs)
	if (locale === "ru") return ru_content_create_eyebrow(inputs)
	if (locale === "sv") return sv_content_create_eyebrow(inputs)
	if (locale === "tr") return tr_content_create_eyebrow(inputs)
	if (locale === "zh") return zh_content_create_eyebrow(inputs)
	if (locale === "ja") return ja_content_create_eyebrow(inputs)
	return en_content_create_eyebrow(inputs)
});
