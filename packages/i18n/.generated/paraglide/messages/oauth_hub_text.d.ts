export type LocalizedString = import('../runtime.js').LocalizedString;
export type Oauth_Hub_TextInputs = {};
/**
* | output |
* | --- |
* | "Link your account with Hub of the Forest, the official Discord, so the server can give you roles and milestones for your mods. You sign in with Discord on th..." |
*
* @param {Oauth_Hub_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const oauth_hub_text: ((inputs?: Oauth_Hub_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Oauth_Hub_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
