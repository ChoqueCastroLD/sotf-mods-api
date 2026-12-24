export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Notif_Kit_Approved_HintInputs = {};
/**
* | output |
* | --- |
* | "A moderator published your modpack." |
*
* @param {Settings_Notif_Kit_Approved_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const settings_notif_kit_approved_hint: ((inputs?: Settings_Notif_Kit_Approved_HintInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Notif_Kit_Approved_HintInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
