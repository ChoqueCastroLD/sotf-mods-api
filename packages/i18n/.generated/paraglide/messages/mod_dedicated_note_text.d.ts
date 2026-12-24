export type LocalizedString = import('../runtime.js').LocalizedString;
export type Mod_Dedicated_Note_TextInputs = {};
/**
* | output |
* | --- |
* | "Put it in the server’s Mods folder, not in your own game. Players don’t install it." |
*
* @param {Mod_Dedicated_Note_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const mod_dedicated_note_text: ((inputs?: Mod_Dedicated_Note_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Dedicated_Note_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
