export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_From_Manager_1Inputs = {};
/**
* | output |
* | --- |
* | "Your current mods become the Default profile, exactly as they were. Mods you had turned off stay off." |
*
* @param {Launcher_From_Manager_1Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_from_manager_1: ((inputs?: Launcher_From_Manager_1Inputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_1Inputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
