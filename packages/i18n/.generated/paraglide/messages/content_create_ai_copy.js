/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Ai_CopyInputs */

const en_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copy prompt`)
};

const es_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copiar prompt`)
};

const de_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt kopieren`)
};

const fr_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copier le prompt`)
};

const it_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copia prompt`)
};

const nl_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt kopiëren`)
};

const pl_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiuj prompt`)
};

const pt_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copiar prompt`)
};

const ru_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопировать промпт`)
};

const sv_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera prompt`)
};

const tr_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İstemi kopyala`)
};

const zh_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`复制提示词`)
};

const ja_content_create_ai_copy = /** @type {(inputs: Content_Create_Ai_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロンプトをコピー`)
};

/**
* | output |
* | --- |
* | "Copy prompt" |
*
* @param {Content_Create_Ai_CopyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_ai_copy = /** @type {((inputs?: Content_Create_Ai_CopyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Ai_CopyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_ai_copy(inputs)
	if (locale === "de") return de_content_create_ai_copy(inputs)
	if (locale === "fr") return fr_content_create_ai_copy(inputs)
	if (locale === "it") return it_content_create_ai_copy(inputs)
	if (locale === "nl") return nl_content_create_ai_copy(inputs)
	if (locale === "pl") return pl_content_create_ai_copy(inputs)
	if (locale === "pt") return pt_content_create_ai_copy(inputs)
	if (locale === "ru") return ru_content_create_ai_copy(inputs)
	if (locale === "sv") return sv_content_create_ai_copy(inputs)
	if (locale === "tr") return tr_content_create_ai_copy(inputs)
	if (locale === "zh") return zh_content_create_ai_copy(inputs)
	if (locale === "ja") return ja_content_create_ai_copy(inputs)
	return en_content_create_ai_copy(inputs)
});
