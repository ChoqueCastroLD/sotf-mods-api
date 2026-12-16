export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_From_Manager_LeadInputs = {};
/**
* | output |
* | --- |
* | "The launcher replaces SotF Mods Manager. Nothing is moved or lost:" |
*
* @param {Launcher_From_Manager_LeadInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_from_manager_lead: ((inputs?: Launcher_From_Manager_LeadInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_From_Manager_LeadInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
