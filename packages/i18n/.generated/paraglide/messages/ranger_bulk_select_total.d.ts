export type LocalizedString = import('../runtime.js').LocalizedString;
export type Ranger_Bulk_Select_TotalInputs = {
    total: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Select all {total}" |
*
* @param {Ranger_Bulk_Select_TotalInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const ranger_bulk_select_total: ((inputs: Ranger_Bulk_Select_TotalInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_Select_TotalInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
