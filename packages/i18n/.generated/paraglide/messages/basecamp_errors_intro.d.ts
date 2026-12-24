export type LocalizedString = import('../runtime.js').LocalizedString;
export type Basecamp_Errors_IntroInputs = {
    days: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Latest version, last {days} days, from SotF Mods Launcher. The data is anonymous. An error can also come from another mod that touches yours." |
*
* @param {Basecamp_Errors_IntroInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const basecamp_errors_intro: ((inputs: Basecamp_Errors_IntroInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_IntroInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
