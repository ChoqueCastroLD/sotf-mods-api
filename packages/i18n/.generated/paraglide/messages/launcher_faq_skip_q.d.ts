export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Faq_Skip_QInputs = {};
/**
* | output |
* | --- |
* | "Can I skip the launcher menu?" |
*
* @param {Launcher_Faq_Skip_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_faq_skip_q: ((inputs?: Launcher_Faq_Skip_QInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Skip_QInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
