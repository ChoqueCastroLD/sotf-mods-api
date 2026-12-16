export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Feature_Servers_TextInputs = {};
/**
* | output |
* | --- |
* | "Players' games and dedicated servers, with search and filters. Joining installs exactly the mod versions the server runs." |
*
* @param {Launcher_Feature_Servers_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_feature_servers_text: ((inputs?: Launcher_Feature_Servers_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Servers_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
