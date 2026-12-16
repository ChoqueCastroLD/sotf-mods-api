export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Feature_Updates_TextInputs = {};
/**
* | output |
* | --- |
* | "New versions download in the background and are checked before they run. Your profiles are backed up first, and a version that fails rolls back on its own." |
*
* @param {Launcher_Feature_Updates_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_feature_updates_text: ((inputs?: Launcher_Feature_Updates_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Updates_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
