export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_From_Manager_2Inputs = {};
/**
* | output |
* | --- |
* | "Your saves stay in the Default profile, and the game keeps using its own save folder." |
*
* @param {Launcher_From_Manager_2Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_from_manager_2: ((inputs?: Launcher_From_Manager_2Inputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_2Inputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
