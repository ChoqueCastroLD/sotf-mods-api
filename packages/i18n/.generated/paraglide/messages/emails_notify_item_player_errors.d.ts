export type LocalizedString = import('../runtime.js').LocalizedString;
export type Emails_Notify_Item_Player_ErrorsInputs = {
    mod: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{mod} fails for several players. See the errors." |
*
* @param {Emails_Notify_Item_Player_ErrorsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const emails_notify_item_player_errors: ((inputs: Emails_Notify_Item_Player_ErrorsInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Emails_Notify_Item_Player_ErrorsInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
