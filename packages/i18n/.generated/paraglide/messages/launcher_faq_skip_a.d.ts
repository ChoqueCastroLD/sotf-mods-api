export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Faq_Skip_AInputs = {};
/**
* | output |
* | --- |
* | "Set show_launcher = false in UserData/_Redloader.cfg, or add --no-launcher to the game's launch options in Steam. Dedicated servers never show it." |
*
* @param {Launcher_Faq_Skip_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_faq_skip_a: ((inputs?: Launcher_Faq_Skip_AInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Skip_AInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
