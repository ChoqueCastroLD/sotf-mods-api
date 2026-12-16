export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Faq_Safe_AInputs = {};
/**
* | output |
* | --- |
* | "The launcher is open source on GitHub and built on RedLoader. Updates are checked against GitHub's checksum before they run, and your profiles are backed up ..." |
*
* @param {Launcher_Faq_Safe_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_faq_safe_a: ((inputs?: Launcher_Faq_Safe_AInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Safe_AInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
