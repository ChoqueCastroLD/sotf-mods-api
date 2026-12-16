export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Crash_MissingInputs = {
    code: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "No report with the code {code}. Reports are deleted after 90 days." |
*
* @param {Admin_Launcher_Crash_MissingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_crash_missing: ((inputs: Admin_Launcher_Crash_MissingInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_MissingInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
