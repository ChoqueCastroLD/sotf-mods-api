export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Install_3Inputs = {};
/**
* | output |
* | --- |
* | "Extract everything from the zip into that folder. If Windows asks, replace the existing files." |
*
* @param {Launcher_Install_3Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_install_3: ((inputs?: Launcher_Install_3Inputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_3Inputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
