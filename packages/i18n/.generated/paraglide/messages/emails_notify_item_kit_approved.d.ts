export type LocalizedString = import('../runtime.js').LocalizedString;
export type Emails_Notify_Item_Kit_ApprovedInputs = {
    modpack: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Your modpack {modpack} is live" |
*
* @param {Emails_Notify_Item_Kit_ApprovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const emails_notify_item_kit_approved: ((inputs: Emails_Notify_Item_Kit_ApprovedInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Emails_Notify_Item_Kit_ApprovedInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
