export type LocalizedString = import('../runtime.js').LocalizedString;
export type Basecamp_Errors_SummaryInputs = {
    affected: NonNullable<unknown>;
    players: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{affected} of {players} players had an error from this mod." |
*
* @param {Basecamp_Errors_SummaryInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const basecamp_errors_summary: ((inputs: Basecamp_Errors_SummaryInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Errors_SummaryInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
