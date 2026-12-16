export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Play_MinutesInputs = {
    median: NonNullable<unknown>;
    avg: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Median game {median} min, average {avg} min" |
*
* @param {Admin_Launcher_Play_MinutesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_play_minutes: ((inputs: Admin_Launcher_Play_MinutesInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Play_MinutesInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
