export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Feature_Continue_TextInputs = {};
/**
* | output |
* | --- |
* | "Your last save loads in the background while you look at the menu, so Continue starts almost at once." |
*
* @param {Launcher_Feature_Continue_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_feature_continue_text: ((inputs?: Launcher_Feature_Continue_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Continue_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
