export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Feature_Modpacks_TextInputs = {};
/**
* | output |
* | --- |
* | "A modpack installs as its own profile in one click. Builds are placed with BuildShare." |
*
* @param {Launcher_Feature_Modpacks_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_feature_modpacks_text: ((inputs?: Launcher_Feature_Modpacks_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Modpacks_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
