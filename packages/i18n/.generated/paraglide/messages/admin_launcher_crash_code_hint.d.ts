export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Crash_Code_HintInputs = {};
/**
* | output |
* | --- |
* | "Codes look like SML-XXXX-XXXX" |
*
* @param {Admin_Launcher_Crash_Code_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_crash_code_hint: ((inputs?: Admin_Launcher_Crash_Code_HintInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_Code_HintInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
