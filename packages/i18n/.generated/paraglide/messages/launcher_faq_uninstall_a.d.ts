export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Faq_Uninstall_AInputs = {};
/**
* | output |
* | --- |
* | "To turn mods off, delete version.dll and doorstop_config.ini from the game folder. To remove everything, also delete the _Redloader and Mods folders. That re..." |
*
* @param {Launcher_Faq_Uninstall_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_faq_uninstall_a: ((inputs?: Launcher_Faq_Uninstall_AInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Uninstall_AInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
