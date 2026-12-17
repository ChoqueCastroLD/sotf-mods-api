export type LocalizedString = import('../runtime.js').LocalizedString;
export type Ui_Domain_Badge_Outdated_HintInputs = {};
/**
* | output |
* | --- |
* | "No longer works on the current version of the game" |
*
* @param {Ui_Domain_Badge_Outdated_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const ui_domain_badge_outdated_hint: ((inputs?: Ui_Domain_Badge_Outdated_HintInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Ui_Domain_Badge_Outdated_HintInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
