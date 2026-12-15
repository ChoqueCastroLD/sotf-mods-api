export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Servers_DescriptionInputs = {};
/**
* | output |
* | --- |
* | "Servers that run the SotF Mods Launcher Server mod and show up in SotF Mods Launcher. Feature good ones, hide problems, or ban the address they come from." |
*
* @param {Admin_Servers_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_servers_description: ((inputs?: Admin_Servers_DescriptionInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_DescriptionInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
