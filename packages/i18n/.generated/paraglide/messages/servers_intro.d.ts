export type LocalizedString = import('../runtime.js').LocalizedString;
export type Servers_IntroInputs = {};
/**
* | output |
* | --- |
* | "Servers that run the SotF Mods Launcher Server mod, online right now. When you join with SotF Mods Launcher it installs the exact mods the server uses." |
*
* @param {Servers_IntroInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const servers_intro: ((inputs?: Servers_IntroInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_IntroInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
