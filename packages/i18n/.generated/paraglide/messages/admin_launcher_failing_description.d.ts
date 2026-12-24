export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Failing_DescriptionInputs = {};
/**
* | output |
* | --- |
* | "Latest version, last 14 days: players whose report names the mod, out of those who use it. Mark it Outdated when it fails for nearly everyone." |
*
* @param {Admin_Launcher_Failing_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_failing_description: ((inputs?: Admin_Launcher_Failing_DescriptionInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_DescriptionInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
