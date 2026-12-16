export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Faq_Uninstall_QInputs = {};
/**
* | output |
* | --- |
* | "How do I uninstall it?" |
*
* @param {Launcher_Faq_Uninstall_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_faq_uninstall_q: ((inputs?: Launcher_Faq_Uninstall_QInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Uninstall_QInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
