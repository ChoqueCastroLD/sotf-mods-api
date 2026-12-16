export type LocalizedString = import('../runtime.js').LocalizedString;
export type Mod_Action_Install_LauncherInputs = {};
/**
* | output |
* | --- |
* | "Install with SotF Mods Launcher" |
*
* @param {Mod_Action_Install_LauncherInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const mod_action_install_launcher: ((inputs?: Mod_Action_Install_LauncherInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Action_Install_LauncherInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
