export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Ready_MsInputs = {
    value: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Menu ready in {value} ms (median)" |
*
* @param {Admin_Launcher_Ready_MsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_ready_ms: ((inputs: Admin_Launcher_Ready_MsInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Ready_MsInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
