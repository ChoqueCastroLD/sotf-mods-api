export type LocalizedString = import('../runtime.js').LocalizedString;
export type Basecamp_Errors_None_TextInputs = {
    days: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Nobody used the latest version with SotF Mods Launcher in the last {days} days. Errors appear here when someone does." |
*
* @param {Basecamp_Errors_None_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const basecamp_errors_none_text: ((inputs: Basecamp_Errors_None_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_None_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
