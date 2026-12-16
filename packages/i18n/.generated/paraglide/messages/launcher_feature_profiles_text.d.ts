export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Feature_Profiles_TextInputs = {};
/**
* | output |
* | --- |
* | "Separate mods, saves and settings per profile, like Minecraft installations, plus a Vanilla profile with no mods at all." |
*
* @param {Launcher_Feature_Profiles_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_feature_profiles_text: ((inputs?: Launcher_Feature_Profiles_TextInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Profiles_TextInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
