/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_NavInputs */

const en_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Create`)
};

const es_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crear`)
};

const de_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erstellen`)
};

const fr_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Créer`)
};

const it_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crea`)
};

const nl_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Maken`)
};

const pl_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Twórz`)
};

const pt_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Criar`)
};

const ru_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Создать`)
};

const sv_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skapa`)
};

const tr_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oluştur`)
};

const zh_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`创作`)
};

const ja_content_create_nav = /** @type {(inputs: Content_Create_NavInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`作成`)
};

/**
* | output |
* | --- |
* | "Create" |
*
* @param {Content_Create_NavInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_nav = /** @type {((inputs?: Content_Create_NavInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_NavInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_nav(inputs)
	if (locale === "de") return de_content_create_nav(inputs)
	if (locale === "fr") return fr_content_create_nav(inputs)
	if (locale === "it") return it_content_create_nav(inputs)
	if (locale === "nl") return nl_content_create_nav(inputs)
	if (locale === "pl") return pl_content_create_nav(inputs)
	if (locale === "pt") return pt_content_create_nav(inputs)
	if (locale === "ru") return ru_content_create_nav(inputs)
	if (locale === "sv") return sv_content_create_nav(inputs)
	if (locale === "tr") return tr_content_create_nav(inputs)
	if (locale === "zh") return zh_content_create_nav(inputs)
	if (locale === "ja") return ja_content_create_nav(inputs)
	return en_content_create_nav(inputs)
});
