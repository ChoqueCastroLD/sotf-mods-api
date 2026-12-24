export type LocalizedString = import('../runtime.js').LocalizedString;
export type Upload_Flag_Dependency_UndeclaredInputs = {};
/**
* | output |
* | --- |
* | "Your mod uses another mod that its manifest doesn’t list. We added it as a dependency; change it if players don’t need it:" |
*
* @param {Upload_Flag_Dependency_UndeclaredInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const upload_flag_dependency_undeclared: ((inputs?: Upload_Flag_Dependency_UndeclaredInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Flag_Dependency_UndeclaredInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
