export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Failing_OfInputs = {
    affected: NonNullable<unknown>;
    installs: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{affected} of {installs}" |
*
* @param {Admin_Launcher_Failing_OfInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_failing_of: ((inputs: Admin_Launcher_Failing_OfInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_OfInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
