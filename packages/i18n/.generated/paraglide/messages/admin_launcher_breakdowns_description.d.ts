export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Breakdowns_DescriptionInputs = {};
/**
* | output |
* | --- |
* | "Installs active in the period, or how many times for menu choices and profiles." |
*
* @param {Admin_Launcher_Breakdowns_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_breakdowns_description: ((inputs?: Admin_Launcher_Breakdowns_DescriptionInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Breakdowns_DescriptionInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
