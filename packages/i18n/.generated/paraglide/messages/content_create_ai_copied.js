/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Ai_CopiedInputs */

const en_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt copied`)
};

const es_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt copiado`)
};

const de_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt kopiert`)
};

const fr_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt copié`)
};

const it_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt copiato`)
};

const nl_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt gekopieerd`)
};

const pl_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skopiowano prompt`)
};

const pt_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompt copiado`)
};

const ru_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Промпт скопирован`)
};

const sv_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prompten kopierades`)
};

const tr_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İstem kopyalandı`)
};

const zh_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已复制提示词`)
};

const ja_content_create_ai_copied = /** @type {(inputs: Content_Create_Ai_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロンプトをコピーしました`)
};

/**
* | output |
* | --- |
* | "Prompt copied" |
*
* @param {Content_Create_Ai_CopiedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_ai_copied = /** @type {((inputs?: Content_Create_Ai_CopiedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Ai_CopiedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_ai_copied(inputs)
	if (locale === "de") return de_content_create_ai_copied(inputs)
	if (locale === "fr") return fr_content_create_ai_copied(inputs)
	if (locale === "it") return it_content_create_ai_copied(inputs)
	if (locale === "nl") return nl_content_create_ai_copied(inputs)
	if (locale === "pl") return pl_content_create_ai_copied(inputs)
	if (locale === "pt") return pt_content_create_ai_copied(inputs)
	if (locale === "ru") return ru_content_create_ai_copied(inputs)
	if (locale === "sv") return sv_content_create_ai_copied(inputs)
	if (locale === "tr") return tr_content_create_ai_copied(inputs)
	if (locale === "zh") return zh_content_create_ai_copied(inputs)
	if (locale === "ja") return ja_content_create_ai_copied(inputs)
	return en_content_create_ai_copied(inputs)
});
