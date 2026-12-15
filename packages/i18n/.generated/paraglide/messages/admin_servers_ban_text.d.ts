export type LocalizedString = import('../runtime.js').LocalizedString;
export type Admin_Servers_Ban_TextInputs = {};
/**
* | output |
* | --- |
* | "Every server sent from this address is hidden from the directory, now and later. You can lift the ban from the list below." |
*
* @param {Admin_Servers_Ban_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const admin_servers_ban_text: ((inputs?: Admin_Servers_Ban_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Ban_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
