export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Installs_TotalInputs = {};
/**
* | output |
* | --- |
* | "Installs (90 days)" |
*
* @param {Admin_Launcher_Installs_TotalInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_installs_total: ((inputs?: Admin_Launcher_Installs_TotalInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Installs_TotalInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
