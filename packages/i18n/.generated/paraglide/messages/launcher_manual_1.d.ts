export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Manual_1Inputs = {};
/**
* | output |
* | --- |
* | "Install Visual C++ for x64 if your PC does not have it yet:" |
*
* @param {Launcher_Manual_1Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_manual_1: ((inputs?: Launcher_Manual_1Inputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Manual_1Inputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
