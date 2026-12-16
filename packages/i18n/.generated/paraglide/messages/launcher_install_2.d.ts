export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Install_2Inputs = {};
/**
* | output |
* | --- |
* | "In Steam, right-click Sons Of The Forest, then choose Manage and Browse local files. The folder with SonsOfTheForest.exe opens." |
*
* @param {Launcher_Install_2Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_install_2: ((inputs?: Launcher_Install_2Inputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_2Inputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
