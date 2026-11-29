/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Ai_TitleInputs */

const en_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Working with an AI assistant`)
};

const es_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Si trabajas con una IA`)
};

const de_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mit einem KI-Assistenten arbeiten`)
};

const fr_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Travailler avec un assistant IA`)
};

const it_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lavorare con un assistente IA`)
};

const nl_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Werken met een AI-assistent`)
};

const pl_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Praca z asystentem AI`)
};

const pt_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trabalhando com um assistente de IA`)
};

const ru_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Работа с ИИ-ассистентом`)
};

const sv_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Arbeta med en AI-assistent`)
};

const tr_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir yapay zekâ asistanıyla çalışmak`)
};

const zh_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`配合 AI 助手使用`)
};

const ja_content_create_ai_title = /** @type {(inputs: Content_Create_Ai_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`AIアシスタントと一緒に作る`)
};

/**
* | output |
* | --- |
* | "Working with an AI assistant" |
*
* @param {Content_Create_Ai_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_ai_title = /** @type {((inputs?: Content_Create_Ai_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Ai_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_ai_title(inputs)
	if (locale === "de") return de_content_create_ai_title(inputs)
	if (locale === "fr") return fr_content_create_ai_title(inputs)
	if (locale === "it") return it_content_create_ai_title(inputs)
	if (locale === "nl") return nl_content_create_ai_title(inputs)
	if (locale === "pl") return pl_content_create_ai_title(inputs)
	if (locale === "pt") return pt_content_create_ai_title(inputs)
	if (locale === "ru") return ru_content_create_ai_title(inputs)
	if (locale === "sv") return sv_content_create_ai_title(inputs)
	if (locale === "tr") return tr_content_create_ai_title(inputs)
	if (locale === "zh") return zh_content_create_ai_title(inputs)
	if (locale === "ja") return ja_content_create_ai_title(inputs)
	return en_content_create_ai_title(inputs)
});
