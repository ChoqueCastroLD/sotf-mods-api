export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Feature_Mods_TextInputs = {};
/**
* | output |
* | --- |
* | "Browse every mod on this site, install it with its dependencies, update it, turn it on or off and change its settings." |
*
* @param {Launcher_Feature_Mods_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_feature_mods_text: ((inputs?: Launcher_Feature_Mods_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Mods_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
