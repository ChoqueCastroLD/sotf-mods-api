export type LocalizedString = import('../runtime.js').LocalizedString;
export type Servers_Empty_Query_TitleInputs = {
    query: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "No servers match \"{query}\"" |
*
* @param {Servers_Empty_Query_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const servers_empty_query_title: ((inputs: Servers_Empty_Query_TitleInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Empty_Query_TitleInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
