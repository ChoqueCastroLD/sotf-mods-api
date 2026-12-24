export type LocalizedString = import('../runtime.js').LocalizedString;
export type Settings_Notif_Player_Errors_HintInputs = {};
/**
* | output |
* | --- |
* | "One of your mods fails for several players. Once a week at most." |
*
* @param {Settings_Notif_Player_Errors_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const settings_notif_player_errors_hint: ((inputs?: Settings_Notif_Player_Errors_HintInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Notif_Player_Errors_HintInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
