export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Launcher_Per_InstallInputs = {
    value: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{value} per install" |
*
* @param {Admin_Launcher_Per_InstallInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_launcher_per_install: ((inputs: Admin_Launcher_Per_InstallInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Per_InstallInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
