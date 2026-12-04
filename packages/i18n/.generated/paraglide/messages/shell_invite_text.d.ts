export type LocalizedString = import('../runtime.js').LocalizedString;
export type Shell_Invite_TextInputs = {};
/**
* | output |
* | --- |
* | "Questions, complaints or ideas about SOTF Mods? Hub of the Forest is our official Discord, and the people who run the site read it." |
*
* @param {Shell_Invite_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const shell_invite_text: ((inputs?: Shell_Invite_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
