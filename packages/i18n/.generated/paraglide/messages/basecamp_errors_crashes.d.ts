export type LocalizedString = import('../runtime.js').LocalizedString;
export type Basecamp_Errors_CrashesInputs = {
    count: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Game closed: {count}" |
*
* @param {Basecamp_Errors_CrashesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const basecamp_errors_crashes: ((inputs: Basecamp_Errors_CrashesInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_CrashesInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
