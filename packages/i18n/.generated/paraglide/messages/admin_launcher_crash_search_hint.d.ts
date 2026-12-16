export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Crash_Search_HintInputs = {};
/**
* | output |
* | --- |
* | "Paste the SML code a player shared to see the full report and its logs." |
*
* @param {Admin_Launcher_Crash_Search_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_crash_search_hint: ((inputs?: Admin_Launcher_Crash_Search_HintInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_Search_HintInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
