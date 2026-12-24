export type LocalizedString = import('../runtime.js').LocalizedString;
export type Upload_Flag_Api_RemovedInputs = {};
/**
* | output |
* | --- |
* | "The DLL uses something the game or RedLoader no longer has, so it fails for players. Rebuild it against RedLoader 0.8.6:" |
*
* @param {Upload_Flag_Api_RemovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const upload_flag_api_removed: ((inputs?: Upload_Flag_Api_RemovedInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Flag_Api_RemovedInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
