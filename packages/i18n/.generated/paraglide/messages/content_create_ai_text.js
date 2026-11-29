/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Ai_TextInputs */

const en_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Paste this prompt into ChatGPT, Claude, Cursor or any other coding assistant. It sends the AI to this guide as plain Markdown and to the full reference, so it follows the same rules you read here.`)
};

const es_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pega este prompt en ChatGPT, Claude, Cursor o cualquier otro asistente de código. Le indica a la IA dónde leer esta guía en Markdown y la referencia completa, para que siga las mismas reglas que lees aquí.`)
};

const de_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Füge diesen Prompt in ChatGPT, Claude, Cursor oder einen anderen Coding-Assistenten ein. Er verweist die KI auf diese Anleitung als Markdown und auf die vollständige Referenz, damit sie dieselben Regeln befolgt.`)
};

const fr_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Collez ce prompt dans ChatGPT, Claude, Cursor ou tout autre assistant de code. Il envoie l'IA vers ce guide en Markdown et vers la référence complète, pour qu'elle suive les mêmes règles que vous.`)
};

const it_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Incolla questo prompt in ChatGPT, Claude, Cursor o un altro assistente di programmazione. Indica all'IA questa guida in Markdown e il riferimento completo, così segue le stesse regole che leggi qui.`)
};

const nl_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plak deze prompt in ChatGPT, Claude, Cursor of een andere codeerassistent. De AI leest dan deze gids als Markdown en de volledige referentie, en volgt dezelfde regels als jij.`)
};

const pl_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wklej ten prompt do ChatGPT, Claude, Cursora lub innego asystenta programowania. Kieruje on AI do tego poradnika w formacie Markdown i do pełnej dokumentacji, aby stosowała te same zasady.`)
};

const pt_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cole este prompt no ChatGPT, Claude, Cursor ou outro assistente de programação. Ele leva a IA a este guia em Markdown e à referência completa, para que siga as mesmas regras que você lê aqui.`)
};

const ru_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Вставьте этот промпт в ChatGPT, Claude, Cursor или другой помощник для программирования. Он направит ИИ к этому руководству в формате Markdown и к полному справочнику, чтобы тот следовал тем же правилам.`)
};

const sv_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Klistra in den här prompten i ChatGPT, Claude, Cursor eller en annan kodassistent. Den skickar AI:n till den här guiden som Markdown och till hela referensen, så att den följer samma regler.`)
};

const tr_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu istemi ChatGPT, Claude, Cursor veya başka bir kodlama asistanına yapıştırın. Yapay zekâyı bu rehberin Markdown sürümüne ve tam başvuru belgelerine yönlendirir, böylece aynı kurallara uyar.`)
};

const zh_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`把这段提示词粘贴到 ChatGPT、Claude、Cursor 或其他编程助手中。它会让 AI 阅读本指南的 Markdown 版本和完整参考资料，并遵循同样的规则。`)
};

const ja_content_create_ai_text = /** @type {(inputs: Content_Create_Ai_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このプロンプトをChatGPT、Claude、Cursorなどのコーディングアシスタントに貼り付けてください。AIがこのガイドのMarkdown版と詳細なリファレンスを読み、同じルールに従って作業します。`)
};

/**
* | output |
* | --- |
* | "Paste this prompt into ChatGPT, Claude, Cursor or any other coding assistant. It sends the AI to this guide as plain Markdown and to the full reference, so i..." |
*
* @param {Content_Create_Ai_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_ai_text = /** @type {((inputs?: Content_Create_Ai_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Ai_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_ai_text(inputs)
	if (locale === "de") return de_content_create_ai_text(inputs)
	if (locale === "fr") return fr_content_create_ai_text(inputs)
	if (locale === "it") return it_content_create_ai_text(inputs)
	if (locale === "nl") return nl_content_create_ai_text(inputs)
	if (locale === "pl") return pl_content_create_ai_text(inputs)
	if (locale === "pt") return pt_content_create_ai_text(inputs)
	if (locale === "ru") return ru_content_create_ai_text(inputs)
	if (locale === "sv") return sv_content_create_ai_text(inputs)
	if (locale === "tr") return tr_content_create_ai_text(inputs)
	if (locale === "zh") return zh_content_create_ai_text(inputs)
	if (locale === "ja") return ja_content_create_ai_text(inputs)
	return en_content_create_ai_text(inputs)
});
