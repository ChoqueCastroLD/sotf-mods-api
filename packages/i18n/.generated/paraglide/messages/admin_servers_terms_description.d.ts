export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Servers_Terms_DescriptionInputs = {};
/**
* | output |
* | --- |
* | "A server whose title, MOTD, description or tags use one of these words is hidden from the directory until it changes them. Case and accents are ignored; whol..." |
*
* @param {Admin_Servers_Terms_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_servers_terms_description: ((inputs?: Admin_Servers_Terms_DescriptionInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Terms_DescriptionInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
