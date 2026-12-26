export type LocalizedString = import('../runtime.js').LocalizedString;
export type Ranger_Bulk_ApprovedInputs = {
    count: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Approved: {count}" |
*
* @param {Ranger_Bulk_ApprovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const ranger_bulk_approved: ((inputs: Ranger_Bulk_ApprovedInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_ApprovedInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
