export type LocalizedString = import('../runtime.js').LocalizedString;
export type Upload_Flag_Folder_LayoutInputs = {};
/**
* | output |
* | --- |
* | "The mod won’t load where players extract it. Its DLL and its folder must be at the top of the zip or inside Mods:" |
*
* @param {Upload_Flag_Folder_LayoutInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const upload_flag_folder_layout: ((inputs?: Upload_Flag_Folder_LayoutInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Flag_Folder_LayoutInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
