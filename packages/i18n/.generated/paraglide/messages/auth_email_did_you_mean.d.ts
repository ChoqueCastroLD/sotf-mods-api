export type LocalizedString = import('../runtime.js').LocalizedString;
export type Auth_Email_Did_You_MeanInputs = {};
/**
* | output |
* | --- |
* | "Did you mean" |
*
* @param {Auth_Email_Did_You_MeanInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const auth_email_did_you_mean: ((inputs?: Auth_Email_Did_You_MeanInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Auth_Email_Did_You_MeanInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
