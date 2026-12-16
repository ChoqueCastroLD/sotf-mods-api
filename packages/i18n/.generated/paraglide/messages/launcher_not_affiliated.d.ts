export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Not_AffiliatedInputs = {};
/**
* | output |
* | --- |
* | "Sons of the Forest is a game by Endnight Games. The launcher is not affiliated with Endnight Games." |
*
* @param {Launcher_Not_AffiliatedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_not_affiliated: ((inputs?: Launcher_Not_AffiliatedInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Not_AffiliatedInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
