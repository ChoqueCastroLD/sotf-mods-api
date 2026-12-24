export type LocalizedString = import('../runtime.js').LocalizedString;
export type Mod_Health_FineInputs = {
    fine: NonNullable<unknown>;
    players: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "Runs fine for {fine} of {players} players on" |
*
* @param {Mod_Health_FineInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const mod_health_fine: ((inputs: Mod_Health_FineInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Health_FineInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
