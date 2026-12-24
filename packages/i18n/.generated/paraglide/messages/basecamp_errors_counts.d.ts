export type LocalizedString = import('../runtime.js').LocalizedString;
export type Basecamp_Errors_CountsInputs = {
    players: NonNullable<unknown>;
    reports: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Players: {players} · Reports: {reports}" |
*
* @param {Basecamp_Errors_CountsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const basecamp_errors_counts: ((inputs: Basecamp_Errors_CountsInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_CountsInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
