export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Mods_CountInputs = {
    count: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{count} mods" |
*
* @param {Admin_Launcher_Mods_CountInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_mods_count: ((inputs: Admin_Launcher_Mods_CountInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Mods_CountInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
