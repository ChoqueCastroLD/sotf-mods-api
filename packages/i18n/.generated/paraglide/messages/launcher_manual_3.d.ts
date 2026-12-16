export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Manual_3Inputs = {};
/**
* | output |
* | --- |
* | "In Steam, right-click Sons Of The Forest, then choose Manage and Browse local files. The folder with SonsOfTheForest.exe opens." |
*
* @param {Launcher_Manual_3Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_manual_3: ((inputs?: Launcher_Manual_3Inputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Manual_3Inputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
