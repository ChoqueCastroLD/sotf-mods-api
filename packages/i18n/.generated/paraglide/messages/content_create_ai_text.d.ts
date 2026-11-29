export type LocalizedString = import('../runtime.js').LocalizedString;
export type Content_Create_Ai_TextInputs = {};
/**
* | output |
* | --- |
* | "Paste this prompt into ChatGPT, Claude, Cursor or any other coding assistant. It sends the AI to this guide as plain Markdown and to the full reference, so i..." |
*
* @param {Content_Create_Ai_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const content_create_ai_text: ((inputs?: Content_Create_Ai_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Ai_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
