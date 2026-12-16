export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_LeadInputs = {};
/**
* | output |
* | --- |
* | "A launcher inside Sons of the Forest, in the style of Minecraft's. Mods, modpacks, builds, servers and profiles live in one menu that opens when you press Pl..." |
*
* @param {Launcher_LeadInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_lead: ((inputs?: Launcher_LeadInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_LeadInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
