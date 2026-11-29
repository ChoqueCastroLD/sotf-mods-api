/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Ai_Copy_FailedInputs */

const en_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Could not copy. Select the text and copy it by hand.`)
};

const es_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudo copiar. Selecciona el texto y cópialo a mano.`)
};

const de_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopieren fehlgeschlagen. Markiere den Text und kopiere ihn von Hand.`)
};

const fr_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copie impossible. Sélectionnez le texte et copiez-le à la main.`)
};

const it_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copia non riuscita. Seleziona il testo e copialo a mano.`)
};

const nl_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiëren mislukt. Selecteer de tekst en kopieer hem zelf.`)
};

const pl_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się skopiować. Zaznacz tekst i skopiuj go ręcznie.`)
};

const pt_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível copiar. Selecione o texto e copie manualmente.`)
};

const ru_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось скопировать. Выделите текст и скопируйте вручную.`)
};

const sv_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kunde inte kopiera. Markera texten och kopiera den själv.`)
};

const tr_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopyalanamadı. Metni seçip elle kopyalayın.`)
};

const zh_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`复制失败，请选中文本手动复制。`)
};

const ja_content_create_ai_copy_failed = /** @type {(inputs: Content_Create_Ai_Copy_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`コピーできませんでした。テキストを選択して手動でコピーしてください。`)
};

/**
* | output |
* | --- |
* | "Could not copy. Select the text and copy it by hand." |
*
* @param {Content_Create_Ai_Copy_FailedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_ai_copy_failed = /** @type {((inputs?: Content_Create_Ai_Copy_FailedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Ai_Copy_FailedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_ai_copy_failed(inputs)
	if (locale === "de") return de_content_create_ai_copy_failed(inputs)
	if (locale === "fr") return fr_content_create_ai_copy_failed(inputs)
	if (locale === "it") return it_content_create_ai_copy_failed(inputs)
	if (locale === "nl") return nl_content_create_ai_copy_failed(inputs)
	if (locale === "pl") return pl_content_create_ai_copy_failed(inputs)
	if (locale === "pt") return pt_content_create_ai_copy_failed(inputs)
	if (locale === "ru") return ru_content_create_ai_copy_failed(inputs)
	if (locale === "sv") return sv_content_create_ai_copy_failed(inputs)
	if (locale === "tr") return tr_content_create_ai_copy_failed(inputs)
	if (locale === "zh") return zh_content_create_ai_copy_failed(inputs)
	if (locale === "ja") return ja_content_create_ai_copy_failed(inputs)
	return en_content_create_ai_copy_failed(inputs)
});
